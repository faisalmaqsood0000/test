import fs from 'fs';
import path from 'path';
import {
  buildCategorySlug,
  buildCountrySlug,
  buildMovieSlug,
  buildSeriesSlug,
  CatalogCategorySummary,
  CatalogCountrySummary,
  CatalogLiveChannel,
  CatalogManifestData,
  CatalogMovieItem,
  CatalogSeoContext,
  CatalogSeriesItem,
  parseCatalogPath,
  stripCountryIptvSuffix,
} from '../src/seo/catalogSeo';
import { extractLangFromPath, withLangBasePath } from '../src/utils/siteBase';

type SearchIndexTuple = [string, string, string, string, string, string];

interface LoadedCatalogIndex {
  manifest: CatalogManifestData;
  movies: CatalogMovieItem[];
  series: CatalogSeriesItem[];
  countryBySlug: Map<string, CatalogCountrySummary>;
  countryByCode: Map<string, CatalogCountrySummary>;
  categoryBySlug: Map<string, CatalogCategorySummary>;
  movieBySlug: Map<string, CatalogMovieItem>;
  seriesBySlug: Map<string, CatalogSeriesItem>;
  movieGenreBySlug: Map<string, string>;
  seriesGenreBySlug: Map<string, string>;
}

let cachedIndex: LoadedCatalogIndex | null = null;
let cachedSearchIndex: SearchIndexTuple[] | null = null;
const countryChannelsCache = new Map<string, CatalogLiveChannel[]>();

function resolveCatalogDir(): string {
  const candidates = [
    path.resolve(process.cwd(), 'public', 'data', 'catalog'),
    path.resolve(process.cwd(), 'dist', 'data', 'catalog'),
    path.resolve(process.cwd(), 'frontend-dist', 'data', 'catalog'),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'manifest.json'))) {
      return dir;
    }
  }
  return candidates[0];
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  } catch (err) {
    console.error(`Failed to read catalog file ${filePath}:`, err);
    return fallback;
  }
}

export function getCatalogIndex(): LoadedCatalogIndex {
  if (cachedIndex) return cachedIndex;

  const catalogDir = resolveCatalogDir();
  const manifest = readJsonFile<CatalogManifestData>(path.join(catalogDir, 'manifest.json'), {
    totals: { countries: 0, liveChannels: 0, movies: 0, series: 0, totalItems: 0, categories: 0 },
    regions: [],
    categories: [],
    countries: [],
  });
  const movies = readJsonFile<CatalogMovieItem[]>(path.join(catalogDir, 'movies.json'), []);
  const series = readJsonFile<CatalogSeriesItem[]>(path.join(catalogDir, 'series.json'), []);

  const countryBySlug = new Map<string, CatalogCountrySummary>();
  const countryByCode = new Map<string, CatalogCountrySummary>();
  for (const country of manifest.countries) {
    const slug = buildCountrySlug(country, manifest.countries);
    countryBySlug.set(slug, country);
    const bareSlug = stripCountryIptvSuffix(slug);
    if (bareSlug && !countryBySlug.has(bareSlug)) {
      countryBySlug.set(bareSlug, country);
    }
    countryByCode.set(country.code.toUpperCase(), country);
  }

  const categoryBySlug = new Map<string, CatalogCategorySummary>();
  for (const cat of manifest.categories) {
    categoryBySlug.set(buildCategorySlug(cat.name), cat);
  }

  const movieBySlug = new Map<string, CatalogMovieItem>();
  const movieGenreBySlug = new Map<string, string>();
  for (const mv of movies) {
    movieBySlug.set(buildMovieSlug(mv, movies), mv);
    movieGenreBySlug.set(buildCategorySlug(mv.category), mv.category);
  }

  const seriesBySlug = new Map<string, CatalogSeriesItem>();
  const seriesGenreBySlug = new Map<string, string>();
  for (const sr of series) {
    seriesBySlug.set(buildSeriesSlug(sr, series), sr);
    seriesGenreBySlug.set(buildCategorySlug(sr.category), sr.category);
  }

  cachedIndex = {
    manifest,
    movies,
    series,
    countryBySlug,
    countryByCode,
    categoryBySlug,
    movieBySlug,
    seriesBySlug,
    movieGenreBySlug,
    seriesGenreBySlug,
  };
  return cachedIndex;
}

