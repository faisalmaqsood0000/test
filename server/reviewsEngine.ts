import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  AdminReviewsPayload,
  CreateReviewInput,
  CustomerReview,
  DiscussionBridgeStatus,
  PublicReviewsPayload,
  ReviewReply,
  ReviewsSummary,
  ReviewStatus,
  UpdateReviewInput,
} from '../src/types/review';
import {
  DiscussionReplyPayload,
  DiscussionReviewPayload,
  inspectDiscussionReply,
  inspectDiscussionReview,
  validateSafeExternalFeedUrl,
} from './discussionSecurity';
import { SITE_BASE_PATH } from '../src/utils/siteBase';

export interface DiscussionBridgeStoreMeta {
  lastSyncAt: string | null;
  lastSyncStatus: 'idle' | 'ok' | 'error';
  lastSyncMessage: string | null;
  stats: {
    totalScanned: number;
    totalAccepted: number;
    totalQuarantined: number;
    totalBlocked: number;
  };
}

export interface ReviewsStoreSchema {
  version: number;
  reviews: CustomerReview[];
  deletedIds?: string[];
  deletedExternalIds?: string[];
  contentHashes?: string[];
  discussionBridge?: DiscussionBridgeStoreMeta;
}

export interface ParsedImageData {
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  extension: 'jpg' | 'png' | 'webp';
  buffer: Buffer;
}

export const MAX_TV_PHOTO_BYTES = 3 * 1024 * 1024; // 3 MB decoded binary cap
export const REVIEW_UPLOAD_PREFIX = '/api/review-uploads/';

const DEFAULT_DATA_DIR = process.env.PERSISTENT_DATA_DIR
  ? path.resolve(process.env.PERSISTENT_DATA_DIR)
  : path.resolve(process.cwd(), 'data');
const DEFAULT_STORE_PATH = path.join(DEFAULT_DATA_DIR, 'reviews-store.json');
const DEFAULT_UPLOADS_DIR = path.join(DEFAULT_DATA_DIR, 'review-uploads');

const VALID_STATUSES = new Set<ReviewStatus>(['pending', 'approved', 'rejected']);

export const SEEDED_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-tamas-onodi',
    customerName: 'Tamas Onodi',
    city: 'Wokingham',
    rating: 5,
    comment:
      'I like this. Is working. If I have some problems or some questions,  they always very helpful and i get very quickly my answers or they fast fixed.',
    deviceUsed: 'TV',
    tvPhotoUrl: '/iptv-uk-1/assets/images/hero_premier_league_1792306503169.jpg',
    status: 'approved',
    createdAt: '2026-12-14T01:05:00.000Z',
    reviewedAt: '2026-12-14T01:10:00.000Z',
  },
  {
    id: 'rev-seed-1',
    customerName: 'James Thornton',
    city: 'London',
    rating: 5,
    comment:
      'Set up Royal British IPTV on my 65-inch Samsung Smart TV in three minutes. Premier League weekend matches and Sky Sports UHD run smoothly with crisp picture quality and instant channel zapping.',
    deviceUsed: 'Samsung 65" 4K Smart TV',
    tvPhotoUrl: '/iptv-uk-1/assets/images/friends_sports_viewing_1792306503581.jpg',
    status: 'approved',
    createdAt: '2026-11-18T19:30:00.000Z',
    reviewedAt: '2026-11-18T20:00:00.000Z',
  },
  {
    id: 'rev-seed-2',
    customerName: 'Hannah Gallagher',
    city: 'Manchester',
    rating: 5,
    comment:
      'The 12-Month Royal Plan at £60 is unbeatable value. Family film nights on our lounge OLED TV look cinema sharp, the EPG TV guide is neatly organised, and WhatsApp support replied in two minutes.',
    deviceUsed: 'LG OLED + Firestick 4K Max',
    tvPhotoUrl: '/iptv-uk-1/assets/images/family_movie_night_1792306504453.jpg',
    status: 'approved',
    createdAt: '2026-11-24T21:15:00.000Z',
    reviewedAt: '2026-11-24T21:40:00.000Z',
  },
  {
    id: 'rev-seed-3',
    customerName: 'Callum Fraser',
    city: 'Edinburgh',
    rating: 5,
    comment:
      'Tested on my Apple TV 4K and bedroom Firestick. UK entertainment, live football, and boxsets all load right away with zero fuss. Very pleased with the stability on evening matches.',
    deviceUsed: 'Apple TV 4K & Firestick',
    tvPhotoUrl: '/iptv-uk-1/assets/images/devices_streaming_setup_1792306504547.jpg',
    status: 'approved',
    createdAt: '2026-12-01T18:05:00.000Z',
    reviewedAt: '2026-12-01T18:30:00.000Z',
  },
  {
    id: 'rev-seed-pending-1',
    customerName: 'Priya Patel',
    city: 'Birmingham',
    rating: 5,
    comment:
      'Just finished setting up Royal British IPTV on our living room Android TV. Picture quality on live cricket and Sunday football is brilliant — awaiting approval to share our living room setup!',
    deviceUsed: 'Sony Bravia Android TV',
    tvPhotoUrl: '/iptv-uk-1/assets/images/hero_premier_league_1792306503169.jpg',
    status: 'pending',
    createdAt: '2026-12-09T14:20:00.000Z',
    reviewedAt: null,
  },
];

// =========================================================================
// PURE VALIDATION, MAGIC-BYTE CHECKS & AGGREGATION HELPERS
// =========================================================================

export function cleanReviewText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

/**
 * Verifies the actual file magic bytes so spoofed MIME types or HTML/SVG payloads are rejected.
 */
