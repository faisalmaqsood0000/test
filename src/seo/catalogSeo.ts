import { CATALOG_STATS } from '../data/catalogStats';
import { CONTACT_INFO } from '../data/pricing';
import { getGlobalStrings } from '../i18n/globalStrings';
import { getLocalizedPagesAndSeo } from '../i18n/localizedPagesAndSeo';
import { buildLocalizedCountryIptvCopy } from '../i18n/countryIptvSeo';
import { LANGUAGES } from '../i18n/translations';
import { BlogPost } from '../types/blog';
import { CustomerReview } from '../types/review';
import {
  ALL_SITE_LANGUAGES,
  extractLangFromPath,
  NON_DEFAULT_LANG_DIRS,
  SITE_BASE_PATH,
  SiteLangCode,
  stripBasePath,
  withBasePath,
  withLangBasePath,
} from '../utils/siteBase';

export interface CatalogCountrySummary {
  code: string;
  name: string;
  flag: string;
  region: string;
  counts: {
    live: number;
    movies: number;
    series: number;
    total: number;
  };
  categories: string[];
}

export interface CatalogCategorySummary {
  name: string;
  count: number;
}

export interface CatalogLiveChannel {
  id: string;
  name: string;
  countryCode: string;
  category: string;
  format: string;
  network?: string;
}

export interface CatalogMovieItem {
  id: string;
  title: string;
  countryCode: string;
  category: string;
  format: string;
  year: string;
  rating?: string;
  country: string;
}

export interface CatalogSeriesItem {
  id: string;
  title: string;
  countryCode: string;
  category: string;
  genre: string;
  releaseDate: string;
  seasons?: string;
  country: string;
}

export interface CatalogManifestData {
  totals: {
    countries: number;
    liveChannels: number;
    movies: number;
    series: number;
    totalItems: number;
    categories: number;
  };
  regions: string[];
  categories: CatalogCategorySummary[];
  countries: CatalogCountrySummary[];
}

export type ParsedCatalogRoute =
  | { kind: 'country'; slug: string }
  | { kind: 'category'; slug: string }
  | { kind: 'movies-hub' }
  | { kind: 'movies-genre'; slug: string }
  | { kind: 'movie-detail'; slug: string }
  | { kind: 'series-hub' }
  | { kind: 'series-genre'; slug: string }
  | { kind: 'series-detail'; slug: string };

export interface CatalogSeoContext {
  manifest?: CatalogManifestData | null;
  country?: CatalogCountrySummary | null;
  countryChannels?: CatalogLiveChannel[];
  countryMovies?: CatalogMovieItem[];
  countrySeries?: CatalogSeriesItem[];
  categoryName?: string | null;
  categoryTotalCount?: number;
  categoryChannels?: CatalogLiveChannel[];
  movies?: CatalogMovieItem[];
  series?: CatalogSeriesItem[];
  movie?: CatalogMovieItem | null;
  seriesItem?: CatalogSeriesItem | null;
  genreName?: string | null;
}

