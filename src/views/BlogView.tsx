import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  Loader2,
  Play,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '../data/initialBlogs';
import { CATALOG_STATS } from '../data/catalogStats';
import { BlogPost } from '../types/blog';
import { WhatsAppIcon } from '../components/BrandIcons';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { smoothScrollToTop } from '../utils/smoothScroll';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';

interface BlogViewProps {
  onOpenTrialModal: () => void;
  initialSlug?: string | null;
  onSelectSlug?: (slug: string | null) => void;
  onPostsLoaded?: (posts: BlogPost[]) => void;
}

const BLOG_CATEGORIES = [
  'All',
  'UK Trending',
  'Premier League',
  'Formula 1',
  'Champions League',
  'Boxing & UFC',
  'Rugby',
  'Cricket & Tennis',
  'UK Entertainment',
  'IPTV Guides',
];

const FALLBACK_STADIUM_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg/1280px-Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg';

function formatBlogDate(iso: string, locale = 'en-GB'): string {
  try {
    return new Date(iso).toLocaleDateString(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '2026';
  }
}

export const BlogView: React.FC<BlogViewProps> = ({
  onOpenTrialModal,
  initialSlug = null,
  onSelectSlug,
  onPostsLoaded,
}) => {
  const { g, sp, ec } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialSlug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    setSelectedSlug(initialSlug);
  }, [initialSlug]);

  useEffect(() => {
    let active = true;
    (async () => {
      setIsLoading(true);
      try {
        const res = await fetch(withBasePath('/api/blogs'));
        if (res.ok) {
          const data = (await res.json()) as { posts?: BlogPost[] };
          if (active && Array.isArray(data.posts) && data.posts.length > 0) {
            setPosts(data.posts);
            onPostsLoaded?.(data.posts);
          }
        }
      } catch {
        // Keep seeded posts when offline
      } finally {
        if (active) setIsLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleOpenPost = (slug: string) => {
    setSelectedSlug(slug);
    setOpenFaqIndex(0);
    onSelectSlug?.(slug);
    smoothScrollToTop(450);
  };

  const handleClosePost = () => {
    setSelectedSlug(null);
    onSelectSlug?.(null);
    smoothScrollToTop(350);
  };

  const activePost = useMemo(() => {
    if (!selectedSlug) return null;
    return posts.find((p) => p.slug === selectedSlug) || null;
  }, [posts, selectedSlug]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === 'All' ||
        post.category.toLowerCase() === selectedCategory.toLowerCase() ||
        (selectedCategory === 'UK Trending' &&
          post.tags.some((tag) => tag.toLowerCase() === 'uk trending'));
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.targetKeyword.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, searchQuery]);

  // =========================================================================
  // EDITORIAL 2-COLUMN ARTICLE READER
  // =========================================================================
  if (activePost) {
    const relatedPosts = posts
      .filter((p) => p.slug !== activePost.slug)
      .sort((a, b) =>
        a.category === activePost.category ? -1 : b.category === activePost.category ? 1 : 0
      )
      .slice(0, 3);

    const articleWhatsAppUrl = buildWhatsAppLink({
      source: `Blog Article — ${activePost.title}`,
      message: `Hello Royal British IPTV UK! I just read "${activePost.title}" and would like to start a free 6-hour 4K trial or see Royal plans.`,
      details: [
        `Article: ${activePost.title}`,
        `Category: ${activePost.category}`,
        `Topic: ${activePost.targetKeyword}`,
      ],
    });

    return (
      <article className="min-h-screen bg-[#1e1e1e] py-10 sm:py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Top Editorial Navigation Rule */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/12 mb-8">
            <button
              type="button"
              onClick={handleClosePost}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ff4a4a] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{g.blog.backToBlog}</span>
            </button>
            <div className="flex items-center gap-3 text-xs text-[#b0b0b0]">
              <span className="font-bold uppercase tracking-widest text-[#ff5a5a]">
                {ec.blogCategories[activePost.category] || activePost.category}
              </span>
              <span>·</span>
              <span>{formatBlogDate(activePost.publishedAt, ec.dateLocale)}</span>
              <span>·</span>
              <span>
                {activePost.readingTimeMinutes} {g.blog.minRead}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Reading Column */}
            <div className="lg:col-span-8 space-y-8">
              <header className="space-y-4">
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.15]">
                  {activePost.title}
                </h1>
                <p className="text-base sm:text-lg text-[#c8c8c8] leading-relaxed">
                  {activePost.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#999999] pt-2">
                  <span className="font-semibold text-white">
                    {sp.blogExtra.byPrefix} {activePost.author}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-amber-300 font-medium">
                    <Tag className="w-3.5 h-3.5" />
                    {activePost.targetKeyword}
                  </span>
                </div>
              </header>

              <figure className="rounded-2xl overflow-hidden bg-[#141414] border border-white/10">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={withBasePath(activePost.imageUrl)}
                    alt={activePost.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = FALLBACK_STADIUM_IMAGE;
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 bg-[#141414] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#a6a6a6]">
                  <span className="inline-flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-[#ff4a4a] shrink-0" />
                    <span>{activePost.imageCredit}</span>
                  </span>
                  <a
                    href={activePost.imageSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#ff4a4a] hover:text-white font-semibold"
                  >
                    <span>{sp.blogExtra.photoSource}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </figcaption>
              </figure>

              {/* Editorial Body Sections */}
              <div className="space-y-9">
                {activePost.sections.map((section, idx) => (
                  <section key={idx} className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight border-l-3 border-[#d30707] pl-4">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-[#d4d4d4] text-base leading-8">
                        {para}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pt-1 pl-1">
                        {section.bullets.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-[#e5e5e5] leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d30707] mt-2.5 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              {activePost.faqs.length > 0 && (
                <section className="pt-8 border-t border-white/10 space-y-4">
                  <h2 className="text-xl font-extrabold text-white">{sp.blogExtra.articleQa}</h2>
                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {activePost.faqs.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div key={idx} className="py-4">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            className="w-full flex items-center justify-between gap-4 text-left"
                          >
                            <span className="text-sm sm:text-base font-bold text-white">
                              {faq.question}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-[#ff4a4a] shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-[#999999] shrink-0" />
                            )}
                          </button>
                          {isOpen && (
                            <p className="mt-2.5 text-sm text-[#c8c8c8] leading-relaxed">
                              {faq.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>

            {/* Sticky Editorial Rail */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {activePost.keyTakeaways.length > 0 && (
                <div className="rounded-2xl bg-[#161616] border border-white/10 p-6 space-y-4">
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-[#ff4a4a]">
                    {sp.blogExtra.editorialBriefing}
                  </h2>
                  <ul className="space-y-3">
                    {activePost.keyTakeaways.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#e5e5e5] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl rb-crimson-gradient p-6 space-y-4 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-widest text-white/80">
                  {sp.blogExtra.watchLiveKicker}
                </p>
                <h3 className="text-xl font-extrabold text-white leading-snug">
                  {sp.blogExtra.testChannelsTitle}
                </h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {CATALOG_STATS.formatted.liveChannels} {g.home.statLiveChannels} ·{' '}
                  {CATALOG_STATS.formatted.countries} {g.home.statCountries} ·{' '}
                  {CATALOG_STATS.formatted.moviesAndSeries} {g.home.statMoviesSeries}
                </p>
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onOpenTrialModal}
                    className="w-full py-3 rounded-full bg-white text-[#7b0404] hover:bg-neutral-100 text-sm font-extrabold flex items-center justify-center gap-2 transition-colors"
                  >
                    <Play className="w-4 h-4 fill-[#7b0404]" />
                    <span>{sp.blogExtra.claimTrialBtn}</span>
                  </button>
                  <a
                    href={articleWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{sp.blogExtra.chatWhatsappBtn}</span>
                  </a>
                </div>
              </div>

              {relatedPosts.length > 0 && (
                <div className="rounded-2xl bg-[#161616] border border-white/10 p-6 space-y-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#b0b0b0]">
                    {sp.blogExtra.relatedDispatches}
                  </h3>
                  <div className="divide-y divide-white/10">
                    {relatedPosts.map((rel) => (
                      <a
                        key={rel.id}
                        href={withBasePath(`/blog/${encodeURIComponent(rel.slug)}`)}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          e.preventDefault();
                          handleOpenPost(rel.slug);
                        }}
                        className="group block py-3.5 first:pt-0 last:pb-0"
                      >
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff4a4a]">
                          {ec.blogCategories[rel.category] || rel.category}
                        </p>
                        <h4 className="text-sm font-bold text-white group-hover:text-[#ff6b6b] transition-colors mt-1 line-clamp-2">
                          {rel.title}
                        </h4>
                        <p className="text-[11px] text-[#888888] mt-1">
                          {formatBlogDate(rel.publishedAt, ec.dateLocale)} · {rel.readingTimeMinutes}{' '}
                          {g.blog.minRead}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>
    );
  }

  // =========================================================================
  // BROADSHEET / MAGAZINE EDITORIAL INDEX (DISTINCTIVE REDESIGN)
  // =========================================================================
  const leadStory = filteredPosts[0] || null;
  const dispatchRail = filteredPosts.slice(1, 5);
  const featureRows = filteredPosts.slice(5);

  return (
    <div className="min-h-screen bg-[#1e1e1e] text-white py-10 sm:py-14">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-10">
        {/* Broadsheet Editorial Masthead */}
        <header className="border-y-2 border-white/15 py-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4a4a]">
              <BookOpen className="w-4 h-4 text-[#d30707]" />
              <span>{g.blog.kicker}</span>
              <span className="text-white/25">|</span>
              <span className="text-[#b0b0b0] tabular-nums">{posts.length}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              {g.blog.title}
            </h1>
            <p className="text-sm sm:text-base text-[#b8b8b8] leading-relaxed">
              {g.blog.sub}
            </p>
          </div>

          {/* Search Input Embedded in Masthead */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="blog-search" className="sr-only">
              {g.blog.searchPlaceholder}
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#ff4a4a] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="blog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={g.blog.searchPlaceholder}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141414] border border-white/15 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707]"
              />
            </div>
          </div>
        </header>

        {/* Underline Category Index Bar */}
        <div className="flex items-center gap-6 overflow-x-auto border-b border-white/10 pb-0 no-scrollbar">
          {BLOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`pb-3.5 text-xs sm:text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? 'border-[#d30707] text-white'
                    : 'border-transparent text-[#999999] hover:text-white'
                }`}
              >
                {cat === 'All' ? g.blog.allCategory : ec.blogCategories[cat] || cat}
              </button>
            );
          })}
        </div>

        {isLoading && posts.length === 0 ? (
          <div className="py-20 text-center text-[#b0b0b0] flex flex-col items-center gap-3">
            <Loader2 className="w-7 h-7 animate-spin text-[#ff4a4a]" />
            <span>{g.blog.kicker}...</span>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-2xl bg-[#161616] border border-white/10 p-12 text-center space-y-3">
            <p className="text-white font-bold text-lg">{g.blog.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 rounded-full rb-pill-cta text-white text-xs font-bold"
            >
              {g.blog.showAllBtn}
            </button>
          </div>
        ) : (
          <>
            {/* ASYMMETRIC FRONT PAGE: Lead Cover Story (8 cols) + Numbered Latest Dispatches Rail (4 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {leadStory && (
                <a
                  href={withBasePath(`/blog/${encodeURIComponent(leadStory.slug)}`)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    handleOpenPost(leadStory.slug);
                  }}
                  className="lg:col-span-8 group relative rounded-2xl overflow-hidden bg-[#141414] border border-white/10 hover:border-[#d30707]/60 transition-all flex flex-col justify-end min-h-[430px] sm:min-h-[500px] shadow-2xl"
                >
                  <img
                    src={withBasePath(leadStory.imageUrl)}
                    alt={leadStory.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = FALLBACK_STADIUM_IMAGE;
                    }}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/70 to-black/15" />

                  <div className="relative p-6 sm:p-9 space-y-3.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#ff5a5a]">
                      <span>{g.blog.coverStory}</span>
                      <span className="text-white/35">·</span>
                      <span className="text-white/90">
                        {ec.blogCategories[leadStory.category] || leadStory.category}
                      </span>
                      <span className="text-white/35">·</span>
                      <span className="text-white/75">
                        {leadStory.readingTimeMinutes} {g.blog.minRead}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white group-hover:text-[#ffdede] transition-colors leading-[1.12]">
                      {leadStory.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#d4d4d4] leading-relaxed line-clamp-3">
                      {leadStory.excerpt}
                    </p>
                    <div className="pt-2 flex items-center justify-between gap-4 border-t border-white/15 text-xs text-[#c8c8c8]">
                      <span>
                        {formatBlogDate(leadStory.publishedAt, ec.dateLocale)} · {leadStory.author}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-extrabold text-white group-hover:text-[#ff5a5a] transition-colors">
                        <span>{g.blog.readDispatch}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </a>
              )}

              {/* Numbered Editorial Index Rail */}
              <div className="lg:col-span-4 rounded-2xl bg-[#161616] border border-white/10 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <h2 className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#ff4a4a]">
                      {g.blog.latestBriefings}
                    </h2>
                    <Sparkles className="w-4 h-4 text-[#d30707]" />
                  </div>

                  <div className="divide-y divide-white/10">
                    {dispatchRail.length > 0 ? (
                      dispatchRail.map((post, idx) => (
                        <a
                          key={post.id}
                          href={withBasePath(`/blog/${encodeURIComponent(post.slug)}`)}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            handleOpenPost(post.slug);
                          }}
                          className="group py-4 flex items-start gap-4 transition-colors"
                        >
                          <span className="text-2xl font-black text-[#d30707]/55 group-hover:text-[#ff4a4a] tabular-nums leading-none pt-0.5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1 space-y-1">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff6b6b]">
                              {ec.blogCategories[post.category] || post.category}
                            </p>
                            <h3 className="text-sm font-bold text-white group-hover:text-[#ff6b6b] transition-colors leading-snug line-clamp-2">
                              {post.title}
                            </h3>
                            <p className="text-[11px] text-[#888888] flex items-center gap-2">
                              <span>{formatBlogDate(post.publishedAt, ec.dateLocale)}</span>
                              <span>·</span>
                              <span>
                                {post.readingTimeMinutes} {g.blog.minRead}
                              </span>
                            </p>
                          </div>
                        </a>
                      ))
                    ) : (
                      <p className="py-6 text-xs text-[#999999]">{g.blog.noResults}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="text-xs text-[#a6a6a6]">{g.trialModal.title}</div>
                  <button
                    type="button"
                    onClick={onOpenTrialModal}
                    className="px-4 py-2 rounded-full rb-pill-cta text-white text-xs font-bold whitespace-nowrap"
                  >
                    {g.nav.claimFreeTrial}
                  </button>
                </div>
              </div>
            </div>

            {/* MAGAZINE HORIZONTAL FEATURE ROWS (2-Column Editorial Feed) */}
            {featureRows.length > 0 && (
              <section className="pt-8 border-t border-white/10 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#b0b0b0]">
                    {sp.blogExtra.moreArchive}
                  </h2>
                  <span className="text-xs text-[#888888] tabular-nums">
                    {featureRows.length}{' '}
                    {featureRows.length === 1
                      ? sp.blogExtra.guideSingular
                      : sp.blogExtra.guidePlural}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {featureRows.map((post) => (
                    <article
                      key={post.id}
                      className="group rounded-2xl bg-[#161616] border border-white/10 hover:border-[#d30707]/50 overflow-hidden transition-all"
                    >
                      <a
                        href={withBasePath(`/blog/${encodeURIComponent(post.slug)}`)}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          e.preventDefault();
                          handleOpenPost(post.slug);
                        }}
                        className="grid grid-cols-1 sm:grid-cols-12 h-full"
                      >
                        <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto bg-[#121212] overflow-hidden">
                          <img
                            src={withBasePath(post.imageUrl)}
                            alt={post.imageAlt}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = FALLBACK_STADIUM_IMAGE;
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#ff5a5a]">
                              <span>{ec.blogCategories[post.category] || post.category}</span>
                              <span className="text-white/25">·</span>
                              <span className="text-[#999999] font-medium normal-case">
                                {formatBlogDate(post.publishedAt, ec.dateLocale)}
                              </span>
                            </div>
                            <h3 className="text-base font-extrabold text-white group-hover:text-[#ff6b6b] transition-colors leading-snug line-clamp-2">
                              {post.title}
                            </h3>
                            <p className="text-xs text-[#a6a6a6] leading-relaxed line-clamp-2">
                              {post.excerpt}
                            </p>
                          </div>
                          <div className="flex items-center justify-between pt-2.5 border-t border-white/8 text-xs text-[#999999]">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#d30707]" />
                              {post.readingTimeMinutes} {g.blog.minRead}
                            </span>
                            <span className="inline-flex items-center gap-1 font-bold text-[#ff4a4a]">
                              <span>{sp.blogExtra.readShort}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};