export function detectImageMagicBytes(
  buffer: Buffer
): { mimeType: 'image/jpeg' | 'image/png' | 'image/webp'; extension: 'jpg' | 'png' | 'webp' } | null {
  if (!buffer || buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { mimeType: 'image/jpeg', extension: 'jpg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { mimeType: 'image/png', extension: 'png' };
  }

  // WebP: RIFF....WEBP
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return { mimeType: 'image/webp', extension: 'webp' };
  }

  return null;
}

export function parseAndValidateTvPhotoDataUrl(
  dataUrl: unknown
): { ok: true; data: ParsedImageData } | { ok: false; error: string } {
  if (typeof dataUrl !== 'string' || !dataUrl.trim()) {
    return { ok: false, error: 'Please attach a photo of your TV setup (JPG, PNG, or WebP).' };
  }

  const match = /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
    dataUrl.trim()
  );
  if (!match) {
    return {
      ok: false,
      error: 'Unsupported image format. Only JPG, PNG, and WebP TV photos are accepted.',
    };
  }

  const base64Payload = match[2].replace(/\s+/g, '');
  let buffer: Buffer;
  try {
    buffer = Buffer.from(base64Payload, 'base64');
  } catch {
    return { ok: false, error: 'Could not decode uploaded TV photo.' };
  }

  if (buffer.length < 32) {
    return { ok: false, error: 'Uploaded TV photo appears empty or corrupted.' };
  }
  if (buffer.length > MAX_TV_PHOTO_BYTES) {
    return { ok: false, error: 'TV photo exceeds the 3 MB size limit. Please choose a smaller image.' };
  }

  const detected = detectImageMagicBytes(buffer);
  if (!detected) {
    return {
      ok: false,
      error: 'Invalid image file signature. Please upload a genuine JPG, PNG, or WebP photo.',
    };
  }

  return {
    ok: true,
    data: {
      mimeType: detected.mimeType,
      extension: detected.extension,
      buffer,
    },
  };
}

export function validateReviewSubmission(input: Partial<CreateReviewInput>): {
  ok: boolean;
  error?: string;
  normalized?: {
    customerName: string;
    city: string;
    rating: number;
    comment: string;
    deviceUsed?: string;
    photo: ParsedImageData;
  };
} {
  const customerName = cleanReviewText(input.customerName, 80);
  if (customerName.length < 2) {
    return { ok: false, error: 'Please enter your name (at least 2 characters).' };
  }

  const city = cleanReviewText(input.city, 80);
  if (city.length < 2) {
    return { ok: false, error: 'Please enter your city (e.g. London, Manchester, Birmingham).' };
  }

  const ratingNum = Number(input.rating);
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return { ok: false, error: 'Please choose a star rating between 1 and 5.' };
  }

  const comment = cleanReviewText(input.comment, 900);
  if (comment.length < 10) {
    return { ok: false, error: 'Please share a short review (at least 10 characters).' };
  }

  const deviceUsed = cleanReviewText(input.deviceUsed, 80) || undefined;

  const photoResult = parseAndValidateTvPhotoDataUrl(input.tvPhotoDataUrl);
  if (!photoResult.ok) {
    return { ok: false, error: photoResult.error };
  }

  return {
    ok: true,
    normalized: {
      customerName,
      city,
      rating: ratingNum,
      comment,
      deviceUsed,
      photo: photoResult.data,
    },
  };
}

export function validateReviewUpdate(input: Partial<UpdateReviewInput>): {
  ok: boolean;
  error?: string;
  normalized?: {
    customerName?: string;
    city?: string;
    rating?: number;
    comment?: string;
    deviceUsed?: string;
    hasDeviceUsed?: boolean;
    status?: ReviewStatus;
    showOnLanding?: boolean;
    photo?: ParsedImageData;
  };
} {
  if (!input || typeof input !== 'object') {
    return { ok: false, error: 'Invalid review update payload.' };
  }

  const normalized: {
    customerName?: string;
    city?: string;
    rating?: number;
    comment?: string;
    deviceUsed?: string;
    hasDeviceUsed?: boolean;
    status?: ReviewStatus;
    showOnLanding?: boolean;
    photo?: ParsedImageData;
  } = {};

  let changedCount = 0;

  if (input.customerName !== undefined) {
    const customerName = cleanReviewText(input.customerName, 80);
    if (customerName.length < 2) {
      return { ok: false, error: 'Customer name must be at least 2 characters.' };
    }
    normalized.customerName = customerName;
    changedCount += 1;
  }

  if (input.city !== undefined) {
    const city = cleanReviewText(input.city, 80);
    if (city.length < 2) {
      return { ok: false, error: 'City must be at least 2 characters.' };
    }
    normalized.city = city;
    changedCount += 1;
  }

  if (input.rating !== undefined) {
    const ratingNum = Number(input.rating);
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return { ok: false, error: 'Rating must be a whole number between 1 and 5.' };
    }
    normalized.rating = ratingNum;
    changedCount += 1;
  }

  if (input.comment !== undefined) {
    const comment = cleanReviewText(input.comment, 900);
    if (comment.length < 10) {
      return { ok: false, error: 'Review text must be at least 10 characters.' };
    }
    normalized.comment = comment;
    changedCount += 1;
  }

  if (input.deviceUsed !== undefined) {
    const deviceUsed = cleanReviewText(input.deviceUsed, 80);
    normalized.deviceUsed = deviceUsed || undefined;
    normalized.hasDeviceUsed = true;
    changedCount += 1;
  }

  if (input.status !== undefined) {
    if (typeof input.status !== 'string' || !VALID_STATUSES.has(input.status as ReviewStatus)) {
      return { ok: false, error: 'Status must be one of: pending, approved, rejected.' };
    }
    normalized.status = input.status as ReviewStatus;
    changedCount += 1;
  }

  if (input.showOnLanding !== undefined) {
    if (typeof input.showOnLanding !== 'boolean') {
      return { ok: false, error: 'showOnLanding must be a boolean.' };
    }
    normalized.showOnLanding = input.showOnLanding;
    changedCount += 1;
  }

  if (typeof input.tvPhotoDataUrl === 'string' && input.tvPhotoDataUrl.trim().length > 0) {
    const photoResult = parseAndValidateTvPhotoDataUrl(input.tvPhotoDataUrl);
    if (!photoResult.ok) {
      return { ok: false, error: photoResult.error };
    }
    normalized.photo = photoResult.data;
    changedCount += 1;
  }

  if (changedCount === 0) {
    return { ok: false, error: 'Provide at least one field or a replacement photo to update.' };
  }

  return { ok: true, normalized };
}

