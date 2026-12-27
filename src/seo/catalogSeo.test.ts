import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildCategorySlug,
  buildCountrySlug,
  buildMovieSlug,
  buildSeriesSlug,
  buildSsrSemanticHtml,
  CatalogLiveChannel,
  CatalogManifestData,
  CatalogMovieItem,
  CatalogSeriesItem,
  generateBlogsLanguagesSitemapXml,
  generateBlogsSitemapXml,
  generateChannelsSitemapXml,
  generateLanguagesSitemapXml,
  generateMoviesLanguagesSitemapXml,
  generateMoviesSitemapXml,
  generatePagesSitemapXml,
  generateSeriesLanguagesSitemapXml,
  generateSeriesSitemapXml,
  generateSitemapIndexXml,
  getAllChildSitemapPaths,
  parseCatalogPath,
  stripCountryIptvSuffix,
} from './catalogSeo';
import { resolveSeoMetadata } from './seoEngine';
import { buildLocalizedCountryIptvCopy } from '../i18n/countryIptvSeo';
import { resolveCanonicalCountryRedirect } from '../../server/catalogStore';
import { INITIAL_BLOG_POSTS } from '../data/initialBlogs';
import { NON_DEFAULT_LANG_DIRS, SiteLangCode } from '../utils/siteBase';

const ALL_SITE_LANGS: readonly SiteLangCode[] = ['en', ...NON_DEFAULT_LANG_DIRS];

const CATALOG_DIR = path.resolve(process.cwd(), 'public', 'data', 'catalog');
const MANIFEST = JSON.parse(
  fs.readFileSync(path.join(CATALOG_DIR, 'manifest.json'), 'utf8')
) as CatalogManifestData;
const MOVIES = JSON.parse(
  fs.readFileSync(path.join(CATALOG_DIR, 'movies.json'), 'utf8')
) as CatalogMovieItem[];
const SERIES = JSON.parse(
  fs.readFileSync(path.join(CATALOG_DIR, 'series.json'), 'utf8')
) as CatalogSeriesItem[];
const UK_CHANNELS = JSON.parse(
  fs.readFileSync(path.join(CATALOG_DIR, 'live-by-country', 'UK.json'), 'utf8')
) as CatalogLiveChannel[];
const IE_CHANNELS = JSON.parse(
  fs.readFileSync(path.join(CATALOG_DIR, 'live-by-country', 'IE.json'), 'utf8')
) as CatalogLiveChannel[];

