import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  Star,
  MapPin,
  Camera,
  CheckCircle2,
  Tv,
  PlusCircle,
  ZoomIn,
  X,
  RefreshCw,
} from 'lucide-react';
import { CustomerReview, ReviewsSummary } from '../types/review';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';

const PlaceReviewModal = lazy(() =>
  import('./PlaceReviewModal').then((m) => ({ default: m.PlaceReviewModal }))
);

interface ReviewsSectionProps {
  onOpenAdminReviews?: () => void;
}

const DEFAULT_SUMMARY: ReviewsSummary = {
  totalApproved: 0,
  averageRating: 5.0,
  fiveStarCount: 0,
};

function resolveReviewImgSrc(url: string): string {
  if (!url) return withBasePath('/assets/images/hero_premier_league_1792306503169.jpg');
  if (url.startsWith('data:image/') || /^https?:\/\//i.test(url)) return url;
  return withBasePath(url);
}

function formatReviewDate(iso: string, locale = 'en-GB'): string {
  try {
    return new Date(iso).toLocaleDateString(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = () => {
  const { g, ec } = useLanguage();
  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [summary, setSummary] = useState<ReviewsSummary>(DEFAULT_SUMMARY);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isPlaceModalOpen, setIsPlaceModalOpen] = useState(false);
  const [lightboxReview, setLightboxReview] = useState<CustomerReview | null>(null);

  const fetchApprovedReviews = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      // 1. Fast first paint from Express API without waiting for Firebase SDK download
      let apiData: { reviews?: CustomerReview[]; summary?: ReviewsSummary } | null = null;
      try {
        const res = await fetch(withBasePath('/api/reviews'), { cache: 'no-store' });
        if (res.ok) {
          apiData = (await res.json()) as { reviews?: CustomerReview[]; summary?: ReviewsSummary };
          if (apiData && Array.isArray(apiData.reviews)) {
            setReviews(apiData.reviews);
            if (apiData.summary) setSummary(apiData.summary);
            setLoading(false);
          }
        }
      } catch {
        // Fallback to Firestore below
      }

      // 2. Hydrate persistent Cloud DB reviews in a deferred async chunk
      let fsData: Awaited<
        ReturnType<typeof import('../services/reviewsFirestore').fetchApprovedReviewsFromFirestore>
      > | null = null;
      try {
        const { fetchApprovedReviewsFromFirestore } = await import('../services/reviewsFirestore');
        fsData = await fetchApprovedReviewsFromFirestore();
      } catch {
        fsData = null;
      }

      const isLandingAllowed = (r: CustomerReview): boolean =>
        r.status === 'approved' &&
        (r.showOnLanding !== undefined ? Boolean(r.showOnLanding) : r.source !== 'discussion-board');

      const stripReplies = (r: CustomerReview): CustomerReview => ({ ...r, replies: [] });

      const mergeCuratedLandingReviews = (
        primary: CustomerReview[],
        secondary: CustomerReview[]
      ): CustomerReview[] => {
        const mergedMap = new Map<string, CustomerReview>();
        for (const r of secondary) {
          if (isLandingAllowed(r)) mergedMap.set(r.id, stripReplies(r));
        }
        for (const r of primary) {
          if (isLandingAllowed(r)) {
            mergedMap.set(r.id, stripReplies(r));
          } else {
            mergedMap.delete(r.id);
          }
        }
        return Array.from(mergedMap.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      };

      const computeSummaryFromList = (list: CustomerReview[]): ReviewsSummary => {
        if (list.length === 0) return DEFAULT_SUMMARY;
        const sum = list.reduce((acc, r) => acc + Math.min(5, Math.max(1, r.rating)), 0);
        return {
          totalApproved: list.length,
          averageRating: Number((sum / list.length).toFixed(1)),
          fiveStarCount: list.filter((r) => r.rating === 5).length,
        };
      };

      if (fsData && fsData.seeded) {
        const apiReviews = Array.isArray(apiData?.reviews) ? apiData.reviews : [];
        // Keep landing page strictly curated: merge Firestore curated reviews with Express curated landing reviews,
        // NEVER importing external public forum reviews unless explicitly enabled by admin (showOnLanding: true).
        const combined = mergeCuratedLandingReviews(fsData.reviews, apiReviews);
        setReviews(combined);
        setSummary(computeSummaryFromList(combined));
        return;
      }

      if (fsData && fsData.reviews.length > 0 && (!apiData || !Array.isArray(apiData.reviews))) {
        const curatedFs = fsData.reviews.filter(isLandingAllowed).map(stripReplies);
        setReviews(curatedFs);
        setSummary(computeSummaryFromList(curatedFs));
        return;
      }

      if (apiData && Array.isArray(apiData.reviews)) {
        const curatedApi = apiData.reviews.filter(isLandingAllowed).map(stripReplies);
        if (fsData && fsData.reviews.length > 0) {
          const merged = mergeCuratedLandingReviews(fsData.reviews, curatedApi);
          setReviews(merged);
          setSummary(computeSummaryFromList(merged));
        } else {
          setReviews(curatedApi);
          setSummary(computeSummaryFromList(curatedApi));
        }
        return;
      }

      throw new Error('Could not load customer reviews.');
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load customer reviews.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApprovedReviews();
  }, [fetchApprovedReviews]);

  useEffect(() => {
    if (!lightboxReview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxReview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxReview]);

  // Tile reviews enough times so each half of the marquee easily fills wide desktop screens
  const marqueeHalfItems = useMemo(() => {
    if (reviews.length === 0) return [];
    const minCardsPerHalf = 6;
    const repeatCount = Math.max(1, Math.ceil(minCardsPerHalf / reviews.length));
    const tiled: { review: CustomerReview; key: string }[] = [];
    for (let rep = 0; rep < repeatCount; rep += 1) {
      for (const review of reviews) {
        tiled.push({ review, key: `${review.id}-r${rep}` });
      }
    }
    return tiled;
  }, [reviews]);

  const marqueeDurationSeconds = useMemo(
    () => Math.max(28, Math.round(marqueeHalfItems.length * 6.5)),
    [marqueeHalfItems.length]
  );

  const renderReviewCard = (review: CustomerReview, cardKey: string, isClone = false) => (
    <article
      key={cardKey}
      data-testid={isClone ? undefined : 'review-marquee-card'}
      className="group w-[285px] sm:w-[340px] lg:w-[375px] shrink-0 rounded-2xl bg-[#242424] border border-white/10 hover:border-[#d30707]/50 overflow-hidden flex flex-col transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.3)]"
    >
      {/* Customer TV Setup Photo */}
      <div className="relative aspect-[16/10] w-full bg-[#151515] overflow-hidden shrink-0">
        <img
          src={resolveReviewImgSrc(review.tvPhotoUrl)}
          alt={`TV setup photo shared by ${review.customerName} in ${review.city}`}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

        {/* City Location Label */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
          <MapPin className="w-3.5 h-3.5 text-[#ff4a4a] shrink-0" />
          <span>{review.city}</span>
        </div>

        {/* Enlarge Photo Button */}
        <button
          type="button"
          tabIndex={isClone ? -1 : 0}
          onClick={() => setLightboxReview(review)}
          aria-label={`Enlarge TV photo from ${review.customerName}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-[#d30707] backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white transition-colors"
        >
          <ZoomIn className="w-3.5 h-3.5 shrink-0" />
          <span>{g.reviews.viewTvPhoto}</span>
        </button>
      </div>

      {/* Review Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          {/* Stars & Date */}
          <div className="flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-0.5"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-4 h-4 ${
                    s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-[#555555]'
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] text-[#999999] tabular-nums">
              {formatReviewDate(review.createdAt, ec.dateLocale)}
            </span>
          </div>

          {/* Quote */}
          <p className="text-sm text-[#e5e5e5] leading-relaxed line-clamp-3">
            &ldquo;{review.comment}&rdquo;
          </p>

          {/* Device Metadata */}
          {review.deviceUsed && (
            <div className="flex items-center gap-1.5 text-xs text-[#b0b0b0]">
              <Tv className="w-3.5 h-3.5 text-[#d30707] shrink-0" />
              <span className="truncate">{review.deviceUsed}</span>
            </div>
          )}
        </div>

        {/* Reviewer Name & City Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">{review.customerName}</p>
            <p className="text-xs text-[#999999] flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3 text-[#d30707] shrink-0" />
              <span>{review.city}, UK</span>
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{g.reviews.verified}</span>
          </span>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="reviews-section"
      className="py-16 sm:py-20 bg-[#1a1a1a] border-y border-[#d30707]/15 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Place Review CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[#ff5a5a] text-xs font-bold uppercase tracking-widest mb-2.5">
              <Camera className="w-3.5 h-3.5" />
              <span>{g.reviews.kicker}</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              {g.reviews.titleStart}{' '}
              <span className="text-[#d30707]">{g.reviews.titleHighlight}</span>
            </h2>
            <p className="text-[#b0b0b0] text-sm sm:text-base mt-3 leading-relaxed">
              {g.reviews.sub}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Compact Stats Box */}
            <div className="flex items-center gap-4 px-5 py-3 rounded-2xl bg-[#242424] border border-white/10">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-extrabold text-white tabular-nums">
                    {summary.averageRating.toFixed(1)}
                  </span>
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
                <p className="text-[11px] text-[#999999] uppercase tracking-wider">
                  {g.reviews.avgRating}
                </p>
              </div>
              <div className="w-px h-9 bg-white/10" />
              <div>
                <div className="text-2xl font-extrabold text-white tabular-nums">
                  {summary.totalApproved}
                </div>
                <p className="text-[11px] text-[#999999] uppercase tracking-wider">
                  {g.reviews.approvedReviews}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaceModalOpen(true)}
              className="rb-pill-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white transition-transform active:scale-95 whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{g.reviews.placeReviewBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Loading State (Single Horizontal Row) */}
      {loading && (
        <div className="w-full overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="flex flex-nowrap gap-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="w-[285px] sm:w-[340px] lg:w-[375px] shrink-0 rounded-2xl bg-[#242424] border border-white/10 overflow-hidden animate-pulse"
              >
                <div className="aspect-[16/10] bg-white/5" />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-28 bg-white/10 rounded" />
                  <div className="h-3 w-full bg-white/10 rounded" />
                  <div className="h-3 w-4/5 bg-white/10 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!loading && loadError && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#242424] border border-[#d30707]/40 p-8 text-center space-y-3">
            <p className="text-sm text-red-200">{loadError}</p>
            <button
              type="button"
              onClick={fetchApprovedReviews}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d30707] hover:bg-[#ff1b1b] text-white text-xs font-bold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{g.reviews.retryBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !loadError && reviews.length === 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#242424] border border-white/10 p-10 text-center space-y-4">
            <p className="text-base font-semibold text-white">{g.reviews.emptyTitle}</p>
            <p className="text-sm text-[#b0b0b0] max-w-md mx-auto">{g.reviews.emptySub}</p>
            <button
              type="button"
              onClick={() => setIsPlaceModalOpen(true)}
              className="rb-pill-cta inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{g.reviews.emptyBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* Approved Reviews — Single-Row Seamless Marquee (Desktop & Mobile) */}
      {!loading && !loadError && marqueeHalfItems.length > 0 && (
        <div
          data-testid="approved-reviews-marquee"
          className="reviews-marquee-viewport relative w-full overflow-hidden py-2"
        >
          {/* Left & Right Smooth Edge Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-20 lg:w-28 z-10 bg-gradient-to-r from-[#1a1a1a] via-[#1a1a1a]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-20 lg:w-28 z-10 bg-gradient-to-l from-[#1a1a1a] via-[#1a1a1a]/70 to-transparent"
          />

          <div
            data-testid="approved-reviews-grid"
            data-paused={Boolean(lightboxReview) ? 'true' : 'false'}
            className="reviews-marquee-track"
            style={
              {
                '--reviews-marquee-duration': `${marqueeDurationSeconds}s`,
              } as React.CSSProperties
            }
          >
            {/* Primary Single Row Track */}
            <div className="flex flex-nowrap items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5">
              {marqueeHalfItems.map(({ review, key }) =>
                renderReviewCard(review, `primary-${key}`, false)
              )}
            </div>

            {/* Duplicate Single Row Track for Pixel-Perfect Infinite Loop */}
            <div
              aria-hidden="true"
              className="flex flex-nowrap items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5"
            >
              {marqueeHalfItems.map(({ review, key }) =>
                renderReviewCard(review, `clone-${key}`, true)
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#242424] via-[#2a1717] to-[#242424] border border-[#d30707]/30 p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-white">{g.reviews.bottomTitle}</h3>
            <p className="text-sm text-[#b0b0b0] mt-1">{g.reviews.bottomSub}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsPlaceModalOpen(true)}
            className="rb-pill-cta inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white shrink-0 whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            <span>{g.reviews.bottomBtn}</span>
          </button>
        </div>
      </div>

      {/* Place Review Modal (lazy-loaded only when opened) */}
      {isPlaceModalOpen && (
        <Suspense fallback={null}>
          <PlaceReviewModal
            isOpen={isPlaceModalOpen}
            onClose={() => setIsPlaceModalOpen(false)}
            onSubmitted={fetchApprovedReviews}
          />
        </Suspense>
      )}

      {/* Fullscreen TV Photo Lightbox */}
      {lightboxReview && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`TV setup photo from ${lightboxReview.customerName}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxReview(null);
          }}
        >
          <div className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/15 shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxReview(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 hover:bg-[#d30707] text-white border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={resolveReviewImgSrc(lightboxReview.tvPhotoUrl)}
                alt={`TV setup from ${lightboxReview.customerName} in ${lightboxReview.city}`}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-base font-bold text-white">
                  {lightboxReview.customerName}{' '}
                  <span className="text-[#ff4a4a] font-semibold">· {lightboxReview.city}</span>
                </p>
                <p className="text-sm text-[#c8c8c8] mt-1">&ldquo;{lightboxReview.comment}&rdquo;</p>
              </div>
              <div className="flex items-center gap-0.5 shrink-0">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${
                      s <= lightboxReview.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-[#555555]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