export function computeReviewsSummary(reviews: CustomerReview[]): ReviewsSummary {
  const approved = reviews.filter((r) => r.status === 'approved');
  if (approved.length === 0) {
    return {
      totalApproved: 0,
      averageRating: 0,
      fiveStarCount: 0,
    };
  }
  const sum = approved.reduce((acc, r) => acc + Math.min(5, Math.max(1, r.rating)), 0);
  const fiveStarCount = approved.filter((r) => r.rating === 5).length;
  return {
    totalApproved: approved.length,
    averageRating: Number((sum / approved.length).toFixed(1)),
    fiveStarCount,
  };
}

export function isSafeReviewUploadFilename(filename: string): boolean {
  return /^tv-[a-f0-9-]{8,64}\.(?:jpg|png|webp)$/i.test(filename);
}

/**
 * Resolves an upload filename safely inside uploadsDir with trailing-separator confinement.
 */
export function resolveConfinedUploadPath(
  filename: string,
  uploadsDir: string = DEFAULT_UPLOADS_DIR
): string | null {
  if (!isSafeReviewUploadFilename(filename)) return null;
  const resolvedRoot = path.resolve(uploadsDir);
  const candidate = path.resolve(resolvedRoot, filename);
  if (!candidate.startsWith(resolvedRoot + path.sep)) {
    return null;
  }
  return candidate;
}

export function mimeTypeFromFilename(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  return 'image/jpeg';
}

// =========================================================================
// RATE LIMITING FOR PUBLIC REVIEW SUBMISSIONS
// =========================================================================

const REVIEW_RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REVIEWS_PER_WINDOW = 8;
const reviewSubmissionTracker = new Map<string, number[]>();

export function checkReviewSubmitRateLimit(
  clientIp: string,
  nowMs: number = Date.now()
): { allowed: boolean; retryAfterSec?: number } {
  const key = clientIp || 'unknown';
  const existing = reviewSubmissionTracker.get(key) || [];
  const recent = existing.filter((ts) => nowMs - ts < REVIEW_RATE_WINDOW_MS);
  if (recent.length >= MAX_REVIEWS_PER_WINDOW) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + REVIEW_RATE_WINDOW_MS - nowMs) / 1000));
    reviewSubmissionTracker.set(key, recent);
    return { allowed: false, retryAfterSec };
  }
  reviewSubmissionTracker.set(key, recent);
  return { allowed: true };
}

export function recordReviewSubmissionAttempt(clientIp: string, nowMs: number = Date.now()): void {
  const key = clientIp || 'unknown';
  const existing = reviewSubmissionTracker.get(key) || [];
  const recent = existing.filter((ts) => nowMs - ts < REVIEW_RATE_WINDOW_MS);
  recent.push(nowMs);
  reviewSubmissionTracker.set(key, recent);
}

// =========================================================================
// FILE-BACKED STORAGE ENGINE (CONFIGURABLE PATHS FOR DETERMINISTIC TESTS)
// =========================================================================

export interface ReviewsStorageOptions {
  storePath?: string;
  uploadsDir?: string;
}

function ensureStorageDirs(storePath: string, uploadsDir: string) {
  const storeDir = path.dirname(storePath);
  if (!fs.existsSync(storeDir)) {
    fs.mkdirSync(storeDir, { recursive: true });
  }
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
}

function migratePhotoUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  if (url.startsWith('/src/assets/images/')) {
    return `/iptv-uk-1/assets/images/${url.slice('/src/assets/images/'.length)}`;
  }
  if (url.startsWith('/iptv-uk/assets/')) {
    return `/iptv-uk-1/assets/${url.slice('/iptv-uk/assets/'.length)}`;
  }
  return url;
}

