import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, MapPin, MessageSquare, Star, Tv } from 'lucide-react';
import { CustomerReview, ReviewsSummary } from '../types/review';
import { withBasePath } from '../utils/siteBase';
import { useLanguage } from '../i18n/LanguageContext';

interface CommunityReviewsSeoViewProps {
  onGoHome: () => void;
  onOpenTrialModal: () => void;
  onDataLoaded?: (reviews: CustomerReview[], summary: ReviewsSummary) => void;
}

function formatDate(iso: string, locale: string): string {
  try {
    return new Date(iso).toLocaleDateString(locale || 'en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export const CommunityReviewsSeoView: React.FC<CommunityReviewsSeoViewProps> = ({
  onGoHome,
  onOpenTrialModal,
  onDataLoaded,
}) => {
  const { lp, language } = useLanguage();
  const cr = lp.communityReviews;
  const dateLocale =
    language === 'en'
      ? 'en-GB'
      : language === 'zh'
      ? 'zh-CN'
      : language === 'pt'
      ? 'pt-PT'
      : language === 'hu'
      ? 'hu-HU'
      : language === 'pl'
      ? 'pl-PL'
      : language === 'fr'
      ? 'fr-FR'
      : language === 'es'
      ? 'es-ES'
      : language === 'de'
      ? 'de-DE'
      : 'ar';

  const [reviews, setReviews] = useState<CustomerReview[]>([]);
  const [summary, setSummary] = useState<ReviewsSummary>({
    totalApproved: 0,
    averageRating: 5.0,
    fiveStarCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch(withBasePath('/api/community-reviews'), { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { reviews?: CustomerReview[]; summary?: ReviewsSummary } | null) => {
        if (!active || !data || !Array.isArray(data.reviews)) return;
        setReviews(data.reviews);
        if (data.summary) {
          setSummary(data.summary);
          onDataLoaded?.(data.reviews, data.summary);
        }
      })
      .catch(() => {
        // Keep empty fallback
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [onDataLoaded]);

  return (
    <section className="pt-28 pb-20 bg-[#1a1a1a] min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff5a5a] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{cr.backHome}</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {cr.h1}
            </h1>
            <p className="text-sm text-[#b0b0b0] max-w-2xl">{cr.subtitle}</p>
          </div>

          <div className="flex items-center gap-4 px-5 py-3 rounded-2xl bg-[#242424] border border-white/10 shrink-0">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-extrabold text-white tabular-nums">
                  {summary.averageRating.toFixed(1)}
                </span>
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              </div>
              <p className="text-[11px] text-[#999999] uppercase tracking-wider">{cr.avgRating}</p>
            </div>
            <div className="w-px h-9 bg-white/10" />
            <div>
              <div className="text-2xl font-extrabold text-white tabular-nums">
                {summary.totalApproved}
              </div>
              <p className="text-[11px] text-[#999999] uppercase tracking-wider">
                {cr.verifiedReviews}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-[#b0b0b0]">{cr.loading}</div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl bg-[#242424] border border-white/10 p-10 text-center space-y-3">
            <p className="text-base font-bold text-white">{cr.emptyTitle}</p>
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="rb-pill-cta inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white"
            >
              {cr.emptyCta}
            </button>
          </div>
        ) : (
          <div className="space-y-4" data-testid="community-reviews-archive-list">
            {reviews.map((review) => {
              const approvedReplies = (review.replies || []).filter(
                (rep) => rep.status === 'approved'
              );
              return (
                <article
                  key={review.id}
                  id={`review-${review.id}`}
                  className="rounded-2xl bg-[#242424] border border-white/10 p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-bold text-white flex flex-wrap items-center gap-2">
                        <span>{review.customerName}</span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#b0b0b0]">
                          <MapPin className="w-3.5 h-3.5 text-[#ff4a4a]" />
                          <span>{review.city}, UK</span>
                        </span>
                        {review.sourcePlatform && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#c8c8c8]">
                            {review.sourcePlatform}
                          </span>
                        )}
                      </h2>
                      <p className="text-xs text-[#999999] mt-0.5 tabular-nums">
                        {formatDate(review.createdAt, dateLocale)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} / 5`}
                      >
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= review.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-[#555555]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{cr.verifiedBadge}</span>
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#e5e5e5] leading-relaxed">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  {review.deviceUsed && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-[#b0b0b0]">
                      <Tv className="w-3.5 h-3.5 text-[#d30707]" />
                      <span>{review.deviceUsed}</span>
                    </div>
                  )}

                  {approvedReplies.length > 0 && (
                    <div className="pt-3 mt-2 border-t border-white/10 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a] inline-flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>
                          {cr.repliesTitle} ({approvedReplies.length})
                        </span>
                      </p>
                      <div className="space-y-2">
                        {approvedReplies.map((reply) => (
                          <div
                            key={reply.id}
                            className="rounded-xl bg-[#1a1a1a] border border-white/10 px-4 py-3 space-y-1"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <span className="font-bold text-white">
                                {reply.authorName}
                                {reply.authorLocation ? ` · ${reply.authorLocation}` : ''}
                              </span>
                              <span className="text-[#888888] tabular-nums">
                                {reply.sourcePlatform ? `${reply.sourcePlatform} · ` : ''}
                                {formatDate(reply.createdAt, dateLocale)}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-[#d4d4d4] leading-relaxed">
                              {reply.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
