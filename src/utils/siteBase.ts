export const SITE_BASE_PATH = '/iptv-uk-1';
export const SITE_BASE_PREFIX = '/iptv-uk-1/';
export const LEGACY_SITE_BASE_PATH = '/iptv-uk';
export const LEGACY_SITE_BASE_PREFIX = '/iptv-uk/';

export const ALL_SITE_LANGUAGES = [
  'en',
  'zh',
  'pt',
  'hu',
  'pl',
  'ar',
  'fr',
  'es',
  'de',
] as const;

export type SiteLangCode = (typeof ALL_SITE_LANGUAGES)[number];

export const NON_DEFAULT_LANG_DIRS = [
  'zh',
  'pt',
  'hu',
  'pl',
  'ar',
  'fr',
  'es',
  'de',
] as const;

const NON_DEFAULT_LANG_SET = new Set<string>(NON_DEFAULT_LANG_DIRS);
const ALL_LANG_SET = new Set<string>(ALL_SITE_LANGUAGES);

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
  '/sitemap_index.xml',
  '/sitemap-pages.xml',
  '/sitemap-languages.xml',
  '/sitemap-blogs.xml',
  '/sitemap-blogs-languages.xml',
  '/sitemap-channels.xml',
  '/sitemap-channels-zh.xml',
  '/sitemap-channels-pt.xml',
  '/sitemap-channels-hu.xml',
  '/sitemap-channels-pl.xml',
  '/sitemap-channels-ar.xml',
  '/sitemap-channels-fr.xml',
  '/sitemap-channels-es.xml',
  '/sitemap-channels-de.xml',
  '/sitemap-movies.xml',
  '/sitemap-movies-languages.xml',
  '/sitemap-series.xml',
  '/sitemap-series-languages.xml',
  '/rss.xml',
  '/reviews-feed.xml',
  '/reviews-schema.json',
  '/product-feed.json',
  '/product-feed.xml',
  '/llms.txt',
  '/llms-full.txt',
  '/ai-index.json',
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

const NON_LANG_ASSET_PREFIXES = [
  '/api/',
  '/assets/',
  '/data/',
  '/@vite',
  '/@fs',
  '/@id',
  '/@react-refresh',
  '/node_modules/',
  '/src/',
];

const STATIC_OR_FEED_EXT_REGEX =
  /\.(?:xml|json|txt|webmanifest|png|jpe?g|webp|gif|svg|ico|css|js|mjs|woff2?|ttf|map)$/i;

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

function splitOptionalLangPrefix(subpath: string): { lang: SiteLangCode | null; rest: string } {
  const normalized = subpath.startsWith('/') ? subpath : `/${subpath}`;
  const match = normalized.match(/^\/([a-z]{2})(?:\/(.*))?$/i);
  if (match) {
    const candidate = match[1].toLowerCase();
    if (ALL_LANG_SET.has(candidate)) {
      const tailRaw = match[2] ? `/${match[2]}` : '/';
      const tail = tailRaw.replace(/\/+$/, '') || '/';
      return { lang: candidate as SiteLangCode, rest: tail };
    }
  }
  return { lang: null, rest: normalized.replace(/\/+$/, '') || '/' };
}

/**
 * Extracts the active language code from a URL pathname (`/iptv-uk-1/fr/pricing` -> `'fr'`,
 * `/iptv-uk-1/pricing` -> `'en'`). Defaults to `'en'`.
 */