function extractLocs(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

test('Master Sitemap Index & all 17 modular multilingual child sitemaps cover all 9 languages, 232 -iptv countries, 16 categories, movies, series, and blogs with ZERO duplicate URLs', () => {
  const origin = 'https://royalbritishiptv.com';
  const indexXml = generateSitemapIndexXml(origin, '2026-12-27');
  const indexLocs = extractLocs(indexXml);

  const expectedChildPaths = getAllChildSitemapPaths();
  assert.equal(expectedChildPaths.length, 17, 'Expected exactly 17 modular child sitemaps');
  assert.deepEqual(
    indexLocs,
    expectedChildPaths.map((p) => `${origin}/iptv-uk-1${p}`)
  );

  const pagesXml = generatePagesSitemapXml(origin, INITIAL_BLOG_POSTS, []);
  const languagesXml = generateLanguagesSitemapXml(origin, INITIAL_BLOG_POSTS, []);
  const blogsXml = generateBlogsSitemapXml(origin, INITIAL_BLOG_POSTS);
  const blogsLangXml = generateBlogsLanguagesSitemapXml(origin, INITIAL_BLOG_POSTS);
  const channelsEnXml = generateChannelsSitemapXml(origin, MANIFEST, 'en');
  const channelsByLangXml = NON_DEFAULT_LANG_DIRS.map((lang) => ({
    lang,
    xml: generateChannelsSitemapXml(origin, MANIFEST, lang),
  }));
  const moviesXml = generateMoviesSitemapXml(origin, MOVIES);
  const moviesLangXml = generateMoviesLanguagesSitemapXml(origin, MOVIES);
  const seriesXml = generateSeriesSitemapXml(origin, SERIES);
  const seriesLangXml = generateSeriesLanguagesSitemapXml(origin, SERIES);

  const allXmlDocs = [
    pagesXml,
    languagesXml,
    blogsXml,
    blogsLangXml,
    channelsEnXml,
    ...channelsByLangXml.map((c) => c.xml),
    moviesXml,
    moviesLangXml,
    seriesXml,
    seriesLangXml,
  ];
  assert.equal(allXmlDocs.length, 17);

  for (const xml of allXmlDocs) {
    assert.ok(xml.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'), 'Every child sitemap must declare xhtml namespace');
    assert.ok(xml.includes('hreflang="x-default"'), 'Every child sitemap must emit x-default hreflang');
    assert.ok(xml.includes('hreflang="fr-FR"'), 'Every child sitemap must emit fr-FR hreflang');
    assert.ok(xml.includes('hreflang="ar"'), 'Every child sitemap must emit ar hreflang');
  }

  const pagesLocs = extractLocs(pagesXml);
  const languagesLocs = extractLocs(languagesXml);
  const blogsLocs = extractLocs(blogsXml);
  const blogsLangLocs = extractLocs(blogsLangXml);
  const channelsEnLocs = extractLocs(channelsEnXml);
  const moviesLocs = extractLocs(moviesXml);
  const moviesLangLocs = extractLocs(moviesLangXml);
  const seriesLocs = extractLocs(seriesXml);
  const seriesLangLocs = extractLocs(seriesLangXml);

  assert.equal(languagesLocs.length, 8 * 13, '8 non-default language directories x 13 core routes');
  assert.equal(blogsLocs.length, INITIAL_BLOG_POSTS.length);
  assert.equal(blogsLangLocs.length, 8 * INITIAL_BLOG_POSTS.length);
  assert.equal(channelsEnLocs.length, MANIFEST.countries.length + MANIFEST.categories.length);
  assert.equal(moviesLangLocs.length, 8 * moviesLocs.length);
  assert.equal(seriesLangLocs.length, 8 * seriesLocs.length);

  // Ireland & UK must have -iptv permalinks in English and in every translated channel sitemap
  assert.ok(
    channelsEnLocs.includes('https://royalbritishiptv.com/iptv-uk-1/channel-list/country/ireland-iptv'),
    'EN channel sitemap must include /channel-list/country/ireland-iptv'
  );
  assert.ok(
    channelsEnLocs.includes('https://royalbritishiptv.com/iptv-uk-1/channel-list/country/united-kingdom-iptv'),
    'EN channel sitemap must include /channel-list/country/united-kingdom-iptv'
  );
  for (const { lang, xml } of channelsByLangXml) {
    const locs = extractLocs(xml);
    assert.equal(locs.length, MANIFEST.countries.length + MANIFEST.categories.length);
    assert.ok(
      locs.includes(`https://royalbritishiptv.com/iptv-uk-1/${lang}/channel-list/country/ireland-iptv`),
      `Channel sitemap for ${lang} must include /${lang}/channel-list/country/ireland-iptv`
    );
    assert.ok(
      locs.includes(`https://royalbritishiptv.com/iptv-uk-1/${lang}/channel-list/country/united-kingdom-iptv`),
      `Channel sitemap for ${lang} must include /${lang}/channel-list/country/united-kingdom-iptv`
    );
  }

  // Every country slug across all 232 countries must end with -iptv
  for (const country of MANIFEST.countries) {
    const slug = buildCountrySlug(country, MANIFEST.countries);
    assert.ok(slug.endsWith('-iptv'), `Country slug for ${country.name} must end with -iptv (got ${slug})`);
  }

  // Check ZERO duplicates across ALL 17 child sitemaps combined!
  const combined = allXmlDocs.flatMap((xml) => extractLocs(xml));
  const unique = new Set(combined);
  assert.equal(
    unique.size,
    combined.length,
    `Detected ${combined.length - unique.size} duplicate URLs across 17 modular sitemaps!`
  );
  assert.ok(combined.length >= 5000, `Expected >= 5,000 total multilingual URLs across 17 sitemaps, got ${combined.length}`);

  // Every single URL must live strictly under /iptv-uk-1/
  for (const loc of combined) {
    assert.ok(
      loc.startsWith('https://royalbritishiptv.com/iptv-uk-1/'),
      `Sitemap URL outside /iptv-uk-1/ base: ${loc}`
    );
  }

  assert.ok(pagesLocs.includes('https://royalbritishiptv.com/iptv-uk-1/community-reviews'));
  assert.ok(pagesLocs.includes('https://royalbritishiptv.com/iptv-uk-1/iptv-subscription-12-months-english-premier-league'));
  assert.ok(pagesLocs.includes('https://royalbritishiptv.com/iptv-uk-1/subscription-epl-iptv'));
});

test('Country -iptv permalink parser, 301 legacy redirects, and localized IPTV SEO metadata work across all 9 languages', () => {
  const uk = MANIFEST.countries.find((c) => c.code === 'UK')!;
  const ie = MANIFEST.countries.find((c) => c.code === 'IE')!;

  const ukSlug = buildCountrySlug(uk, MANIFEST.countries);
  const ieSlug = buildCountrySlug(ie, MANIFEST.countries);
  assert.equal(ukSlug, 'united-kingdom-iptv');
  assert.equal(ieSlug, 'ireland-iptv');
  assert.equal(stripCountryIptvSuffix('ireland-iptv'), 'ireland');

  const ukPath = `/iptv-uk-1/channel-list/country/${ukSlug}`;
  assert.deepEqual(parseCatalogPath(ukPath), { kind: 'country', slug: 'united-kingdom-iptv' });

  // Legacy bare country slugs must 301 redirect to canonical -iptv URLs while preserving language & query string
  assert.equal(
    resolveCanonicalCountryRedirect('/iptv-uk-1/channel-list/country/ireland'),
    '/iptv-uk-1/channel-list/country/ireland-iptv'
  );
  assert.equal(
    resolveCanonicalCountryRedirect('/iptv-uk-1/fr/channel-list/country/ireland', '?q=rte'),
    '/iptv-uk-1/fr/channel-list/country/ireland-iptv?q=rte'
  );
  assert.equal(
    resolveCanonicalCountryRedirect('/iptv-uk-1/ar/channel-list/country/united-kingdom'),
    '/iptv-uk-1/ar/channel-list/country/united-kingdom-iptv'
  );
  assert.equal(
    resolveCanonicalCountryRedirect('/iptv-uk-1/channel-list/country/ireland-iptv'),
    null,
    'Canonical -iptv URL must not redirect'
  );

  // English Ireland IPTV SEO check
  const ieEnSeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.online',
    pathname: `/iptv-uk-1/channel-list/country/${ieSlug}`,
    catalogContext: {
      manifest: MANIFEST,
      country: ie,
      countryChannels: IE_CHANNELS,
      movies: MOVIES,
      series: SERIES,
    },
  });
  assert.equal(ieEnSeo.pageKey, 'channel-country');
  assert.equal(
    ieEnSeo.canonicalUrl,
    'https://royalbritishiptv.online/iptv-uk-1/channel-list/country/ireland-iptv'
  );
  assert.match(ieEnSeo.robots, /^index, follow/);
  assert.match(ieEnSeo.title, /Ireland IPTV/i);
  assert.match(ieEnSeo.description, /Ireland IPTV/i);
  assert.match(ieEnSeo.keywords, /Ireland IPTV/i);
  assert.equal(ieEnSeo.alternates.length, 10, '9 locales + x-default');
  assert.ok(
    ieEnSeo.alternates.some(
      (a) => a.hreflang === 'fr-FR' && a.href === 'https://royalbritishiptv.online/iptv-uk-1/fr/channel-list/country/ireland-iptv'
    )
  );
  const ieGraph = ieEnSeo.jsonLd?.['@graph'] as Array<Record<string, unknown>>;
  assert.ok(ieGraph.some((n) => n['@type'] === 'FAQPage'), 'Country IPTV page must emit FAQPage JSON-LD');
  assert.ok(ieGraph.some((n) => n['@type'] === 'ItemList'), 'Country IPTV page must emit ItemList JSON-LD');

  // Arabic & French Ireland IPTV SEO check
  const ieArSeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.online',
    pathname: `/iptv-uk-1/ar/channel-list/country/${ieSlug}`,
    catalogContext: {
      manifest: MANIFEST,
      country: ie,
      countryChannels: IE_CHANNELS,
      movies: MOVIES,
      series: SERIES,
    },
  });
  assert.equal(ieArSeo.htmlLang, 'ar');
  assert.equal(ieArSeo.htmlDir, 'rtl');
  assert.equal(ieArSeo.canonicalUrl, 'https://royalbritishiptv.online/iptv-uk-1/ar/channel-list/country/ireland-iptv');
  assert.match(ieArSeo.title, /IPTV/);
  assert.ok(/[\u0600-\u06FF]/.test(ieArSeo.title), 'Arabic country title must contain Arabic script');

  // Every one of the 9 languages produces valid, WhatsApp-only IPTV country copy
  for (const lang of ALL_SITE_LANGS) {
    const copy = buildLocalizedCountryIptvCopy({
      lang,
      countryName: ie.name,
      regionName: ie.region,
      liveCount: ie.counts.live,
      sampleChannelNames: IE_CHANNELS.slice(0, 3).map((c) => c.name),
    });
    assert.ok(copy.h1.includes('IPTV'), `${lang} H1 must include IPTV`);
    assert.ok(copy.metaTitle.includes('IPTV'), `${lang} metaTitle must include IPTV`);
    assert.ok(copy.metaDescription.includes('IPTV'), `${lang} metaDescription must include IPTV`);
    assert.ok(copy.tags.length >= 5, `${lang} must expose >=5 keyword tags`);
    assert.equal(copy.faqs.length, 3, `${lang} must expose 3 localized FAQs`);
    assert.equal(/mailto:|telegram|info@royalbritishiptv/i.test(JSON.stringify(copy)), false);
  }

  // Query-parameter filtered URL must be noindex, follow to prevent faceted search bloat
  const querySeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: ukPath,
    hasSearchQuery: true,
    catalogContext: { manifest: MANIFEST, country: uk, countryChannels: UK_CHANNELS },
  });
  assert.equal(querySeo.robots, 'noindex, follow');

  // Movie & Series detail pages have unique self-referencing canonicals
  const sampleMovie = MOVIES[0];
  const moviePath = `/iptv-uk-1/movies/title/${buildMovieSlug(sampleMovie, MOVIES)}`;
  const movieSeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: moviePath,
    catalogContext: { manifest: MANIFEST, movies: MOVIES, movie: sampleMovie },
  });
  assert.equal(movieSeo.pageKey, 'movie-detail');
  assert.equal(movieSeo.canonicalUrl, `https://royalbritishiptv.com${moviePath}`);
  assert.ok(movieSeo.title.includes(sampleMovie.title));

  const sampleSeries = SERIES[0];
  const seriesPath = `/iptv-uk-1/series/title/${buildSeriesSlug(sampleSeries, SERIES)}`;
  const seriesSeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: seriesPath,
    catalogContext: { manifest: MANIFEST, series: SERIES, seriesItem: sampleSeries },
  });
  assert.equal(seriesSeo.pageKey, 'series-detail');
  assert.equal(seriesSeo.canonicalUrl, `https://royalbritishiptv.com${seriesPath}`);
  assert.ok(seriesSeo.title.includes(sampleSeries.title.slice(0, 14)));
});

