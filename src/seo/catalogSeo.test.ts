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
  generateBlogsSitemapXml,
  generateChannelsSitemapXml,
  generateMoviesSitemapXml,
  generatePagesSitemapXml,
  generateSeriesSitemapXml,
  generateSitemapIndexXml,
  parseCatalogPath,
} from './catalogSeo';
import { resolveSeoMetadata } from './seoEngine';
import { INITIAL_BLOG_POSTS } from '../data/initialBlogs';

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

function extractLocs(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

test('Modular Sitemap Index & 5 Child Sitemaps cover all 232 countries, 16 categories, 155 movies, 113 series, and all 23+ blogs with ZERO duplicate URLs', () => {
  const origin = 'https://royalbritishiptv.com';
  const indexXml = generateSitemapIndexXml(origin, '2026-12-11');
  const indexLocs = extractLocs(indexXml);

  assert.deepEqual(indexLocs, [
    'https://royalbritishiptv.com/iptv-uk-1/sitemap-pages.xml',
    'https://royalbritishiptv.com/iptv-uk-1/sitemap-blogs.xml',
    'https://royalbritishiptv.com/iptv-uk-1/sitemap-channels.xml',
    'https://royalbritishiptv.com/iptv-uk-1/sitemap-movies.xml',
    'https://royalbritishiptv.com/iptv-uk-1/sitemap-series.xml',
  ]);

  const pagesLocs = extractLocs(generatePagesSitemapXml(origin, INITIAL_BLOG_POSTS, []));
  const blogsLocs = extractLocs(generateBlogsSitemapXml(origin, INITIAL_BLOG_POSTS));
  const channelsLocs = extractLocs(generateChannelsSitemapXml(origin, MANIFEST));
  const moviesLocs = extractLocs(generateMoviesSitemapXml(origin, MOVIES));
  const seriesLocs = extractLocs(generateSeriesSitemapXml(origin, SERIES));

  assert.ok(
    pagesLocs.includes('https://royalbritishiptv.com/iptv-uk-1/community-reviews'),
    'Community reviews SEO archive must be in sitemap-pages.xml'
  );
  assert.ok(
    pagesLocs.includes('https://royalbritishiptv.com/iptv-uk-1/iptv-subscription-12-months-english-premier-league'),
    '12-month EPL landing page must be in sitemap-pages.xml'
  );
  assert.ok(
    pagesLocs.includes('https://royalbritishiptv.com/iptv-uk-1/subscription-epl-iptv'),
    'EPL subscription landing page must be in sitemap-pages.xml'
  );
  assert.equal(blogsLocs.length, INITIAL_BLOG_POSTS.length, 'Every blog article must be in sitemap-blogs.xml');
  assert.equal(
    channelsLocs.length,
    MANIFEST.countries.length + MANIFEST.categories.length,
    'Every one of 232 countries + 16 categories must be in sitemap-channels.xml'
  );
  assert.ok(
    moviesLocs.length >= 1 + MOVIES.length,
    'Movies hub + genre hubs + all 155 movies must be in sitemap-movies.xml'
  );
  assert.ok(
    seriesLocs.length >= 1 + SERIES.length,
    'Series hub + genre hubs + all 113 series must be in sitemap-series.xml'
  );

  // Check ZERO duplicates across ALL 5 child sitemaps combined!
  const combined = [...pagesLocs, ...blogsLocs, ...channelsLocs, ...moviesLocs, ...seriesLocs];
  const unique = new Set(combined);
  assert.equal(
    unique.size,
    combined.length,
    `Detected ${combined.length - unique.size} duplicate URLs across modular sitemaps!`
  );

  // Every single URL must live strictly under /iptv-uk-1/
  for (const loc of combined) {
    assert.ok(
      loc.startsWith('https://royalbritishiptv.com/iptv-uk-1/'),
      `Sitemap URL outside /iptv-uk-1/ base: ${loc}`
    );
  }
});

test('Catalog path parser and SEO metadata produce unique self-canonicals and noindex on search query URLs', () => {
  const uk = MANIFEST.countries.find((c) => c.code === 'UK')!;
  const ukPath = `/iptv-uk-1/channel-list/country/${buildCountrySlug(uk, MANIFEST.countries)}`;
  assert.deepEqual(parseCatalogPath(ukPath), { kind: 'country', slug: 'united-kingdom' });

  const ukSeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: ukPath,
    catalogContext: {
      manifest: MANIFEST,
      country: uk,
      countryChannels: UK_CHANNELS,
      movies: MOVIES,
      series: SERIES,
    },
  });
  assert.equal(ukSeo.pageKey, 'channel-country');
  assert.equal(ukSeo.canonicalUrl, 'https://royalbritishiptv.com/iptv-uk-1/channel-list/country/united-kingdom');
  assert.match(ukSeo.robots, /^index, follow/);
  assert.match(ukSeo.title, /United Kingdom/);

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

test('SSR semantic HTML renders real UK live channels and properly escapes HTML special characters', () => {
  const uk = MANIFEST.countries.find((c) => c.code === 'UK')!;
  const html = buildSsrSemanticHtml({
    pathname: '/iptv-uk-1/channel-list/country/united-kingdom',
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

  assert.ok(html.includes(UK_CHANNELS[0].name), 'SSR HTML must list real UK channel names');
  assert.equal(html.includes('<script>alert(1)</script>'), false, 'SSR HTML must escape raw HTML tags');
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(html.includes(`/iptv-uk-1/channel-list/country/`));
  assert.ok(html.includes(`/iptv-uk-1/movies`));
  assert.ok(html.includes(`/iptv-uk-1/series`));
  assert.ok(buildCategorySlug('Action & Thriller') === 'action-and-thriller');
});