export function loadReviewsStore(options: ReviewsStorageOptions = {}): ReviewsStoreSchema {
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  ensureStorageDirs(storePath, uploadsDir);

  if (fs.existsSync(storePath)) {
    try {
      const raw = fs.readFileSync(storePath, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<ReviewsStoreSchema>;
      if (Array.isArray(parsed.reviews)) {
        const deletedIds = Array.isArray(parsed.deletedIds)
          ? parsed.deletedIds.filter((id): id is string => typeof id === 'string')
          : [];
        const deletedSet = new Set(deletedIds);

        let needsSave = (parsed.version ?? 1) < 2;
        const normalizedReviews = parsed.reviews.map((review) => {
          const nextPhoto = migratePhotoUrl(review.tvPhotoUrl);
          if (nextPhoto !== review.tvPhotoUrl) {
            needsSave = true;
            return { ...review, tvPhotoUrl: nextPhoto };
          }
          return review;
        });

        // One-time migration from v1 -> v2: ensure live Tamas Onodi review is preserved unless manually deleted
        if ((parsed.version ?? 1) < 2) {
          const tamasSeed = SEEDED_REVIEWS.find((r) => r.id === 'rev-tamas-onodi');
          if (
            tamasSeed &&
            !deletedSet.has(tamasSeed.id) &&
            !normalizedReviews.some((r) => r.id === tamasSeed.id)
          ) {
            normalizedReviews.unshift({ ...tamasSeed });
          }
        }

        const deletedExternalIds = Array.isArray(parsed.deletedExternalIds)
          ? parsed.deletedExternalIds.filter((id): id is string => typeof id === 'string')
          : [];
        const contentHashes = Array.isArray(parsed.contentHashes)
          ? parsed.contentHashes.filter((h): h is string => typeof h === 'string').slice(-5000)
          : [];

        const result: ReviewsStoreSchema = {
          version: 2,
          reviews: normalizedReviews,
          deletedIds,
          deletedExternalIds,
          contentHashes,
          discussionBridge: parsed.discussionBridge || {
            lastSyncAt: null,
            lastSyncStatus: 'idle',
            lastSyncMessage: null,
            stats: {
              totalScanned: 0,
              totalAccepted: 0,
              totalQuarantined: 0,
              totalBlocked: 0,
            },
          },
        };
        if (needsSave) {
          saveReviewsStore(result, options);
        }
        return result;
      }
    } catch {
      // Recover with seeded reviews if corrupted
    }
  }

  const initial: ReviewsStoreSchema = {
    version: 2,
    reviews: SEEDED_REVIEWS.map((r) => ({ ...r })),
    deletedIds: [],
    deletedExternalIds: [],
    contentHashes: [],
    discussionBridge: {
      lastSyncAt: null,
      lastSyncStatus: 'idle',
      lastSyncMessage: null,
      stats: {
        totalScanned: 0,
        totalAccepted: 0,
        totalQuarantined: 0,
        totalBlocked: 0,
      },
    },
  };
  saveReviewsStore(initial, options);
  return initial;
}

export function saveReviewsStore(
  store: ReviewsStoreSchema,
  options: ReviewsStorageOptions = {}
): void {
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  ensureStorageDirs(storePath, uploadsDir);
  const tmpPath = `${storePath}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpPath, storePath);
}

/**
 * Determines whether an approved review should appear visually on the landing page.
 * Direct/curated reviews default to visible (`true`), while external forum reviews
 * (`source === 'discussion-board'`) default to hidden (`false` — SEO feed only)
 * unless the admin explicitly enables `showOnLanding: true`.
 */
export function isReviewVisibleOnLanding(review: CustomerReview): boolean {
  if (review.status !== 'approved') return false;
  if (typeof review.showOnLanding === 'boolean') return review.showOnLanding;
  return review.source !== 'discussion-board';
}

/**
 * Public Landing Page reviews payload: returns ONLY admin-curated landing reviews
 * (`isReviewVisibleOnLanding`) without public forum cards or forum reply clutter.
 */
export function getPublicReviewsPayload(options: ReviewsStorageOptions = {}): PublicReviewsPayload {
  const store = loadReviewsStore(options);
  const landingApproved = store.reviews
    .filter((r) => isReviewVisibleOnLanding(r))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((r) => ({
      id: r.id,
      customerName: r.customerName,
      city: r.city,
      rating: r.rating,
      comment: r.comment,
      deviceUsed: r.deviceUsed,
      tvPhotoUrl: r.tvPhotoUrl,
      status: r.status,
      showOnLanding: true,
      createdAt: r.createdAt,
      reviewedAt: r.reviewedAt,
      source: r.source,
      sourcePlatform: r.sourcePlatform,
      replies: [],
    }));

  return {
    reviews: landingApproved,
    summary: computeReviewsSummary(landingApproved),
  };
}

/**
 * Full SEO & Federation reviews payload: includes ALL approved reviews (both curated
 * and public-forum reviews) plus all approved discussion replies for search engines,
 * JSON-LD schema feeds, RSS, and the Product Feed.
 */
export function getSeoReviewsPayload(options: ReviewsStorageOptions = {}): PublicReviewsPayload {
  const store = loadReviewsStore(options);
  const allApproved = store.reviews
    .filter((r) => r.status === 'approved')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .map((r) => ({
      id: r.id,
      customerName: r.customerName,
      city: r.city,
      rating: r.rating,
      comment: r.comment,
      deviceUsed: r.deviceUsed,
      tvPhotoUrl: r.tvPhotoUrl,
      status: r.status,
      showOnLanding: isReviewVisibleOnLanding(r),
      createdAt: r.createdAt,
      reviewedAt: r.reviewedAt,
      source: r.source,
      sourcePlatform: r.sourcePlatform,
      replies: (r.replies || [])
        .filter((rep) => rep.status === 'approved')
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        .map((rep) => ({
          id: rep.id,
          reviewId: rep.reviewId,
          authorName: rep.authorName,
          authorLocation: rep.authorLocation,
          body: rep.body,
          status: rep.status,
          source: rep.source,
          sourcePlatform: rep.sourcePlatform,
          createdAt: rep.createdAt,
          reviewedAt: rep.reviewedAt,
        })),
    }));

  return {
    reviews: allApproved,
    summary: computeReviewsSummary(allApproved),
  };
}

export function getAdminReviewsPayload(options: ReviewsStorageOptions = {}): AdminReviewsPayload {
  const store = loadReviewsStore(options);
  const sorted = [...store.reviews].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  let pending = 0;
  let approved = 0;
  let rejected = 0;
  let pendingReplies = 0;
  let landingVisible = 0;
  let seoOnly = 0;
  for (const r of sorted) {
    if (r.status === 'pending') pending += 1;
    else if (r.status === 'approved') {
      approved += 1;
      if (isReviewVisibleOnLanding(r)) landingVisible += 1;
      else seoOnly += 1;
    } else if (r.status === 'rejected') rejected += 1;
    for (const rep of r.replies || []) {
      if (rep.status === 'pending') pendingReplies += 1;
    }
  }

  return {
    reviews: sorted,
    counts: {
      all: sorted.length,
      pending,
      approved,
      rejected,
      pendingReplies,
      landingVisible,
      seoOnly,
    },
    summary: computeReviewsSummary(sorted),
  };
}

export function submitCustomerReview(
  input: Partial<CreateReviewInput>,
  options: ReviewsStorageOptions = {}
): { ok: true; review: CustomerReview } | { ok: false; error: string } {
  const validation = validateReviewSubmission(input);
  if (!validation.ok || !validation.normalized) {
    return { ok: false, error: validation.error || 'Invalid review submission.' };
  }

  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  ensureStorageDirs(storePath, uploadsDir);

  const fileId = crypto.randomUUID();
  const filename = `tv-${fileId}.${validation.normalized.photo.extension}`;
  const targetPath = resolveConfinedUploadPath(filename, uploadsDir);
  if (!targetPath) {
    return { ok: false, error: 'Could not securely store uploaded TV photo.' };
  }

  fs.writeFileSync(targetPath, validation.normalized.photo.buffer);

  const review: CustomerReview = {
    id: `rev-${fileId}`,
    customerName: validation.normalized.customerName,
    city: validation.normalized.city,
    rating: validation.normalized.rating,
    comment: validation.normalized.comment,
    deviceUsed: validation.normalized.deviceUsed,
    tvPhotoUrl: `${REVIEW_UPLOAD_PREFIX}${filename}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
    reviewedAt: null,
  };

  const store = loadReviewsStore(options);
  store.reviews.unshift(review);
  saveReviewsStore(store, options);

  return { ok: true, review };
}

