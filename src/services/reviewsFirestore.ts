import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  AdminReviewsPayload,
  CustomerReview,
  ReviewsSummary,
  ReviewStatus,
  UpdateReviewInput,
} from '../types/review';
import { withBasePath } from '../utils/siteBase';

const MAX_FIRESTORE_IMAGE_CHARS = 520000;
const imageDataUrlCache = new Map<string, string>();

interface FirestoreReviewDoc {
  id: string;
  customerName: string;
  city: string;
  rating: number;
  comment: string;
  deviceUsed: string;
  tvPhotoUrl: string;
  hasDbImage: boolean;
  status: ReviewStatus;
  createdAt?: Timestamp;
  displayDate?: string;
  reviewedAt?: string;
  updatedAt?: Timestamp;
}

export function isVerifiedAdminUser(user: User | null): boolean {
  if (!user || !user.emailVerified || !user.email) return false;
  return user.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();
}

export function subscribeFirebaseAdminAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

export async function signInFirebaseAdmin(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFirebaseAdmin(): Promise<void> {
  await signOut(auth);
}

export async function compressReviewImageForDb(
  dataUrl: string
): Promise<{ dataUrl: string; mimeType: 'image/jpeg' | 'image/png' | 'image/webp' }> {
  const rawMatch = /^data:(image\/(?:jpeg|jpg|png|webp));base64,/i.exec(dataUrl.trim());
  const rawMime = rawMatch?.[1]?.toLowerCase() === 'image/jpg'
    ? 'image/jpeg'
    : (rawMatch?.[1]?.toLowerCase() as 'image/jpeg' | 'image/png' | 'image/webp' | undefined) || 'image/jpeg';

  if (dataUrl.length <= MAX_FIRESTORE_IMAGE_CHARS) {
    return { dataUrl, mimeType: rawMime };
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 960;
        let w = img.naturalWidth || img.width || 800;
        let h = img.naturalHeight || img.height || 600;
        if (w > maxDim || h > maxDim) {
          const ratio = Math.min(maxDim / w, maxDim / h);
          w = Math.max(1, Math.round(w * ratio));
          h = Math.max(1, Math.round(h * ratio));
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve({ dataUrl: dataUrl.slice(0, MAX_FIRESTORE_IMAGE_CHARS), mimeType: rawMime });
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);

        let quality = 0.8;
        let out = canvas.toDataURL('image/jpeg', quality);
        while (out.length > MAX_FIRESTORE_IMAGE_CHARS && quality > 0.35) {
          quality -= 0.12;
          out = canvas.toDataURL('image/jpeg', quality);
        }
        resolve({ dataUrl: out, mimeType: 'image/jpeg' });
      } catch {
        resolve({ dataUrl, mimeType: rawMime });
      }
    };
    img.onerror = () => resolve({ dataUrl, mimeType: rawMime });
    img.src = dataUrl;
  });
}

function normalizePhotoUrl(rawUrl: string): string {
  if (!rawUrl) return withBasePath('/assets/images/hero_premier_league_1792306503169.jpg');
  if (rawUrl.startsWith('data:image/')) return rawUrl;
  return withBasePath(rawUrl);
}

