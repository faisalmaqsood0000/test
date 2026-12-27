import { GoogleGenAI } from '@google/genai';

export interface GeminiKeyPoolStatus {
  totalKeys: number;
  availableKeys: number;
  exhaustedKeys: number;
  activeSlot: number;
  rotationEnabled: boolean;
}

const QUOTA_COOLDOWN_MS = 60 * 60 * 1000; // 60 minutes for quota / rate limit
const INVALID_KEY_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours for invalid / unauthorized key

let activeIndex = 0;
const exhaustedUntil = new Map<string, number>();

/**
 * Parses an unlimited pool of Gemini API keys from server-side environment variables:
 *   - GEMINI_API_KEYS (comma, semicolon, whitespace, or newline separated)
 *   - GEMINI_API_KEY
 *   - GEMINI_API_KEY_1, GEMINI_API_KEY_2, ..., GEMINI_API_KEY_N (sorted numerically)
 *
 * Raw keys are never logged or returned to clients.
 */
export function parseGeminiApiKeys(
  env: Record<string, string | undefined> = process.env
): string[] {
  const ordered: string[] = [];
  const seen = new Set<string>();

  const addKey = (raw: string | undefined) => {
    if (!raw) return;
    const trimmed = raw.trim().replace(/^["']|["']$/g, '');
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    ordered.push(trimmed);
  };

  if (env.GEMINI_API_KEYS) {
    for (const part of env.GEMINI_API_KEYS.split(/[\s,;]+/)) {
      addKey(part);
    }
  }

  addKey(env.GEMINI_API_KEY);

  const numberedEntries: Array<{ num: number; value: string | undefined }> = [];
  for (const [key, value] of Object.entries(env)) {
    const match = /^GEMINI_API_KEY_(\d+)$/.exec(key);
    if (match && value) {
      numberedEntries.push({ num: Number.parseInt(match[1], 10), value });
    }
  }
  numberedEntries.sort((a, b) => a.num - b.num);
  for (const entry of numberedEntries) {
    addKey(entry.value);
  }

  return ordered;
}

export function hasConfiguredGeminiKeys(
  env: Record<string, string | undefined> = process.env
): boolean {
  return parseGeminiApiKeys(env).length > 0;
}

export function resetGeminiKeyPoolState(): void {
  activeIndex = 0;
  exhaustedUntil.clear();
}

export function classifyRotatableGeminiError(err: unknown): {
  rotatable: boolean;
  cooldownMs: number;
  reason: string;
} {
  const anyErr = err as {
    status?: number;
    code?: number | string;
    message?: string;
    error?: { code?: number | string; status?: string; message?: string };
  } | null;

  const statusCode = Number(anyErr?.status ?? anyErr?.code ?? anyErr?.error?.code ?? 0);
  const message = [
    anyErr?.message,
    anyErr?.error?.message,
    anyErr?.error?.status,
    typeof err === 'string' ? err : '',
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    message.includes('api_key_invalid') ||
    message.includes('api key not valid') ||
    message.includes('invalid api key') ||
    message.includes('permission_denied') ||
    message.includes('billing') ||
    message.includes('unauthorized')
  ) {
    return {
      rotatable: true,
      cooldownMs: INVALID_KEY_COOLDOWN_MS,
      reason: 'invalid_or_unauthorized_key',
    };
  }

  if (
    statusCode === 429 ||
    message.includes('resource_exhausted') ||
    message.includes('quota') ||
    message.includes('credit') ||
    message.includes('rate limit') ||
    message.includes('too many requests') ||
    message.includes('limit exceeded') ||
    message.includes('exhausted')
  ) {
    return {
      rotatable: true,
      cooldownMs: QUOTA_COOLDOWN_MS,
      reason: 'quota_or_credits_exhausted',
    };
  }

  return { rotatable: false, cooldownMs: 0, reason: 'non_rotatable' };
}

export function isRotatableGeminiError(err: unknown): boolean {
  return classifyRotatableGeminiError(err).rotatable;
}

export function getGeminiKeyPoolStatus(
  env: Record<string, string | undefined> = process.env,
  now: number = Date.now()
): GeminiKeyPoolStatus {
  const keys = parseGeminiApiKeys(env);
  if (keys.length === 0) {
    return {
      totalKeys: 0,
      availableKeys: 0,
      exhaustedKeys: 0,
      activeSlot: 0,
      rotationEnabled: true,
    };
  }

  let exhaustedCount = 0;
  for (const key of keys) {
    const until = exhaustedUntil.get(key) ?? 0;
    if (until > now) {
      exhaustedCount += 1;
    } else if (until > 0) {
      exhaustedUntil.delete(key);
    }
  }

  const normalizedActive = ((activeIndex % keys.length) + keys.length) % keys.length;
  // Find first non-exhausted slot starting at normalizedActive for display
  let displaySlot = normalizedActive + 1;
  for (let offset = 0; offset < keys.length; offset++) {
    const idx = (normalizedActive + offset) % keys.length;
    if ((exhaustedUntil.get(keys[idx]) ?? 0) <= now) {
      displaySlot = idx + 1;
      break;
    }
  }

  return {
    totalKeys: keys.length,
    availableKeys: Math.max(0, keys.length - exhaustedCount),
    exhaustedKeys: exhaustedCount,
    activeSlot: displaySlot,
    rotationEnabled: true,
  };
}

function defaultClientFactory(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' },
    },
  });
}