export function updateReviewStatus(
  reviewId: string,
  status: unknown,
  options: ReviewsStorageOptions = {}
): { ok: true; review: CustomerReview } | { ok: false; error: string; notFound?: boolean } {
  if (typeof status !== 'string' || !VALID_STATUSES.has(status as ReviewStatus)) {
    return { ok: false, error: 'Status must be one of: pending, approved, rejected.' };
  }

  const store = loadReviewsStore(options);
  const idx = store.reviews.findIndex((r) => r.id === reviewId);
  if (idx === -1) {
    return { ok: false, error: 'Customer review not found.', notFound: true };
  }

  const updated: CustomerReview = {
    ...store.reviews[idx],
    status: status as ReviewStatus,
    reviewedAt: status === 'pending' ? null : new Date().toISOString(),
  };
  store.reviews[idx] = updated;
  saveReviewsStore(store, options);

  return { ok: true, review: updated };
}

export function updateReviewById(
  reviewId: string,
  input: Partial<UpdateReviewInput>,
  options: ReviewsStorageOptions = {}
): { ok: true; review: CustomerReview } | { ok: false; error: string; notFound?: boolean } {
  const validation = validateReviewUpdate(input);
  if (!validation.ok || !validation.normalized) {
    return { ok: false, error: validation.error || 'Invalid review update payload.' };
  }

  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  ensureStorageDirs(storePath, uploadsDir);

  const store = loadReviewsStore(options);
  const idx = store.reviews.findIndex((r) => r.id === reviewId);
  if (idx === -1) {
    return { ok: false, error: 'Customer review not found.', notFound: true };
  }

  const existing = store.reviews[idx];
  const changes = validation.normalized;
  let nextPhotoUrl = existing.tvPhotoUrl;
  let previousUploadedFilename: string | null = null;

  if (changes.photo) {
    const fileId = crypto.randomUUID();
    const filename = `tv-${fileId}.${changes.photo.extension}`;
    const targetPath = resolveConfinedUploadPath(filename, uploadsDir);
    if (!targetPath) {
      return { ok: false, error: 'Could not securely store replacement TV photo.' };
    }
    fs.writeFileSync(targetPath, changes.photo.buffer);
    nextPhotoUrl = `${REVIEW_UPLOAD_PREFIX}${filename}`;
    if (existing.tvPhotoUrl.startsWith(REVIEW_UPLOAD_PREFIX)) {
      previousUploadedFilename = existing.tvPhotoUrl.slice(REVIEW_UPLOAD_PREFIX.length);
    }
  }

  const nextStatus = changes.status ?? existing.status;
  const nextReviewedAt =
    changes.status !== undefined
      ? changes.status === 'pending'
        ? null
        : new Date().toISOString()
      : existing.reviewedAt;

  const updated: CustomerReview = {
    ...existing,
    customerName: changes.customerName ?? existing.customerName,
    city: changes.city ?? existing.city,
    rating: changes.rating ?? existing.rating,
    comment: changes.comment ?? existing.comment,
    deviceUsed: changes.hasDeviceUsed ? changes.deviceUsed : existing.deviceUsed,
    tvPhotoUrl: nextPhotoUrl,
    status: nextStatus,
    showOnLanding:
      changes.showOnLanding !== undefined ? changes.showOnLanding : existing.showOnLanding,
    reviewedAt: nextReviewedAt,
  };

  store.reviews[idx] = updated;
  saveReviewsStore(store, options);

  // Clean up replaced uploaded photo only after store save succeeded
  if (previousUploadedFilename) {
    const confinedOld = resolveConfinedUploadPath(previousUploadedFilename, uploadsDir);
    if (confinedOld && fs.existsSync(confinedOld)) {
      try {
        fs.unlinkSync(confinedOld);
      } catch {
        // Non-fatal cleanup error
      }
    }
  }

  return { ok: true, review: updated };
}

