import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Star,
  Upload,
  Camera,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Tv,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';
import { submitReviewToFirestore } from '../services/reviewsFirestore';

interface PlaceReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted?: () => void;
}

const MAX_CLIENT_FILE_BYTES = 8 * 1024 * 1024; // Accept up to 8 MB before client resize
const MAX_DIMENSION = 1280;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read the selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read the selected image file.'));
    reader.readAsDataURL(file);
  });
}

async function prepareTvPhotoDataUrl(file: File): Promise<string> {
  const rawDataUrl = await readFileAsDataUrl(file);
  // If already small (< 450 KB), keep original bytes intact (great for small PNG/WebP/JPEG uploads)
  if (file.size <= 450 * 1024) {
    return rawDataUrl;
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        let targetWidth = img.naturalWidth || img.width;
        let targetHeight = img.naturalHeight || img.height;
        if (targetWidth <= 0 || targetHeight <= 0) {
          resolve(rawDataUrl);
          return;
        }
        if (targetWidth > MAX_DIMENSION || targetHeight > MAX_DIMENSION) {
          const ratio = Math.min(MAX_DIMENSION / targetWidth, MAX_DIMENSION / targetHeight);
          targetWidth = Math.max(1, Math.round(targetWidth * ratio));
          targetHeight = Math.max(1, Math.round(targetHeight * ratio));
        }

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        const compressed = canvas.toDataURL('image/jpeg', 0.84);
        if (compressed.startsWith('data:image/jpeg;base64,')) {
          resolve(compressed);
        } else {
          resolve(rawDataUrl);
        }
      } catch {
        resolve(rawDataUrl);
      }
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

export const PlaceReviewModal: React.FC<PlaceReviewModalProps> = ({
  isOpen,
  onClose,
  onSubmitted,
}) => {
  const { g, ec } = useLanguage();
  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [deviceUsed, setDeviceUsed] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [tvPhotoDataUrl, setTvPhotoDataUrl] = useState<string>('');
  const [tvPhotoFileName, setTvPhotoFileName] = useState<string>('');
  const [photoLoading, setPhotoLoading] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedState, setSubmittedState] = useState<{
    name: string;
    city: string;
    message: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetForm = () => {
    setCustomerName('');
    setCity('');
    setDeviceUsed('');
    setRating(5);
    setHoveredRating(null);
    setComment('');
    setTvPhotoDataUrl('');
    setTvPhotoFileName('');
    setErrorMessage(null);
    setSubmittedState(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      setErrorMessage(ec.reviewModalExtra.errFileType);
      e.target.value = '';
      return;
    }

    if (file.size > MAX_CLIENT_FILE_BYTES) {
      setErrorMessage(ec.reviewModalExtra.errFileSize);
      e.target.value = '';
      return;
    }

    setPhotoLoading(true);
    try {
      const prepared = await prepareTvPhotoDataUrl(file);
      setTvPhotoDataUrl(prepared);
      setTvPhotoFileName(file.name);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : ec.reviewModalExtra.errFileType);
    } finally {
      setPhotoLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = customerName.trim();
    const trimmedCity = city.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2) {
      setErrorMessage(ec.reviewModalExtra.errName);
      return;
    }
    if (trimmedCity.length < 2) {
      setErrorMessage(ec.reviewModalExtra.errCity);
      return;
    }
    if (trimmedComment.length < 10) {
      setErrorMessage(ec.reviewModalExtra.errComment);
      return;
    }
    if (!tvPhotoDataUrl) {
      setErrorMessage(ec.reviewModalExtra.errPhoto);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(withBasePath('/api/reviews'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: trimmedName,
          city: trimmedCity,
          rating,
          comment: trimmedComment,
          deviceUsed: deviceUsed.trim() || undefined,
          tvPhotoDataUrl,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrorMessage(
          typeof data?.error === 'string'
            ? data.error
            : ec.reviewModalExtra.errNetwork
        );
        return;
      }

      // Persist permanently to Firebase Firestore so reviews and TV photos survive future commits & redeploys
      await submitReviewToFirestore({
        id: typeof data?.review?.id === 'string' ? data.review.id : undefined,
        customerName: trimmedName,
        city: trimmedCity,
        rating,
        comment: trimmedComment,
        deviceUsed: deviceUsed.trim() || undefined,
        tvPhotoDataUrl,
      });

      setSubmittedState({
        name: trimmedName,
        city: trimmedCity,
        message:
          typeof data?.message === 'string'
            ? data.message
            : g.reviews.pendingBadge,
      });
      onSubmitted?.();
    } catch {
      setErrorMessage(ec.reviewModalExtra.errNetwork);
    } finally {
      setSubmitting(false);
    }
  };

  const displayRating = hoveredRating ?? rating;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-review-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-xl my-6 rounded-2xl bg-[#1a1a1a] border border-[#d30707]/35 shadow-2xl overflow-hidden animate-fadeIn">
        {/* Top Crimson Accent Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#7b0404]/50 via-[#1f1f1f] to-[#1a1a1a] border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={withBasePath('/assets/aistudio/FavIcon_11d6a9b1.png')}
              alt="Royal British IPTV crest"
              className="w-8 h-8 object-contain shrink-0"
            />
            <div>
              <h3 id="place-review-modal-title" className="text-lg font-bold text-white">
                {g.reviews.modalTitle}
              </h3>
              <p className="text-xs text-[#b0b0b0]">{g.reviews.modalSub}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close review modal"
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-[#d4d4d4] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[82vh] overflow-y-auto">
          {submittedState ? (
            <div className="py-6 text-center space-y-5">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-emerald-400" />
              </div>
              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white">{g.reviews.submittedTitle}</h4>
                <p className="text-sm text-[#c8c8c8] max-w-md mx-auto leading-relaxed">
                  <strong className="text-white">{submittedState.name}</strong> ·{' '}
                  <strong className="text-white">{submittedState.city}</strong> —{' '}
                  {submittedState.message}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#242424] border border-[#d30707]/30 text-xs text-[#e5e5e5]">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>{g.reviews.pendingBadge}</span>
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rb-pill-cta px-6 py-2.5 rounded-full text-sm font-bold text-white"
                >
                  {g.reviews.backToSite}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#d4d4d4] bg-[#242424] hover:bg-[#2f2f2f] border border-white/10"
                >
                  {g.reviews.submitAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errorMessage && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-950/60 border border-[#d30707]/60 text-red-200 text-xs sm:text-sm flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-[#ff4a4a] shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Name & City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="review-customer-name"
                    className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                  >
                    {g.reviews.labelName} <span className="text-[#ff4a4a]">*</span>
                  </label>
                  <input
                    id="review-customer-name"
                    type="text"
                    required
                    maxLength={80}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={ec.reviewModalExtra.namePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707] focus:ring-1 focus:ring-[#d30707]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-customer-city"
                    className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                  >
                    {g.reviews.labelCity} <span className="text-[#ff4a4a]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="review-customer-city"
                      type="text"
                      required
                      maxLength={80}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={ec.reviewModalExtra.cityPlaceholder}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707] focus:ring-1 focus:ring-[#d30707]"
                    />
                  </div>
                </div>
              </div>

              {/* Rating & Device */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <div>
                  <span className="block text-xs font-semibold text-[#e5e5e5] mb-1.5">
                    {g.reviews.labelRating} <span className="text-[#ff4a4a]">*</span>
                  </span>
                  <div
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#242424] border border-white/12"
                    role="radiogroup"
                    aria-label="Star rating"
                  >
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      const active = starVal <= displayRating;
                      return (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setRating(starVal)}
                          onMouseEnter={() => setHoveredRating(starVal)}
                          onMouseLeave={() => setHoveredRating(null)}
                          aria-label={`Rate ${starVal} out of 5 stars`}
                          aria-pressed={rating === starVal}
                          className="p-1 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d30707] rounded"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              active
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-[#555555]'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs font-bold text-white tabular-nums">
                      {rating}.0 / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-device-used"
                    className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                  >
                    {g.reviews.labelDevice}{' '}
                    <span className="text-[#777777] font-normal">{g.reviews.optionalTag}</span>
                  </label>
                  <div className="relative">
                    <Tv className="w-4 h-4 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="review-device-used"
                      type="text"
                      maxLength={80}
                      value={deviceUsed}
                      onChange={(e) => setDeviceUsed(e.target.value)}
                      placeholder={ec.reviewModalExtra.devicePlaceholder}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707] focus:ring-1 focus:ring-[#d30707]"
                    />
                  </div>
                </div>
              </div>

              {/* TV Photo Upload */}
              <div>
                <label
                  htmlFor="review-tv-photo"
                  className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                >
                  {g.reviews.labelPhoto} <span className="text-[#ff4a4a]">*</span>
                </label>

                <input
                  ref={fileInputRef}
                  id="review-tv-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />

                {tvPhotoDataUrl ? (
                  <div className="rounded-xl overflow-hidden border border-[#d30707]/40 bg-[#242424]">
                    <div className="relative aspect-[16/9] w-full bg-black/50">
                      <img
                        src={tvPhotoDataUrl}
                        alt="Uploaded TV setup preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <span className="text-xs text-white/90 truncate flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5 text-[#ff4a4a] shrink-0" />
                          <span className="truncate">
                            {tvPhotoFileName || ec.reviewModalExtra.photoReady}
                          </span>
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold"
                          >
                            {ec.reviewModalExtra.changePhoto}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTvPhotoDataUrl('');
                              setTvPhotoFileName('');
                              if (fileInputRef.current) fileInputRef.current.value = '';
                            }}
                            aria-label="Remove uploaded TV photo"
                            className="p-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="review-tv-photo"
                    className="flex flex-col items-center justify-center gap-2 p-5 rounded-xl border-2 border-dashed border-white/15 hover:border-[#d30707]/60 bg-[#242424]/80 hover:bg-[#2a2121]/60 transition-colors cursor-pointer text-center"
                  >
                    {photoLoading ? (
                      <>
                        <Loader2 className="w-7 h-7 text-[#d30707] animate-spin" />
                        <span className="text-xs text-[#c8c8c8]">
                          {ec.reviewModalExtra.optimisingPhoto}
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="w-11 h-11 rounded-full bg-[#d30707]/15 border border-[#d30707]/30 flex items-center justify-center">
                          <Upload className="w-5 h-5 text-[#ff4a4a]" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {ec.reviewModalExtra.uploadTitle}
                          </p>
                          <p className="text-xs text-[#888888] mt-0.5">
                            {ec.reviewModalExtra.uploadHint}
                          </p>
                        </div>
                      </>
                    )}
                  </label>
                )}
              </div>

              {/* Review Comment */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="review-comment"
                    className="block text-xs font-semibold text-[#e5e5e5]"
                  >
                    {g.reviews.labelComment} <span className="text-[#ff4a4a]">*</span>
                  </label>
                  <span className="text-[11px] text-[#777777] tabular-nums">
                    {comment.length} / 600
                  </span>
                </div>
                <textarea
                  id="review-comment"
                  required
                  rows={3}
                  maxLength={600}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={ec.reviewModalExtra.commentPlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#242424] border border-white/12 text-sm text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707] focus:ring-1 focus:ring-[#d30707] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[11px] text-[#888888]">
                  {g.reviews.pendingBadge}
                </p>
                <div className="flex items-center justify-end gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#c8c8c8] bg-[#242424] hover:bg-[#2f2f2f] border border-white/10"
                  >
                    ×
                  </button>
                  <button
                    type="submit"
                    disabled={submitting || photoLoading}
                    className="rb-pill-cta inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>...</span>
                      </>
                    ) : (
                      <span>{g.reviews.submitBtn}</span>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
