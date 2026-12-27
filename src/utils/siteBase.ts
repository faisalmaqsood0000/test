export const SITE_BASE_PATH = '/iptv-uk-1';
export const SITE_BASE_PREFIX = '/iptv-uk-1/';
export const LEGACY_SITE_BASE_PATH = '/iptv-uk';
export const LEGACY_SITE_BASE_PREFIX = '/iptv-uk/';

const LEGACY_ROOT_EXACT_ROUTES = new Set([
  '/',
  '/pricing',
  '/channel-list',
  '/channels',
  '/movies',
  '/series',
  '/reviews',
  '/community-reviews',
  '/devices',
  '/iptv-guide',
  '/guide',
  '/blog',
  '/free-iptv-trial-uk',
  '/free-trial',
  '/trial',
  '/iptv-subscription-12-months-english-premier-league',
  '/subscription-epl-iptv',
  '/faq',
  '/contact',
  '/admin',
  '/sitemap.xml',
  '/sitemap-pages.xml',
  '/sitemap-blogs.xml',
  '/sitemap-channels.xml',
  '/sitemap-movies.xml',
  '/sitemap-series.xml',
  '/rss.xml',
  '/reviews-feed.xml',
  '/reviews-schema.json',
  '/product-feed.json',
  '/product-feed.xml',
  '/site.webmanifest',
]);

const NON_REDIRECT_PREFIXES = [
  '/iptv-uk-1/',
  '/api/',
  '/@vite',
  '/@fs',
  '/@id',
  '/@react-refresh',
  '/node_modules/',
  '/src/',
];

// Keep only /robots.txt at domain root (blocking root & all non-active directories while allowing /iptv-uk-1/)
// and /favicon.ico for browser icon fallback. Zero site content is ever served at root or any other directory.
const ROOT_ONLY_EXACT_PATHS = new Set(['/robots.txt', '/favicon.ico']);

// Matches any legacy or numbered sibling directory like /iptv-uk, /iptv-uk-2, /iptv-uk-3, /iptv-uk-20, /iptv-uk-40, etc.
const OTHER_IPTV_DIR_REGEX = /^\/iptv-uk(?:-[^/]+)?(\/.*)?$/i;

function isKnownAppSubpath(subpath: string): boolean {
  const normalized = subpath.replace(/\/+$/, '') || '/';
  return (
    LEGACY_ROOT_EXACT_ROUTES.has(normalized) ||
    normalized.startsWith('/blog/') ||
    normalized.startsWith('/channel-list/') ||
    normalized.startsWith('/movies/') ||
    normalized.startsWith('/series/')
  );
}

/**
 * Prefixes an app-internal route or public asset path with `/iptv-uk-1`.
 * Automatically upgrades any legacy `/iptv-uk/...` or sibling `/iptv-uk-N/...` path to `/iptv-uk-1/...`.
 * Idempotent for URLs that already start with `/iptv-uk-1`, external URLs, data URIs, and hash links.
 */