export function deleteReviewById(
  reviewId: string,
  options: ReviewsStorageOptions = {}
): { ok: boolean; notFound?: boolean } {
  const store = loadReviewsStore(options);
  const idx = store.reviews.findIndex((r) => r.id === reviewId);
  if (idx === -1) {
    return { ok: false, notFound: true };
  }

  const [removed] = store.reviews.splice(idx, 1);
  const deletedSet = new Set(store.deletedIds || []);
  deletedSet.add(reviewId);
  store.deletedIds = Array.from(deletedSet);

  if (removed.externalId) {
    const extSet = new Set(store.deletedExternalIds || []);
    extSet.add(removed.externalId);
    store.deletedExternalIds = Array.from(extSet);
  }
  saveReviewsStore(store, options);

  // Clean up uploaded file safely if it lives inside uploadsDir
  if (removed.tvPhotoUrl.startsWith(REVIEW_UPLOAD_PREFIX)) {
    const filename = removed.tvPhotoUrl.slice(REVIEW_UPLOAD_PREFIX.length);
    const confined = resolveConfinedUploadPath(filename, options.uploadsDir || DEFAULT_UPLOADS_DIR);
    if (confined && fs.existsSync(confined)) {
      try {
        fs.unlinkSync(confined);
      } catch {
        // Non-fatal cleanup error
      }
    }
  }

  return { ok: true };
}

// =========================================================================
// DISCUSSION BOARD FEDERATION — HEAVY SECURITY INGESTION, REPLIES & SYNC
// =========================================================================

const DEFAULT_DISCUSSION_TV_IMAGE = `${SITE_BASE_PATH}/assets/images/hero_premier_league_1792306503169.jpg`;
const MAX_INGEST_BATCH_ITEMS = 50;
const MAX_EXTERNAL_FEED_BYTES = 2 * 1024 * 1024; // 2 MB cap on pulled external feed
let discussionSyncTimer: NodeJS.Timeout | null = null;
let isDiscussionSyncRunning = false;

export interface IngestDiscussionBatchResult {
  scanned: number;
  acceptedReviews: CustomerReview[];
  acceptedReplies: ReviewReply[];
  duplicatesSkipped: number;
  blocked: Array<{ kind: 'review' | 'reply'; reason: string; flags: string[] }>;
}

export function ingestDiscussionBatch(
  batch: {
    reviews?: DiscussionReviewPayload[];
    replies?: DiscussionReplyPayload[];
  },
  options: ReviewsStorageOptions & { autoApproveClean?: boolean } = {}
): IngestDiscussionBatchResult {
  const store = loadReviewsStore(options);
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  ensureStorageDirs(storePath, uploadsDir);

  if (!store.discussionBridge) {
    store.discussionBridge = {
      lastSyncAt: null,
      lastSyncStatus: 'idle',
      lastSyncMessage: null,
      stats: { totalScanned: 0, totalAccepted: 0, totalQuarantined: 0, totalBlocked: 0 },
    };
  }

  const autoApproveClean =
    options.autoApproveClean ??
    String(process.env.DISCUSSION_AUTO_APPROVE_CLEAN || '').toLowerCase() === 'true';

  const existingExternalIds = new Set<string>(store.deletedExternalIds || []);
  for (const r of store.reviews) {
    if (r.externalId) existingExternalIds.add(r.externalId);
    for (const rep of r.replies || []) {
      if (rep.externalId) existingExternalIds.add(rep.externalId);
    }
  }
  const seenHashes = new Set<string>(store.contentHashes || []);

  const acceptedReviews: CustomerReview[] = [];
  const acceptedReplies: ReviewReply[] = [];
  const blocked: Array<{ kind: 'review' | 'reply'; reason: string; flags: string[] }> = [];
  let duplicatesSkipped = 0;
  let scanned = 0;

  const incomingReviews = Array.isArray(batch.reviews)
    ? batch.reviews.slice(0, MAX_INGEST_BATCH_ITEMS)
    : [];
  const incomingReplies = Array.isArray(batch.replies)
    ? batch.replies.slice(0, MAX_INGEST_BATCH_ITEMS)
    : [];

  // 1. Process incoming external reviews
  for (const rawReview of incomingReviews) {
    scanned += 1;
    store.discussionBridge.stats.totalScanned += 1;

    const check = inspectDiscussionReview(rawReview);
    if (!check.allowed || !check.sanitized) {
      store.discussionBridge.stats.totalBlocked += 1;
      blocked.push({
        kind: 'review',
        reason: check.rejectReason || 'Blocked by security scanner.',
        flags: check.audit.flags,
      });
      continue;
    }

    const item = check.sanitized;
    if (existingExternalIds.has(item.externalId) || seenHashes.has(item.contentHash)) {
      duplicatesSkipped += 1;
      continue;
    }

    // Validate optional base64 TV photo via magic-byte check
    let tvPhotoUrl = DEFAULT_DISCUSSION_TV_IMAGE;
    if (item.tvPhotoDataUrl) {
      const photoRes = parseAndValidateTvPhotoDataUrl(item.tvPhotoDataUrl);
      if (!photoRes.ok) {
        store.discussionBridge.stats.totalBlocked += 1;
        blocked.push({
          kind: 'review',
          reason: photoRes.error,
          flags: ['invalid_tv_photo_magic_bytes'],
        });
        continue;
      }
      const fileId = crypto.randomUUID();
      const filename = `tv-${fileId}.${photoRes.data.extension}`;
      const targetPath = resolveConfinedUploadPath(filename, uploadsDir);
      if (!targetPath) {
        store.discussionBridge.stats.totalBlocked += 1;
        blocked.push({
          kind: 'review',
          reason: 'Could not confine uploaded image path.',
          flags: ['path_confinement_error'],
        });
        continue;
      }
      fs.writeFileSync(targetPath, photoRes.data.buffer);
      tvPhotoUrl = `${REVIEW_UPLOAD_PREFIX}${filename}`;
    }

    const shouldApprove = autoApproveClean && check.audit.verdict === 'clean';
    const createdReview: CustomerReview = {
      id: `rev-ext-${crypto.randomUUID().slice(0, 12)}`,
      externalId: item.externalId,
      customerName: item.customerName,
      city: item.city,
      rating: item.rating,
      comment: item.comment,
      deviceUsed: item.deviceUsed,
      tvPhotoUrl,
      status: shouldApprove ? 'approved' : 'pending',
      showOnLanding: false, // Public forum reviews feed SEO only by default; never shown on landing page unless admin enables
      createdAt: item.createdAt,
      reviewedAt: shouldApprove ? new Date().toISOString() : null,
      source: 'discussion-board',
      sourcePlatform: item.sourcePlatform,
      securityAudit: check.audit,
      replies: [],
    };

    store.reviews.unshift(createdReview);
    existingExternalIds.add(item.externalId);
    seenHashes.add(item.contentHash);
    acceptedReviews.push(createdReview);
    store.discussionBridge.stats.totalAccepted += 1;
    if (check.audit.verdict === 'quarantined') {
      store.discussionBridge.stats.totalQuarantined += 1;
    }
  }

  // 2. Process incoming external replies on existing reviews
  for (const rawReply of incomingReplies) {
    scanned += 1;
    store.discussionBridge.stats.totalScanned += 1;

    const check = inspectDiscussionReply(rawReply);
    if (!check.allowed || !check.sanitized) {
      store.discussionBridge.stats.totalBlocked += 1;
      blocked.push({
        kind: 'reply',
        reason: check.rejectReason || 'Blocked by security scanner.',
        flags: check.audit.flags,
      });
      continue;
    }

    const item = check.sanitized;
    if (existingExternalIds.has(item.externalId) || seenHashes.has(item.contentHash)) {
      duplicatesSkipped += 1;
      continue;
    }

    const targetReview = store.reviews.find(
      (r) => r.id === item.reviewId || r.externalId === item.reviewId
    );
    if (!targetReview) {
      store.discussionBridge.stats.totalBlocked += 1;
      blocked.push({
        kind: 'reply',
        reason: `Target review "${item.reviewId}" does not exist.`,
        flags: ['unknown_target_review'],
      });
      continue;
    }

    const shouldApprove = autoApproveClean && check.audit.verdict === 'clean';
    const createdReply: ReviewReply = {
      id: `rep-${crypto.randomUUID().slice(0, 12)}`,
      externalId: item.externalId,
      reviewId: targetReview.id,
      authorName: item.authorName,
      authorLocation: item.authorLocation,
      body: item.body,
      status: shouldApprove ? 'approved' : 'pending',
      source: 'discussion-board',
      sourcePlatform: item.sourcePlatform,
      createdAt: item.createdAt,
      reviewedAt: shouldApprove ? new Date().toISOString() : null,
      securityAudit: check.audit,
    };

    if (!Array.isArray(targetReview.replies)) {
      targetReview.replies = [];
    }
    targetReview.replies.push(createdReply);
    existingExternalIds.add(item.externalId);
    seenHashes.add(item.contentHash);
    acceptedReplies.push(createdReply);
    store.discussionBridge.stats.totalAccepted += 1;
    if (check.audit.verdict === 'quarantined') {
      store.discussionBridge.stats.totalQuarantined += 1;
    }
  }

  store.contentHashes = Array.from(seenHashes).slice(-5000);
  saveReviewsStore(store, options);

  return {
    scanned,
    acceptedReviews,
    acceptedReplies,
    duplicatesSkipped,
    blocked,
  };
}

