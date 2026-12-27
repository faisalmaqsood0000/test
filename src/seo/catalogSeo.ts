import { CATALOG_STATS } from '../data/catalogStats';
import { CONTACT_INFO } from '../data/pricing';
import { BlogPost } from '../types/blog';
import { CustomerReview } from '../types/review';
import { SITE_BASE_PATH, stripBasePath, withBasePath } from '../utils/siteBase';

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
  if (allCountries) {
    const duplicate = allCountries.some(
      (c) => c.code !== country.code && slugifyCatalogName(c.name) === base
    );
    if (duplicate) {
      return `${base}-${slugifyCatalogName(country.code)}`;
    }
  }
  return base;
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

function buildUrlSetXml(
  entries: Array<{
    loc: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    images?: Array<{ url: string; title: string; caption?: string }>;
  }>
): string {
  const seen = new Set<string>();
  const urlNodes: string[] = [];

  for (const entry of entries) {
    if (seen.has(entry.loc)) continue;
    seen.add(entry.loc);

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
    <priority>${escapeXml(entry.priority)}</priority>${imgs}
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes.join('\n')}
</urlset>
`;
}

/**
 * Modular Sitemap Index following Google Search Central guidelines.
 * Splits core pages, blog articles, live channel country/category directories, movies, and series
 * with zero duplicate URLs across child sitemaps.
 */
export function generateSitemapIndexXml(
  originInput?: string | null,
  lastmod?: string
): string {
  const siteRoot = getSiteRoot(originInput);
  const dateStr = (lastmod || new Date().toISOString().slice(0, 10)).slice(0, 10);
  const childSitemaps = [
    `${siteRoot}/sitemap-pages.xml`,
    `${siteRoot}/sitemap-blogs.xml`,
    `${siteRoot}/sitemap-channels.xml`,
    `${siteRoot}/sitemap-movies.xml`,
    `${siteRoot}/sitemap-series.xml`,
  ];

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
    },
    {
      loc: `${siteRoot}/free-iptv-trial-uk`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      images: [
        { url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Free IPTV Trial UK 6-Hour 4K Sports Test Pass' },
      ],
    },
    { loc: `${siteRoot}/pricing`, lastmod: today, changefreq: 'weekly', priority: '0.9' },
    {
      loc: `${siteRoot}/channel-list`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      images: [
        {
          url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
          title: `${CATALOG_STATS.formatted.liveChannels} UK & Global IPTV Channel Directory`,
        },
      ],
    },
    { loc: `${siteRoot}/devices`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    { loc: `${siteRoot}/iptv-guide`, lastmod: today, changefreq: 'monthly', priority: '0.8' },
    {
      loc: `${siteRoot}/blog`,
      lastmod: latestBlogDate,
      changefreq: 'daily',
      priority: '0.9',
      images: posts[0]?.imageUrl
        ? [{ url: toAbsImage(originInput, posts[0].imageUrl), title: posts[0].title }]
        : [{ url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Royal British IPTV UK Editorial Blog' }],
    },
    {
      loc: `${siteRoot}/iptv-subscription-12-months-english-premier-league`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
    },
    {
      loc: `${siteRoot}/subscription-epl-iptv`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
    },
    { loc: `${siteRoot}/faq`, lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { loc: `${siteRoot}/contact`, lastmod: today, changefreq: 'monthly', priority: '0.7' },
  ]);
}

export function generateBlogsSitemapXml(
  originInput: string | null | undefined,
  posts: BlogPost[] = []
): string {
  const siteRoot = getSiteRoot(originInput);
  const today = new Date().toISOString().slice(0, 10);

  return buildUrlSetXml(
    posts.map((post) => {
      const lastmod = (() => {
        try {
          return new Date(post.publishedAt).toISOString().slice(0, 10);
        } catch {
          return today;
        }
      })();
      return {
        loc: `${siteRoot}/blog/${encodeURIComponent(post.slug)}`,
        lastmod,
        changefreq: 'weekly',
        priority: '0.85',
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
 * Generates sitemap-channels.xml containing all 232 unique country channel directory pages
 * and all 16 unique category hub pages (grouping all 30,235 live channels cleanly without doorway spam).
 */
export function generateChannelsSitemapXml(
  originInput: string | null | undefined,
  manifest: CatalogManifestData
): string {
  const siteRoot = getSiteRoot(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];

  for (const country of manifest.countries) {
    const slug = buildCountrySlug(country, manifest.countries);
    const priority =
      country.code === 'UK'
        ? '0.95'
        : country.counts.live >= 300
        ? '0.85'
        : country.counts.live >= 50
        ? '0.75'
        : '0.65';
    entries.push({
      loc: `${siteRoot}/channel-list/country/${encodeURIComponent(slug)}`,
      lastmod: today,
      changefreq: 'weekly',
      priority,
    });
  }

  for (const category of manifest.categories) {
    const slug = buildCategorySlug(category.name);
    entries.push({
      loc: `${siteRoot}/channel-list/category/${encodeURIComponent(slug)}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: category.name === 'Sports' ? '0.9' : '0.8',
    });
  }

  return buildUrlSetXml(entries);
}

