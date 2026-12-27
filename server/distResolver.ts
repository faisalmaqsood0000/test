import fs from 'node:fs';
import path from 'node:path';

/**
 * Extracts local `/iptv-uk-1/assets/...` or `/assets/...` stylesheet and script paths
 * referenced by a built index.html, stripping any cache-busting query string or hash fragment.
 */
export function extractBuiltAssetRefs(indexHtml: string): string[] {
  const refs = new Set<string>();
  const attrRegex =
    /<(?:script|link)\b[^>]*(?:src|href)=["']((?:\/iptv-uk(?:-1)?)?\/assets\/[^"']+)["'][^>]*>/gi;
  let match: RegExpExecArray | null;
  while ((match = attrRegex.exec(indexHtml)) !== null) {
    const clean = match[1].split(/[?#]/)[0];
    if (clean) {
      refs.add(clean);
    }
  }
  return Array.from(refs);
}

/**
 * Validates that a candidate compiled frontend directory contains `index.html`
 * and every `/iptv-uk-1/assets/...` or `/assets/...` entry bundle/stylesheet referenced inside it.
 */
export function inspectCompiledFrontendDir(dir: string): {
  valid: boolean;
  indexHtmlPath: string;
  missingAssets: string[];
  referencedAssets: string[];
} {
  const indexHtmlPath = path.join(dir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    return {
      valid: false,
      indexHtmlPath,
      missingAssets: ['index.html'],
      referencedAssets: [],
    };
  }

  const html = fs.readFileSync(indexHtmlPath, 'utf-8');
  const referencedAssets = extractBuiltAssetRefs(html);
  const missingAssets: string[] = [];

  for (const assetUrl of referencedAssets) {
    const relPath = assetUrl.replace(/^\/iptv-uk(?:-1)?(?=\/)/i, '').replace(/^\/+/, '');
    const fullPath = path.join(dir, relPath);
    if (!fs.existsSync(fullPath)) {
      missingAssets.push(assetUrl);
    }
  }

  return {
    valid: missingAssets.length === 0,
    indexHtmlPath,
    missingAssets,
    referencedAssets,
  };
}

/**
 * Picks the first candidate directory whose `index.html` AND referenced `/assets/...`
 * files all exist on disk. Falls back to the first directory containing `index.html`
 * if none pass full validation, or `candidateDirs[0]` otherwise.
 */
export function resolveHealthyFrontendDir(candidateDirs: string[]): {
  dir: string;
  healthy: boolean;
  missingAssets: string[];
} {
  let firstWithIndex: { dir: string; missingAssets: string[] } | null = null;

  for (const dir of candidateDirs) {
    const report = inspectCompiledFrontendDir(dir);
    if (report.valid) {
      return { dir, healthy: true, missingAssets: [] };
    }
    if (!firstWithIndex && fs.existsSync(report.indexHtmlPath)) {
      firstWithIndex = { dir, missingAssets: report.missingAssets };
    }
  }

  if (firstWithIndex) {
    return {
      dir: firstWithIndex.dir,
      healthy: false,
      missingAssets: firstWithIndex.missingAssets,
    };
  }

  return {
    dir: candidateDirs[0] || '',
    healthy: false,
    missingAssets: ['index.html'],
  };
}
