import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  extractBuiltAssetRefs,
  inspectCompiledFrontendDir,
  resolveHealthyFrontendDir,
} from './distResolver';

test('extractBuiltAssetRefs parses /iptv-uk-1/assets script and link paths and strips query strings', () => {
  const html = `
    <html>
      <head>
        <link rel="icon" type="image/png" href="/iptv-uk-1/assets/aistudio/FavIcon_11d6a9b1.png" />
        <script type="module" crossorigin src="/iptv-uk-1/assets/index.js?v=1234abcd"></script>
        <link rel="stylesheet" crossorigin href="/iptv-uk-1/assets/index.css?v=5678ef90" />
      </head>
    </html>
  `;
  const refs = extractBuiltAssetRefs(html);
  assert.deepEqual(refs.sort(), [
    '/iptv-uk-1/assets/aistudio/FavIcon_11d6a9b1.png',
    '/iptv-uk-1/assets/index.css',
    '/iptv-uk-1/assets/index.js',
  ]);
});

test('resolveHealthyFrontendDir skips corrupted dir with missing hashed assets and selects healthy fallback', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'dist-resolver-test-'));
  try {
    const brokenDir = path.join(tmpRoot, 'dist');
    const healthyDir = path.join(tmpRoot, 'frontend-dist');

    fs.mkdirSync(path.join(brokenDir, 'assets'), { recursive: true });
    fs.writeFileSync(
      path.join(brokenDir, 'index.html'),
      '<script type="module" src="/iptv-uk-1/assets/index-MISSING.js"></script><link rel="stylesheet" href="/iptv-uk-1/assets/index-MISSING.css">'
    );
    fs.writeFileSync(path.join(brokenDir, 'assets', 'index.js'), 'console.log(1);');

    fs.mkdirSync(path.join(healthyDir, 'assets'), { recursive: true });
    fs.writeFileSync(
      path.join(healthyDir, 'index.html'),
      '<script type="module" src="/iptv-uk-1/assets/index.js?v=abc12345"></script><link rel="stylesheet" href="/iptv-uk-1/assets/index.css?v=def67890">'
    );
    fs.writeFileSync(path.join(healthyDir, 'assets', 'index.js'), 'console.log(1);');
    fs.writeFileSync(path.join(healthyDir, 'assets', 'index.css'), 'body{}');

    const brokenCheck = inspectCompiledFrontendDir(brokenDir);
    assert.equal(brokenCheck.valid, false);
    assert.deepEqual(brokenCheck.missingAssets.sort(), [
      '/iptv-uk-1/assets/index-MISSING.css',
      '/iptv-uk-1/assets/index-MISSING.js',
    ]);

    const resolved = resolveHealthyFrontendDir([brokenDir, healthyDir]);
    assert.equal(resolved.healthy, true);
    assert.equal(resolved.dir, healthyDir);
    assert.deepEqual(resolved.missingAssets, []);
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }
});