/**
 * Generates sitemap-movies.xml containing the /movies hub, unique movie genre hubs,
 * and every individual movie title page.
 */
export function generateMoviesSitemapXml(
  originInput: string | null | undefined,
  movies: CatalogMovieItem[]
): string {
  const siteRoot = getSiteRoot(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [
    {
      loc: `${siteRoot}/movies`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
    },
  ];

  const genreSlugs = new Set<string>();
  for (const movie of movies) {
    const gSlug = buildCategorySlug(movie.category);
    if (!genreSlugs.has(gSlug)) {
      genreSlugs.add(gSlug);
      entries.push({
        loc: `${siteRoot}/movies/${encodeURIComponent(gSlug)}`,
        lastmod: today,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  for (const movie of movies) {
    const mSlug = buildMovieSlug(movie, movies);
    entries.push({
      loc: `${siteRoot}/movies/title/${encodeURIComponent(mSlug)}`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.75',
    });
  }

  return buildUrlSetXml(entries);
}

/**
 * Generates sitemap-series.xml containing the /series hub, unique series genre hubs,
 * and every individual TV series title page.
 */
export function generateSeriesSitemapXml(
  originInput: string | null | undefined,
  seriesList: CatalogSeriesItem[]
): string {
  const siteRoot = getSiteRoot(originInput);
  const today = new Date().toISOString().slice(0, 10);
  const entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [
    {
      loc: `${siteRoot}/series`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
    },
  ];

  const genreSlugs = new Set<string>();
  for (const item of seriesList) {
    const gSlug = buildCategorySlug(item.category);
    if (!genreSlugs.has(gSlug)) {
      genreSlugs.add(gSlug);
      entries.push({
        loc: `${siteRoot}/series/${encodeURIComponent(gSlug)}`,
        lastmod: today,
        changefreq: 'weekly',
        priority: '0.8',
      });
    }
  }

  for (const item of seriesList) {
    const sSlug = buildSeriesSlug(item, seriesList);
    entries.push({
      loc: `${siteRoot}/series/title/${encodeURIComponent(sSlug)}`,
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.75',
    });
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
  const cleanPath = stripBasePath(params.pathname);
  const parsed = parseCatalogPath(params.pathname);
  const catalog = params.catalog;
  const manifest = catalog?.manifest;

  const navLinks = [
    { href: withBasePath('/'), label: 'Home' },
    { href: withBasePath('/pricing'), label: 'Pricing Plans' },
    { href: withBasePath('/channel-list'), label: 'Channels' },
    { href: withBasePath('/devices'), label: 'Devices' },
    { href: withBasePath('/iptv-guide'), label: 'Setup Guide' },
    { href: withBasePath('/reviews'), label: 'Reviews' },
    { href: withBasePath('/blog'), label: 'Blog' },
    { href: withBasePath('/free-iptv-trial-uk'), label: 'Free Trial' },
    { href: withBasePath('/contact'), label: 'Contact' },
  ]
    .map((l) => `<a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`)
    .join('');

  let heroBadge = 'Royal British IPTV UK · 4K UHD & 60fps Sports';
  let heroHeading = params.title;
  let heroLead = params.description;
  let bodySections = '';

  if (parsed?.kind === 'country' && catalog?.country) {
    const c = catalog.country;
    const channels = catalog.countryChannels || [];
    const movies = catalog.countryMovies || [];
    const series = catalog.countrySeries || [];
    const countryLinks = (manifest?.countries || [])
      .filter((other) => other.code !== c.code)
      .slice(0, 24)
      .map((other) => {
        const slug = buildCountrySlug(other, manifest?.countries);
        return `<li><a href="${escapeHtml(withBasePath(`/channel-list/country/${slug}`))}">${escapeHtml(other.name)} IPTV Channels (${other.counts.live})</a></li>`;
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
        return `<li><a href="${escapeHtml(withBasePath(`/movies/title/${slug}`))}">${escapeHtml(m.title)} (${escapeHtml(m.year)}) — ${escapeHtml(m.format)}</a></li>`;
      })
      .join('');

    const seriesItems = series
      .map((s) => {
        const slug = buildSeriesSlug(s, catalog.series);
        return `<li><a href="${escapeHtml(withBasePath(`/series/title/${slug}`))}">${escapeHtml(s.title)} — ${escapeHtml(s.seasons)}</a></li>`;
      })
      .join('');

    heroBadge = `${c.name} Live IPTV Directory · ${c.region}`;
    heroHeading = `${c.name} IPTV Live Channels (${c.counts.live.toLocaleString()} Feeds) — Royal British IPTV UK`;
    heroLead = `${params.description} Region: ${c.region} · Live Channels: ${c.counts.live.toLocaleString()} · Featured Movies: ${movies.length} · Featured TV Series: ${series.length} · Instant WhatsApp Ordering: ${CONTACT_INFO.whatsappDisplay}`;

    bodySections = `
      <section>
        <h2>All ${channels.length.toLocaleString()} Live TV Channels in ${escapeHtml(c.name)}</h2>
        <ul>${channelItems}</ul>
      </section>
      ${movies.length > 0 ? `<section><h2>${escapeHtml(c.name)} On-Demand Movies</h2><ul>${movieItems}</ul></section>` : ''}
      ${series.length > 0 ? `<section><h2>${escapeHtml(c.name)} On-Demand TV Series</h2><ul>${seriesItems}</ul></section>` : ''}
      <section><h2>Explore More Countries</h2><ul>${countryLinks}</ul></section>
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
    heroBadge = 'Annual Season Pass · All 380 English Premier League Matches in 4K 60fps';
    heroHeading = 'IPTV Subscription 12 Months English Premier League (4K UHD UK)';
    bodySections = `
      <section>
        <h2>12-Month English Premier League IPTV Highlights (£60/Year)</h2>
        <ul>
          <li>All 380 English Premier League matches in 4K UHD &amp; 60fps</li>
          <li>Sky Sports Main Event 4K UHD, Sky Sports Premier League FHD &amp; TNT Sports Ultimate 4K</li>
          <li>Saturday 3pm English-commentary international Premier League feeds</li>
          <li>20% off every extra device up to 4 screens — United Kingdom IPTV &amp; British IPTV Subscription Plans</li>
          <li><a href="${escapeHtml(withBasePath('/subscription-epl-iptv'))}">Compare all Subscription EPL IPTV plans</a></li>
          <li><a href="${escapeHtml(withBasePath('/free-iptv-trial-uk'))}">Claim Free 6-Hour 4K Premier League Trial</a></li>
        </ul>
      </section>
    `;
  } else if (cleanPath === '/subscription-epl-iptv') {
    heroBadge = 'United Kingdom EPL Specialist · Instant WhatsApp Activation';
    heroHeading = 'Subscription EPL IPTV UK — Live 4K English Premier League Plans';
    bodySections = `
      <section>
        <h2>Subscription EPL IPTV Packages (6, 12 &amp; 24 Months)</h2>
        <ul>
          <li>6-Month EPL Pass (£40) · 12-Month Full Season Royal Pass (£60) · 24-Month VIP Pass (£100)</li>
          <li>Multi-node UK anti-freeze servers engineered for Super Sunday &amp; Champions League nights</li>
          <li>Works on Amazon Firestick 4K, Samsung &amp; LG Smart TVs, TiviMate, Apple TV &amp; IPTV Smarters</li>
          <li>Part of Royal British IPTV UK — United Kingdom IPTV &amp; British IPTV Subscription Plans</li>
          <li><a href="${escapeHtml(withBasePath('/iptv-subscription-12-months-english-premier-league'))}">View IPTV Subscription 12 Months English Premier League Pass</a></li>
          <li><a href="${escapeHtml(withBasePath('/free-iptv-trial-uk'))}">Start Free 6-Hour 4K UK IPTV Trial</a></li>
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

    heroBadge = 'Verified Community & Discussion Forum Reviews Archive';
    heroHeading = 'Verified Community & Forum Reviews — Royal British IPTV UK';
    bodySections = `
      <section>
        <h2>All Verified Customer &amp; Forum Reviews (${allApproved.length})</h2>
        <ul>${forumReviewsHtml}</ul>
      </section>
      <section>
        <h2>Explore United Kingdom IPTV &amp; British IPTV Subscription Plans</h2>
        <ul>
          <li><a href="${escapeHtml(withBasePath('/'))}">Royal British IPTV UK Home</a></li>
          <li><a href="${escapeHtml(withBasePath('/pricing'))}">Compare 6, 12 &amp; 24 Month UK IPTV Plans</a></li>
          <li><a href="${escapeHtml(withBasePath('/free-iptv-trial-uk'))}">Claim Free 6-Hour 4K UK IPTV Trial</a></li>
        </ul>
      </section>
    `;
  } else {
    const topCountriesHtml = (manifest?.countries || [])
      .slice(0, 36)
      .map((c) => {
        const slug = buildCountrySlug(c, manifest?.countries);
        return `<li><a href="${escapeHtml(withBasePath(`/channel-list/country/${slug}`))}">${escapeHtml(c.name)} IPTV (${c.counts.live.toLocaleString()} live channels)</a></li>`;
      })
      .join('');
    const topCategoriesHtml = (manifest?.categories || [])
      .map(
        (cat) =>
          `<li><a href="${escapeHtml(withBasePath(`/channel-list/category/${buildCategorySlug(cat.name)}`))}">${escapeHtml(cat.name)} Channels (${cat.count.toLocaleString()})</a></li>`
      )
      .join('');
    const recentBlogsHtml = (params.posts || [])
      .slice(0, 15)
      .map(
        (post) =>
          `<li><a href="${escapeHtml(withBasePath(`/blog/${encodeURIComponent(post.slug)}`))}">${escapeHtml(post.title)}</a></li>`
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

    heroBadge = 'Best IPTV Provider in the UK · United Kingdom IPTV & British IPTV Subscription Plans';
    if (cleanPath === '/') {
      heroHeading =
        'British IPTV Subscription – Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers';
    }
    bodySections = `
      <section>
        <h2>British IPTV Subscription &amp; UK IPTV Subscription Guides for British Viewers</h2>
        <ul>
          <li><a href="${escapeHtml(withBasePath('/iptv-subscription-12-months-english-premier-league'))}">IPTV Subscription 12 Months English Premier League (4K 60fps)</a></li>
          <li><a href="${escapeHtml(withBasePath('/subscription-epl-iptv'))}">Subscription EPL IPTV UK — Flexible 6, 12 &amp; 24 Month Plans</a></li>
          <li><a href="${escapeHtml(withBasePath('/pricing'))}">United Kingdom IPTV &amp; British IPTV Subscription Plans Pricing</a></li>
          <li><a href="${escapeHtml(withBasePath('/free-iptv-trial-uk'))}">Free 6-Hour 4K UK IPTV Subscription Trial via WhatsApp</a></li>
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
          <a class="ssr-seo-brand" href="${escapeHtml(withBasePath('/'))}">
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
            <a class="ssr-seo-cta-primary" href="${escapeHtml(withBasePath('/free-iptv-trial-uk'))}">Get Free 6-Hour Trial</a>
            <a class="ssr-seo-cta-secondary" href="${escapeHtml(withBasePath('/pricing'))}">View UK Plans</a>
          </div>
          <div class="ssr-seo-stats">
            <div class="ssr-seo-stat"><strong>${escapeHtml(CATALOG_STATS.formatted.liveChannels)}</strong><span>Live Channels</span></div>
            <div class="ssr-seo-stat"><strong>${escapeHtml(CATALOG_STATS.formatted.moviesAndSeries)}</strong><span>Movies &amp; Series</span></div>
            <div class="ssr-seo-stat"><strong>99.9%</strong><span>Anti-Freeze Uptime</span></div>
          </div>
        </section>
        <div class="ssr-seo-body">${bodySections}</div>
      </main>
      <footer class="ssr-seo-footer">
        <p>${escapeHtml(CONTACT_INFO.brandName)} · United Kingdom IPTV &amp; British IPTV Subscription Plans · London, United Kingdom · WhatsApp Support: ${escapeHtml(CONTACT_INFO.whatsappDisplay)}</p>
      </footer>
    </div>`;
}
