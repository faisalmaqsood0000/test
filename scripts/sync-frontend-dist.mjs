import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const distDir = path.join(projectRoot, 'dist');
const mirrorDir = path.join(projectRoot, 'frontend-dist');
const distIndex = path.join(distDir, 'index.html');

if (!fs.existsSync(distIndex)) {
  console.error(`Expected compiled frontend at ${distIndex}, but it was not found.`);
  process.exit(1);
}

function shouldExclude(entryName) {
  return (
    entryName.endsWith('.zip') ||
    entryName === '.DS_Store' ||
    entryName.startsWith('Paste_') ||
    entryName.startsWith('Admin_Panel_')
  );
}

function pruneExcludedFiles(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (shouldExclude(entry.name)) {
      fs.rmSync(fullPath, { recursive: true, force: true });
      continue;
    }
    if (entry.isDirectory()) {
      pruneExcludedFiles(fullPath);
    }
  }
}

function fileHash8(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

function stripSiteBasePrefix(assetPath) {
  return assetPath.replace(/^\/iptv-uk(?:-1)?(?=\/)/i, '').replace(/^\/+/, '');
}

function stampBundleVersionParams(indexHtmlPath, rootDir) {
  let html = fs.readFileSync(indexHtmlPath, 'utf-8');
  html = html.replace(
    /(<(?:script|link)\b[^>]*?\b(?:src|href)=["'])((?:\/iptv-uk(?:-1)?)?\/assets\/index\.(?:js|css))(?:\?v=[a-f0-9]+)?(["'][^>]*>)/gi,
    (fullMatch, prefix, assetPath, suffix) => {
      const diskPath = path.join(rootDir, stripSiteBasePrefix(assetPath));
      if (!fs.existsSync(diskPath)) {
        return fullMatch;
      }
      const version = fileHash8(diskPath);
      return `${prefix}${assetPath}?v=${version}${suffix}`;
    }
  );
  fs.writeFileSync(indexHtmlPath, html, 'utf-8');
}

function copyFiltered(srcDir, destDir) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (shouldExclude(entry.name)) {
      continue;
    }
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyFiltered(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function verifyBuiltFrontend(rootDir, label) {
  const indexPath = path.join(rootDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(`[${label}] Missing index.html at ${indexPath}`);
  }
  const html = fs.readFileSync(indexPath, 'utf-8');
  const assetRegex = /<(?:script|link)\b[^>]*?\b(?:src|href)=["']((?:\/iptv-uk(?:-1)?)?\/assets\/[^"']+)["'][^>]*>/gi;
  const referenced = new Set();
  let match;
  while ((match = assetRegex.exec(html)) !== null) {
    referenced.add(match[1].split(/[?#]/)[0]);
  }

  if (!referenced.has('/iptv-uk-1/assets/index.js') || !referenced.has('/iptv-uk-1/assets/index.css')) {
    throw new Error(
      `[${label}] index.html must reference /iptv-uk-1/assets/index.js and /iptv-uk-1/assets/index.css (found: ${Array.from(referenced).join(', ')})`
    );
  }

  for (const assetUrl of referenced) {
    const diskPath = path.join(rootDir, stripSiteBasePrefix(assetUrl));
    if (!fs.existsSync(diskPath)) {
      throw new Error(`[${label}] index.html references missing asset: ${assetUrl}`);
    }
  }

  // Ensure no stale hashed index-*.js / index-*.css files remain in assets/
  const assetsDir = path.join(rootDir, 'assets');
  const staleFiles = fs
    .readdirSync(assetsDir)
    .filter((name) => /^index-[A-Za-z0-9_-]+\.(js|css)$/.test(name));
  if (staleFiles.length > 0) {
    throw new Error(`[${label}] Stale hashed bundle files found in assets/: ${staleFiles.join(', ')}`);
  }
}

// 1. Prune non-runtime files from dist/ and stamp content-hash version query params on index.js & index.css
pruneExcludedFiles(distDir);
stampBundleVersionParams(distIndex, distDir);

// 2. Replace frontend-dist/ cleanly from dist/
fs.rmSync(mirrorDir, { recursive: true, force: true });
copyFiltered(distDir, mirrorDir);

// 3. Verify integrity of BOTH dist/ and frontend-dist/
verifyBuiltFrontend(distDir, 'dist');
verifyBuiltFrontend(mirrorDir, 'frontend-dist');

const distHtml = fs.readFileSync(distIndex, 'utf-8');
const mirrorHtml = fs.readFileSync(path.join(mirrorDir, 'index.html'), 'utf-8');
if (distHtml !== mirrorHtml) {
  throw new Error('dist/index.html and frontend-dist/index.html do not match after sync.');
}

console.log(`Synced and verified compiled frontend from ${distDir} -> ${mirrorDir}`);
