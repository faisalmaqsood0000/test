import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import type { GoogleGenAI } from '@google/genai';
import {
  parseGeminiApiKeys,
  hasConfiguredGeminiKeys,
  getGeminiKeyPoolStatus,
  resetGeminiKeyPoolState,
  isRotatableGeminiError,
  executeWithKeyRotation,
} from './geminiKeyPool.ts';

describe('geminiKeyPool', () => {
  beforeEach(() => {
    resetGeminiKeyPoolState();
  });

  it('parses unlimited keys from GEMINI_API_KEYS, GEMINI_API_KEY, and GEMINI_API_KEY_N without duplicates', () => {
    const env = {
      GEMINI_API_KEYS: 'key-a, key-b;key-c\nkey-a',
      GEMINI_API_KEY: 'key-d',
      GEMINI_API_KEY_10: 'key-10',
      GEMINI_API_KEY_2: 'key-2',
      GEMINI_API_KEY_1: 'key-b', // duplicate
    };

    const parsed = parseGeminiApiKeys(env);
    assert.deepEqual(parsed, ['key-a', 'key-b', 'key-c', 'key-d', 'key-2', 'key-10']);
    assert.equal(hasConfiguredGeminiKeys(env), true);
  });

  it('auto-shifts to next key when credits/quota expire and remembers the working slot', async () => {
    const env = {
      GEMINI_API_KEYS: 'slot-one-key,slot-two-key,slot-three-key',
    };
    const seenKeys: string[] = [];

    const firstResult = await executeWithKeyRotation(
      async (client, slot) => {
        const fakeKey = (client as unknown as { apiKey: string }).apiKey;
        seenKeys.push(`${slot}:${fakeKey}`);
        if (slot === 1) {
          throw Object.assign(new Error('429 RESOURCE_EXHAUSTED: quota exceeded'), { status: 429 });
        }
        if (slot === 2) {
          throw new Error('Daily credit limit exceeded for this key');
        }
        return `ok-from-slot-${slot}`;
      },
      {
        env,
        clientFactory: (apiKey) => ({ apiKey } as unknown as GoogleGenAI),
      }
    );

    assert.equal(firstResult, 'ok-from-slot-3');
    assert.deepEqual(seenKeys, ['1:slot-one-key', '2:slot-two-key', '3:slot-three-key']);

    const status = getGeminiKeyPoolStatus(env);
    assert.equal(status.totalKeys, 3);
    assert.equal(status.exhaustedKeys, 2);
    assert.equal(status.availableKeys, 1);
    assert.equal(status.activeSlot, 3);
    // Ensure no raw keys leak into status serialization
    assert.equal(JSON.stringify(status).includes('slot-one-key'), false);

    // Next call starts directly on slot 3 without retrying exhausted keys 1 & 2
    const secondResult = await executeWithKeyRotation(
      async (_client, slot) => `direct-slot-${slot}`,
      {
        env,
        clientFactory: (apiKey) => ({ apiKey } as unknown as GoogleGenAI),
      }
    );
    assert.equal(secondResult, 'direct-slot-3');
  });

  it('does not rotate on non-quota errors and reports cleanly when all keys are exhausted', async () => {
    assert.equal(isRotatableGeminiError(new Error('Invalid JSON syntax')), false);
    assert.equal(isRotatableGeminiError(new Error('API_KEY_INVALID')), true);
    assert.equal(isRotatableGeminiError({ status: 429, message: 'Too Many Requests' }), true);

    const env = { GEMINI_API_KEYS: 'k1,k2' };

    await assert.rejects(
      () =>
        executeWithKeyRotation(
          async () => {
            throw new Error('429 RESOURCE_EXHAUSTED');
          },
          {
            env,
            clientFactory: (apiKey) => ({ apiKey } as unknown as GoogleGenAI),
          }
        ),
      /All 2 configured Gemini API key\(s\) are currently exhausted/
    );
  });
});
