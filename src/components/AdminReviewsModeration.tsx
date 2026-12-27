import React, { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Check,
  CheckCircle2,
  Clock,
  Cloud,
  Copy,
  Eye,
  EyeOff,
  Globe,
  ImagePlus,
  Loader2,
  MapPin,
  MessageSquare,
  Pencil,
  RefreshCw,
  RotateCcw,
  Rss,
  Save,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  Tv,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import {
  AdminReviewsPayload,
  CustomerReview,
  DiscussionBridgeStatus,
  ReviewStatus,
  UpdateReviewInput,
} from '../types/review';
import { withBasePath } from '../utils/siteBase';

export interface CloudDbSyncProps {
  connected: boolean;
  email: string | null;
  connecting: boolean;
  error: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
}

export interface DiscussionBridgeProps {
  status: DiscussionBridgeStatus | null;
  syncing: boolean;
  onSyncNow: () => void;
  onChangeReplyStatus: (reviewId: string, replyId: string, status: ReviewStatus) => Promise<void>;
  onDeleteReply: (reviewId: string, replyId: string) => Promise<void>;
}

interface AdminReviewsModerationProps {
  reviewsData: AdminReviewsPayload;
  loading: boolean;
  busyReviewId: string | null;
  onRefresh: () => void;
  onChangeStatus: (reviewId: string, status: ReviewStatus) => Promise<void>;
  onUpdateReview: (
    reviewId: string,
    updates: UpdateReviewInput
  ) => Promise<{ ok: boolean; error?: string }>;
  onDeleteReview: (reviewId: string) => Promise<void>;
  cloudDb?: CloudDbSyncProps;
  discussionBridge?: DiscussionBridgeProps;
}

function resolveReviewImgSrc(url: string): string {
  if (!url) return withBasePath('/assets/images/hero_premier_league_1792306503169.jpg');
  if (url.startsWith('data:image/') || /^https?:\/\//i.test(url)) return url;
  return withBasePath(url);
}

type FilterTab = 'all' | 'landing' | 'seo-only' | 'approved' | 'pending' | 'rejected';

function isLandingEnabled(review: CustomerReview): boolean {
  return review.showOnLanding !== undefined
    ? Boolean(review.showOnLanding)
    : review.source !== 'discussion-board';
}

const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function formatTimestamp(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export const AdminReviewsModeration: React.FC<AdminReviewsModerationProps> = ({
  reviewsData,
  loading,
  busyReviewId,
  onRefresh,
  onChangeStatus,
  onUpdateReview,
  onDeleteReview,
  cloudDb,
  discussionBridge,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [zoomedReview, setZoomedReview] = useState<CustomerReview | null>(null);
  const [copiedUrlKey, setCopiedUrlKey] = useState<string | null>(null);
  const [busyReplyKey, setBusyReplyKey] = useState<string | null>(null);

  const handleCopyUrl = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedUrlKey(key);
      window.setTimeout(() => setCopiedUrlKey((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // Clipboard blocked in some iframe contexts
    }
  };

  // Quick 1-click photo replacement state (works directly on any public/pending/rejected card)
  const [quickPhotoReviewId, setQuickPhotoReviewId] = useState<string | null>(null);
  const [quickUploadingId, setQuickUploadingId] = useState<string | null>(null);
  const [quickFeedback, setQuickFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const quickPhotoInputRef = useRef<HTMLInputElement | null>(null);

  // Edit Review Modal State (works for pending, published/approved, and rejected reviews)
  const [editingReview, setEditingReview] = useState<CustomerReview | null>(null);
  const [editName, setEditName] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editDevice, setEditDevice] = useState('');
  const [editRating, setEditRating] = useState(5);
  const [editStatus, setEditStatus] = useState<ReviewStatus>('pending');
  const [editShowOnLanding, setEditShowOnLanding] = useState<boolean>(true);
  const [editComment, setEditComment] = useState('');
  const [newPhotoDataUrl, setNewPhotoDataUrl] = useState<string | null>(null);
  const [newPhotoFileName, setNewPhotoFileName] = useState<string>('');
  const [editError, setEditError] = useState<string | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  const editPhotoInputRef = useRef<HTMLInputElement | null>(null);

  const triggerQuickPhotoReplace = (reviewId: string) => {
    setQuickFeedback(null);
    setQuickPhotoReviewId(reviewId);
    if (quickPhotoInputRef.current) {
      quickPhotoInputRef.current.value = '';
      quickPhotoInputRef.current.click();
    }
  };

  const handleQuickPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = quickPhotoReviewId;
    e.target.value = '';
    if (!file || !targetId) return;

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setQuickFeedback({ type: 'err', text: 'Please select a JPG, PNG, or WebP photo.' });
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setQuickFeedback({ type: 'err', text: 'Selected photo exceeds the 3 MB size limit.' });
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      setQuickUploadingId(targetId);
      setQuickFeedback(null);
      try {
        const res = await onUpdateReview(targetId, { tvPhotoDataUrl: reader.result });
        if (res.ok) {
          setQuickFeedback({ type: 'ok', text: 'TV setup photo replaced and published immediately.' });
        } else {
          setQuickFeedback({ type: 'err', text: res.error || 'Could not replace photo.' });
        }
      } finally {
        setQuickUploadingId(null);
        setQuickPhotoReviewId(null);
      }
    };
    reader.onerror = () => {
      setQuickFeedback({ type: 'err', text: 'Could not read the selected image file.' });
    };
    reader.readAsDataURL(file);
  };

  const openEditModal = (review: CustomerReview) => {
    setEditingReview(review);
    setEditName(review.customerName);
    setEditCity(review.city);
    setEditDevice(review.deviceUsed || '');
    setEditRating(review.rating);
    setEditStatus(review.status);
    setEditShowOnLanding(isLandingEnabled(review));
    setEditComment(review.comment);
    setNewPhotoDataUrl(null);
    setNewPhotoFileName('');
    setEditError(null);
  };

  const closeEditModal = () => {
    if (isSavingEdit) return;
    setEditingReview(null);
    setNewPhotoDataUrl(null);
    setNewPhotoFileName('');
    setEditError(null);
  };

  const handleReplacementPhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEditError(null);

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setEditError('Please select a JPG, PNG, or WebP photo.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setEditError('Selected photo exceeds the 3 MB size limit. Please pick a smaller image.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewPhotoDataUrl(reader.result);
        setNewPhotoFileName(file.name);
      }
    };
    reader.onerror = () => {
      setEditError('Could not read the selected image file.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingReview) return;
    setEditError(null);

    const trimmedName = editName.trim();
    const trimmedCity = editCity.trim();
    const trimmedComment = editComment.trim();
    const trimmedDevice = editDevice.trim();

    if (trimmedName.length < 2) {
      setEditError('Customer name must be at least 2 characters.');
      return;
    }
    if (trimmedCity.length < 2) {
      setEditError('UK city must be at least 2 characters.');
      return;
    }
    if (trimmedComment.length < 10) {
      setEditError('Review text must be at least 10 characters.');
      return;
    }

    const payload: UpdateReviewInput = {
      customerName: trimmedName,
      city: trimmedCity,
      rating: editRating,
      comment: trimmedComment,
      deviceUsed: trimmedDevice,
      status: editStatus,
      showOnLanding: editShowOnLanding,
    };
    if (newPhotoDataUrl) {
      payload.tvPhotoDataUrl = newPhotoDataUrl;
    }

    setIsSavingEdit(true);
    try {
      const res = await onUpdateReview(editingReview.id, payload);
      if (res.ok) {
        setEditingReview(null);
        setNewPhotoDataUrl(null);
        setNewPhotoFileName('');
      } else {
        setEditError(res.error || 'Could not save review updates.');
      }
    } finally {
      setIsSavingEdit(false);
    }
  };

  const filteredReviews = useMemo(() => {
    if (activeFilter === 'all') return reviewsData.reviews;
    if (activeFilter === 'landing') {
      return reviewsData.reviews.filter((r) => r.status === 'approved' && isLandingEnabled(r));
    }
    if (activeFilter === 'seo-only') {
      return reviewsData.reviews.filter((r) => !isLandingEnabled(r) || r.source === 'discussion-board');
    }
    return reviewsData.reviews.filter((r) => r.status === activeFilter);
  }, [reviewsData.reviews, activeFilter]);

  const landingVisibleCount =
    reviewsData.counts.landingVisible ??
    reviewsData.reviews.filter((r) => r.status === 'approved' && isLandingEnabled(r)).length;
  const seoOnlyCount =
    reviewsData.counts.seoOnly ??
    reviewsData.reviews.filter((r) => !isLandingEnabled(r) || r.source === 'discussion-board')
      .length;

  const filterTabs: Array<{ id: FilterTab; label: string; count: number }> = [
    { id: 'all', label: 'All Reviews', count: reviewsData.counts.all },
    { id: 'landing', label: 'Landing Page Live', count: landingVisibleCount },
    { id: 'seo-only', label: 'Forum / SEO Only', count: seoOnlyCount },
    { id: 'approved', label: 'All Approved', count: reviewsData.counts.approved },
    { id: 'pending', label: 'Pending Approval', count: reviewsData.counts.pending },
    { id: 'rejected', label: 'Rejected / Hidden', count: reviewsData.counts.rejected },
  ];

  return (
    <section className="space-y-6">
      <input
        ref={quickPhotoInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleQuickPhotoChange}
        data-testid="quick-replace-review-photo-input"
        className="hidden"
      />
      {quickFeedback && (
        <div
          role="status"
          className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold border flex items-center justify-between gap-3 ${
            quickFeedback.type === 'ok'
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
              : 'bg-red-950/60 border-[#d30707]/60 text-red-200'
          }`}
        >
          <span>{quickFeedback.text}</span>
          <button
            type="button"
            onClick={() => setQuickFeedback(null)}
            className="text-white/70 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      {/* Summary & Filter Controls */}
      <div className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a] inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              <span>Customer TV Photo Reviews Moderation</span>
            </span>
            <h2 className="text-xl font-extrabold text-white mt-1">
              Approve, Edit Text &amp; Replace TV Photos
            </h2>
            <p className="text-xs sm:text-sm text-[#b0b0b0] mt-1">
              Edit review text, reviewer details, star rating, or replace the TV setup photo on any
              pending, published, or rejected review before or after publishing live.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start md:self-auto">
            {cloudDb && (
              cloudDb.connected ? (
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs font-bold text-emerald-300">
                  <Cloud className="w-3.5 h-3.5 shrink-0" />
                  <span>Cloud DB Synced ({cloudDb.email})</span>
                  <button
                    type="button"
                    onClick={cloudDb.onDisconnect}
                    className="ml-1 text-[11px] underline text-emerald-200 hover:text-white"
                  >
                    Disconnect
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={cloudDb.onConnect}
                  disabled={cloudDb.connecting}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-xs font-bold text-white transition-colors"
                >
                  {cloudDb.connecting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Cloud className="w-3.5 h-3.5" />
                  )}
                  <span>Connect Cloud DB (Permanent Save)</span>
                </button>
              )
            )}
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#242424] hover:bg-[#2f2f2f] border border-white/12 text-xs font-bold text-white shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Reviews</span>
            </button>
          </div>
        </div>
        {cloudDb?.error && (
          <div className="rounded-xl bg-red-950/60 border border-[#d30707]/50 px-4 py-2.5 text-xs text-red-200">
            {cloudDb.error}
          </div>
        )}

        {/* Status Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter customer reviews by approval status"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border inline-flex items-center gap-2 ${
                  isActive
                    ? 'rb-crimson-gradient border-[#d30707] text-white shadow-md shadow-[#d30707]/25'
                    : 'bg-[#242424] border-white/10 text-[#c8c8c8] hover:text-white hover:border-white/25'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] tabular-nums ${
                    isActive ? 'bg-black/30 text-white' : 'bg-white/10 text-white'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Directory Feed & Discussion Board Bridge (Read-Only Config + Security Scanner Status) */}
      {discussionBridge?.status && (
        <div
          data-testid="discussion-bridge-panel"
          className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 inline-flex items-center gap-1.5">
                <Rss className="w-3.5 h-3.5" />
                <span>Product Feed &amp; External Discussion Board Bridge</span>
              </span>
              <h3 className="text-lg font-extrabold text-white mt-1">
                Directory Product Feed &amp; Heavy Security Review Sync
              </h3>
              <p className="text-xs text-[#b0b0b0] mt-1">
                Fetch these feeds on your external discussion board to list this directory as a
                product. Incoming public forum reviews &amp; replies pass multi-layer security
                checks and feed strictly into this site&apos;s Google SEO archive &amp; schema
                (<code className="text-[#e5e5e5]">/iptv-uk-1/community-reviews</code>,{' '}
                <code className="text-[#e5e5e5]">reviews-schema.json</code>,{' '}
                <code className="text-[#e5e5e5]">reviews-feed.xml</code>) — they stay hidden from
                the landing page unless you explicitly enable them.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={discussionBridge.onSyncNow}
                disabled={discussionBridge.syncing || !discussionBridge.status.externalFeedConfigured}
                title={
                  discussionBridge.status.externalFeedConfigured
                    ? 'Fetch and security-scan new reviews & replies from external board now'
                    : 'Set DISCUSSION_BOARD_FEED_URL in server environment secrets to enable pull sync'
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl rb-crimson-gradient hover:brightness-110 disabled:opacity-50 text-xs font-bold text-white transition-all"
              >
                {discussionBridge.syncing ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="w-3.5 h-3.5" />
                )}
                <span>Fetch &amp; Scan Now</span>
              </button>
            </div>
          </div>

          {/* Copyable Feed & Webhook URLs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {[
              {
                key: 'json',
                label: 'Product Feed (JSON)',
                url: discussionBridge.status.productFeedJsonUrl,
              },
              {
                key: 'xml',
                label: 'Product Feed (XML)',
                url: discussionBridge.status.productFeedXmlUrl,
              },
              {
                key: 'webhook',
                label: 'Signed Ingest Webhook (POST)',
                url: discussionBridge.status.ingestWebhookUrl,
              },
            ].map((item) => (
              <div
                key={item.key}
                className="rounded-xl bg-[#222222] border border-white/10 p-3 flex items-center justify-between gap-2 min-w-0"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#999999]">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#e5e5e5] font-mono truncate mt-0.5">{item.url}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyUrl(item.key, item.url)}
                  aria-label={`Copy ${item.label} URL`}
                  className="p-2 rounded-lg bg-[#181818] hover:bg-[#d30707] border border-white/10 text-white shrink-0 transition-colors"
                >
                  {copiedUrlKey === item.key ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Read-Only Security Status & Scan Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold border ${
                  discussionBridge.status.bridgeSecretConfigured
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                    : 'bg-amber-500/15 border-amber-500/35 text-amber-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {discussionBridge.status.bridgeSecretConfigured
                    ? 'Signed Webhook Active'
                    : 'Set DISCUSSION_BRIDGE_SECRET in Secrets'}
                </span>
              </span>

              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold border ${
                  discussionBridge.status.externalFeedConfigured
                    ? 'bg-sky-500/15 border-sky-500/35 text-sky-300'
                    : 'bg-white/5 border-white/15 text-[#b0b0b0]'
                }`}
              >
                <span>
                  {discussionBridge.status.externalFeedConfigured
                    ? 'Pull Sync Connected'
                    : 'Optional Pull URL Not Set'}
                </span>
              </span>

              {typeof reviewsData.counts.pendingReplies === 'number' &&
                reviewsData.counts.pendingReplies > 0 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold bg-amber-400 text-black tabular-nums">
                    <MessageSquare className="w-3 h-3" />
                    <span>{reviewsData.counts.pendingReplies} Pending Replies</span>
                  </span>
                )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#b0b0b0] tabular-nums">
              <span>Scanned: <strong className="text-white">{discussionBridge.status.stats.totalScanned}</strong></span>
              <span>Accepted: <strong className="text-emerald-400">{discussionBridge.status.stats.totalAccepted}</strong></span>
              <span>Quarantined: <strong className="text-amber-300">{discussionBridge.status.stats.totalQuarantined}</strong></span>
              <span>Blocked Threats: <strong className="text-[#ff5a5a]">{discussionBridge.status.stats.totalBlocked}</strong></span>
            </div>
          </div>

          {discussionBridge.status.lastSyncMessage && (
            <p className="text-[11px] text-[#999999]">
              Last Sync ({discussionBridge.status.lastSyncAt ? formatTimestamp(discussionBridge.status.lastSyncAt) : '—'}):{' '}
              <span className="text-[#d4d4d4]">{discussionBridge.status.lastSyncMessage}</span>
            </p>
          )}
        </div>
      )}

      {/* Review Moderation Cards */}
      {loading && reviewsData.reviews.length === 0 ? (
        <div className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-10 text-center">
          <Loader2 className="w-6 h-6 text-[#d30707] animate-spin mx-auto" />
          <p className="text-sm text-[#b0b0b0] mt-2">Loading customer reviews...</p>
        </div>
      ) : filteredReviews.length === 0 ? (
        <div className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-10 text-center space-y-2">
          <p className="text-base font-bold text-white">No reviews in this queue</p>
          <p className="text-xs sm:text-sm text-[#999999]">
            {activeFilter === 'pending'
              ? 'All submitted customer reviews have already been moderated.'
              : 'Switch tabs above to view other customer reviews.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5" data-testid="admin-reviews-list">
          {filteredReviews.map((review) => {
            const isBusy = busyReviewId === review.id;
            return (
              <article
                key={review.id}
                data-review-id={review.id}
                className={`rounded-2xl bg-[#1a1a1a] border overflow-hidden flex flex-col justify-between transition-colors ${
                  review.status === 'pending'
                    ? 'border-amber-500/40'
                    : review.status === 'approved'
                    ? 'border-emerald-500/30'
                    : 'border-white/10 opacity-85'
                }`}
              >
                {/* Top Photo + Info Row */}
                <div className="flex flex-col sm:flex-row">
                  {/* TV Setup Photo */}
                  <div className="relative sm:w-52 shrink-0 aspect-[16/10] sm:aspect-auto bg-black/50 overflow-hidden">
                    <img
                      src={resolveReviewImgSrc(review.tvPhotoUrl)}
                      alt={`TV photo submitted by ${review.customerName} in ${review.city}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 right-2 flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isBusy || quickUploadingId === review.id}
                        onClick={() => triggerQuickPhotoReplace(review.id)}
                        aria-label={`Replace TV photo for ${review.customerName}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#d30707]/90 hover:bg-[#b50606] disabled:opacity-50 text-[11px] font-bold text-white border border-white/25 transition-colors"
                      >
                        {quickUploadingId === review.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <ImagePlus className="w-3 h-3" />
                        )}
                        <span>Replace Image</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setZoomedReview(review)}
                        aria-label={`Inspect TV photo from ${review.customerName}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 hover:bg-[#d30707] text-[11px] font-semibold text-white border border-white/15 transition-colors"
                      >
                        <ZoomIn className="w-3 h-3" />
                        <span>Zoom</span>
                      </button>
                    </div>
                  </div>

                  {/* Review Details */}
                  <div className="p-4 sm:p-5 flex-1 space-y-3 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-white truncate">
                          {review.customerName}
                        </h3>
                        <p className="text-xs text-[#b0b0b0] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-[#ff4a4a] shrink-0" />
                          <span>{review.city}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                            review.status === 'approved'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                              : review.status === 'pending'
                              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/35'
                              : 'bg-red-500/15 text-red-300 border border-red-500/35'
                          }`}
                        >
                          {review.status === 'approved' && <CheckCircle2 className="w-3 h-3" />}
                          {review.status === 'pending' && <Clock className="w-3 h-3" />}
                          {review.status === 'rejected' && <XCircle className="w-3 h-3" />}
                          <span>{review.status === 'approved' ? 'APPROVED' : review.status}</span>
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                            isLandingEnabled(review)
                              ? 'bg-sky-500/15 text-sky-300 border-sky-500/35'
                              : 'bg-purple-500/15 text-purple-200 border-purple-400/35'
                          }`}
                        >
                          {isLandingEnabled(review) ? (
                            <>
                              <Eye className="w-3 h-3" />
                              <span>Landing Page</span>
                            </>
                          ) : (
                            <>
                              <Globe className="w-3 h-3" />
                              <span>SEO Only</span>
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Rating & Device */}
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= review.rating
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-[#555555]'
                            }`}
                          />
                        ))}
                      </div>
                      {review.deviceUsed && (
                        <span className="inline-flex items-center gap-1 text-[#c8c8c8] bg-[#242424] px-2 py-0.5 rounded border border-white/10">
                          <Tv className="w-3 h-3 text-[#d30707]" />
                          <span>{review.deviceUsed}</span>
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-[#e5e5e5] leading-relaxed">
                      &ldquo;{review.comment}&rdquo;
                    </p>

                    <p className="text-[11px] text-[#777777]">
                      Submitted: {formatTimestamp(review.createdAt)}
                      {review.reviewedAt ? ` · Moderated: ${formatTimestamp(review.reviewedAt)}` : ''}
                      {review.source === 'discussion-board'
                        ? ` · Source: ${review.sourcePlatform || 'External Discussion Board'}`
                        : ''}
                    </p>

                    {review.securityAudit && (
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold border ${
                            review.securityAudit.verdict === 'clean'
                              ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                              : 'bg-amber-500/15 border-amber-500/35 text-amber-200'
                          }`}
                        >
                          {review.securityAudit.verdict === 'clean' ? (
                            <ShieldCheck className="w-3 h-3" />
                          ) : (
                            <ShieldAlert className="w-3 h-3" />
                          )}
                          <span>
                            Security: {review.securityAudit.verdict} ({review.securityAudit.riskScore}/100)
                          </span>
                        </span>
                        {review.securityAudit.flags.length > 0 && (
                          <span className="text-amber-300">
                            Flags: {review.securityAudit.flags.join(', ')}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Discussion Board Replies Moderation Queue (shown only when replies exist) */}
                {review.replies && review.replies.length > 0 && discussionBridge && (
                  <div className="px-4 sm:px-5 py-3 bg-[#171717] border-t border-white/10 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff5a5a] inline-flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Discussion Replies ({review.replies.length})</span>
                    </p>
                    <div className="space-y-2">
                      {review.replies.map((reply) => {
                        const rKey = `${review.id}:${reply.id}`;
                        const isReplyBusy = busyReplyKey === rKey;
                        return (
                          <div
                            key={reply.id}
                            className="rounded-xl bg-[#222222] border border-white/10 p-3 space-y-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex flex-wrap items-center gap-2 min-w-0">
                                <span className="font-bold text-white">{reply.authorName}</span>
                                {reply.authorLocation && (
                                  <span className="text-[#999999]">· {reply.authorLocation}</span>
                                )}
                                {reply.sourcePlatform && (
                                  <span className="text-[11px] text-[#888888]">
                                    ({reply.sourcePlatform})
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5">
                                {reply.securityAudit && (
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                      reply.securityAudit.verdict === 'clean'
                                        ? 'bg-emerald-500/15 text-emerald-300'
                                        : 'bg-amber-500/15 text-amber-200'
                                    }`}
                                  >
                                    {reply.securityAudit.verdict} ({reply.securityAudit.riskScore})
                                  </span>
                                )}
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                    reply.status === 'approved'
                                      ? 'bg-emerald-500/15 text-emerald-300'
                                      : reply.status === 'pending'
                                      ? 'bg-amber-500/15 text-amber-300'
                                      : 'bg-red-500/15 text-red-300'
                                  }`}
                                >
                                  {reply.status}
                                </span>
                              </div>
                            </div>
                            <p className="text-xs text-[#e5e5e5] leading-relaxed">{reply.body}</p>
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                              <span className="text-[10px] text-[#777777]">
                                {formatTimestamp(reply.createdAt)}
                              </span>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {reply.status !== 'approved' && (
                                  <button
                                    type="button"
                                    disabled={isReplyBusy}
                                    onClick={async () => {
                                      setBusyReplyKey(rKey);
                                      try {
                                        await discussionBridge.onChangeReplyStatus(
                                          review.id,
                                          reply.id,
                                          'approved'
                                        );
                                      } finally {
                                        setBusyReplyKey(null);
                                      }
                                    }}
                                    aria-label={`Approve reply from ${reply.authorName}`}
                                    className="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-[11px] font-bold text-white"
                                  >
                                    Approve Reply
                                  </button>
                                )}
                                {reply.status !== 'rejected' && (
                                  <button
                                    type="button"
                                    disabled={isReplyBusy}
                                    onClick={async () => {
                                      setBusyReplyKey(rKey);
                                      try {
                                        await discussionBridge.onChangeReplyStatus(
                                          review.id,
                                          reply.id,
                                          'rejected'
                                        );
                                      } finally {
                                        setBusyReplyKey(null);
                                      }
                                    }}
                                    aria-label={`Reject reply from ${reply.authorName}`}
                                    className="px-2.5 py-1 rounded-md bg-[#2c2c2c] hover:bg-amber-600/80 disabled:opacity-50 text-[11px] font-bold text-[#e5e5e5] hover:text-white"
                                  >
                                    Reject
                                  </button>
                                )}
                                <button
                                  type="button"
                                  disabled={isReplyBusy}
                                  onClick={async () => {
                                    setBusyReplyKey(rKey);
                                    try {
                                      await discussionBridge.onDeleteReply(review.id, reply.id);
                                    } finally {
                                      setBusyReplyKey(null);
                                    }
                                  }}
                                  aria-label={`Delete reply from ${reply.authorName}`}
                                  className="px-2.5 py-1 rounded-md bg-red-950/70 hover:bg-[#d30707] disabled:opacity-50 text-[11px] font-bold text-red-200 hover:text-white"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Action Footer */}
                <div className="px-4 sm:px-5 py-3 bg-[#151515] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => openEditModal(review)}
                      aria-label={`Edit review content and image for ${review.customerName}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600/90 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-bold transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit Content &amp; Image</span>
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={async () => {
                        const nextLanding = !isLandingEnabled(review);
                        const res = await onUpdateReview(review.id, { showOnLanding: nextLanding });
                        if (res.ok) {
                          setQuickFeedback({
                            type: 'ok',
                            text: nextLanding
                              ? `${review.customerName}'s review is now enabled on the Landing Page.`
                              : `${review.customerName}'s review is now hidden from the Landing Page (SEO archive only).`,
                          });
                        } else {
                          setQuickFeedback({
                            type: 'err',
                            text: res.error || 'Could not update landing page visibility.',
                          });
                        }
                      }}
                      aria-label={
                        isLandingEnabled(review)
                          ? `Hide ${review.customerName}'s review from landing page (SEO only)`
                          : `Show ${review.customerName}'s review on landing page`
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg disabled:opacity-50 text-xs font-bold transition-colors border ${
                        isLandingEnabled(review)
                          ? 'bg-purple-950/60 hover:bg-purple-800/70 border-purple-400/35 text-purple-200'
                          : 'bg-sky-950/60 hover:bg-sky-700/70 border-sky-400/35 text-sky-200'
                      }`}
                    >
                      {isLandingEnabled(review) ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Hide on Landing (SEO Only)</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Show on Landing Page</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy || quickUploadingId === review.id}
                      onClick={() => triggerQuickPhotoReplace(review.id)}
                      aria-label={`Quick replace image for ${review.customerName}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#d30707]/90 hover:bg-[#b50606] disabled:opacity-50 text-white text-xs font-bold transition-colors"
                    >
                      {quickUploadingId === review.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <ImagePlus className="w-3.5 h-3.5" />
                      )}
                      <span>Replace Image</span>
                    </button>

                    {review.status !== 'approved' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onChangeStatus(review.id, 'approved')}
                        aria-label={`Approve review from ${review.customerName}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold transition-colors"
                      >
                        {isBusy ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        <span>Approve &amp; Publish</span>
                      </button>
                    )}

                    {review.status !== 'rejected' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onChangeStatus(review.id, 'rejected')}
                        aria-label={`Reject review from ${review.customerName}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2a2a2a] hover:bg-amber-600/80 disabled:opacity-50 text-[#e5e5e5] hover:text-white border border-white/10 text-xs font-bold transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>{review.status === 'approved' ? 'Unpublish / Reject' : 'Reject'}</span>
                      </button>
                    )}

                    {review.status === 'rejected' && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => onChangeStatus(review.id, 'pending')}
                        aria-label={`Move review from ${review.customerName} to pending`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#242424] hover:bg-[#303030] border border-white/10 text-xs font-semibold text-[#d4d4d4]"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Move to Pending</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => onDeleteReview(review.id)}
                    aria-label={`Delete review from ${review.customerName}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-950/60 hover:bg-[#d30707] border border-red-500/30 text-red-200 hover:text-white text-xs font-bold transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Review & Replace TV Photo Modal */}
      {editingReview && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit review from ${editingReview.customerName}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEditModal();
          }}
        >
          <div className="relative w-full max-w-2xl rounded-2xl bg-[#1a1a1a] border border-white/15 shadow-2xl overflow-hidden my-auto">
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 bg-[#141414] border-b border-white/10 flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff5a5a]">
                  Admin Review Editor · {editingReview.status}
                </span>
                <h3 className="text-lg font-extrabold text-white">
                  Edit Review &amp; Replace TV Setup Photo
                </h3>
              </div>
              <button
                type="button"
                onClick={closeEditModal}
                disabled={isSavingEdit}
                aria-label="Close review editor"
                className="p-2 rounded-full bg-white/5 hover:bg-[#d30707] text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              {editError && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-950/60 border border-[#d30707]/60 px-4 py-3 text-xs sm:text-sm text-red-200"
                >
                  {editError}
                </div>
              )}

              {/* TV Setup Photo Replacement Section */}
              <div className="rounded-xl bg-[#222222] border border-white/10 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="relative w-full sm:w-44 aspect-[16/10] rounded-lg overflow-hidden bg-black/60 border border-white/10 shrink-0">
                    <img
                      src={newPhotoDataUrl || resolveReviewImgSrc(editingReview.tvPhotoUrl)}
                      alt={`TV photo preview for ${editName || editingReview.customerName}`}
                      className="w-full h-full object-cover"
                    />
                    {newPhotoDataUrl && (
                      <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-emerald-600 text-[10px] font-bold text-white uppercase tracking-wide">
                        New Photo
                      </span>
                    )}
                  </div>

                  <div className="flex-1 space-y-2.5">
                    <div>
                      <p className="text-sm font-bold text-white">TV Setup Photo</p>
                      <p className="text-xs text-[#b0b0b0]">
                        Upload a replacement JPG, PNG, or WebP photo (max 3 MB). Leave unchanged to
                        keep the current photo.
                      </p>
                    </div>

                    <input
                      ref={editPhotoInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleReplacementPhotoSelect}
                      data-testid="edit-review-photo-input"
                      className="hidden"
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => editPhotoInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#d30707] hover:bg-[#b50606] text-white text-xs font-bold transition-colors"
                      >
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>{newPhotoDataUrl ? 'Choose Different Photo' : 'Replace TV Photo'}</span>
                      </button>

                      {newPhotoDataUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setNewPhotoDataUrl(null);
                            setNewPhotoFileName('');
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#2c2c2c] hover:bg-[#383838] border border-white/10 text-xs font-semibold text-[#e5e5e5]"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Keep Original</span>
                        </button>
                      )}
                    </div>

                    {newPhotoFileName && (
                      <p className="text-[11px] text-emerald-300 truncate">
                        Selected: {newPhotoFileName}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Customer Name & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="edit-review-name"
                    className="block text-xs font-semibold text-[#e5e5e5]"
                  >
                    Customer Name
                  </label>
                  <input
                    id="edit-review-name"
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    maxLength={80}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 focus:border-[#d30707] focus:outline-none text-sm text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="edit-review-city"
                    className="block text-xs font-semibold text-[#e5e5e5]"
                  >
                    UK City / Location
                  </label>
                  <input
                    id="edit-review-city"
                    type="text"
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    maxLength={80}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 focus:border-[#d30707] focus:outline-none text-sm text-white"
                  />
                </div>
              </div>

              {/* Device Used & Publication Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="edit-review-device"
                    className="block text-xs font-semibold text-[#e5e5e5]"
                  >
                    Streaming Device (Optional)
                  </label>
                  <input
                    id="edit-review-device"
                    type="text"
                    value={editDevice}
                    onChange={(e) => setEditDevice(e.target.value)}
                    placeholder="e.g. Samsung 65&quot; Smart TV, Firestick 4K"
                    maxLength={80}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 focus:border-[#d30707] focus:outline-none text-sm text-white placeholder-[#777777]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="edit-review-status"
                    className="block text-xs font-semibold text-[#e5e5e5]"
                  >
                    Review Status
                  </label>
                  <select
                    id="edit-review-status"
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as ReviewStatus)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 focus:border-[#d30707] focus:outline-none text-sm text-white"
                  >
                    <option value="pending">Pending Approval</option>
                    <option value="approved">Approved (Published)</option>
                    <option value="rejected">Rejected / Hidden</option>
                  </select>
                </div>
              </div>

              {/* Separate Landing Page Visibility Toggle */}
              <label
                htmlFor="edit-review-show-landing"
                className="flex items-start gap-3 rounded-xl bg-[#222222] border border-white/10 p-3.5 cursor-pointer hover:border-white/25 transition-colors"
              >
                <input
                  id="edit-review-show-landing"
                  type="checkbox"
                  checked={editShowOnLanding}
                  onChange={(e) => setEditShowOnLanding(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded accent-[#d30707]"
                />
                <div className="space-y-0.5">
                  <span className="block text-xs font-bold text-white">
                    Show on Main Landing Page Reviews Marquee
                  </span>
                  <span className="block text-[11px] text-[#b0b0b0] leading-relaxed">
                    Leave unchecked to keep this review strictly in SEO feeds &amp;{' '}
                    <code className="text-[#e5e5e5]">/iptv-uk-1/community-reviews</code> without
                    displaying it on the landing page. External public forum reviews default to
                    unchecked.
                  </span>
                </div>
              </label>

              {/* Star Rating */}
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#e5e5e5]">Star Rating</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      key={starValue}
                      type="button"
                      onClick={() => setEditRating(starValue)}
                      aria-label={`Set rating to ${starValue} star${starValue > 1 ? 's' : ''}`}
                      className="p-1.5 rounded-lg bg-[#242424] hover:bg-[#303030] border border-white/10 transition-colors"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          starValue <= editRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-[#666666]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-xs font-bold text-[#c8c8c8]">{editRating} / 5</span>
                </div>
              </div>

              {/* Review Text */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="edit-review-comment"
                    className="block text-xs font-semibold text-[#e5e5e5]"
                  >
                    Review Text
                  </label>
                  <span className="text-[11px] text-[#888888] tabular-nums">
                    {editComment.length} / 900
                  </span>
                </div>
                <textarea
                  id="edit-review-comment"
                  rows={4}
                  value={editComment}
                  onChange={(e) => setEditComment(e.target.value)}
                  maxLength={900}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 focus:border-[#d30707] focus:outline-none text-sm text-white leading-relaxed"
                />
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isSavingEdit}
                  className="px-4 py-2.5 rounded-xl bg-[#242424] hover:bg-[#303030] border border-white/12 text-xs font-bold text-[#d4d4d4]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl rb-crimson-gradient hover:brightness-110 disabled:opacity-60 text-white text-xs font-bold shadow-lg shadow-[#d30707]/25"
                >
                  {isSavingEdit ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Review Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox for inspecting submitted TV photo */}
      {zoomedReview && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Full TV photo from ${zoomedReview.customerName}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedReview(null);
          }}
        >
          <div className="relative max-w-3xl w-full rounded-2xl bg-[#1a1a1a] border border-white/15 overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setZoomedReview(null)}
              aria-label="Close TV photo zoom"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/75 hover:bg-[#d30707] text-white border border-white/20"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={resolveReviewImgSrc(zoomedReview.tvPhotoUrl)}
                alt={`TV photo from ${zoomedReview.customerName}`}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-white">
                  {zoomedReview.customerName} — {zoomedReview.city}
                </p>
                <p className="text-xs text-[#b0b0b0] mt-0.5">&ldquo;{zoomedReview.comment}&rdquo;</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const target = zoomedReview;
                    setZoomedReview(null);
                    openEditModal(target);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit / Replace Photo</span>
                </button>
                {zoomedReview.status !== 'approved' && (
                  <button
                    type="button"
                    onClick={async () => {
                      const id = zoomedReview.id;
                      setZoomedReview(null);
                      await onChangeStatus(id, 'approved');
                    }}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                  >
                    Approve Now
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