export function getCountryLiveChannels(countryCode: string): CatalogLiveChannel[] {
  const normalized = countryCode.toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  if (!normalized) return [];
  if (countryChannelsCache.has(normalized)) {
    return countryChannelsCache.get(normalized)!;
  }
  const catalogDir = resolveCatalogDir();
  const filePath = path.join(catalogDir, 'live-by-country', `${normalized}.json`);
  const channels = readJsonFile<CatalogLiveChannel[]>(filePath, []);
  countryChannelsCache.set(normalized, channels);
  return channels;
}

export function getCategoryLiveChannels(categoryName: string, limit = 500): CatalogLiveChannel[] {
  if (!cachedSearchIndex) {
    const catalogDir = resolveCatalogDir();
    cachedSearchIndex = readJsonFile<SearchIndexTuple[]>(
      path.join(catalogDir, 'live-search-index.json'),
      []
    );
  }

  const targetLower = categoryName.toLowerCase();
  const results: CatalogLiveChannel[] = [];
  for (const tuple of cachedSearchIndex) {
    if (tuple[3]?.toLowerCase() === targetLower) {
      results.push({
        id: tuple[0],
        name: tuple[1],
        countryCode: tuple[2],
        category: tuple[3],
        format: tuple[4],
        network: tuple[5] || undefined,
      });
      if (results.length >= limit) break;
    }
  }
  return results;
}

export function resolveServerCatalogContext(pathname: string): CatalogSeoContext {
  const index = getCatalogIndex();
  const parsed = parseCatalogPath(pathname);

  if (!parsed) {
    return {
      manifest: index.manifest,
      movies: index.movies,
      series: index.series,
    };
  }

  switch (parsed.kind) {
    case 'country': {
      const normalizedSlug = parsed.slug.toLowerCase();
      const country =
        index.countryBySlug.get(normalizedSlug) ||
        index.countryBySlug.get(stripCountryIptvSuffix(normalizedSlug)) ||
        index.countryByCode.get(stripCountryIptvSuffix(normalizedSlug).toUpperCase()) ||
        null;
      if (!country) return { manifest: index.manifest };
      return {
        manifest: index.manifest,
        country,
        countryChannels: getCountryLiveChannels(country.code),
        countryMovies: index.movies.filter((m) => m.countryCode === country.code),
        countrySeries: index.series.filter((s) => s.countryCode === country.code),
        movies: index.movies,
        series: index.series,
      };
    }
    case 'category': {
      const cat = index.categoryBySlug.get(parsed.slug) || null;
      if (!cat) return { manifest: index.manifest };
      return {
        manifest: index.manifest,
        categoryName: cat.name,
        categoryTotalCount: cat.count,
        categoryChannels: getCategoryLiveChannels(cat.name, 450),
      };
    }
    case 'movies-hub':
      return {
        manifest: index.manifest,
        movies: index.movies,
      };
    case 'movies-genre': {
      const genreName = index.movieGenreBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        movies: index.movies,
        genreName,
      };
    }
    case 'movie-detail': {
      const movie = index.movieBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        movies: index.movies,
        movie,
      };
    }
    case 'series-hub':
      return {
        manifest: index.manifest,
        series: index.series,
      };
    case 'series-genre': {
      const genreName = index.seriesGenreBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        series: index.series,
        genreName,
      };
    }
    case 'series-detail': {
      const seriesItem = index.seriesBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        series: index.series,
        seriesItem,
      };
    }
    default:
      return { manifest: index.manifest };
  }
}

/**
 * Returns the permanent 301 redirect target when a visitor or crawler requests a legacy
 * country URL without the `-iptv` suffix (e.g. `/iptv-uk-1/channel-list/country/ireland` ->
 * `/iptv-uk-1/channel-list/country/ireland-iptv`, preserving any language directory prefix).
 */
export function resolveCanonicalCountryRedirect(pathname: string, rawSearch = ''): string | null {
  const parsed = parseCatalogPath(pathname);
  if (parsed?.kind !== 'country') return null;

  const index = getCatalogIndex();
  const normalized = parsed.slug.toLowerCase();
  const country =
    index.countryBySlug.get(normalized) ||
    index.countryBySlug.get(stripCountryIptvSuffix(normalized)) ||
    index.countryByCode.get(stripCountryIptvSuffix(normalized).toUpperCase()) ||
    null;

  if (!country) return null;

  const canonicalSlug = buildCountrySlug(country, index.manifest.countries);
  if (parsed.slug === canonicalSlug) return null;

  const lang = extractLangFromPath(pathname);
  const targetPath = withLangBasePath(`/channel-list/country/${canonicalSlug}`, lang);
  return `${targetPath}${rawSearch}`;
}