export function withBasePath(pathOrUrl: string): string {
  const raw = (pathOrUrl || '').trim();
  if (!raw) return SITE_BASE_PREFIX;

  if (
    /^(?:https?:|mailto:|tel:|data:|blob:|#)/i.test(raw) ||
    raw.startsWith('//')
  ) {
    return raw;
  }

  // Normalize legacy dev-only `/src/assets/images/...` paths to public `/assets/images/...`
  let normalized = raw.startsWith('/src/assets/images/')
    ? `/assets/images/${raw.slice('/src/assets/images/'.length)}`
    : raw;

  if (!normalized.startsWith('/')) {
    normalized = `/${normalized}`;
  }

  if (normalized === SITE_BASE_PATH || normalized.startsWith(SITE_BASE_PREFIX)) {
    return normalized === SITE_BASE_PATH ? SITE_BASE_PREFIX : normalized;
  }

  // Upgrade any legacy `/iptv-uk` or sibling `/iptv-uk-2`, `/iptv-uk-20`, etc. prefix to `/iptv-uk-1`
  const siblingMatch = normalized.match(OTHER_IPTV_DIR_REGEX);
  if (siblingMatch) {
    const tail = siblingMatch[1] || '/';
    return tail === '/' ? SITE_BASE_PREFIX : `${SITE_BASE_PATH}${tail}`;
  }

  if (normalized === '/') {
    return SITE_BASE_PREFIX;
  }

  return `${SITE_BASE_PATH}${normalized}`;
}

/**
 * Strips the leading `/iptv-uk-1` (or legacy/sibling `/iptv-uk*`) directory prefix from a pathname
 * so route matchers always work against canonical internal paths (`/`, `/pricing`, `/blog/slug`, etc.).
 */
export function stripBasePath(pathname: string): string {
  const raw = (pathname || '/').trim() || '/';
  const [pathOnly] = raw.split(/[?#]/);

  if (
    pathOnly === SITE_BASE_PATH ||
    pathOnly === SITE_BASE_PREFIX ||
    pathOnly === LEGACY_SITE_BASE_PATH ||
    pathOnly === LEGACY_SITE_BASE_PREFIX
  ) {
    return '/';
  }
  if (pathOnly.startsWith(SITE_BASE_PREFIX)) {
    const rest = pathOnly.slice(SITE_BASE_PATH.length).replace(/\/+$/, '');
    return rest || '/';
  }
  const siblingMatch = pathOnly.match(OTHER_IPTV_DIR_REGEX);
  if (siblingMatch) {
    const rest = (siblingMatch[1] || '').replace(/\/+$/, '');
    return rest || '/';
  }
  const clean = pathOnly.replace(/\/+$/, '');
  return clean || '/';
}

/**
 * Resolves a permanent 301 redirect target under `/iptv-uk-1/` for EVERY request outside `/iptv-uk-1/`:
 * - The main domain root (`/`) -> `/iptv-uk-1/`
 * - Bare `/iptv-uk-1` without trailing slash -> `/iptv-uk-1/`
 * - Legacy `/iptv-uk/*` and ANY sibling directory (`/iptv-uk-2`, `/iptv-uk-3`, `/iptv-uk-4`, `/iptv-uk-5`,
 *   `/iptv-uk-20`, `/iptv-uk-30`, `/iptv-uk-40`, etc.) -> `/iptv-uk-1/` (preserving valid subpaths)
 * - Known unprefixed routes (`/pricing`, `/blog/...`, `/sitemap.xml`, etc.) -> `/iptv-uk-1/<path>`
 * - ANY other root directory or unknown path outside `/iptv-uk-1/` -> `/iptv-uk-1/`
 * Returns `null` ONLY when the request is already inside `/iptv-uk-1/` or is `/robots.txt`, `/favicon.ico`, `/api/*`, or dev internals.
 */
export function resolveRootRedirectTarget(
  pathname: string,
  search = ''
): string | null {
  const rawPath = (pathname || '/').trim() || '/';
  const query = search && !search.startsWith('?') ? `?${search}` : search;

  // Bare `/iptv-uk-1` without trailing slash -> canonical `/iptv-uk-1/`
  if (rawPath === SITE_BASE_PATH) {
    return `${SITE_BASE_PREFIX}${query}`;
  }

  // Already inside `/iptv-uk-1/` or an allowed root/internal/dev/API path
  if (
    ROOT_ONLY_EXACT_PATHS.has(rawPath) ||
    NON_REDIRECT_PREFIXES.some((prefix) => rawPath.startsWith(prefix))
  ) {
    return null;
  }

  // Legacy `/iptv-uk` and ANY sibling directory (`/iptv-uk-2`, `/iptv-uk-3`, ..., `/iptv-uk-20`, `/iptv-uk-40`, etc.)
  const siblingMatch = rawPath.match(OTHER_IPTV_DIR_REGEX);
  if (siblingMatch) {
    const rawTail = siblingMatch[1] || '';
    const normalizedTail = rawTail.replace(/\/+$/, '');
    if (!normalizedTail || normalizedTail === '/') {
      return `${SITE_BASE_PREFIX}${query}`;
    }
    if (isKnownAppSubpath(normalizedTail)) {
      return `${SITE_BASE_PATH}${normalizedTail}${query}`;
    }
    return `${SITE_BASE_PREFIX}${query}`;
  }

  const normalized = rawPath.replace(/\/+$/, '') || '/';

  // Main domain root `/` -> `/iptv-uk-1/`
  if (normalized === '/') {
    return `${SITE_BASE_PREFIX}${query}`;
  }

  // Known unprefixed root site routes & feeds -> `/iptv-uk-1<path>`
  if (isKnownAppSubpath(normalized)) {
    return `${SITE_BASE_PATH}${normalized}${query}`;
  }

  // Catch-all: EVERY other root directory or path outside `/iptv-uk-1/` redirects 301 to `/iptv-uk-1/`
  return `${SITE_BASE_PREFIX}${query}`;
}

/**
 * Resolves whether a URL is already inside the `/iptv-uk-1` base directory.
 */
export function isInsideSiteBase(pathname: string): boolean {
  return pathname === SITE_BASE_PATH || pathname.startsWith(SITE_BASE_PREFIX);
}
