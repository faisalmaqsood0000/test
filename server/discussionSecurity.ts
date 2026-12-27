import crypto from 'crypto';
import net from 'net';
import { SecurityAuditSummary } from '../src/types/review';

export interface DiscussionReviewPayload {
  externalId?: string;
  customerName: unknown;
  city?: unknown;
  rating: unknown;
  comment: unknown;
  deviceUsed?: unknown;
  tvPhotoDataUrl?: unknown;
  createdAt?: unknown;
  sourcePlatform?: unknown;
}

export interface DiscussionReplyPayload {
  externalId?: string;
  reviewId: unknown;
  authorName: unknown;
  authorLocation?: unknown;
  body: unknown;
  createdAt?: unknown;
  sourcePlatform?: unknown;
}

export interface SecurityCheckResult<T> {
  allowed: boolean;
  audit: SecurityAuditSummary;
  sanitized?: T;
  rejectReason?: string;
}

export interface SanitizedDiscussionReview {
  externalId: string;
  customerName: string;
  city: string;
  rating: number;
  comment: string;
  deviceUsed?: string;
  tvPhotoDataUrl?: string;
  createdAt: string;
  sourcePlatform: string;
  contentHash: string;
}

export interface SanitizedDiscussionReply {
  externalId: string;
  reviewId: string;
  authorName: string;
  authorLocation?: string;
  body: string;
  createdAt: string;
  sourcePlatform: string;
  contentHash: string;
}

const MAX_SIGNATURE_AGE_MS = 5 * 60 * 1000; // 5-minute replay window
const MAX_NONCE_CACHE = 2000;
const seenNonces = new Map<string, number>();

