import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Film,
  Globe,
  Layers,
  Loader2,
  MessageCircle,
  Search,
  Star,
  Tv,
} from 'lucide-react';
import { useGlobalCatalog } from '../hooks/useGlobalCatalog';
import { useLanguage } from '../i18n/LanguageContext';
import { buildLocalizedCountryIptvCopy } from '../i18n/countryIptvSeo';
import {
  buildCategorySlug,
  buildCountrySlug,
  buildMovieSlug,
  buildSeriesSlug,
  CatalogSeoContext,
  parseCatalogPath,
  stripCountryIptvSuffix,
} from '../seo/catalogSeo';
import { CATALOG_STATS } from '../data/catalogStats';
import { buildWhatsAppLink } from '../utils/whatsapp';

interface CatalogDirectoryViewProps {
  pathname: string;
  onNavigatePath: (internalPath: string) => void;
  onOpenTrialModal: () => void;
  onCatalogContextResolved?: (ctx: CatalogSeoContext) => void;
}

const PAGE_LIMIT = 72;

export const CatalogDirectoryView: React.FC<CatalogDirectoryViewProps> = ({
  pathname,
  onNavigatePath,
  onOpenTrialModal,
  onCatalogContextResolved,
}) => {
  const { language, ec, g, langPath } = useLanguage();
  const c = ec.catalog;
  const parsed = useMemo(() => parseCatalogPath(pathname), [pathname]);
  const [filterText, setFilterText] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_LIMIT);

  useEffect(() => {
    setFilterText('');
    setVisibleCount(PAGE_LIMIT);
  }, [pathname]);

  // First load manifest, movies, and series; trigger country or global index dynamically
  const baseCatalog = useGlobalCatalog('ALL', parsed?.kind === 'category');

  const matchedCountry = useMemo(() => {
    if (parsed?.kind !== 'country') return null;
    const rawLower = parsed.slug.toLowerCase();
    const bareLower = stripCountryIptvSuffix(rawLower);
    return (
      baseCatalog.manifest.countries.find((item) => {
        const canonicalSlug = buildCountrySlug(item, baseCatalog.manifest.countries);
        return (
          canonicalSlug === rawLower ||
          stripCountryIptvSuffix(canonicalSlug) === bareLower ||
          item.code.toLowerCase() === bareLower
        );
      }) || null
    );
  }, [parsed, baseCatalog.manifest.countries]);

  const countryCatalog = useGlobalCatalog(
    matchedCountry?.code || 'ALL',
    false
  );

  const matchedCategory = useMemo(() => {
    if (parsed?.kind !== 'category') return null;
    return (
      baseCatalog.manifest.categories.find(
        (cat) => buildCategorySlug(cat.name) === parsed.slug
      ) || null
    );
  }, [parsed, baseCatalog.manifest.categories]);

  const matchedMovie = useMemo(() => {
    if (parsed?.kind !== 'movie-detail') return null;
    return (
      baseCatalog.movies.find(
        (mv) => buildMovieSlug(mv, baseCatalog.movies) === parsed.slug
      ) || null
    );
  }, [parsed, baseCatalog.movies]);

  const matchedMovieGenre = useMemo(() => {
    if (parsed?.kind !== 'movies-genre') return null;
    const found = baseCatalog.movies.find(
      (mv) => buildCategorySlug(mv.category) === parsed.slug
    );
    return found?.category || null;
  }, [parsed, baseCatalog.movies]);

  const matchedSeries = useMemo(() => {
    if (parsed?.kind !== 'series-detail') return null;
    return (
      baseCatalog.series.find(
        (sr) => buildSeriesSlug(sr, baseCatalog.series) === parsed.slug
      ) || null
    );
  }, [parsed, baseCatalog.series]);

  const matchedSeriesGenre = useMemo(() => {
    if (parsed?.kind !== 'series-genre') return null;
    const found = baseCatalog.series.find(
      (sr) => buildCategorySlug(sr.category) === parsed.slug
    );
    return found?.category || null;
  }, [parsed, baseCatalog.series]);

  const countryChannels = useMemo(() => {
    if (!matchedCountry) return [];
    return countryCatalog.liveChannels;
  }, [matchedCountry, countryCatalog.liveChannels]);

  const categoryChannels = useMemo(() => {
    if (!matchedCategory || !baseCatalog.globalSearchChannels) return [];
    const target = matchedCategory.name.toLowerCase();
    return baseCatalog.globalSearchChannels.filter(
      (ch) => ch.category.toLowerCase() === target
    );
  }, [matchedCategory, baseCatalog.globalSearchChannels]);

  useEffect(() => {
    if (!onCatalogContextResolved || !parsed) return;
    onCatalogContextResolved({
      manifest: baseCatalog.manifest,
      country: matchedCountry,
      countryChannels,
      countryMovies: matchedCountry
        ? baseCatalog.movies.filter((m) => m.countryCode === matchedCountry.code)
        : [],
      countrySeries: matchedCountry
        ? baseCatalog.series.filter((s) => s.countryCode === matchedCountry.code)
        : [],
      categoryName: matchedCategory?.name || null,
      categoryTotalCount: matchedCategory?.count,
      categoryChannels,
      movies: baseCatalog.movies,
      series: baseCatalog.series,
      movie: matchedMovie,
      seriesItem: matchedSeries,
      genreName: matchedMovieGenre || matchedSeriesGenre || null,
    });
  }, [
    onCatalogContextResolved,
    parsed,
    baseCatalog.manifest,
    baseCatalog.movies,
    baseCatalog.series,
    matchedCountry,
    countryChannels,
    matchedCategory,
    categoryChannels,
    matchedMovie,
    matchedSeries,
    matchedMovieGenre,
    matchedSeriesGenre,
  ]);

  const translateCategory = (cat: string) => c.categories[cat] || cat;
  const translateRegion = (reg: string) => c.regions[reg] || reg;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, internalPath: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(internalPath);
  };

  if (!parsed) return null;

  // =========================================================================
  // 1. COUNTRY LIVE CHANNELS PAGE (/iptv-uk/channel-list/country/:slug)
  // =========================================================================
  if (parsed.kind === 'country') {
    if (!matchedCountry) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-black text-white">{c.notFoundTitle}</h1>
          <p className="text-sm text-[#b0b0b0]">{c.notFoundSub}</p>
          <a
            href={langPath('/channel-list')}
            onClick={(e) => handleLinkClick(e, '/channel-list')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full rb-pill-cta text-white text-xs font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backToChannels}</span>
          </a>
        </div>
      );
    }

    const q = filterText.trim().toLowerCase();
    const filteredChannels = q
      ? countryChannels.filter(
          (ch) =>
            ch.name.toLowerCase().includes(q) ||
            ch.category.toLowerCase().includes(q) ||
            (ch.network || '').toLowerCase().includes(q)
        )
      : countryChannels;

    const countryMovies = baseCatalog.movies.filter((m) => m.countryCode === matchedCountry.code);
    const countrySeries = baseCatalog.series.filter((s) => s.countryCode === matchedCountry.code);
    const otherCountries = baseCatalog.manifest.countries
      .filter((item) => item.code !== matchedCountry.code)
      .slice(0, 18);

    const countryCopy = buildLocalizedCountryIptvCopy({
      lang: language,
      countryName: matchedCountry.name,
      regionName: translateRegion(matchedCountry.region),
      liveCount: matchedCountry.counts.live,
      sampleChannelNames: countryChannels.slice(0, 4).map((ch) => ch.name),
    });

    const waUrl = buildWhatsAppLink({
      source: `Country IPTV Page (${matchedCountry.name} IPTV)`,
      message: `Hello Royal British IPTV UK! I want to watch ${matchedCountry.name} IPTV channels (${matchedCountry.counts.live} live feeds). Please send me a free 6-hour trial or subscription details.`,
    });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs text-[#b0b0b0]" aria-label="Breadcrumb">
          <a
            href={langPath('/channel-list')}
            onClick={(e) => handleLinkClick(e, '/channel-list')}
            className="hover:text-white inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backToChannels}</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <span className="text-white font-semibold">
            {matchedCountry.flag} {countryCopy.breadcrumbCountry}
          </span>
        </nav>

        {/* Hero Header */}
        <header className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a] inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>{countryCopy.badge}</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              {matchedCountry.flag} {countryCopy.h1}
            </h1>
            <p className="text-xs sm:text-sm text-[#c4c4c4] leading-relaxed">
              {countryCopy.subtitle}
            </p>
            {/* Understated Keyword Tag Strip */}
            <div className="flex flex-wrap gap-1.5 pt-1" aria-label={countryCopy.tagsHeading}>
              {countryCopy.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-semibold text-[#d4d4d4]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{c.watchViaWhatsapp}</span>
            </a>
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="px-5 py-3 rounded-full rb-pill-cta text-white text-xs font-bold"
            >
              {c.startFreeTrial}
            </button>
          </div>
        </header>

        {/* Search Filter */}
        <div className="relative max-w-xl">
          <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b0b0b0]" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => {
              setFilterText(e.target.value);
              setVisibleCount(PAGE_LIMIT);
            }}
            placeholder={c.filterPlaceholder}
            className="w-full ps-10 pe-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/15 text-sm text-white placeholder-[#888] focus:outline-none focus:border-[#d30707]"
          />
        </div>

        {/* Live Channels Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
              <Tv className="w-5 h-5 text-[#d30707]" />
              <span>
                {countryCopy.liveChannelsHeading} ({filteredChannels.length.toLocaleString()})
              </span>
            </h2>
          </div>

          {countryCatalog.isLoadingCountry ? (
            <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center gap-2 text-sm text-[#c4c4c4]">
              <Loader2 className="w-4 h-4 text-[#d30707] animate-spin" />
              <span>{matchedCountry.name} IPTV...</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {filteredChannels.slice(0, visibleCount).map((ch) => (
                  <div
                    key={ch.id}
                    className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="text-[11px] text-[#b0b0b0]">
                        {translateCategory(ch.category)}
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5 leading-snug">
                        {ch.name}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10">
                      <span className="text-[#999] truncate">
                        {ch.network ? `${c.networkPrefix} ${ch.network}` : c.liveBroadcastFeed}
                      </span>
                      <span className="font-mono text-[#ff6b6b] font-semibold shrink-0">
                        {ch.format}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {filteredChannels.length > visibleCount && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_LIMIT)}
                    className="px-6 py-2.5 rounded-full rb-pill-cta text-white text-xs font-bold"
                  >
                    + {(filteredChannels.length - visibleCount).toLocaleString()} {countryCopy.liveChannelsHeading}
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* Country IPTV Editorial Overview & FAQs (Natural Keyword Density across all 9 languages) */}
        <section className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-white">
              {countryCopy.overviewHeading}
            </h2>
            {countryCopy.overviewParagraphs.map((para, idx) => (
              <p key={idx} className="text-sm text-[#c4c4c4] leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <h3 className="text-base font-bold text-white">{countryCopy.faqHeading}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {countryCopy.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#222222] border border-white/8 space-y-1.5"
                >
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {faq.question}
                  </h4>
                  <p className="text-xs text-[#b8b8b8] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Country Featured Movies & Series */}
        {countryMovies.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Film className="w-5 h-5 text-[#d30707]" />
              <span>
                {countryCopy.moviesHeading} ({countryMovies.length})
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {countryMovies.map((mv) => {
                const path = `/movies/title/${buildMovieSlug(mv, baseCatalog.movies)}`;
                return (
                  <a
                    key={mv.id}
                    href={langPath(path)}
                    onClick={(e) => handleLinkClick(e, path)}
                    className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#d30707]/60 transition-colors flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="text-[11px] text-[#b0b0b0]">{translateCategory(mv.category)}</span>
                      <h3 className="text-sm font-bold text-white mt-0.5">{mv.title}</h3>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#ff6b6b] font-mono pt-2 border-t border-white/10">
                      <span>{mv.year} · {mv.format}</span>
                      <span>IMDb {mv.rating}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {countrySeries.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#d30707]" />
              <span>
                {countryCopy.seriesHeading} ({countrySeries.length})
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {countrySeries.map((sr) => {
                const path = `/series/title/${buildSeriesSlug(sr, baseCatalog.series)}`;
                return (
                  <a
                    key={sr.id}
                    href={langPath(path)}
                    onClick={(e) => handleLinkClick(e, path)}
                    className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#d30707]/60 transition-colors flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="text-[11px] text-[#b0b0b0]">{translateCategory(sr.category)}</span>
                      <h3 className="text-sm font-bold text-white mt-0.5">{sr.title}</h3>
                    </div>
                    <div className="text-[11px] text-[#ff6b6b] font-mono pt-2 border-t border-white/10">
                      {sr.seasons} · {sr.releaseDate}
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Internal Links to More Countries */}
        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#b0b0b0]">
            {countryCopy.moreCountriesHeading}
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherCountries.map((other) => {
              const path = `/channel-list/country/${buildCountrySlug(other, baseCatalog.manifest.countries)}`;
              return (
                <a
                  key={other.code}
                  href={langPath(path)}
                  onClick={(e) => handleLinkClick(e, path)}
                  className="px-3 py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-white/10 text-xs text-[#e0e0e0] hover:text-white transition-colors"
                >
                  {other.flag} {other.name} IPTV ({other.counts.live})
                </a>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // 2. CATEGORY CHANNELS PAGE (/iptv-uk/channel-list/category/:slug)
  // =========================================================================
  if (parsed.kind === 'category') {
    const catName = matchedCategory?.name || parsed.slug;
    const q = filterText.trim().toLowerCase();
    const filtered = q
      ? categoryChannels.filter(
          (ch) =>
            ch.name.toLowerCase().includes(q) ||
            ch.countryCode.toLowerCase().includes(q)
        )
      : categoryChannels;

    const waUrl = buildWhatsAppLink({
      source: `Category Page (${catName})`,
      message: `Hello Royal British IPTV UK! I want access to all ${catName} live IPTV channels. Please activate a free 6-hour trial or send subscription details.`,
    });

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-[#b0b0b0]" aria-label="Breadcrumb">
          <a
            href={langPath('/channel-list')}
            onClick={(e) => handleLinkClick(e, '/channel-list')}
            className="hover:text-white inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backToChannels}</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <span className="text-white font-semibold">{translateCategory(catName)}</span>
        </nav>

        <header className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-black text-white">
              {translateCategory(catName)} — {c.liveChannelsHeading}
            </h1>
            <p className="text-xs sm:text-sm text-[#c4c4c4]">
              {(matchedCategory?.count || filtered.length).toLocaleString()} {c.liveChannelsHeading}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{c.watchViaWhatsapp}</span>
            </a>
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="px-5 py-3 rounded-full rb-pill-cta text-white text-xs font-bold"
            >
              {c.startFreeTrial}
            </button>
          </div>
        </header>

        {/* Category Links Bar */}
        <div className="flex flex-wrap gap-2">
          {baseCatalog.manifest.categories.map((cat) => {
            const path = `/channel-list/category/${buildCategorySlug(cat.name)}`;
            const active = cat.name === catName;
            return (
              <a
                key={cat.name}
                href={langPath(path)}
                onClick={(e) => handleLinkClick(e, path)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'rb-crimson-gradient border-[#d30707] text-white'
                    : 'bg-[#1a1a1a] border-white/10 text-[#c8c8c8] hover:text-white'
                }`}
              >
                {translateCategory(cat.name)} ({cat.count.toLocaleString()})
              </a>
            );
          })}
        </div>

        <div className="relative max-w-xl">
          <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b0b0b0]" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => {
              setFilterText(e.target.value);
              setVisibleCount(PAGE_LIMIT);
            }}
            placeholder={c.filterPlaceholder}
            className="w-full ps-10 pe-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/15 text-sm text-white placeholder-[#888] focus:outline-none focus:border-[#d30707]"
          />
        </div>

        {baseCatalog.isLoadingSearchIndex ? (
          <div className="p-8 rounded-2xl bg-[#1a1a1a] border border-white/10 flex items-center justify-center gap-2 text-sm text-[#c4c4c4]">
            <Loader2 className="w-4 h-4 text-[#d30707] animate-spin" />
            <span>{translateCategory(catName)}...</span>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {filtered.slice(0, visibleCount).map((ch) => (
                <div
                  key={ch.id}
                  className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="text-[11px] text-[#b0b0b0]">{ch.countryCode}</div>
                    <div className="text-sm font-bold text-white mt-0.5">{ch.name}</div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10">
                    <span className="text-[#999] truncate">{ch.network || c.liveBroadcastFeed}</span>
                    <span className="font-mono text-[#ff6b6b] font-semibold">{ch.format}</span>
                  </div>
                </div>
              ))}
            </div>
            {filtered.length > visibleCount && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_LIMIT)}
                  className="px-6 py-2.5 rounded-full rb-pill-cta text-white text-xs font-bold"
                >
                  + {(filtered.length - visibleCount).toLocaleString()} {c.liveChannelsHeading}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. MOVIES HUB & GENRE HUB (/iptv-uk/movies, /iptv-uk/movies/:genreSlug)
  // =========================================================================
  if (parsed.kind === 'movies-hub' || parsed.kind === 'movies-genre') {
    const genres = Array.from(new Set(baseCatalog.movies.map((m) => m.category)));
    const genreScoped = matchedMovieGenre
      ? baseCatalog.movies.filter((m) => m.category === matchedMovieGenre)
      : baseCatalog.movies;
    const q = filterText.trim().toLowerCase();
    const filtered = q
      ? genreScoped.filter(
          (m) =>
            m.title.toLowerCase().includes(q) ||
            m.country.toLowerCase().includes(q) ||
            m.year.includes(q)
        )
      : genreScoped;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={langPath('/channel-list')}
            onClick={(e) => handleLinkClick(e, '/channel-list')}
            className="text-xs text-[#b0b0b0] hover:text-white inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backToChannels}</span>
          </a>
          <a
            href={langPath('/series')}
            onClick={(e) => handleLinkClick(e, '/series')}
            className="text-xs font-bold text-[#ff5a5a] hover:text-white inline-flex items-center gap-1"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{c.seriesCatalogBtn}</span>
          </a>
        </div>

        <header className="space-y-2 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            {matchedMovieGenre
              ? `${translateCategory(matchedMovieGenre)} — ${c.moviesHeading}`
              : c.moviesHubTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[#c4c4c4]">{c.moviesHubSub}</p>
        </header>

        {/* Genre Links */}
        <div className="flex flex-wrap gap-2">
          <a
            href={langPath('/movies')}
            onClick={(e) => handleLinkClick(e, '/movies')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              !matchedMovieGenre
                ? 'rb-crimson-gradient border-[#d30707] text-white'
                : 'bg-[#1a1a1a] border-white/10 text-[#c8c8c8] hover:text-white'
            }`}
          >
            {c.allGenres} ({baseCatalog.movies.length})
          </a>
          {genres.map((genre) => {
            const path = `/movies/${buildCategorySlug(genre)}`;
            const isActive = matchedMovieGenre === genre;
            return (
              <a
                key={genre}
                href={langPath(path)}
                onClick={(e) => handleLinkClick(e, path)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isActive
                    ? 'rb-crimson-gradient border-[#d30707] text-white'
                    : 'bg-[#1a1a1a] border-white/10 text-[#c8c8c8] hover:text-white'
                }`}
              >
                {translateCategory(genre)}
              </a>
            );
          })}
        </div>

        <div className="relative max-w-xl">
          <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b0b0b0]" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder={c.filterPlaceholder}
            className="w-full ps-10 pe-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/15 text-sm text-white placeholder-[#888] focus:outline-none focus:border-[#d30707]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filtered.map((mv) => {
            const path = `/movies/title/${buildMovieSlug(mv, baseCatalog.movies)}`;
            return (
              <a
                key={mv.id}
                href={langPath(path)}
                onClick={(e) => handleLinkClick(e, path)}
                className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#d30707]/60 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] text-[#b0b0b0]">
                    {mv.country} · {translateCategory(mv.category)}
                  </div>
                  <h2 className="text-sm font-bold text-white mt-1 leading-snug">{mv.title}</h2>
                </div>
                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10">
                  <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
                    <Star className="w-3 h-3 fill-amber-400" />
                    <span>{mv.rating}</span>
                  </span>
                  <span className="font-mono text-[#ff6b6b] font-semibold">
                    {mv.format} · {mv.year}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 4. INDIVIDUAL MOVIE DETAIL (/iptv-uk/movies/title/:slug)
  // =========================================================================
  if (parsed.kind === 'movie-detail') {
    if (!matchedMovie) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-black text-white">{c.notFoundTitle}</h1>
          <p className="text-sm text-[#b0b0b0]">{c.notFoundSub}</p>
          <a
            href={langPath('/movies')}
            onClick={(e) => handleLinkClick(e, '/movies')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full rb-pill-cta text-white text-xs font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backToMovies}</span>
          </a>
        </div>
      );
    }

    const related = baseCatalog.movies
      .filter((m) => m.id !== matchedMovie.id && m.category === matchedMovie.category)
      .slice(0, 8);
    const countryObj = baseCatalog.manifest.countries.find(
      (item) => item.code === matchedMovie.countryCode
    );
    const waUrl = buildWhatsAppLink({
      source: `Movie Page (${matchedMovie.title})`,
      message: `Hello Royal British IPTV UK! I want to watch "${matchedMovie.title}" (${matchedMovie.year}, ${matchedMovie.format}) on-demand. Please activate a free 6-hour trial or send subscription details.`,
    });

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-[#b0b0b0]" aria-label="Breadcrumb">
          <a
            href={langPath('/movies')}
            onClick={(e) => handleLinkClick(e, '/movies')}
            className="hover:text-white inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backToMovies}</span>
          </a>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <a
            href={langPath(`/movies/${buildCategorySlug(matchedMovie.category)}`)}
            onClick={(e) =>
              handleLinkClick(e, `/movies/${buildCategorySlug(matchedMovie.category)}`)
            }
            className="hover:text-white"
          >
            {translateCategory(matchedMovie.category)}
          </a>
          <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          <span className="text-white font-semibold">{matchedMovie.title}</span>
        </nav>

        <article className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a]">
              {c.onDemandMovie} · {translateCategory(matchedMovie.category)}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-white">
              {matchedMovie.title} ({matchedMovie.year})
            </h1>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
              <div className="text-[11px] text-[#999]">{c.streamQuality}</div>
              <div className="text-sm font-bold text-white mt-0.5">{matchedMovie.format}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
              <div className="text-[11px] text-[#999]">{c.releaseYear}</div>
              <div className="text-sm font-bold text-white mt-0.5">{matchedMovie.year}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
              <div className="text-[11px] text-[#999]">{c.imdbRating}</div>
              <div className="text-sm font-bold text-amber-400 mt-0.5">{matchedMovie.rating} / 10</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
              <div className="text-[11px] text-[#999]">{c.countryOrigin}</div>
              {countryObj ? (
                <a
                  href={langPath(
                    `/channel-list/country/${buildCountrySlug(countryObj, baseCatalog.manifest.countries)}`
                  )}
                  onClick={(e) =>
                    handleLinkClick(
                      e,
                      `/channel-list/country/${buildCountrySlug(countryObj, baseCatalog.manifest.countries)}`
                    )
                  }
                  className="text-sm font-bold text-[#ff5a5a] hover:text-white mt-0.5 inline-block"
                >
                  {countryObj.flag} {matchedMovie.country}
                </a>
              ) : (
                <div className="text-sm font-bold text-white mt-0.5">{matchedMovie.country}</div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{c.watchViaWhatsapp}</span>
            </a>
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="px-6 py-3 rounded-full rb-pill-cta text-white text-xs font-bold"
            >
              {c.startFreeTrial}
            </button>
          </div>
        </article>

        {related.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-lg font-extrabold text-white">{c.relatedTitles}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {related.map((item) => {
                const path = `/movies/title/${buildMovieSlug(item, baseCatalog.movies)}`;
                return (
                  <a
                    key={item.id}
                    href={langPath(path)}
                    onClick={(e) => handleLinkClick(e, path)}
                    className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#d30707]/60 transition-colors"
                  >
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <div className="text-[11px] text-[#ff6b6b] font-mono mt-1">
                      {item.year} · {item.format} · IMDb {item.rating}
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  // =========================================================================
  // 5. SERIES HUB & GENRE HUB (/iptv-uk/series, /iptv-uk/series/:genreSlug)
  // =========================================================================
  if (parsed.kind === 'series-hub' || parsed.kind === 'series-genre') {
    const genres = Array.from(new Set(baseCatalog.series.map((s) => s.category)));
    const genreScoped = matchedSeriesGenre
      ? baseCatalog.series.filter((s) => s.category === matchedSeriesGenre)
      : baseCatalog.series;
    const q = filterText.trim().toLowerCase();
    const filtered = q
      ? genreScoped.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.genre.toLowerCase().includes(q) ||
            s.country.toLowerCase().includes(q)
        )
      : genreScoped;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={langPath('/channel-list')}
            onClick={(e) => handleLinkClick(e, '/channel-list')}
            className="text-xs text-[#b0b0b0] hover:text-white inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{c.backToChannels}</span>
          </a>
          <a
            href={langPath('/movies')}
            onClick={(e) => handleLinkClick(e, '/movies')}
            className="text-xs font-bold text-[#ff5a5a] hover:text-white inline-flex items-center gap-1"
          >
            <Film className="w-3.5 h-3.5" />
            <span>{c.moviesCatalogBtn}</span>
          </a>
        </div>

        <header className="space-y-2 max-w-3xl">
          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            {matchedSeriesGenre
              ? `${translateCategory(matchedSeriesGenre)} — ${c.seriesHeading}`
              : c.seriesHubTitle}
          </h1>
          <p className="text-xs sm:text-sm text-[#c4c4c4]">{c.seriesHubSub}</p>
        </header>

        <div className="flex flex-wrap gap-2">
          <a
            href={langPath('/series')}
            onClick={(e) => handleLinkClick(e, '/series')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              !matchedSeriesGenre
                ? 'rb-crimson-gradient border-[#d30707] text-white'
                : 'bg-[#1a1a1a] border-white/10 text-[#c8c8c8] hover:text-white'
            }`}
          >
            {c.allGenres} ({baseCatalog.series.length})
          </a>
          {genres.map((genre) => {
            const path = `/series/${buildCategorySlug(genre)}`;
            const isActive = matchedSeriesGenre === genre;
            return (
              <a
                key={genre}
                href={langPath(path)}
                onClick={(e) => handleLinkClick(e, path)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isActive
                    ? 'rb-crimson-gradient border-[#d30707] text-white'
                    : 'bg-[#1a1a1a] border-white/10 text-[#c8c8c8] hover:text-white'
                }`}
              >
                {translateCategory(genre)}
              </a>
            );
          })}
        </div>

        <div className="relative max-w-xl">
          <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b0b0b0]" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder={c.filterPlaceholder}
            className="w-full ps-10 pe-4 py-3 rounded-xl bg-[#1a1a1a] border border-white/15 text-sm text-white placeholder-[#888] focus:outline-none focus:border-[#d30707]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filtered.map((sr) => {
            const path = `/series/title/${buildSeriesSlug(sr, baseCatalog.series)}`;
            return (
              <a
                key={sr.id}
                href={langPath(path)}
                onClick={(e) => handleLinkClick(e, path)}
                className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#d30707]/60 transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-[11px] text-[#b0b0b0]">
                    {sr.country} · {translateCategory(sr.category)}
                  </div>
                  <h2 className="text-sm font-bold text-white mt-1 leading-snug">{sr.title}</h2>
                </div>
                <div className="flex items-center justify-between text-[11px] pt-2 border-t border-white/10">
                  <span className="text-[#c4c4c4] truncate">{sr.seasons}</span>
                  <span className="font-mono text-[#ff6b6b] font-semibold shrink-0">
                    {sr.releaseDate}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 6. INDIVIDUAL TV SERIES DETAIL (/iptv-uk/series/title/:slug)
  // =========================================================================
  if (!matchedSeries) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-black text-white">{c.notFoundTitle}</h1>
        <p className="text-sm text-[#b0b0b0]">{c.notFoundSub}</p>
        <a
          href={langPath('/series')}
          onClick={(e) => handleLinkClick(e, '/series')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full rb-pill-cta text-white text-xs font-bold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{c.backToSeries}</span>
        </a>
      </div>
    );
  }

  const relatedSeries = baseCatalog.series
    .filter((s) => s.id !== matchedSeries.id && s.category === matchedSeries.category)
    .slice(0, 8);
  const seriesCountryObj = baseCatalog.manifest.countries.find(
    (item) => item.code === matchedSeries.countryCode
  );
  const seriesWaUrl = buildWhatsAppLink({
    source: `Series Page (${matchedSeries.title})`,
    message: `Hello Royal British IPTV UK! I want to stream "${matchedSeries.title}" (${matchedSeries.seasons}) on-demand. Please activate a free 6-hour trial or send subscription details.`,
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <nav className="flex flex-wrap items-center gap-2 text-xs text-[#b0b0b0]" aria-label="Breadcrumb">
        <a
          href={langPath('/series')}
          onClick={(e) => handleLinkClick(e, '/series')}
          className="hover:text-white inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{c.backToSeries}</span>
        </a>
        <ChevronRight className="w-3.5 h-3.5 opacity-50" />
        <a
          href={langPath(`/series/${buildCategorySlug(matchedSeries.category)}`)}
          onClick={(e) =>
            handleLinkClick(e, `/series/${buildCategorySlug(matchedSeries.category)}`)
          }
          className="hover:text-white"
        >
          {translateCategory(matchedSeries.category)}
        </a>
        <ChevronRight className="w-3.5 h-3.5 opacity-50" />
        <span className="text-white font-semibold">{matchedSeries.title}</span>
      </nav>

      <article className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a]">
            {c.onDemandSeries} · {translateCategory(matchedSeries.category)}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-white">{matchedSeries.title}</h1>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
            <div className="text-[11px] text-[#999]">{c.seasonsLabel}</div>
            <div className="text-sm font-bold text-white mt-0.5">{matchedSeries.seasons}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
            <div className="text-[11px] text-[#999]">{c.genreLabel}</div>
            <div className="text-sm font-bold text-white mt-0.5">{matchedSeries.genre}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
            <div className="text-[11px] text-[#999]">{c.releaseYear}</div>
            <div className="text-sm font-bold text-white mt-0.5">{matchedSeries.releaseDate}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#242424] border border-white/10">
            <div className="text-[11px] text-[#999]">{c.countryOrigin}</div>
            {seriesCountryObj ? (
              <a
                href={langPath(
                  `/channel-list/country/${buildCountrySlug(seriesCountryObj, baseCatalog.manifest.countries)}`
                )}
                onClick={(e) =>
                  handleLinkClick(
                    e,
                    `/channel-list/country/${buildCountrySlug(seriesCountryObj, baseCatalog.manifest.countries)}`
                  )
                }
                className="text-sm font-bold text-[#ff5a5a] hover:text-white mt-0.5 inline-block"
              >
                {seriesCountryObj.flag} {matchedSeries.country}
              </a>
            ) : (
              <div className="text-sm font-bold text-white mt-0.5">{matchedSeries.country}</div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={seriesWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{c.watchViaWhatsapp}</span>
          </a>
          <button
            type="button"
            onClick={onOpenTrialModal}
            className="px-6 py-3 rounded-full rb-pill-cta text-white text-xs font-bold"
          >
            {c.startFreeTrial}
          </button>
        </div>
      </article>

      {relatedSeries.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-white">{c.relatedTitles}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {relatedSeries.map((item) => {
              const path = `/series/title/${buildSeriesSlug(item, baseCatalog.series)}`;
              return (
                <a
                  key={item.id}
                  href={langPath(path)}
                  onClick={(e) => handleLinkClick(e, path)}
                  className="p-4 rounded-xl bg-[#1a1a1a] border border-white/10 hover:border-[#d30707]/60 transition-colors"
                >
                  <div className="text-sm font-bold text-white">{item.title}</div>
                  <div className="text-[11px] text-[#ff6b6b] font-mono mt-1">
                    {item.seasons} · {item.releaseDate}
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