export function updateReviewReplyStatus(
  reviewId: string,
  replyId: string,
  status: unknown,
  options: ReviewsStorageOptions = {}
): { ok: true; reply: ReviewReply } | { ok: false; error: string; notFound?: boolean } {
  if (typeof status !== 'string' || !VALID_STATUSES.has(status as ReviewStatus)) {
    return { ok: false, error: 'Status must be one of: pending, approved, rejected.' };
  }

  const store = loadReviewsStore(options);
  const review = store.reviews.find((r) => r.id === reviewId);
  if (!review || !Array.isArray(review.replies)) {
    return { ok: false, error: 'Review or reply not found.', notFound: true };
  }

  const idx = review.replies.findIndex((rep) => rep.id === replyId);
  if (idx === -1) {
    return { ok: false, error: 'Reply not found.', notFound: true };
  }

  const updated: ReviewReply = {
    ...review.replies[idx],
    status: status as ReviewStatus,
    reviewedAt: status === 'pending' ? null : new Date().toISOString(),
  };
  review.replies[idx] = updated;
  saveReviewsStore(store, options);
  return { ok: true, reply: updated };
}

export function deleteReviewReplyById(
  reviewId: string,
  replyId: string,
  options: ReviewsStorageOptions = {}
): { ok: boolean; notFound?: boolean } {
  const store = loadReviewsStore(options);
  const review = store.reviews.find((r) => r.id === reviewId);
  if (!review || !Array.isArray(review.replies)) {
    return { ok: false, notFound: true };
  }

  const idx = review.replies.findIndex((rep) => rep.id === replyId);
  if (idx === -1) {
    return { ok: false, notFound: true };
  }

  const [removed] = review.replies.splice(idx, 1);
  if (removed.externalId) {
    const extSet = new Set(store.deletedExternalIds || []);
    extSet.add(removed.externalId);
    store.deletedExternalIds = Array.from(extSet);
  }
  saveReviewsStore(store, options);
  return { ok: true };
}