export function slugifyCatalogName(input: string): string {
  return String(input || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

export function buildCountrySlug(
  country: { code: string; name: string },
  allCountries?: Array<{ code: string; name: string }>
): string {
  const base = slugifyCatalogName(country.name) || slugifyCatalogName(country.code) || 'country';
  let slug = base;
  if (allCountries) {
    const duplicate = allCountries.some(
      (c) => c.code !== country.code && slugifyCatalogName(c.name) === base
    );
    if (duplicate) {
      slug = `${base}-${slugifyCatalogName(country.code)}`;
    }
  }
  return slug.endsWith('-iptv') ? slug : `${slug}-iptv`;
}

export function stripCountryIptvSuffix(slug: string): string {
  return String(slug || '')
    .trim()
    .toLowerCase()
    .replace(/-iptv$/i, '');
}

export function buildCategorySlug(categoryName: string): string {
  return slugifyCatalogName(categoryName) || 'general';
}

export function buildMovieSlug(
  movie: { id: string; title: string; year?: string },
  allMovies?: Array<{ id: string; title: string; year?: string }>
): string {
  const base = slugifyCatalogName(movie.year ? `${movie.title}-${movie.year}` : movie.title);
  if (allMovies) {
    const duplicate = allMovies.some(
      (m) =>
        m.id !== movie.id &&
        slugifyCatalogName(m.year ? `${m.title}-${m.year}` : m.title) === base
    );
    if (duplicate) {
      return `${base}-${slugifyCatalogName(movie.id)}`;
    }
  }
  return base || slugifyCatalogName(movie.id);
}

export function buildSeriesSlug(
  seriesItem: { id: string; title: string },
  allSeries?: Array<{ id: string; title: string }>
): string {
  const base = slugifyCatalogName(seriesItem.title);
  if (allSeries) {
    const duplicate = allSeries.some(
      (s) => s.id !== seriesItem.id && slugifyCatalogName(s.title) === base
    );
    if (duplicate) {
      return `${base}-${slugifyCatalogName(seriesItem.id)}`;
    }
  }
  return base || slugifyCatalogName(seriesItem.id);
}

export function parseCatalogPath(pathname: string): ParsedCatalogRoute | null {
  const clean = stripBasePath(pathname);

  if (clean.startsWith('/channel-list/country/')) {
    const slug = decodeURIComponent(clean.slice('/channel-list/country/'.length))
      .replace(/\/+$/, '')
      .trim();
    return slug && !slug.includes('/') ? { kind: 'country', slug } : null;
  }

  if (clean.startsWith('/channel-list/category/')) {
    const slug = decodeURIComponent(clean.slice('/channel-list/category/'.length))
      .replace(/\/+$/, '')
      .trim();
    return slug && !slug.includes('/') ? { kind: 'category', slug } : null;
  }

  if (clean === '/movies') {
    return { kind: 'movies-hub' };
  }

  if (clean.startsWith('/movies/title/')) {
    const slug = decodeURIComponent(clean.slice('/movies/title/'.length))
      .replace(/\/+$/, '')
      .trim();
    return slug && !slug.includes('/') ? { kind: 'movie-detail', slug } : null;
  }

  if (clean.startsWith('/movies/')) {
    const slug = decodeURIComponent(clean.slice('/movies/'.length))
      .replace(/\/+$/, '')
      .trim();
    return slug && !slug.includes('/') ? { kind: 'movies-genre', slug } : null;
  }

  if (clean === '/series') {
    return { kind: 'series-hub' };
  }

  if (clean.startsWith('/series/title/')) {
    const slug = decodeURIComponent(clean.slice('/series/title/'.length))
      .replace(/\/+$/, '')
      .trim();
    return slug && !slug.includes('/') ? { kind: 'series-detail', slug } : null;
  }

  if (clean.startsWith('/series/')) {
    const slug = decodeURIComponent(clean.slice('/series/'.length))
      .replace(/\/+$/, '')
      .trim();
    return slug && !slug.includes('/') ? { kind: 'series-genre', slug } : null;
  }

  return null;
}

function escapeXml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtml(value?: string | null): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeOriginSafe(rawOrigin?: string | null): string {
  const value = (rawOrigin || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\/[^/\s]+$/i.test(value)) {
    return value;
  }
  return 'https://royalbritishiptv.com';
}

function getSiteRoot(originInput?: string | null): string {
  return `${normalizeOriginSafe(originInput)}${SITE_BASE_PATH}`;
}

function toAbsImage(originInput: string | null | undefined, pathOrUrl: string): string {
  const origin = normalizeOriginSafe(originInput);
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith('/src/assets/images/')
    ? `/assets/images/${pathOrUrl.slice('/src/assets/images/'.length)}`
    : pathOrUrl;
  return `${origin}${withBasePath(normalized)}`;
}

const SITEMAP_HREFLANG_MAP: Record<SiteLangCode, string> = {
  en: 'en-GB',
  zh: 'zh-CN',
  pt: 'pt-PT',
  hu: 'hu-HU',
  pl: 'pl-PL',
  ar: 'ar',
  fr: 'fr-FR',
  es: 'es-ES',
  de: 'de-DE',
};

function buildSitemapHreflangLinks(
  originInput: string | null | undefined,
  internalPath: string
): Array<{ hreflang: string; href: string }> {
  const origin = normalizeOriginSafe(originInput);
  const items = ALL_SITE_LANGUAGES.map((code) => ({
    hreflang: SITEMAP_HREFLANG_MAP[code],
    href: `${origin}${withLangBasePath(internalPath, code)}`,
  }));
  items.push({
    hreflang: 'x-default',
    href: `${origin}${withLangBasePath(internalPath, 'en')}`,
  });
  return items;
}

function buildUrlSetXml(
  entries: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    images?: Array<{ url: string; title: string; caption?: string }>;
    alternates?: Array<{ hreflang: string; href: string }>;
  }>
): string {
  const seen = new Set<string>();
  const urlNodes: string[] = [];
  let hasAlternates = false;

  for (const entry of entries) {
    if (seen.has(entry.loc)) continue;
    seen.add(entry.loc);

    if (entry.alternates && entry.alternates.length > 0) {
      hasAlternates = true;
    }

    const alts = (entry.alternates || [])
      .map(
        (alt) =>
          `\n    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
      )
      .join('');

    const imgs = (entry.images || [])
      .map(
        (img) => `
    <image:image>
      <image:loc>${escapeXml(img.url)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>${
          img.caption ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>` : ''
        }
    </image:image>`
      )
      .join('');

    urlNodes.push(`  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${escapeXml(entry.changefreq)}</changefreq>
    <priority>${escapeXml(entry.priority)}</priority>${alts}${imgs}
  </url>`);
  }

  const xhtmlNs = hasAlternates ? '\n        xmlns:xhtml="http://www.w3.org/1999/xhtml"' : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"${xhtmlNs}>
${urlNodes.join('\n')}
</urlset>
`;
}

/**
 * Returns every child sitemap filename under `/iptv-uk-1/` linked from the master `/iptv-uk-1/sitemap.xml` index.
 * Covers English + all 8 translated language directories across core pages, blogs, all 232 `-iptv` countries,
 * 16 channel categories, movies, and series with zero duplicate URLs.
 */
export function getAllChildSitemapPaths(): string[] {
  return [
    '/sitemap-pages.xml',
    '/sitemap-languages.xml',
    '/sitemap-blogs.xml',
    '/sitemap-blogs-languages.xml',
    '/sitemap-channels.xml',
    ...NON_DEFAULT_LANG_DIRS.map((lang) => `/sitemap-channels-${lang}.xml`),
    '/sitemap-movies.xml',
    '/sitemap-movies-languages.xml',
    '/sitemap-series.xml',
    '/sitemap-series-languages.xml',
  ];
}

/**
 * Modular Master Sitemap Index following Google Search Central guidelines.
 * Links all 17 child sitemaps (English + all 8 translated language directories across core pages,
 * all 232 `-iptv` country pages, 16 categories, blogs, movies, and series) with zero duplicate URLs.
 */
export function generateSitemapIndexXml(
  originInput?: string | null,
  lastmod?: string
): string {
  const siteRoot = getSiteRoot(originInput);
  const dateStr = (lastmod || new Date().toISOString().slice(0, 10)).slice(0, 10);
  const childSitemaps = getAllChildSitemapPaths().map((p) => `${siteRoot}${p}`);

  const nodes = childSitemaps
    .map(
      (loc) => `  <sitemap>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(dateStr)}</lastmod>
  </sitemap>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${nodes}
</sitemapindex>
`;
}

const CORE_MULTILINGUAL_ROUTES: Array<{
  path: string;
  changefreq: string;
  priority: string;
  dateSource?: 'blog' | 'review' | 'today';
}> = [
  { path: '/', changefreq: 'daily', priority: '1.0', dateSource: 'blog' },
  { path: '/reviews', changefreq: 'daily', priority: '0.95', dateSource: 'review' },
  { path: '/community-reviews', changefreq: 'daily', priority: '0.85', dateSource: 'review' },
  { path: '/free-iptv-trial-uk', changefreq: 'weekly', priority: '0.95' },
  { path: '/pricing', changefreq: 'weekly', priority: '0.9' },
  { path: '/channel-list', changefreq: 'weekly', priority: '0.95' },
  { path: '/devices', changefreq: 'monthly', priority: '0.8' },
  { path: '/iptv-guide', changefreq: 'monthly', priority: '0.8' },
  { path: '/blog', changefreq: 'daily', priority: '0.9', dateSource: 'blog' },
  { path: '/iptv-subscription-12-months-english-premier-league', changefreq: 'weekly', priority: '0.95' },
  { path: '/subscription-epl-iptv', changefreq: 'weekly', priority: '0.95' },
  { path: '/faq', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
];

export function generatePagesSitemapXml(
  originInput: string | null | undefined,
  posts: BlogPost[] = [],
  approvedReviews: CustomerReview[] = []
): string {
  const siteRoot = getSiteRoot(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const latestBlogDate = posts[0]?.publishedAt
    ? new Date(posts[0].publishedAt).toISOString().slice(0, 10)
    : today;
  const latestReviewDate = approvedReviews[0]?.createdAt
    ? new Date(approvedReviews[0].createdAt).toISOString().slice(0, 10)
    : today;

  const reviewImages = approvedReviews.slice(0, 30).map((r) => ({
    url: toAbsImage(originInput, r.tvPhotoUrl),
    title: `${r.customerName} (${r.city}, UK) — ${r.rating}/5 Royal British IPTV TV Review`,
  }));

  return buildUrlSetXml([
    {
      loc: `${siteRoot}/`,
      lastmod: latestBlogDate,
      changefreq: 'daily',
      priority: '1.0',
      alternates: buildSitemapHreflangLinks(originInput, '/'),
      images: [
        { url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Royal British IPTV UK Brand Icon' },
        { url: `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`, title: 'Royal British IPTV UK Main Logo' },
      ],
    },
    {
      loc: `${siteRoot}/reviews`,
      lastmod: latestReviewDate,
      changefreq: 'daily',
      priority: '0.95',
      alternates: buildSitemapHreflangLinks(originInput, '/reviews'),
      images:
        reviewImages.length > 0
          ? reviewImages
          : [{ url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Royal British IPTV UK Customer Reviews' }],
    },
    {
      loc: `${siteRoot}/community-reviews`,
      lastmod: latestReviewDate,
      changefreq: 'daily',
      priority: '0.85',
      alternates: buildSitemapHreflangLinks(originInput, '/community-reviews'),
    },
    {
      loc: `${siteRoot}/free-iptv-trial-uk`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      alternates: buildSitemapHreflangLinks(originInput, '/free-iptv-trial-uk'),
      images: [
        { url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Free IPTV Trial UK 6-Hour 4K Sports Test Pass' },
      ],
    },
    {
      loc: `${siteRoot}/pricing`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
      alternates: buildSitemapHreflangLinks(originInput, '/pricing'),
    },
    {
      loc: `${siteRoot}/channel-list`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      alternates: buildSitemapHreflangLinks(originInput, '/channel-list'),
      images: [
        {
          url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
          title: `${CATALOG_STATS.formatted.liveChannels} UK & Global IPTV Channel Directory`,
        },
      ],
    },
    {
      loc: `${siteRoot}/devices`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
      alternates: buildSitemapHreflangLinks(originInput, '/devices'),
    },
    {
      loc: `${siteRoot}/iptv-guide`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
      alternates: buildSitemapHreflangLinks(originInput, '/iptv-guide'),
    },
    {
      loc: `${siteRoot}/blog`,
      lastmod: latestBlogDate,
      changefreq: 'daily',
      priority: '0.9',
      alternates: buildSitemapHreflangLinks(originInput, '/blog'),
      images: posts[0]?.imageUrl
        ? [{ url: toAbsImage(originInput, posts[0].imageUrl), title: posts[0].title }]
        : [{ url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Royal British IPTV UK Editorial Blog' }],
    },
    {
      loc: `${siteRoot}/iptv-subscription-12-months-english-premier-league`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      alternates: buildSitemapHreflangLinks(
        originInput,
        '/iptv-subscription-12-months-english-premier-league'
      ),
    },
    {
      loc: `${siteRoot}/subscription-epl-iptv`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      alternates: buildSitemapHreflangLinks(originInput, '/subscription-epl-iptv'),
    },
    {
      loc: `${siteRoot}/faq`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.7',
      alternates: buildSitemapHreflangLinks(originInput, '/faq'),
    },
    {
      loc: `${siteRoot}/contact`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.7',
      alternates: buildSitemapHreflangLinks(originInput, '/contact'),
    },
  ]);
}

/**
 * Generates sitemap-languages.xml containing every non-default language directory
 * (/iptv-uk-1/zh/, /pt/, /hu/, /pl/, /ar/, /fr/, /es/, /de/) across all 13 core pages
 * with full reciprocal xhtml:link hreflang annotations and zero overlap with sitemap-pages.xml.
 */
export function generateLanguagesSitemapXml(
  originInput: string | null | undefined,
  posts: BlogPost[] = [],
  approvedReviews: CustomerReview[] = []
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const latestBlogDate = posts[0]?.publishedAt
    ? new Date(posts[0].publishedAt).toISOString().slice(0, 10)
    : today;
  const latestReviewDate = approvedReviews[0]?.createdAt
    ? new Date(approvedReviews[0].createdAt).toISOString().slice(0, 10)
    : today;

  const entries: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    alternates: Array<{ hreflang: string; href: string }>;
  }> = [];

  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const route of CORE_MULTILINGUAL_ROUTES) {
      const lastmod =
        route.dateSource === 'blog'
          ? latestBlogDate
          : route.dateSource === 'review'
          ? latestReviewDate
          : today;
      entries.push({
        loc: `${origin}${withLangBasePath(route.path, lang)}`,
        lastmod,
        changefreq: route.changefreq,
        priority: route.path === '/' ? '0.95' : route.priority,
        alternates: buildSitemapHreflangLinks(originInput, route.path),
      });
    }
  }

  return buildUrlSetXml(entries);
}

export function generateBlogsSitemapXml(
  originInput: string | null | undefined,
  posts: BlogPost[] = []
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);

  return buildUrlSetXml(
    posts.map((post) => {
      const internalPath = `/blog/${encodeURIComponent(post.slug)}`;
      const lastmod = (() => {
        try {
          return new Date(post.publishedAt).toISOString().slice(0, 10);
        } catch {
          return today;
        }
      })();
      return {
        loc: `${origin}${withLangBasePath(internalPath, 'en')}`,
        lastmod,
        changefreq: 'weekly',
        priority: '0.85',
        alternates: buildSitemapHreflangLinks(originInput, internalPath),
        images: post.imageUrl
          ? [
              {
                url: toAbsImage(originInput, post.imageUrl),
                title: post.title,
                caption: post.imageAlt || post.title,
              },
            ]
          : undefined,
      };
    })
  );
}

/**
 * Generates sitemap-blogs-languages.xml covering all 8 translated language directories
 * for every published blog article with reciprocal hreflang links.
 */
export function generateBlogsLanguagesSitemapXml(
  originInput: string | null | undefined,
  posts: BlogPost[] = []
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const entries: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    alternates: Array<{ hreflang: string; href: string }>;
  }> = [];

  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const post of posts) {
      const internalPath = `/blog/${encodeURIComponent(post.slug)}`;
      const lastmod = (() => {
        try {
          return new Date(post.publishedAt).toISOString().slice(0, 10);
        } catch {
          return today;
        }
      })();
      entries.push({
        loc: `${origin}${withLangBasePath(internalPath, lang)}`,
        lastmod,
        changefreq: 'weekly',
        priority: '0.8',
        alternates: buildSitemapHreflangLinks(originInput, internalPath),
      });
    }
  }

  return buildUrlSetXml(entries);
}

/**
 * Generates sitemap-channels.xml (when lang='en') or sitemap-channels-{lang}.xml (for each translated language)
 * containing all 232 unique `-iptv` country channel directory pages and all 16 unique category hub pages
 * with full reciprocal xhtml:link hreflang across all 9 languages + x-default.
 */
export function generateChannelsSitemapXml(
  originInput: string | null | undefined,
  manifest: CatalogManifestData,
  lang: SiteLangCode = 'en'
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const entries: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    alternates: Array<{ hreflang: string; href: string }>;
  }> = [];

  for (const country of manifest.countries) {
    const slug = buildCountrySlug(country, manifest.countries);
    const internalPath = `/channel-list/country/${encodeURIComponent(slug)}`;
    const priority =
      country.code === 'UK'
        ? '0.95'
        : country.counts.live >= 300
        ? '0.85'
        : country.counts.live >= 50
        ? '0.75'
        : '0.65';
    entries.push({
      loc: `${origin}${withLangBasePath(internalPath, lang)}`,
      lastmod: today,
      changefreq: 'weekly',
      priority,
      alternates: buildSitemapHreflangLinks(originInput, internalPath),
    });
  }

  for (const category of manifest.categories) {
    const slug = buildCategorySlug(category.name);
    const internalPath = `/channel-list/category/${encodeURIComponent(slug)}`;
    entries.push({
      loc: `${origin}${withLangBasePath(internalPath, lang)}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: category.name === 'Sports' ? '0.9' : '0.8',
      alternates: buildSitemapHreflangLinks(originInput, internalPath),
    });
  }

  return buildUrlSetXml(entries);
}