async function hydrateReviewFromDoc(data: FirestoreReviewDoc): Promise<CustomerReview> {
  let resolvedPhoto = normalizePhotoUrl(data.tvPhotoUrl);

  if (data.hasDbImage) {
    const cached = imageDataUrlCache.get(data.id);
    if (cached) {
      resolvedPhoto = cached;
    } else {
      try {
        const imgSnap = await getDoc(doc(db, 'reviewImages', data.id));
        if (imgSnap.exists()) {
          const imgData = imgSnap.data() as { dataUrl?: string };
          if (typeof imgData.dataUrl === 'string' && imgData.dataUrl.startsWith('data:image/')) {
            imageDataUrlCache.set(data.id, imgData.dataUrl);
            resolvedPhoto = imgData.dataUrl;
          }
        }
      } catch {
        // Keep fallback URL if image doc is unavailable
      }
    }
  }

  const createdIso =
    data.displayDate && data.displayDate.length >= 4
      ? data.displayDate
      : data.createdAt?.toDate
      ? data.createdAt.toDate().toISOString()
      : new Date().toISOString();

  return {
    id: data.id,
    customerName: data.customerName,
    city: data.city,
    rating: Number(data.rating) || 5,
    comment: data.comment,
    deviceUsed: data.deviceUsed || undefined,
    tvPhotoUrl: resolvedPhoto,
    status: data.status,
    createdAt: createdIso,
    reviewedAt: data.reviewedAt ? data.reviewedAt : null,
  };
}

export function computeSummaryFromList(reviews: CustomerReview[]): ReviewsSummary {
  const approved = reviews.filter((r) => r.status === 'approved');
  if (approved.length === 0) {
    return { totalApproved: 0, averageRating: 0, fiveStarCount: 0 };
  }
  const sum = approved.reduce((acc, r) => acc + Math.min(5, Math.max(1, r.rating)), 0);
  return {
    totalApproved: approved.length,
    averageRating: Number((sum / approved.length).toFixed(1)),
    fiveStarCount: approved.filter((r) => r.rating === 5).length,
  };
}

export async function isFirestoreReviewsSeeded(): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'siteMeta', 'reviewsSeed'));
    return snap.exists() && Boolean(snap.data()?.seededReviews);
  } catch {
    return false;
  }
}

export async function fetchApprovedReviewsFromFirestore(): Promise<{
  seeded: boolean;
  reviews: CustomerReview[];
  summary: ReviewsSummary;
}> {
  try {
    const [seeded, snapshot] = await Promise.all([
      isFirestoreReviewsSeeded(),
      getDocs(query(collection(db, 'reviews'), where('status', '==', 'approved'), limit(100))),
    ]);

    const docs = snapshot.docs.map((d) => d.data() as FirestoreReviewDoc);
    const hydrated = await Promise.all(docs.map(hydrateReviewFromDoc));
    hydrated.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return {
      seeded,
      reviews: hydrated,
      summary: computeSummaryFromList(hydrated),
    };
  } catch {
    return {
      seeded: false,
      reviews: [],
      summary: { totalApproved: 0, averageRating: 0, fiveStarCount: 0 },
    };
  }
}

export async function submitReviewToFirestore(params: {
  id?: string;
  customerName: string;
  city: string;
  rating: number;
  comment: string;
  deviceUsed?: string;
  tvPhotoDataUrl: string;
}): Promise<{ ok: boolean; id?: string }> {
  const safeId =
    params.id && /^[a-zA-Z0-9_-]{2,128}$/.test(params.id)
      ? params.id
      : `rev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  try {
    const compressed = await compressReviewImageForDb(params.tvPhotoDataUrl);
    if (compressed.dataUrl.length > 558000) {
      return { ok: false };
    }

    const batch = writeBatch(db);
    const nowIso = new Date().toISOString();

    batch.set(doc(db, 'reviews', safeId), {
      id: safeId,
      customerName: params.customerName.trim().slice(0, 80),
      city: params.city.trim().slice(0, 80),
      rating: Math.min(5, Math.max(1, Math.round(params.rating))),
      comment: params.comment.trim().slice(0, 900),
      deviceUsed: (params.deviceUsed || '').trim().slice(0, 80),
      tvPhotoUrl: `db://reviewImages/${safeId}`,
      hasDbImage: true,
      status: 'pending',
      createdAt: serverTimestamp(),
      displayDate: nowIso,
      reviewedAt: '',
      updatedAt: serverTimestamp(),
    });

    batch.set(doc(db, 'reviewImages', safeId), {
      reviewId: safeId,
      dataUrl: compressed.dataUrl,
      mimeType: compressed.mimeType,
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
    imageDataUrlCache.set(safeId, compressed.dataUrl);
    return { ok: true, id: safeId };
  } catch (err) {
    console.warn('Firestore review submit skipped:', err);
    return { ok: false };
  }
}