// Dangerous HTML / XSS / script injection signatures
const XSS_PATTERNS: Array<{ label: string; pattern: RegExp }> = [
  { label: 'html_script_tag', pattern: /<\s*\/?\s*script\b/i },
  { label: 'html_dangerous_tag', pattern: /<\s*\/?\s*(iframe|object|embed|applet|svg|math|style|link|meta|base|form|input|textarea|button|video|audio|source)\b/i },
  { label: 'html_event_handler', pattern: /\bon(?:load|error|click|mouseover|mouseenter|focus|blur|submit|change|input|keydown|keyup|animationstart|toggle|pointerenter)\s*=/i },
  { label: 'js_protocol_uri', pattern: /(?:javascript|vbscript|livescript|mocha)\s*:/i },
  { label: 'data_html_uri', pattern: /data\s*:\s*(?:text\/html|image\/svg\+xml|application\/javascript)/i },
  { label: 'dom_sink_code', pattern: /\b(?:document\s*\.\s*(?:cookie|write|domain|location)|window\s*\.\s*(?:location|open|eval)|eval\s*\(|Function\s*\(|setTimeout\s*\(\s*['"]|innerHTML\s*=|outerHTML\s*=|srcdoc\s*=)/i },
  { label: 'raw_html_markup', pattern: /<\/?[a-z][a-z0-9]*(?:\s+[^<>]*)?>/i },
];

// SQL / NoSQL / Command / Template injection signatures
const INJECTION_PATTERNS: Array<{ label: string; pattern: RegExp }> = [
  { label: 'sqli_union_select', pattern: /\bunion\s+(?:all\s+)?select\b/i },
  { label: 'sqli_tautology', pattern: /(?:'|")\s*(?:or|and)\s*(?:'1'\s*=\s*'1'|1\s*=\s*1|true)\b/i },
  { label: 'sqli_ddl_drop', pattern: /;\s*(?:drop|truncate|alter|delete|insert|update|exec|execute)\s+(?:table|database|from|into)\b/i },
  { label: 'template_injection', pattern: /(?:\{\{[\s\S]{1,120}\}\}|\$\{[\s\S]{1,120}\}|<%[\s\S]{1,120}%>)/ },
  { label: 'prototype_pollution_token', pattern: /\b(?:__proto__|constructor\.prototype)\b/i },
  { label: 'shell_command_injection', pattern: /(?:`[^`]{2,}`|\$\([^)]{2,}\)|;\s*(?:curl|wget|bash|sh|nc|python|perl|php|rm\s+-rf)\b)/i },
];

// External URL / Phishing / Spam patterns (external links are blocked in discussion replies)
const URL_AND_SPAM_PATTERNS: Array<{ label: string; pattern: RegExp }> = [
  { label: 'external_url', pattern: /\b(?:https?:\/\/|ftp:\/\/|www\.)[^\s]{3,}/i },
  { label: 'telegram_or_shortlink', pattern: /\b(?:t\.me\/|bit\.ly\/|tinyurl\.com\/|linktr\.ee\/|rb\.gy\/|wa\.me\/)/i },
  { label: 'crypto_phishing_spam', pattern: /\b(?:free\s+bitcoin|airdrop\s+claim|seed\s+phrase|wallet\s+connect|viagra|cialis|casino\s+bonus|buy\s+followers|hacked\s+account)\b/i },
];

/**
 * Checks whether an arbitrary JSON object contains prototype-pollution keys
 * or Mongo/NoSQL operator objects (like {"$gt": ""}).
 */
export function hasUnsafeObjectKeys(value: unknown, depth = 0): boolean {
  if (depth > 8 || value === null || typeof value !== 'object') return false;
  if (Array.isArray(value)) {
    return value.some((item) => hasUnsafeObjectKeys(item, depth + 1));
  }
  const obj = value as Record<string, unknown>;
  for (const key of Object.keys(obj)) {
    if (
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype' ||
      key.startsWith('$')
    ) {
      return true;
    }
    if (hasUnsafeObjectKeys(obj[key], depth + 1)) {
      return true;
    }
  }
  return false;
}

/**
 * Strips invisible bidi/zero-width spoofing codepoints and control characters.
 */
export function sanitizePlainText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw
    .normalize('NFKC')
    // Strip ASCII control characters except newline/tab
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    // Strip zero-width & Unicode bidi Trojan Source spoofing characters
    .replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function computeContentFingerprint(parts: string[]): string {
  return crypto
    .createHash('sha256')
    .update(parts.map((p) => p.toLowerCase().trim()).join('|'))
    .digest('hex')
    .slice(0, 24);
}

function scanTextForThreats(
  text: string,
  primaryBody?: string
): {
  hardBlocks: string[];
  softFlags: string[];
  riskScore: number;
} {
  const hardBlocks: string[] = [];
  const softFlags: string[] = [];
  let riskScore = 0;

  for (const { label, pattern } of XSS_PATTERNS) {
    if (pattern.test(text)) {
      hardBlocks.push(label);
      riskScore += 50;
    }
  }

  for (const { label, pattern } of INJECTION_PATTERNS) {
    if (pattern.test(text)) {
      hardBlocks.push(label);
      riskScore += 50;
    }
  }

  for (const { label, pattern } of URL_AND_SPAM_PATTERNS) {
    if (pattern.test(text)) {
      hardBlocks.push(label);
      riskScore += 45;
    }
  }

  // Excessive repeated character spam (e.g. "aaaaaaaaaaaaaaa")
  if (/(.)\1{9,}/.test(text)) {
    softFlags.push('repeated_character_spam');
    riskScore += 30;
  }

  // Excessive shouting (all caps over 30 alpha chars in the primary message body)
  const shoutTarget = primaryBody ?? text;
  const letters = shoutTarget.replace(/[^a-zA-Z]/g, '');
  if (letters.length >= 30) {
    const upperCount = (letters.match(/[A-Z]/g) || []).length;
    if (upperCount / letters.length > 0.85) {
      softFlags.push('excessive_uppercase');
      riskScore += 20;
    }
  }

  // Email address / phone number scraping spam in public replies
  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text)) {
    softFlags.push('embedded_email_address');
    riskScore += 30;
  }

  return {
    hardBlocks,
    softFlags,
    riskScore: Math.min(100, riskScore),
  };
}

function normalizeIsoDate(raw: unknown): string {
  if (typeof raw === 'string' && raw.trim()) {
    const parsed = new Date(raw.trim());
    if (!Number.isNaN(parsed.getTime())) {
      const now = Date.now();
      // Never accept far-future backdated/spoofed timestamps (> 1 day ahead)
      if (parsed.getTime() <= now + 24 * 60 * 60 * 1000 && parsed.getFullYear() >= 2020) {
        return parsed.toISOString();
      }
    }
  }
  return new Date().toISOString();
}

function normalizeExternalId(raw: unknown, prefix: string, fingerprint: string): string {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
    if (cleaned.length >= 3) return cleaned;
  }
  return `${prefix}-${fingerprint.slice(0, 14)}`;
}

/**
 * Heavy multi-layer security check for an inbound review coming from the external discussion board.
 */
export function inspectDiscussionReview(
  payload: DiscussionReviewPayload
): SecurityCheckResult<SanitizedDiscussionReview> {
  const checkedAt = new Date().toISOString();
  const checksPassed: string[] = [];

  if (!payload || typeof payload !== 'object' || hasUnsafeObjectKeys(payload)) {
    return {
      allowed: false,
      rejectReason: 'Malformed payload or unsafe object keys detected.',
      audit: {
        verdict: 'blocked',
        riskScore: 100,
        checksPassed,
        flags: ['unsafe_object_structure'],
        checkedAt,
      },
    };
  }
  checksPassed.push('schema_structure');

  const customerName = sanitizePlainText(payload.customerName, 80);
  const city = sanitizePlainText(payload.city, 80) || 'United Kingdom';
  const comment = sanitizePlainText(payload.comment, 900);
  const deviceUsed = sanitizePlainText(payload.deviceUsed, 80) || undefined;
  const sourcePlatform = sanitizePlainText(payload.sourcePlatform, 80) || 'Discussion Board';
  const ratingNum = Number(payload.rating);

  if (customerName.length < 2) {
    return {
      allowed: false,
      rejectReason: 'Reviewer name must be at least 2 characters.',
      audit: {
        verdict: 'blocked',
        riskScore: 60,
        checksPassed,
        flags: ['invalid_author_name'],
        checkedAt,
      },
    };
  }
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return {
      allowed: false,
      rejectReason: 'Rating must be an integer between 1 and 5.',
      audit: {
        verdict: 'blocked',
        riskScore: 60,
        checksPassed,
        flags: ['invalid_rating'],
        checkedAt,
      },
    };
  }
  if (comment.length < 10) {
    return {
      allowed: false,
      rejectReason: 'Review comment must be at least 10 characters.',
      audit: {
        verdict: 'blocked',
        riskScore: 60,
        checksPassed,
        flags: ['comment_too_short'],
        checkedAt,
      },
    };
  }
  checksPassed.push('field_validation');

  const combinedText = [customerName, city, deviceUsed || '', comment, sourcePlatform].join(' ');
  const scan = scanTextForThreats(combinedText, comment);

  if (scan.hardBlocks.length > 0) {
    return {
      allowed: false,
      rejectReason: `Blocked by security filter (${scan.hardBlocks.join(', ')}).`,
      audit: {
        verdict: 'blocked',
        riskScore: Math.max(80, scan.riskScore),
        checksPassed,
        flags: [...scan.hardBlocks, ...scan.softFlags],
        checkedAt,
      },
    };
  }
  checksPassed.push('xss_and_html_shield', 'injection_shield', 'link_and_spam_shield');

  // Optional base64 image must NOT be an arbitrary remote URL (prevents tracking pixels & SSRF)
  let tvPhotoDataUrl: string | undefined;
  if (typeof payload.tvPhotoDataUrl === 'string' && payload.tvPhotoDataUrl.trim()) {
    const trimmedPhoto = payload.tvPhotoDataUrl.trim();
    if (!/^data:image\/(?:jpeg|jpg|png|webp);base64,/i.test(trimmedPhoto)) {
      return {
        allowed: false,
        rejectReason: 'External hotlinked or non-image photo URLs are blocked for security.',
        audit: {
          verdict: 'blocked',
          riskScore: 90,
          checksPassed,
          flags: ['disallowed_external_image_url'],
          checkedAt,
        },
      };
    }
    tvPhotoDataUrl = trimmedPhoto;
    checksPassed.push('image_data_uri_scheme');
  }

  const contentHash = computeContentFingerprint([customerName, city, String(ratingNum), comment]);
  const externalId = normalizeExternalId(payload.externalId, 'ext-rev', contentHash);
  const verdict = scan.softFlags.length > 0 ? 'quarantined' : 'clean';

  return {
    allowed: true,
    audit: {
      verdict,
      riskScore: scan.riskScore,
      checksPassed,
      flags: scan.softFlags,
      checkedAt,
    },
    sanitized: {
      externalId,
      customerName,
      city,
      rating: ratingNum,
      comment,
      deviceUsed,
      tvPhotoDataUrl,
      createdAt: normalizeIsoDate(payload.createdAt),
      sourcePlatform,
      contentHash,
    },
  };
}

/**
 * Heavy multi-layer security check for an inbound public reply on an existing review
 * coming from the external discussion board.
 */
export function inspectDiscussionReply(
  payload: DiscussionReplyPayload
): SecurityCheckResult<SanitizedDiscussionReply> {
  const checkedAt = new Date().toISOString();
  const checksPassed: string[] = [];

  if (!payload || typeof payload !== 'object' || hasUnsafeObjectKeys(payload)) {
    return {
      allowed: false,
      rejectReason: 'Malformed reply payload or unsafe object keys detected.',
      audit: {
        verdict: 'blocked',
        riskScore: 100,
        checksPassed,
        flags: ['unsafe_object_structure'],
        checkedAt,
      },
    };
  }
  checksPassed.push('schema_structure');

  const reviewId =
    typeof payload.reviewId === 'string' ? payload.reviewId.trim() : '';
  if (!/^[a-zA-Z0-9_-]{2,128}$/.test(reviewId)) {
    return {
      allowed: false,
      rejectReason: 'Invalid target reviewId format.',
      audit: {
        verdict: 'blocked',
        riskScore: 70,
        checksPassed,
        flags: ['invalid_review_id'],
        checkedAt,
      },
    };
  }

  const authorName = sanitizePlainText(payload.authorName, 80);
  const authorLocation = sanitizePlainText(payload.authorLocation, 80) || undefined;
  const body = sanitizePlainText(payload.body, 750);
  const sourcePlatform = sanitizePlainText(payload.sourcePlatform, 80) || 'Discussion Board';

  if (authorName.length < 2) {
    return {
      allowed: false,
      rejectReason: 'Reply author name must be at least 2 characters.',
      audit: {
        verdict: 'blocked',
        riskScore: 60,
        checksPassed,
        flags: ['invalid_author_name'],
        checkedAt,
      },
    };
  }
  if (body.length < 4) {
    return {
      allowed: false,
      rejectReason: 'Reply body must be at least 4 characters.',
      audit: {
        verdict: 'blocked',
        riskScore: 60,
        checksPassed,
        flags: ['reply_too_short'],
        checkedAt,
      },
    };
  }
  checksPassed.push('field_validation');

  const combinedText = [authorName, authorLocation || '', body, sourcePlatform].join(' ');
  const scan = scanTextForThreats(combinedText, body);

  if (scan.hardBlocks.length > 0) {
    return {
      allowed: false,
      rejectReason: `Reply blocked by security filter (${scan.hardBlocks.join(', ')}).`,
      audit: {
        verdict: 'blocked',
        riskScore: Math.max(85, scan.riskScore),
        checksPassed,
        flags: [...scan.hardBlocks, ...scan.softFlags],
        checkedAt,
      },
    };
  }
  checksPassed.push('xss_and_html_shield', 'injection_shield', 'link_and_spam_shield');

  const contentHash = computeContentFingerprint([reviewId, authorName, body]);
  const externalId = normalizeExternalId(payload.externalId, 'ext-rep', contentHash);
  const verdict = scan.softFlags.length > 0 ? 'quarantined' : 'clean';

  return {
    allowed: true,
    audit: {
      verdict,
      riskScore: scan.riskScore,
      checksPassed,
      flags: scan.softFlags,
      checkedAt,
    },
    sanitized: {
      externalId,
      reviewId,
      authorName,
      authorLocation,
      body,
      createdAt: normalizeIsoDate(payload.createdAt),
      sourcePlatform,
      contentHash,
    },
  };
}

/**
 * Generates an HMAC-SHA256 signature for cross-site discussion board payloads.
 * Signature input format: `${timestampMs}.${rawJsonBody}`
 */
export function signDiscussionPayload(
  rawBody: string,
  timestampMs: string,
  secret: string
): string {
  const digest = crypto
    .createHmac('sha256', secret)
    .update(`${timestampMs}.${rawBody}`)
    .digest('hex');
  return `sha256=${digest}`;
}

export function resetReplayNonceCache(): void {
  seenNonces.clear();
}

/**
 * Verifies HMAC-SHA256 signature, replay-attack timestamp freshness (±5 minutes),
 * and one-time replay nonce deduplication using constant-time comparison.
 */
export function verifyDiscussionWebhookSignature(params: {
  rawBody: string;
  signatureHeader: string | undefined;
  timestampHeader: string | undefined;
  nonceHeader?: string | undefined;
  secret: string;
  nowMs?: number;
}): { ok: boolean; error?: string } {
  const { rawBody, signatureHeader, timestampHeader, nonceHeader, secret } = params;
  const now = params.nowMs ?? Date.now();

  if (!secret || secret.trim().length < 16) {
    return {
      ok: false,
      error: 'Discussion bridge secret is not configured on the server.',
    };
  }

  if (!signatureHeader || !timestampHeader) {
    return {
      ok: false,
      error: 'Missing required X-Discussion-Signature or X-Discussion-Timestamp headers.',
    };
  }

  const tsNum = Number(timestampHeader.trim());
  if (!Number.isFinite(tsNum) || Math.abs(now - tsNum) > MAX_SIGNATURE_AGE_MS) {
    return {
      ok: false,
      error: 'Request timestamp expired or outside the 5-minute replay protection window.',
    };
  }

  const providedSig = signatureHeader.trim();
  const expectedSig = signDiscussionPayload(rawBody, timestampHeader.trim(), secret.trim());

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return {
      ok: false,
      error: 'Invalid HMAC-SHA256 signature.',
    };
  }

  // Prune stale replay nonces & check replay protection
  for (const [k, expiry] of seenNonces.entries()) {
    if (expiry <= now) seenNonces.delete(k);
  }
  const replayKey = nonceHeader?.trim()
    ? `nonce:${nonceHeader.trim()}`
    : `sig:${providedSig}:${timestampHeader.trim()}`;

  if (seenNonces.has(replayKey)) {
    return {
      ok: false,
      error: 'Duplicate signed request rejected by replay protection.',
    };
  }
  if (seenNonces.size >= MAX_NONCE_CACHE) {
    const oldestKey = seenNonces.keys().next().value;
    if (oldestKey) seenNonces.delete(oldestKey);
  }
  seenNonces.set(replayKey, now + MAX_SIGNATURE_AGE_MS);

  return { ok: true };
}

function isPrivateOrLocalIp(host: string): boolean {
  const cleaned = host.replace(/^\[|\]$/g, '').toLowerCase();
  if (
    cleaned === 'localhost' ||
    cleaned === '0.0.0.0' ||
    cleaned === '::1' ||
    cleaned.endsWith('.local') ||
    cleaned.endsWith('.internal') ||
    cleaned.endsWith('.localhost')
  ) {
    return true;
  }

  const ipType = net.isIP(cleaned);
  if (ipType === 4) {
    const parts = cleaned.split('.').map((p) => Number.parseInt(p, 10));
    if (parts.length !== 4) return true;
    const [a, b] = parts;
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 127) return true; // 127.0.0.0/8 loopback
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 169 && b === 254) return true; // 169.254.0.0/16 cloud metadata / link-local
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    return false;
  }

  if (ipType === 6) {
    if (
      cleaned === '::' ||
      cleaned === '::1' ||
      cleaned.startsWith('fc') ||
      cleaned.startsWith('fd') ||
      cleaned.startsWith('fe80') ||
      cleaned.startsWith('::ffff:127.') ||
      cleaned.startsWith('::ffff:10.') ||
      cleaned.startsWith('::ffff:192.168.') ||
      cleaned.startsWith('::ffff:169.254.')
    ) {
      return true;
    }
    return false;
  }

  return false;
}

/**
 * Validates outbound discussion-board feed URLs against SSRF, private IPs,
 * cloud metadata endpoints, embedded credentials, and optional host allowlists.
 */
export function validateSafeExternalFeedUrl(
  rawUrl: string,
  allowedHostsEnv?: string
): { ok: true; url: URL } | { ok: false; error: string } {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    return { ok: false, error: 'External discussion board feed URL is empty.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { ok: false, error: 'External discussion board URL is not a valid URL.' };
  }

  if (parsed.protocol !== 'https:') {
    return {
      ok: false,
      error: 'Only HTTPS URLs are permitted for external discussion board feeds.',
    };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, error: 'Credentials inside feed URLs are not permitted.' };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || isPrivateOrLocalIp(hostname)) {
    return {
      ok: false,
      error: 'Loopback, private network, and internal metadata hosts are blocked.',
    };
  }

  const allowedHosts = (allowedHostsEnv || '')
    .split(/[\s,;]+/)
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);

  if (allowedHosts.length > 0) {
    const matched = allowedHosts.some(
      (allowed) => hostname === allowed || hostname.endsWith(`.${allowed}`)
    );
    if (!matched) {
      return {
        ok: false,
        error: `Host "${hostname}" is not in the configured DISCUSSION_ALLOWED_HOSTS allowlist.`,
      };
    }
  }

  return { ok: true, url: parsed };
}