function collectMovieInternalRoutes(movies: CatalogMovieItem[]): Array<{
  path: string;
  changefreq: string;
  priority: string;
}> {
  const routes: Array<{ path: string; changefreq: string; priority: string }> = [
    { path: '/movies', changefreq: 'weekly', priority: '0.9' },
  ];

  const genreSlugs = new Set<string>();
  for (const movie of movies) {
    const gSlug = buildCategorySlug(movie.category);
    if (!genreSlugs.has(gSlug)) {
      genreSlugs.add(gSlug);
      routes.push({
        path: `/movies/${encodeURIComponent(gSlug)}`,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  for (const movie of movies) {
    const mSlug = buildMovieSlug(movie, movies);
    routes.push({
      path: `/movies/title/${encodeURIComponent(mSlug)}`,
      changefreq: 'monthly',
      priority: '0.75',
    });
  }

  return routes;
}

/**
 * Generates sitemap-movies.xml containing the /movies hub, unique movie genre hubs,
 * and every individual movie title page with reciprocal hreflang annotations.
 */
export function generateMoviesSitemapXml(
  originInput: string | null | undefined,
  movies: CatalogMovieItem[]
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const routes = collectMovieInternalRoutes(movies);

  return buildUrlSetXml(
    routes.map((r) => ({
      loc: `${origin}${withLangBasePath(r.path, 'en')}`,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
      alternates: buildSitemapHreflangLinks(originInput, r.path),
    }))
  );
}

/**
 * Generates sitemap-movies-languages.xml containing all 8 translated language directories
 * for the movies hub, movie genre hubs, and every individual movie title page.
 */
export function generateMoviesLanguagesSitemapXml(
  originInput: string | null | undefined,
  movies: CatalogMovieItem[]
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const routes = collectMovieInternalRoutes(movies);
  const entries: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    alternates: Array<{ hreflang: string; href: string }>;
  }> = [];

  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const r of routes) {
      entries.push({
        loc: `${origin}${withLangBasePath(r.path, lang)}`,
        lastmod: today,
        changefreq: r.changefreq,
        priority: r.priority,
        alternates: buildSitemapHreflangLinks(originInput, r.path),
      });
    }
  }

  return buildUrlSetXml(entries);
}

function collectSeriesInternalRoutes(seriesList: CatalogSeriesItem[]): Array<{
  path: string;
  changefreq: string;
  priority: string;
}> {
  const routes: Array<{ path: string; changefreq: string; priority: string }> = [
    { path: '/series', changefreq: 'weekly', priority: '0.9' },
  ];

  const genreSlugs = new Set<string>();
  for (const item of seriesList) {
    const gSlug = buildCategorySlug(item.category);
    if (!genreSlugs.has(gSlug)) {
      genreSlugs.add(gSlug);
      routes.push({
        path: `/series/${encodeURIComponent(gSlug)}`,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  for (const item of seriesList) {
    const sSlug = buildSeriesSlug(item, seriesList);
    routes.push({
      path: `/series/title/${encodeURIComponent(sSlug)}`,
      changefreq: 'monthly',
      priority: '0.75',
    });
  }

  return routes;
}

/**
 * Generates sitemap-series.xml containing the /series hub, unique series genre hubs,
 * and every individual TV series title page with reciprocal hreflang annotations.
 */
export function generateSeriesSitemapXml(
  originInput: string | null | undefined,
  seriesList: CatalogSeriesItem[]
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const routes = collectSeriesInternalRoutes(seriesList);

  return buildUrlSetXml(
    routes.map((r) => ({
      loc: `${origin}${withLangBasePath(r.path, 'en')}`,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
      alternates: buildSitemapHreflangLinks(originInput, r.path),
    }))
  );
}

/**
 * Generates sitemap-series-languages.xml containing all 8 translated language directories
 * for the series hub, series genre hubs, and every individual TV series title page.
 */
export function generateSeriesLanguagesSitemapXml(
  originInput: string | null | undefined,
  seriesList: CatalogSeriesItem[]
): string {
  const origin = normalizeOriginSafe(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const routes = collectSeriesInternalRoutes(seriesList);
  const entries: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    alternates: Array<{ hreflang: string; href: string }>;
  }> = [];

  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const r of routes) {
      entries.push({
        loc: `${origin}${withLangBasePath(r.path, lang)}`,
        lastmod: today,
        changefreq: r.changefreq,
        priority: r.priority,
        alternates: buildSitemapHreflangLinks(originInput, r.path),
      });
    }
  }

  return buildUrlSetXml(entries);
}

/**
 * Builds rich, crawler-visible semantic HTML injected into `<div id="root">` on SSR
 * so Googlebot sees real headings, live channel listings, movie/series titles, and internal links
 * without needing JavaScript execution (strictly matching visible SPA content — zero cloaking).
 */
export function buildSsrSemanticHtml(params: {
  pathname: string;
  title: string;
  description: string;
  posts?: BlogPost[];
  activePost?: BlogPost | null;
  reviews?: CustomerReview[];
  catalog?: CatalogSeoContext | null;
}): string {
  const pageLang = extractLangFromPath(params.pathname);
  const locPack = getLocalizedPagesAndSeo(pageLang);
  const g = getGlobalStrings(pageLang);
  const langUrl = (internalPath: string) => withLangBasePath(internalPath, pageLang);

  const cleanPath = stripBasePath(params.pathname);
  const parsed = parseCatalogPath(params.pathname);
  const catalog = params.catalog;
  const manifest = catalog?.manifest;

  const navLinks = [
    { href: langUrl('/'), label: pageLang === 'en' ? 'Home' : g.footer.exploreTitle },
    { href: langUrl('/pricing'), label: g.footer.linkPlans },
    { href: langUrl('/channel-list'), label: g.footer.linkChannels },
    { href: langUrl('/devices'), label: g.footer.linkDevices },
    { href: langUrl('/iptv-guide'), label: g.footer.linkGuide },
    { href: langUrl('/reviews'), label: g.footer.linkReviews },
    { href: langUrl('/blog'), label: g.footer.linkBlog },
    { href: langUrl('/free-iptv-trial-uk'), label: g.footer.linkTrial },
    { href: langUrl('/contact'), label: g.footer.linkContact },
  ]
    .map((l) => `<a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`)
    .join('');

  const langDirectoryLinks = LANGUAGES.map(
    (l) =>
      `<li><a href="${escapeHtml(withLangBasePath(cleanPath, l.code))}" hreflang="${escapeHtml(
        SITEMAP_HREFLANG_MAP[l.code]
      )}">${escapeHtml(l.nativeLabel)} (${escapeHtml(l.label)})</a></li>`
  ).join('');

  let heroBadge = locPack.seo.homeHeroBadge;
  let heroHeading = params.title;
  let heroLead = params.description;
  let bodySections = '';

  if (parsed?.kind === 'country' && catalog?.country) {
    const c = catalog.country;
    const channels = catalog.countryChannels || [];
    const movies = catalog.countryMovies || [];
    const series = catalog.countrySeries || [];
    const countryCopy = buildLocalizedCountryIptvCopy({
      lang: pageLang,
      countryName: c.name,
      regionName: c.region,
      liveCount: c.counts.live || channels.length,
      sampleChannelNames: channels.slice(0, 4).map((ch) => ch.name),
    });

    const countryLinks = (manifest?.countries || [])
      .filter((other) => other.code !== c.code)
      .slice(0, 24)
      .map((other) => {
        const slug = buildCountrySlug(other, manifest?.countries);
        return `<li><a href="${escapeHtml(langUrl(`/channel-list/country/${slug}`))}">${escapeHtml(other.name)} IPTV (${other.counts.live})</a></li>`;
      })
      .join('');

    const channelItems = channels
      .map(
        (ch) =>
          `<li><strong>${escapeHtml(ch.name)}</strong> — ${escapeHtml(ch.category)} (${escapeHtml(ch.format)}${ch.network ? `, ${escapeHtml(ch.network)}` : ''})</li>`
      )
      .join('');

    const movieItems = movies
      .map((m) => {
        const slug = buildMovieSlug(m, catalog.movies);
        return `<li><a href="${escapeHtml(langUrl(`/movies/title/${slug}`))}">${escapeHtml(m.title)} (${escapeHtml(m.year)}) — ${escapeHtml(m.format)}</a></li>`;
      })
      .join('');

    const seriesItems = series
      .map((s) => {
        const slug = buildSeriesSlug(s, catalog.series);
        return `<li><a href="${escapeHtml(langUrl(`/series/title/${slug}`))}">${escapeHtml(s.title)} — ${escapeHtml(s.seasons)}</a></li>`;
      })
      .join('');

    const tagsHtml = countryCopy.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('');
    const faqsHtml = countryCopy.faqs
      .map((faq) => `<li><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></li>`)
      .join('');

    heroBadge = countryCopy.badge;
    heroHeading = countryCopy.h1;
    heroLead = countryCopy.subtitle;

    bodySections = `
      <section>
        <h2>${escapeHtml(countryCopy.overviewHeading)}</h2>
        ${countryCopy.overviewParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        <h3>${escapeHtml(countryCopy.tagsHeading)}</h3>
        <ul>${tagsHtml}</ul>
      </section>
      <section>
        <h2>${escapeHtml(countryCopy.liveChannelsHeading)} (${channels.length.toLocaleString()})</h2>
        <ul>${channelItems}</ul>
      </section>
      ${movies.length > 0 ? `<section><h2>${escapeHtml(countryCopy.moviesHeading)}</h2><ul>${movieItems}</ul></section>` : ''}
      ${series.length > 0 ? `<section><h2>${escapeHtml(countryCopy.seriesHeading)}</h2><ul>${seriesItems}</ul></section>` : ''}
      <section>
        <h2>${escapeHtml(countryCopy.faqHeading)}</h2>
        <ul>${faqsHtml}</ul>
      </section>
      <section><h2>${escapeHtml(countryCopy.moreCountriesHeading)}</h2><ul>${countryLinks}</ul></section>
    `;
  } else if (parsed?.kind === 'category' && catalog?.categoryName) {
    const catName = catalog.categoryName;
    const channels = (catalog.categoryChannels || []).slice(0, 400);
    const catLinks = (manifest?.categories || [])
      .map(
        (cat) =>
          `<li><a href="${escapeHtml(withBasePath(`/channel-list/category/${buildCategorySlug(cat.name)}`))}">${escapeHtml(cat.name)} (${cat.count.toLocaleString()} channels)</a></li>`
      )
      .join('');
    const channelItems = channels
      .map(
        (ch) =>
          `<li><strong>${escapeHtml(ch.name)}</strong> (${escapeHtml(ch.countryCode)}) — ${escapeHtml(ch.format)}</li>`
      )
      .join('');

    heroBadge = `${catName} IPTV Bouquet · Royal British IPTV UK`;
    heroHeading = `${catName} Live IPTV Channels (${(catalog.categoryTotalCount || channels.length).toLocaleString()} Feeds)`;
    bodySections = `
      <section><h2>Featured ${escapeHtml(catName)} Channels</h2><ul>${channelItems}</ul></section>
      <section><h2>All IPTV Channel Categories</h2><ul>${catLinks}</ul></section>
    `;
  } else if (parsed?.kind === 'movie-detail' && catalog?.movie) {
    const m = catalog.movie;
    const genreSlug = buildCategorySlug(m.category);
    const countryObj = manifest?.countries.find((c) => c.code === m.countryCode);
    const countrySlug = countryObj ? buildCountrySlug(countryObj, manifest?.countries) : null;
    const related = (catalog.movies || [])
      .filter((other) => other.id !== m.id && other.category === m.category)
      .slice(0, 12)
      .map((other) => {
        const slug = buildMovieSlug(other, catalog.movies);
        return `<li><a href="${escapeHtml(withBasePath(`/movies/title/${slug}`))}">${escapeHtml(other.title)} (${escapeHtml(other.year)})</a></li>`;
      })
      .join('');

    heroBadge = `${m.category} · ${m.format} On-Demand`;
    heroHeading = `Watch ${m.title} (${m.year}) in ${m.format} — Royal British IPTV UK`;
    bodySections = `
      <section>
        <h2>Movie Details</h2>
        <ul>
          <li>Title: ${escapeHtml(m.title)}</li>
          <li>Release Year: ${escapeHtml(m.year)}</li>
          <li>Genre: <a href="${escapeHtml(withBasePath(`/movies/${genreSlug}`))}">${escapeHtml(m.category)}</a></li>
          <li>Video Quality: ${escapeHtml(m.format)}</li>
          <li>IMDb Rating: ${escapeHtml(m.rating)}/10</li>
          <li>Country: ${countrySlug ? `<a href="${escapeHtml(withBasePath(`/channel-list/country/${countrySlug}`))}">${escapeHtml(m.country)}</a>` : escapeHtml(m.country)}</li>
        </ul>
      </section>
      <section><h2>Related ${escapeHtml(m.category)} Movies</h2><ul>${related}</ul></section>
    `;
  } else if (parsed?.kind === 'movies-hub' || parsed?.kind === 'movies-genre') {
    const list = catalog?.movies || [];
    const genreName = catalog?.genreName || null;
    const filtered = genreName ? list.filter((m) => m.category === genreName) : list;
    const genres = Array.from(new Set(list.map((m) => m.category)));
    const genreLinks = genres
      .map(
        (g) =>
          `<li><a href="${escapeHtml(withBasePath(`/movies/${buildCategorySlug(g)}`))}">${escapeHtml(g)} Movies</a></li>`
      )
      .join('');
    const movieLinks = filtered
      .map((m) => {
        const slug = buildMovieSlug(m, list);
        return `<li><a href="${escapeHtml(withBasePath(`/movies/title/${slug}`))}">${escapeHtml(m.title)} (${escapeHtml(m.year)})</a> — ${escapeHtml(m.category)} · ${escapeHtml(m.format)} · IMDb ${escapeHtml(m.rating)}/10</li>`;
      })
      .join('');

    heroBadge = '4K & Full HD Movies On-Demand';
    heroHeading = genreName
      ? `${genreName} 4K Movies Catalog`
      : `4K & Full HD Movies On-Demand Directory (${CATALOG_STATS.formatted.moviesAndSeries} Movies & Series)`;
    bodySections = `
      <section><h2>Browse Movies by Genre</h2><ul>${genreLinks}</ul></section>
      <section><h2>${genreName ? `${escapeHtml(genreName)} Titles` : 'Featured On-Demand Movies'} (${filtered.length})</h2><ul>${movieLinks}</ul></section>
    `;
  } else if (parsed?.kind === 'series-detail' && catalog?.seriesItem) {
    const s = catalog.seriesItem;
    const genreSlug = buildCategorySlug(s.category);
    const countryObj = manifest?.countries.find((c) => c.code === s.countryCode);
    const countrySlug = countryObj ? buildCountrySlug(countryObj, manifest?.countries) : null;
    const related = (catalog.series || [])
      .filter((other) => other.id !== s.id && other.category === s.category)
      .slice(0, 12)
      .map((other) => {
        const slug = buildSeriesSlug(other, catalog.series);
        return `<li><a href="${escapeHtml(withBasePath(`/series/title/${slug}`))}">${escapeHtml(other.title)} (${escapeHtml(other.seasons)})</a></li>`;
      })
      .join('');

    heroBadge = `${s.category} TV Series Boxset`;
    heroHeading = `Watch ${s.title} Online in 4K/HD — Royal British IPTV UK`;
    bodySections = `
      <section>
        <h2>Series Details</h2>
        <ul>
          <li>Series: ${escapeHtml(s.title)}</li>
          <li>Seasons Available: ${escapeHtml(s.seasons)}</li>
          <li>Genre: <a href="${escapeHtml(withBasePath(`/series/${genreSlug}`))}">${escapeHtml(s.category)}</a> (${escapeHtml(s.genre)})</li>
          <li>Years: ${escapeHtml(s.releaseDate)}</li>
          <li>Country: ${countrySlug ? `<a href="${escapeHtml(withBasePath(`/channel-list/country/${countrySlug}`))}">${escapeHtml(s.country)}</a>` : escapeHtml(s.country)}</li>
        </ul>
      </section>
      <section><h2>Related ${escapeHtml(s.category)} TV Series</h2><ul>${related}</ul></section>
    `;
  } else if (parsed?.kind === 'series-hub' || parsed?.kind === 'series-genre') {
    const list = catalog?.series || [];
    const genreName = catalog?.genreName || null;
    const filtered = genreName ? list.filter((s) => s.category === genreName) : list;
    const genres = Array.from(new Set(list.map((s) => s.category)));
    const genreLinks = genres
      .map(
        (g) =>
          `<li><a href="${escapeHtml(withBasePath(`/series/${buildCategorySlug(g)}`))}">${escapeHtml(g)} TV Series</a></li>`
      )
      .join('');
    const seriesLinks = filtered
      .map((s) => {
        const slug = buildSeriesSlug(s, list);
        return `<li><a href="${escapeHtml(withBasePath(`/series/title/${slug}`))}">${escapeHtml(s.title)}</a> — ${escapeHtml(s.seasons)} · ${escapeHtml(s.genre)} (${escapeHtml(s.releaseDate)})</li>`;
      })
      .join('');

    heroBadge = '4K & Full HD TV Series Boxsets';
    heroHeading = genreName
      ? `${genreName} TV Series Boxsets`
      : `4K & Full HD TV Series Boxsets Directory (${CATALOG_STATS.formatted.moviesAndSeries} Movies & Series)`;
    bodySections = `
      <section><h2>Browse TV Series by Genre</h2><ul>${genreLinks}</ul></section>
      <section><h2>${genreName ? `${escapeHtml(genreName)} Series` : 'Featured TV Series Boxsets'} (${filtered.length})</h2><ul>${seriesLinks}</ul></section>
    `;
  } else if (params.activePost) {
    const p = params.activePost;
    const sectionsHtml = (p.sections || [])
      .map(
        (sec) => `
      <section>
        <h2>${escapeHtml(sec.heading)}</h2>
        ${(sec.paragraphs || []).map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
        ${sec.bullets && sec.bullets.length > 0 ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
      </section>`
      )
      .join('');

    heroBadge = `${p.category} · Royal British IPTV UK Blog`;
    heroHeading = p.title;
    heroLead = p.subtitle;
    bodySections = `<article>${sectionsHtml}</article>`;
  } else if (cleanPath === '/iptv-subscription-12-months-english-premier-league') {
    heroBadge = locPack.epl.badge12m;
    heroHeading =
      pageLang === 'en'
        ? 'IPTV Subscription 12 Months English Premier League (4K UHD UK)'
        : `${locPack.epl.h1Start12m} ${locPack.epl.h1Highlight12m}`;
    bodySections = `
      <section>
        <h2>${escapeHtml(locPack.epl.pricingTitle12m)}</h2>
        <ul>
          <li>All 380 English Premier League matches in 4K UHD &amp; 60fps</li>
          <li>Sky Sports Main Event 4K UHD, Sky Sports Premier League FHD &amp; TNT Sports Ultimate 4K</li>
          <li>Saturday 3pm English-commentary international Premier League feeds</li>
          <li>20% off every extra device up to 4 screens — United Kingdom IPTV &amp; British IPTV Subscription Plans</li>
          <li><a href="${escapeHtml(langUrl('/subscription-epl-iptv'))}">${escapeHtml(locPack.epl.crossBtnSub)}</a></li>
          <li><a href="${escapeHtml(langUrl('/free-iptv-trial-uk'))}">${escapeHtml(locPack.epl.ctaTrial)}</a></li>
        </ul>
      </section>
    `;
  } else if (cleanPath === '/subscription-epl-iptv') {
    heroBadge = locPack.epl.badgeSub;
    heroHeading =
      pageLang === 'en'
        ? 'Subscription EPL IPTV UK — Live 4K English Premier League Plans'
        : `${locPack.epl.h1StartSub} ${locPack.epl.h1HighlightSub}`;
    bodySections = `
      <section>
        <h2>${escapeHtml(locPack.epl.pricingTitleSub)}</h2>
        <ul>
          <li>6-Month EPL Pass (£40) · 12-Month Full Season Royal Pass (£60) · 24-Month VIP Pass (£100)</li>
          <li>Multi-node UK anti-freeze servers engineered for Super Sunday &amp; Champions League nights</li>
          <li>Works on Amazon Firestick 4K, Samsung &amp; LG Smart TVs, TiviMate, Apple TV &amp; IPTV Smarters</li>
          <li>Part of Royal British IPTV UK — United Kingdom IPTV &amp; British IPTV Subscription Plans</li>
          <li><a href="${escapeHtml(langUrl('/iptv-subscription-12-months-english-premier-league'))}">${escapeHtml(locPack.epl.crossBtn12m)}</a></li>
          <li><a href="${escapeHtml(langUrl('/free-iptv-trial-uk'))}">${escapeHtml(locPack.epl.ctaTrial)}</a></li>
        </ul>
      </section>
    `;
  } else if (cleanPath === '/community-reviews') {
    const allApproved = (params.reviews || []).filter((r) => r.status === 'approved');
    const forumReviewsHtml = allApproved
      .map((r) => {
        const approvedReplies = (r.replies || []).filter((rep) => rep.status === 'approved');
        const repliesListHtml =
          approvedReplies.length > 0
            ? `<ul>${approvedReplies
                .map(
                  (rep) =>
                    `<li><strong>${escapeHtml(rep.authorName)}${
                      rep.authorLocation ? ` (${escapeHtml(rep.authorLocation)})` : ''
                    }</strong>: ${escapeHtml(rep.body)}</li>`
                )
                .join('')}</ul>`
            : '';
        return `<li id="review-${escapeHtml(r.id)}"><strong>${escapeHtml(r.customerName)} (${escapeHtml(
          r.city
        )}) — ${r.rating}/5</strong>${
          r.sourcePlatform ? ` <em>via ${escapeHtml(r.sourcePlatform)}</em>` : ''
        }: ${escapeHtml(r.comment)}${repliesListHtml}</li>`;
      })
      .join('');

    heroBadge = locPack.communityReviews.h1;
    heroHeading =
      pageLang === 'en'
        ? 'Verified Community & Forum Reviews — Royal British IPTV UK'
        : locPack.communityReviews.h1;
    bodySections = `
      <section>
        <h2>${escapeHtml(locPack.communityReviews.h1)} (${allApproved.length})</h2>
        <ul>${forumReviewsHtml}</ul>
      </section>
      <section>
        <h2>Explore United Kingdom IPTV &amp; British IPTV Subscription Plans</h2>
        <ul>
          <li><a href="${escapeHtml(langUrl('/'))}">Royal British IPTV UK Home</a></li>
          <li><a href="${escapeHtml(langUrl('/pricing'))}">${escapeHtml(g.footer.linkPlans)}</a></li>
          <li><a href="${escapeHtml(langUrl('/free-iptv-trial-uk'))}">${escapeHtml(g.footer.linkTrial)}</a></li>
        </ul>
      </section>
    `;
  } else {
    const topCountriesHtml = (manifest?.countries || [])
      .slice(0, 36)
      .map((c) => {
        const slug = buildCountrySlug(c, manifest?.countries);
        return `<li><a href="${escapeHtml(langUrl(`/channel-list/country/${slug}`))}">${escapeHtml(c.name)} IPTV (${c.counts.live.toLocaleString()} live channels)</a></li>`;
      })
      .join('');
    const topCategoriesHtml = (manifest?.categories || [])
      .map(
        (cat) =>
          `<li><a href="${escapeHtml(langUrl(`/channel-list/category/${buildCategorySlug(cat.name)}`))}">${escapeHtml(cat.name)} Channels (${cat.count.toLocaleString()})</a></li>`
      )
      .join('');
    const recentBlogsHtml = (params.posts || [])
      .slice(0, 15)
      .map(
        (post) =>
          `<li><a href="${escapeHtml(langUrl(`/blog/${encodeURIComponent(post.slug)}`))}">${escapeHtml(post.title)}</a></li>`
      )
      .join('');
    const reviewsHtml = (params.reviews || [])
      .filter((r) => r.status === 'approved')
      .slice(0, 10)
      .map(
        (r) =>
          `<li><strong>${escapeHtml(r.customerName)} (${escapeHtml(r.city)}) — ${r.rating}/5</strong>: ${escapeHtml(r.comment)}</li>`
      )
      .join('');

    heroBadge = locPack.seo.homeHeroBadge;
    if (cleanPath === '/') {
      heroHeading =
        pageLang === 'en'
          ? 'British IPTV Subscription – Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers'
          : locPack.seo.homeHeroH1;
    }
    bodySections = `
      <section>
        <h2>British IPTV Subscription &amp; UK IPTV Subscription Guides for British Viewers</h2>
        <ul>
          <li><a href="${escapeHtml(langUrl('/iptv-subscription-12-months-english-premier-league'))}">${escapeHtml(locPack.epl.homeCard1Title)}</a></li>
          <li><a href="${escapeHtml(langUrl('/subscription-epl-iptv'))}">${escapeHtml(locPack.epl.homeCard2Title)}</a></li>
          <li><a href="${escapeHtml(langUrl('/pricing'))}">${escapeHtml(g.footer.linkPlans)}</a></li>
          <li><a href="${escapeHtml(langUrl('/free-iptv-trial-uk'))}">${escapeHtml(g.footer.linkTrial)}</a></li>
        </ul>
      </section>
      ${topCountriesHtml ? `<section><h2>Live United Kingdom IPTV &amp; Global Channels (${CATALOG_STATS.formatted.countries} Countries)</h2><ul>${topCountriesHtml}</ul></section>` : ''}
      ${topCategoriesHtml ? `<section><h2>Browse Channels by Category</h2><ul>${topCategoriesHtml}</ul></section>` : ''}
      ${recentBlogsHtml ? `<section><h2>Latest UK Sports &amp; Streaming Guides</h2><ul>${recentBlogsHtml}</ul></section>` : ''}
      ${reviewsHtml ? `<section><h2>Verified UK Customer Reviews</h2><ul>${reviewsHtml}</ul></section>` : ''}
    `;
  }

  return `<div class="ssr-seo-shell">
      <header class="ssr-seo-header">
        <div class="ssr-seo-header-inner">
          <a class="ssr-seo-brand" href="${escapeHtml(langUrl('/'))}">
            <img src="${escapeHtml(withBasePath('/assets/aistudio/Main_Logo_2_997422bf.png'))}" alt="Royal British IPTV UK" height="36" />
          </a>
          <nav class="ssr-seo-nav" aria-label="Primary Directory Navigation">${navLinks}</nav>
        </div>
      </header>
      <main>
        <section class="ssr-seo-hero">
          <div class="ssr-seo-badge">${escapeHtml(heroBadge)}</div>
          <h1>${escapeHtml(heroHeading)}</h1>
          <p>${escapeHtml(heroLead)}</p>
          <div class="ssr-seo-cta-row">
            <a class="ssr-seo-cta-primary" href="${escapeHtml(langUrl('/free-iptv-trial-uk'))}">${escapeHtml(locPack.seo.ssrCtaPrimary)}</a>
            <a class="ssr-seo-cta-secondary" href="${escapeHtml(langUrl('/pricing'))}">${escapeHtml(locPack.seo.ssrCtaSecondary)}</a>
          </div>
          <div class="ssr-seo-stats">
            <div class="ssr-seo-stat"><strong>${escapeHtml(CATALOG_STATS.formatted.liveChannels)}</strong><span>${escapeHtml(locPack.seo.ssrStatChannels)}</span></div>
            <div class="ssr-seo-stat"><strong>${escapeHtml(CATALOG_STATS.formatted.moviesAndSeries)}</strong><span>${escapeHtml(locPack.seo.ssrStatMovies)}</span></div>
            <div class="ssr-seo-stat"><strong>99.9%</strong><span>${escapeHtml(locPack.seo.ssrStatUptime)}</span></div>
          </div>
        </section>
        <div class="ssr-seo-body">
          ${bodySections}
          <nav aria-label="${escapeHtml(locPack.seo.ssrLangSwitcherTitle)}">
            <h2>${escapeHtml(locPack.seo.ssrLangSwitcherTitle)}</h2>
            <ul>${langDirectoryLinks}</ul>
          </nav>
        </div>
      </main>
      <footer class="ssr-seo-footer">
        <p>${escapeHtml(CONTACT_INFO.brandName)} · United Kingdom IPTV &amp; British IPTV Subscription Plans · London, United Kingdom · WhatsApp Support: ${escapeHtml(CONTACT_INFO.whatsappDisplay)} · <a href="${escapeHtml(withBasePath('/llms.txt'))}">LLMs.txt</a> · <a href="${escapeHtml(withBasePath('/ai-index.json'))}">AI Index</a></p>
      </footer>
    </div>`;
}