export function getDiscussionBridgeStatus(
  originInput: string,
  options: ReviewsStorageOptions = {}
): DiscussionBridgeStatus {
  const origin = (originInput || 'https://royalbritishiptv.com').replace(/\/+$/, '');
  const siteRoot = `${origin}${SITE_BASE_PATH}`;
  const store = loadReviewsStore(options);
  const bridge = store.discussionBridge || {
    lastSyncAt: null,
    lastSyncStatus: 'idle' as const,
    lastSyncMessage: null,
    stats: { totalScanned: 0, totalAccepted: 0, totalQuarantined: 0, totalBlocked: 0 },
  };

  const allowedOrigins = (process.env.DISCUSSION_ALLOWED_ORIGINS || '')
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    productFeedJsonUrl: `${siteRoot}/product-feed.json`,
    productFeedXmlUrl: `${siteRoot}/product-feed.xml`,
    ingestWebhookUrl: `${siteRoot}/api/discussion/ingest`,
    bridgeSecretConfigured: (process.env.DISCUSSION_BRIDGE_SECRET || '').trim().length >= 16,
    externalFeedConfigured: Boolean((process.env.DISCUSSION_BOARD_FEED_URL || '').trim()),
    allowedOriginsCount: allowedOrigins.length,
    autoApproveClean:
      String(process.env.DISCUSSION_AUTO_APPROVE_CLEAN || '').toLowerCase() === 'true',
    lastSyncAt: bridge.lastSyncAt,
    lastSyncStatus: bridge.lastSyncStatus,
    lastSyncMessage: bridge.lastSyncMessage,
    stats: bridge.stats,
  };
}

/**
 * Pulls new reviews and replies from the configured external discussion board feed URL
 * (DISCUSSION_BOARD_FEED_URL), validates against SSRF, and runs every item through the
 * heavy multi-layer security gate.
 */
export async function syncFromExternalDiscussionBoard(
  options: ReviewsStorageOptions & {
    feedUrlOverride?: string;
    fetchImpl?: typeof fetch;
    allowedHostsEnv?: string;
    autoApproveClean?: boolean;
  } = {}
): Promise<{
  ok: boolean;
  error?: string;
  result?: IngestDiscussionBatchResult;
}> {
  const rawUrl = (options.feedUrlOverride ?? process.env.DISCUSSION_BOARD_FEED_URL ?? '').trim();
  const allowedHosts = options.allowedHostsEnv ?? process.env.DISCUSSION_ALLOWED_HOSTS;
  const validated = validateSafeExternalFeedUrl(rawUrl, allowedHosts);

  const recordStatus = (status: 'ok' | 'error', message: string) => {
    const store = loadReviewsStore(options);
    if (!store.discussionBridge) {
      store.discussionBridge = {
        lastSyncAt: null,
        lastSyncStatus: 'idle',
        lastSyncMessage: null,
        stats: { totalScanned: 0, totalAccepted: 0, totalQuarantined: 0, totalBlocked: 0 },
      };
    }
    store.discussionBridge.lastSyncAt = new Date().toISOString();
    store.discussionBridge.lastSyncStatus = status;
    store.discussionBridge.lastSyncMessage = message.slice(0, 260);
    saveReviewsStore(store, options);
  };

  if (!validated.ok) {
    recordStatus('error', validated.error);
    return { ok: false, error: validated.error };
  }

  const doFetch = options.fetchImpl ?? fetch;
  try {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      'User-Agent': 'RoyalBritishIPTVDiscussionBridge/1.0 (https://royalbritishiptv.com)',
    };
    const bearer = (process.env.DISCUSSION_BOARD_FETCH_TOKEN || '').trim();
    if (bearer) {
      headers.Authorization = `Bearer ${bearer}`;
    }

    const res = await doFetch(validated.url.toString(), {
      method: 'GET',
      headers,
      redirect: 'error', // Prevent redirect-based SSRF to private/internal hosts
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      const errMsg = `External discussion board returned HTTP ${res.status}.`;
      recordStatus('error', errMsg);
      return { ok: false, error: errMsg };
    }

    const rawText = await res.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_EXTERNAL_FEED_BYTES) {
      const errMsg = 'External discussion feed exceeded the 2 MB security size cap.';
      recordStatus('error', errMsg);
      return { ok: false, error: errMsg };
    }

    const parsed = JSON.parse(rawText) as {
      reviews?: DiscussionReviewPayload[];
      replies?: DiscussionReplyPayload[];
    };

    const ingestResult = ingestDiscussionBatch(
      {
        reviews: Array.isArray(parsed?.reviews) ? parsed.reviews : [],
        replies: Array.isArray(parsed?.replies) ? parsed.replies : [],
      },
      options
    );

    const summaryMsg = `Scanned ${ingestResult.scanned} item(s): accepted ${ingestResult.acceptedReviews.length} review(s) & ${ingestResult.acceptedReplies.length} reply/replies, blocked ${ingestResult.blocked.length} threat(s), skipped ${ingestResult.duplicatesSkipped} duplicate(s).`;
    recordStatus('ok', summaryMsg);
    return { ok: true, result: ingestResult };
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.message
        : 'Failed to fetch from external discussion board feed.';
    recordStatus('error', msg);
    return { ok: false, error: msg };
  }
}

export function syncDiscussionBridgeTimer(): void {
  if (discussionSyncTimer) {
    clearInterval(discussionSyncTimer);
    discussionSyncTimer = null;
  }
  if (!(process.env.DISCUSSION_BOARD_FEED_URL || '').trim()) return;

  const intervalMs = 10 * 60 * 1000; // Pull every 10 minutes automatically
  discussionSyncTimer = setInterval(async () => {
    if (isDiscussionSyncRunning) return;
    isDiscussionSyncRunning = true;
    try {
      await syncFromExternalDiscussionBoard();
    } catch (err) {
      console.error('[DiscussionBridge] Background sync error:', err);
    } finally {
      isDiscussionSyncRunning = false;
    }
  }, intervalMs);
}