export async function ensureInitialReviewsSeededInFirestore(
  seedReviews: CustomerReview[]
): Promise<boolean> {
  if (!isVerifiedAdminUser(auth.currentUser)) return false;

  const metaRef = doc(db, 'siteMeta', 'reviewsSeed');
  try {
    const metaSnap = await getDoc(metaRef);
    if (metaSnap.exists() && metaSnap.data()?.seededReviews === true) {
      return false; // Already seeded — NEVER resurrect manually deleted reviews
    }

    const existingSnap = await getDocs(query(collection(db, 'reviews'), limit(200)));
    const existingIds = new Set(existingSnap.docs.map((d) => d.id));

    const batch = writeBatch(db);
    for (const review of seedReviews) {
      if (existingIds.has(review.id)) continue;
      if (!/^[a-zA-Z0-9_-]{2,128}$/.test(review.id)) continue;

      const isDataUrl = review.tvPhotoUrl.startsWith('data:image/');
      let hasDbImage = false;
      let storedPhotoUrl = withBasePath(review.tvPhotoUrl);

      if (isDataUrl) {
        const compressed = await compressReviewImageForDb(review.tvPhotoUrl);
        if (compressed.dataUrl.length <= 558000) {
          hasDbImage = true;
          storedPhotoUrl = `db://reviewImages/${review.id}`;
          batch.set(doc(db, 'reviewImages', review.id), {
            reviewId: review.id,
            dataUrl: compressed.dataUrl,
            mimeType: compressed.mimeType,
            updatedAt: serverTimestamp(),
          });
        }
      }

      batch.set(doc(db, 'reviews', review.id), {
        id: review.id,
        customerName: review.customerName.slice(0, 80),
        city: review.city.slice(0, 80),
        rating: Math.min(5, Math.max(1, Math.round(review.rating))),
        comment: review.comment.slice(0, 900),
        deviceUsed: (review.deviceUsed || '').slice(0, 80),
        tvPhotoUrl: storedPhotoUrl.slice(0, 512),
        hasDbImage,
        status: review.status,
        createdAt: serverTimestamp(),
        displayDate: (review.createdAt || new Date().toISOString()).slice(0, 64),
        reviewedAt: (review.reviewedAt || '').slice(0, 64),
        updatedAt: serverTimestamp(),
      });
    }

    batch.set(metaRef, {
      seededReviews: true,
      version: 1,
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, 'siteMeta/reviewsSeed');
  }
}

export async function fetchAllReviewsFromFirestore(): Promise<AdminReviewsPayload> {
  try {
    const snap = await getDocs(query(collection(db, 'reviews'), limit(200)));
    const docs = snap.docs.map((d) => d.data() as FirestoreReviewDoc);
    const reviews = await Promise.all(docs.map(hydrateReviewFromDoc));
    reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    let pending = 0;
    let approved = 0;
    let rejected = 0;
    for (const r of reviews) {
      if (r.status === 'pending') pending += 1;
      else if (r.status === 'approved') approved += 1;
      else if (r.status === 'rejected') rejected += 1;
    }

    return {
      reviews,
      counts: { all: reviews.length, pending, approved, rejected },
      summary: computeSummaryFromList(reviews),
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'reviews');
  }
}

export async function updateReviewStatusInFirestore(
  reviewId: string,
  status: ReviewStatus
): Promise<void> {
  if (!isVerifiedAdminUser(auth.currentUser)) return;
  const ref = doc(db, 'reviews', reviewId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return;
    await updateDoc(ref, {
      status,
      reviewedAt: status === 'pending' ? '' : new Date().toISOString(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `reviews/${reviewId}`);
  }
}

export async function updateReviewInFirestore(
  review: CustomerReview,
  updates: UpdateReviewInput
): Promise<void> {
  if (!isVerifiedAdminUser(auth.currentUser)) return;
  const ref = doc(db, 'reviews', review.id);

  try {
    const snap = await getDoc(ref);
    let nextHasDbImage = snap.exists() ? Boolean(snap.data()?.hasDbImage) : false;
    let nextTvPhotoUrl = snap.exists()
      ? String(snap.data()?.tvPhotoUrl || withBasePath(review.tvPhotoUrl))
      : withBasePath(review.tvPhotoUrl);

    if (updates.tvPhotoDataUrl && updates.tvPhotoDataUrl.startsWith('data:image/')) {
      const compressed = await compressReviewImageForDb(updates.tvPhotoDataUrl);
      if (compressed.dataUrl.length <= 558000) {
        const imgRef = doc(db, 'reviewImages', review.id);
        const imgSnap = await getDoc(imgRef);
        if (imgSnap.exists()) {
          await updateDoc(imgRef, {
            dataUrl: compressed.dataUrl,
            mimeType: compressed.mimeType,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(imgRef, {
            reviewId: review.id,
            dataUrl: compressed.dataUrl,
            mimeType: compressed.mimeType,
            updatedAt: serverTimestamp(),
          });
        }
        imageDataUrlCache.set(review.id, compressed.dataUrl);
        nextHasDbImage = true;
        nextTvPhotoUrl = `db://reviewImages/${review.id}`;
      }
    }

    const nextStatus = updates.status ?? review.status;
    const nextReviewedAt =
      updates.status !== undefined
        ? updates.status === 'pending'
          ? ''
          : new Date().toISOString()
        : review.reviewedAt || '';

    if (snap.exists()) {
      await updateDoc(ref, {
        customerName: (updates.customerName ?? review.customerName).trim().slice(0, 80),
        city: (updates.city ?? review.city).trim().slice(0, 80),
        rating: Math.min(5, Math.max(1, Math.round(updates.rating ?? review.rating))),
        comment: (updates.comment ?? review.comment).trim().slice(0, 900),
        deviceUsed: (updates.deviceUsed !== undefined ? updates.deviceUsed : review.deviceUsed || '')
          .trim()
          .slice(0, 80),
        tvPhotoUrl: nextTvPhotoUrl.slice(0, 512),
        hasDbImage: nextHasDbImage,
        status: nextStatus,
        reviewedAt: nextReviewedAt.slice(0, 64),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        id: review.id,
        customerName: (updates.customerName ?? review.customerName).trim().slice(0, 80),
        city: (updates.city ?? review.city).trim().slice(0, 80),
        rating: Math.min(5, Math.max(1, Math.round(updates.rating ?? review.rating))),
        comment: (updates.comment ?? review.comment).trim().slice(0, 900),
        deviceUsed: (updates.deviceUsed !== undefined ? updates.deviceUsed : review.deviceUsed || '')
          .trim()
          .slice(0, 80),
        tvPhotoUrl: nextTvPhotoUrl.slice(0, 512),
        hasDbImage: nextHasDbImage,
        status: nextStatus,
        createdAt: serverTimestamp(),
        displayDate: (review.createdAt || new Date().toISOString()).slice(0, 64),
        reviewedAt: nextReviewedAt.slice(0, 64),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `reviews/${review.id}`);
  }
}

export async function deleteReviewFromFirestore(reviewId: string): Promise<void> {
  if (!isVerifiedAdminUser(auth.currentUser)) return;
  try {
    await deleteDoc(doc(db, 'reviews', reviewId));
    try {
      await deleteDoc(doc(db, 'reviewImages', reviewId));
    } catch {
      // Image doc may not exist for static-asset reviews
    }
    imageDataUrlCache.delete(reviewId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `reviews/${reviewId}`);
  }
}