export function extractLangFromPath(pathname: string): SiteLangCode {
  const raw = (pathname || '/').trim() || '/';
  const [pathOnly] = raw.split(/[?#]/);

  let afterBase = pathOnly;
  if (pathOnly === SITE_BASE_PATH || pathOnly === SITE_BASE_PREFIX) {
    return 'en';
  }
  if (pathOnly.startsWith(SITE_BASE_PREFIX)) {
    afterBase = pathOnly.slice(SITE_BASE_PATH.length) || '/';
  } else {
    const siblingMatch = pathOnly.match(OTHER_IPTV_DIR_REGEX);
    if (siblingMatch) {
      afterBase = siblingMatch[1] || '/';
    }
  }

  const { lang } = splitOptionalLangPrefix(afterBase);
  if (lang && NON_DEFAULT_LANG_SET.has(lang)) {
    return lang;
  }
  return 'en';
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
 * Builds a language-directory-aware path strictly under `/iptv-uk-1/`:
 * - English (`'en'`): `/iptv-uk-1/` or `/iptv-uk-1/pricing`
 * - Non-English (`'fr'`, `'ar'`, `'es'`, `'de'`, `'zh'`, `'pt'`, `'hu'`, `'pl'`):
 *   `/iptv-uk-1/fr/` or `/iptv-uk-1/fr/pricing`
 * Assets, APIs, feeds, and external URLs are never prefixed with a language directory.
 */
export function withLangBasePath(pathOrUrl: string, lang?: string | null): string {
  const raw = (pathOrUrl || '').trim();
  if (!raw) {
    const cleanLang = (lang || 'en').toLowerCase();
    return NON_DEFAULT_LANG_SET.has(cleanLang)
      ? `${SITE_BASE_PATH}/${cleanLang}/`
      : SITE_BASE_PREFIX;
  }

  if (
    /^(?:https?:|mailto:|tel:|data:|blob:|#)/i.test(raw) ||
    raw.startsWith('//')
  ) {
    return raw;
  }

  const normalizedLang = (lang || 'en').toLowerCase();
  if (!NON_DEFAULT_LANG_SET.has(normalizedLang)) {
    return withBasePath(raw);
  }

  const basePrefixed = withBasePath(raw);
  const afterBase = basePrefixed.slice(SITE_BASE_PATH.length) || '/';

  if (
    NON_LANG_ASSET_PREFIXES.some((prefix) => afterBase.startsWith(prefix)) ||
    STATIC_OR_FEED_EXT_REGEX.test(afterBase) ||
    afterBase === '/admin' ||
    afterBase.startsWith('/admin/')
  ) {
    return basePrefixed;
  }

  const internalRoute = stripBasePath(basePrefixed);
  if (internalRoute === '/') {
    return `${SITE_BASE_PATH}/${normalizedLang}/`;
  }
  return `${SITE_BASE_PATH}/${normalizedLang}${internalRoute}`;
}

/**
 * Switches the language directory of any current pathname while preserving the exact subpage.
 */
export function switchPathLanguage(currentPathname: string, targetLang: string): string {
  const cleanInternal = stripBasePath(currentPathname);
  return withLangBasePath(cleanInternal, targetLang);
}

/**
 * Strips the leading `/iptv-uk-1` (or legacy/sibling `/iptv-uk*`) directory prefix AND optional
 * language directory (`/{lang}`) from a pathname so route matchers always work against canonical
 * internal paths (`/`, `/pricing`, `/blog/slug`, etc.).
 */
export function stripBasePath(pathname: string): string {
  const raw = (pathname || '/').trim() || '/';
  const [pathOnly] = raw.split(/[?#]/);

  let afterBase = pathOnly;
  if (
    pathOnly === SITE_BASE_PATH ||
    pathOnly === SITE_BASE_PREFIX ||
    pathOnly === LEGACY_SITE_BASE_PATH ||
    pathOnly === LEGACY_SITE_BASE_PREFIX
  ) {
    return '/';
  }
  if (pathOnly.startsWith(SITE_BASE_PREFIX)) {
    afterBase = pathOnly.slice(SITE_BASE_PATH.length) || '/';
  } else {
    const siblingMatch = pathOnly.match(OTHER_IPTV_DIR_REGEX);
    if (siblingMatch) {
      afterBase = siblingMatch[1] || '/';
    }
  }

  const { rest } = splitOptionalLangPrefix(afterBase);
  return rest || '/';
}

/**
 * Resolves a permanent 301 redirect target under `/iptv-uk-1/` for EVERY request outside `/iptv-uk-1/`
 * and normalizes canonical language directory roots inside `/iptv-uk-1/`:
 * - The main domain root (`/`) -> `/iptv-uk-1/`
 * - Bare `/iptv-uk-1` without trailing slash -> `/iptv-uk-1/`
 * - Explicit `/iptv-uk-1/en` or `/iptv-uk-1/en/*` -> canonical `/iptv-uk-1/` or `/iptv-uk-1/*`
 * - Bare `/iptv-uk-1/{lang}` (e.g. `/iptv-uk-1/fr`) -> canonical `/iptv-uk-1/fr/`
 * - Legacy `/iptv-uk/*` and ANY sibling directory (`/iptv-uk-2`, ..., `/iptv-uk-40`) -> `/iptv-uk-1/`
 * - Root `/.well-known/ai-plugin.json` -> `/iptv-uk-1/ai-index.json`
 * - Known unprefixed routes (`/pricing`, `/fr/pricing`, `/llms.txt`, etc.) -> `/iptv-uk-1/<path>`
 * - ANY other root directory or unknown path outside `/iptv-uk-1/` -> `/iptv-uk-1/`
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

  // Normalize canonical language roots inside `/iptv-uk-1/`:
  // - `/iptv-uk-1/en` or `/iptv-uk-1/en/...` -> `/iptv-uk-1/...` (avoid duplicate English URLs)
  // - `/iptv-uk-1/fr` (bare without trailing slash) -> `/iptv-uk-1/fr/`
  if (rawPath.startsWith(SITE_BASE_PREFIX)) {
    const inside = rawPath.slice(SITE_BASE_PATH.length);
    const bareLangMatch = inside.match(/^\/([a-z]{2})$/i);
    if (bareLangMatch) {
      const code = bareLangMatch[1].toLowerCase();
      if (code === 'en') {
        return `${SITE_BASE_PREFIX}${query}`;
      }
      if (NON_DEFAULT_LANG_SET.has(code)) {
        return `${SITE_BASE_PATH}/${code}/${query}`;
      }
    }
    const enSubMatch = inside.match(/^\/en(\/.*)$/i);
    if (enSubMatch) {
      const rest = enSubMatch[1] || '/';
      return rest === '/' ? `${SITE_BASE_PREFIX}${query}` : `${SITE_BASE_PATH}${rest}${query}`;
    }
    return null;
  }

  // Allowed root/internal/dev/API paths
  if (
    ROOT_ONLY_EXACT_PATHS.has(rawPath) ||
    NON_REDIRECT_PREFIXES.some((prefix) => rawPath.startsWith(prefix))
  ) {
    return null;
  }

  // Standard AI plugin discovery redirect into active directory
  if (rawPath === '/.well-known/ai-plugin.json') {
    return `${SITE_BASE_PATH}/ai-index.json${query}`;
  }

  // Legacy `/iptv-uk` and ANY sibling directory (`/iptv-uk-2`, ..., `/iptv-uk-40`, etc.)
  const siblingMatch = rawPath.match(OTHER_IPTV_DIR_REGEX);
  if (siblingMatch) {
    const rawTail = siblingMatch[1] || '';
    const normalizedTail = rawTail.replace(/\/+$/, '');
    if (!normalizedTail || normalizedTail === '/') {
      return `${SITE_BASE_PREFIX}${query}`;
    }
    const { lang, rest } = splitOptionalLangPrefix(normalizedTail);
    if (lang && NON_DEFAULT_LANG_SET.has(lang)) {
      if (rest === '/') return `${SITE_BASE_PATH}/${lang}/${query}`;
      if (isKnownAppSubpath(rest)) return `${SITE_BASE_PATH}/${lang}${rest}${query}`;
      return `${SITE_BASE_PATH}/${lang}/${query}`;
    }
    if (isKnownAppSubpath(rest)) {
      return `${SITE_BASE_PATH}${rest}${query}`;
    }
    return `${SITE_BASE_PREFIX}${query}`;
  }

  const normalized = rawPath.replace(/\/+$/, '') || '/';

  // Main domain root `/` -> `/iptv-uk-1/`
  if (normalized === '/') {
    return `${SITE_BASE_PREFIX}${query}`;
  }

  // Root-level language directory request (e.g. `/fr`, `/fr/pricing`, `/ar/channel-list`) -> `/iptv-uk-1/{lang}/...`
  const { lang: rootLang, rest: rootRest } = splitOptionalLangPrefix(normalized);
  if (rootLang) {
    if (rootLang === 'en') {
      return isKnownAppSubpath(rootRest) && rootRest !== '/'
        ? `${SITE_BASE_PATH}${rootRest}${query}`
        : `${SITE_BASE_PREFIX}${query}`;
    }
    if (rootRest === '/') {
      return `${SITE_BASE_PATH}/${rootLang}/${query}`;
    }
    if (isKnownAppSubpath(rootRest)) {
      return `${SITE_BASE_PATH}/${rootLang}${rootRest}${query}`;
    }
    return `${SITE_BASE_PATH}/${rootLang}/${query}`;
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