test('SSR semantic HTML renders localized Country IPTV copy, real channels, keyword tags, FAQs, and escapes HTML', () => {
  const uk = MANIFEST.countries.find((c) => c.code === 'UK')!;
  const html = buildSsrSemanticHtml({
    pathname: '/iptv-uk-1/channel-list/country/united-kingdom-iptv',
    title: 'United Kingdom IPTV Channels',
    description: 'Watch 617 UK live channels in 4K.',
    catalog: {
      manifest: MANIFEST,
      country: uk,
      countryChannels: [
        ...UK_CHANNELS.slice(0, 5),
        {
          id: 'xss-test',
          name: '<script>alert(1)</script> Sports HD',
          countryCode: 'UK',
          category: 'Sports',
          format: '4K',
        },
      ],
      countryMovies: MOVIES.filter((m) => m.countryCode === 'UK').slice(0, 3),
      countrySeries: SERIES.filter((s) => s.countryCode === 'UK').slice(0, 3),
      movies: MOVIES,
      series: SERIES,
    },
  });

  assert.ok(html.includes('United Kingdom IPTV Channels'), 'SSR HTML H1 must include United Kingdom IPTV');
  assert.ok(html.includes(UK_CHANNELS[0].name), 'SSR HTML must list real UK channel names');
  assert.equal(html.includes('<script>alert(1)</script>'), false, 'SSR HTML must escape raw HTML tags');
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(html.includes(`/iptv-uk-1/channel-list/country/ireland-iptv`), 'SSR must link to canonical -iptv country URLs');
  assert.ok(html.includes(`/iptv-uk-1/movies`));
  assert.ok(html.includes(`/iptv-uk-1/series`));
  assert.ok(buildCategorySlug('Action & Thriller') === 'action-and-thriller');

  const frCountryHtml = buildSsrSemanticHtml({
    pathname: '/iptv-uk-1/fr/channel-list/country/ireland-iptv',
    title: 'Ireland IPTV FR',
    description: 'Description FR',
    catalog: {
      manifest: MANIFEST,
      country: MANIFEST.countries.find((c) => c.code === 'IE')!,
      countryChannels: IE_CHANNELS.slice(0, 4),
      movies: MOVIES,
      series: SERIES,
    },
  });
  assert.ok(frCountryHtml.includes('/iptv-uk-1/fr/channel-list/country/'), 'French country SSR should link to /fr/ country URLs');
  assert.ok(frCountryHtml.includes('Ireland IPTV'));
});

test('SSR semantic HTML localizes headings, links, and language switcher for /fr/ and /ar/ directories', () => {
  const frHtml = buildSsrSemanticHtml({
    pathname: '/iptv-uk-1/fr/',
    title: 'French Home',
    description: 'Description FR',
  });
  assert.ok(frHtml.includes('/iptv-uk-1/fr/pricing'), 'French SSR nav should link to /fr/pricing');
  assert.ok(frHtml.includes('/iptv-uk-1/llms.txt'), 'SSR footer should link to llms.txt');
  assert.ok(frHtml.includes('hreflang="ar"'), 'SSR should include crawlable language directory links');

  const arHtml = buildSsrSemanticHtml({
    pathname: '/iptv-uk-1/ar/',
    title: 'Arabic Home',
    description: 'Description AR',
  });
  assert.ok(arHtml.includes('/iptv-uk-1/ar/pricing'), 'Arabic SSR nav should link to /ar/pricing');
  assert.ok(/[\u0600-\u06FF]/.test(arHtml), 'Arabic SSR HTML should include real Arabic script');
});