/**
 * Executes a Gemini API call using the configured server-side key pool.
 * Automatically shifts to the next available key when credits/quota run out
 * (HTTP 429 / RESOURCE_EXHAUSTED / quota) or a key is rejected (401/403).
 */
export async function executeWithKeyRotation<T>(
  fn: (client: GoogleGenAI, slot: number) => Promise<T>,
  options?: {
    env?: Record<string, string | undefined>;
    now?: () => number;
    clientFactory?: (apiKey: string) => GoogleGenAI;
  }
): Promise<T> {
  const env = options?.env ?? process.env;
  const nowFn = options?.now ?? Date.now;
  const createClient = options?.clientFactory ?? defaultClientFactory;
  const keys = parseGeminiApiKeys(env);

  if (keys.length === 0) {
    throw new Error(
      'No Gemini API keys are configured. Add GEMINI_API_KEYS (comma-separated) or GEMINI_API_KEY in Settings > Secrets.'
    );
  }

  const now = nowFn();
  const startIdx = ((activeIndex % keys.length) + keys.length) % keys.length;

  const availableIndices: number[] = [];
  const cooldownIndices: number[] = [];

  for (let offset = 0; offset < keys.length; offset++) {
    const idx = (startIdx + offset) % keys.length;
    const until = exhaustedUntil.get(keys[idx]) ?? 0;
    if (until <= now) {
      if (until > 0) exhaustedUntil.delete(keys[idx]);
      availableIndices.push(idx);
    } else {
      cooldownIndices.push(idx);
    }
  }

  // Try available keys first; if all are in cooldown, probe them in order of earliest expiry
  cooldownIndices.sort(
    (a, b) => (exhaustedUntil.get(keys[a]) ?? 0) - (exhaustedUntil.get(keys[b]) ?? 0)
  );
  const candidateIndices =
    availableIndices.length > 0 ? availableIndices : cooldownIndices;

  let lastRotatableError: unknown = null;

  for (const idx of candidateIndices) {
    const key = keys[idx];
    const slot = idx + 1;
    const client = createClient(key);

    try {
      const result = await fn(client, slot);
      exhaustedUntil.delete(key);
      activeIndex = idx;
      return result;
    } catch (err) {
      const classification = classifyRotatableGeminiError(err);
      if (!classification.rotatable) {
        throw err;
      }

      lastRotatableError = err;
      exhaustedUntil.set(key, nowFn() + classification.cooldownMs);
      activeIndex = (idx + 1) % keys.length;
      console.warn(
        `[GeminiKeyPool] Key slot #${slot}/${keys.length} unavailable (${classification.reason}); rotating to next key.`
      );
    }
  }

  const detail =
    lastRotatableError instanceof Error
      ? lastRotatableError.message
      : 'Quota or credits exhausted';
  throw new Error(
    `All ${keys.length} configured Gemini API key(s) are currently exhausted or rejected (${detail}). Add additional keys to GEMINI_API_KEYS in Settings > Secrets.`
  );
}
