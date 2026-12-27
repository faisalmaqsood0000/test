import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import os from 'os';
import path from 'path';
import {
  computeReviewsSummary,
  deleteReviewById,
  detectImageMagicBytes,
  getAdminReviewsPayload,
  getPublicReviewsPayload,
  parseAndValidateTvPhotoDataUrl,
  resolveConfinedUploadPath,
  submitCustomerReview,
  updateReviewById,
  updateReviewStatus,
  validateReviewSubmission,
  validateReviewUpdate,
} from './reviewsEngine';

// Minimal valid 1x1 PNG binary
const VALID_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const VALID_PNG_DATA_URL = `data:image/png;base64,${VALID_PNG_BASE64}`;

// Fake payload with PNG data URL header but HTML/script bytes inside
const SPOOFED_PNG_DATA_URL = `data:image/png;base64,${Buffer.from(
  '<html><script>alert(1)</script></html>this-is-not-a-png-file'
).toString('base64')}`;

function createTempStorage() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rb-reviews-test-'));
  return {
    dir,
    options: {
      storePath: path.join(dir, 'reviews-store.json'),
      uploadsDir: path.join(dir, 'review-uploads'),
    },
    cleanup() {
      fs.rmSync(dir, { recursive: true, force: true });
    },
  };
}

test('detectImageMagicBytes identifies PNG, JPEG, WebP and rejects invalid bytes', () => {
  const pngBuf = Buffer.from(VALID_PNG_BASE64, 'base64');
  assert.deepEqual(detectImageMagicBytes(pngBuf), { mimeType: 'image/png', extension: 'png' });

  const jpegBuf = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 0, 0, 0, 0]);
  assert.deepEqual(detectImageMagicBytes(jpegBuf), { mimeType: 'image/jpeg', extension: 'jpg' });

  const webpBuf = Buffer.from('RIFF\x00\x00\x00\x00WEBP1234', 'binary');
  assert.deepEqual(detectImageMagicBytes(webpBuf), { mimeType: 'image/webp', extension: 'webp' });

  const fakeBuf = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
  assert.equal(detectImageMagicBytes(fakeBuf), null);
});

test('parseAndValidateTvPhotoDataUrl rejects spoofed MIME types and SVG payloads', () => {
  const valid = parseAndValidateTvPhotoDataUrl(VALID_PNG_DATA_URL);
  assert.equal(valid.ok, true);

  const spoofed = parseAndValidateTvPhotoDataUrl(SPOOFED_PNG_DATA_URL);
  assert.equal(spoofed.ok, false);

  const svg = parseAndValidateTvPhotoDataUrl(
    `data:image/svg+xml;base64,${Buffer.from('<svg></svg>').toString('base64')}`
  );
  assert.equal(svg.ok, false);
});

test('resolveConfinedUploadPath blocks directory traversal and non-matching filenames', () => {
  const baseDir = '/tmp/rb-uploads-check';
  assert.equal(resolveConfinedUploadPath('../etc/passwd', baseDir), null);
  assert.equal(resolveConfinedUploadPath('tv-12345678.svg', baseDir), null);
  assert.equal(resolveConfinedUploadPath('tv-../../secret.png', baseDir), null);

  const safe = resolveConfinedUploadPath('tv-12345678-abcd-ef12.png', baseDir);
  assert.equal(safe, path.resolve(baseDir, 'tv-12345678-abcd-ef12.png'));
});

test('validateReviewSubmission enforces required name, city, rating 1-5, comment, and TV photo', () => {
  assert.equal(
    validateReviewSubmission({
      customerName: 'A',
      city: 'London',
      rating: 5,
      comment: 'Great 4K picture quality on our lounge TV.',
      tvPhotoDataUrl: VALID_PNG_DATA_URL,
    }).ok,
    false
  );

  assert.equal(
    validateReviewSubmission({
      customerName: 'Oliver Bennett',
      city: '',
      rating: 5,
      comment: 'Great 4K picture quality on our lounge TV.',
      tvPhotoDataUrl: VALID_PNG_DATA_URL,
    }).ok,
    false
  );

  assert.equal(
    validateReviewSubmission({
      customerName: 'Oliver Bennett',
      city: 'Bristol',
      rating: 6,
      comment: 'Great 4K picture quality on our lounge TV.',
      tvPhotoDataUrl: VALID_PNG_DATA_URL,
    }).ok,
    false
  );

  const okRes = validateReviewSubmission({
    customerName: 'Oliver Bennett',
    city: 'Bristol',
    rating: 5,
    comment: 'Super smooth 4K streaming on our Samsung Smart TV in Bristol.',
    deviceUsed: 'Samsung 4K TV',
    tvPhotoDataUrl: VALID_PNG_DATA_URL,
  });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.normalized?.customerName, 'Oliver Bennett');
  assert.equal(okRes.normalized?.city, 'Bristol');
});

test('full review moderation lifecycle: submit pending -> hidden publicly -> admin approves -> visible publicly -> delete cleans up file', () => {
  const temp = createTempStorage();
  try {
    const initialPublic = getPublicReviewsPayload(temp.options);
    assert.equal(initialPublic.reviews.length, 4);
    assert.equal(
      initialPublic.reviews.some((r) => r.id === 'rev-tamas-onodi' && r.customerName === 'Tamas Onodi'),
      true
    );
    assert.equal(
      initialPublic.reviews.every((r) => r.status === 'approved'),
      true
    );

    const submitRes = submitCustomerReview(
      {
        customerName: 'Oliver Bennett',
        city: 'Bristol',
        rating: 5,
        comment: 'Picture on our 55 inch TV looks sharp and WhatsApp activation took 2 minutes.',
        deviceUsed: 'Samsung Smart TV',
        tvPhotoDataUrl: VALID_PNG_DATA_URL,
      },
      temp.options
    );
    assert.equal(submitRes.ok, true);
    if (!submitRes.ok) return;

    assert.equal(submitRes.review.status, 'pending');
    assert.ok(submitRes.review.tvPhotoUrl.startsWith('/api/review-uploads/tv-'));

    const filename = submitRes.review.tvPhotoUrl.replace('/api/review-uploads/', '');
    const uploadedPath = resolveConfinedUploadPath(filename, temp.options.uploadsDir);
    assert.ok(uploadedPath && fs.existsSync(uploadedPath));

    // Must NOT appear on public approved endpoint while pending
    const beforeApprovalPublic = getPublicReviewsPayload(temp.options);
    assert.equal(
      beforeApprovalPublic.reviews.some((r) => r.id === submitRes.review.id),
      false
    );

    // Must appear in admin pending queue
    const adminBefore = getAdminReviewsPayload(temp.options);
    assert.equal(adminBefore.counts.pending, 2); // 1 seeded pending + 1 newly submitted
    assert.equal(
      adminBefore.reviews.some((r) => r.id === submitRes.review.id && r.status === 'pending'),
      true
    );

    // Admin approves the review
    const approveRes = updateReviewStatus(submitRes.review.id, 'approved', temp.options);
    assert.equal(approveRes.ok, true);
    if (!approveRes.ok) return;
    assert.equal(approveRes.review.status, 'approved');
    assert.ok(approveRes.review.reviewedAt);

    // Now visible on public frontend endpoint
    const afterApprovalPublic = getPublicReviewsPayload(temp.options);
    assert.equal(afterApprovalPublic.reviews.length, 5);
    assert.equal(
      afterApprovalPublic.reviews.some(
        (r) => r.id === submitRes.review.id && r.customerName === 'Oliver Bennett' && r.city === 'Bristol'
      ),
      true
    );

    // Admin rejects -> disappears from public endpoint
    const rejectRes = updateReviewStatus(submitRes.review.id, 'rejected', temp.options);
    assert.equal(rejectRes.ok, true);
    const afterRejectPublic = getPublicReviewsPayload(temp.options);
    assert.equal(
      afterRejectPublic.reviews.some((r) => r.id === submitRes.review.id),
      false
    );

    // Admin deletes -> removes record and uploaded file
    const delRes = deleteReviewById(submitRes.review.id, temp.options);
    assert.equal(delRes.ok, true);
    assert.equal(uploadedPath ? fs.existsSync(uploadedPath) : false, false);
  } finally {
    temp.cleanup();
  }
});

test('computeReviewsSummary calculates average rating only over approved reviews', () => {
  const summary = computeReviewsSummary([
    {
      id: '1',
      customerName: 'A',
      city: 'London',
      rating: 5,
      comment: 'Great service!',
      tvPhotoUrl: '/a.jpg',
      status: 'approved',
      createdAt: '2026-12-01T00:00:00.000Z',
      reviewedAt: '2026-12-01T00:00:00.000Z',
    },
    {
      id: '2',
      customerName: 'B',
      city: 'Leeds',
      rating: 4,
      comment: 'Very reliable.',
      tvPhotoUrl: '/b.jpg',
      status: 'approved',
      createdAt: '2026-12-02T00:00:00.000Z',
      reviewedAt: '2026-12-02T00:00:00.000Z',
    },
    {
      id: '3',
      customerName: 'C',
      city: 'Cardiff',
      rating: 1,
      comment: 'Spam pending review',
      tvPhotoUrl: '/c.jpg',
      status: 'pending',
      createdAt: '2026-12-03T00:00:00.000Z',
      reviewedAt: null,
    },
  ]);

  assert.equal(summary.totalApproved, 2);
  assert.equal(summary.averageRating, 4.5);
  assert.equal(summary.fiveStarCount, 1);
});

test('admin updateReviewById edits text, metadata, and replaces TV image on both pending and published reviews with old upload cleanup', () => {
  const temp = createTempStorage();
  try {
    // 1. Edit a seeded published review's text + replace its static photo with an uploaded PNG
    const pubEdit = updateReviewById(
      'rev-seed-1',
      {
        customerName: 'James Thornton-Smith',
        city: 'Westminster, London',
        rating: 5,
        comment: 'Updated review text after 6 months of rock-solid Premier League 4K streaming.',
        deviceUsed: 'Samsung S95D 65" OLED',
        tvPhotoDataUrl: VALID_PNG_DATA_URL,
      },
      temp.options
    );
    assert.equal(pubEdit.ok, true);
    if (!pubEdit.ok) return;
    assert.equal(pubEdit.review.customerName, 'James Thornton-Smith');
    assert.equal(pubEdit.review.city, 'Westminster, London');
    assert.equal(pubEdit.review.status, 'approved');
    assert.ok(pubEdit.review.tvPhotoUrl.startsWith('/api/review-uploads/tv-'));

    const firstUploadFile = pubEdit.review.tvPhotoUrl.replace('/api/review-uploads/', '');
    const firstUploadPath = resolveConfinedUploadPath(firstUploadFile, temp.options.uploadsDir);
    assert.ok(firstUploadPath && fs.existsSync(firstUploadPath));

    // Confirm updated published review is immediately reflected in public payload
    const publicAfter = getPublicReviewsPayload(temp.options);
    const liveRev = publicAfter.reviews.find((r) => r.id === 'rev-seed-1');
    assert.equal(liveRev?.customerName, 'James Thornton-Smith');
    assert.equal(liveRev?.tvPhotoUrl, pubEdit.review.tvPhotoUrl);

    // 2. Replace that uploaded image with a second uploaded image -> old upload must be cleaned up
    const secondEdit = updateReviewById(
      'rev-seed-1',
      {
        tvPhotoDataUrl: VALID_PNG_DATA_URL,
      },
      temp.options
    );
    assert.equal(secondEdit.ok, true);
    if (!secondEdit.ok) return;
    assert.notEqual(secondEdit.review.tvPhotoUrl, pubEdit.review.tvPhotoUrl);
    assert.equal(fs.existsSync(firstUploadPath), false, 'Replaced uploaded photo should be deleted');

    const secondUploadFile = secondEdit.review.tvPhotoUrl.replace('/api/review-uploads/', '');
    const secondUploadPath = resolveConfinedUploadPath(secondUploadFile, temp.options.uploadsDir);
    assert.ok(secondUploadPath && fs.existsSync(secondUploadPath));

    // 3. Edit a pending review's text + photo + optionally keep pending or publish
    const pendingEdit = updateReviewById(
      'rev-seed-pending-1',
      {
        comment: 'Edited pending review comment with verified living room photo attached.',
        tvPhotoDataUrl: VALID_PNG_DATA_URL,
      },
      temp.options
    );
    assert.equal(pendingEdit.ok, true);
    if (!pendingEdit.ok) return;
    assert.equal(pendingEdit.review.status, 'pending');
    assert.ok(pendingEdit.review.tvPhotoUrl.startsWith('/api/review-uploads/tv-'));

    // 4. Reject spoofed images and invalid inputs cleanly
    assert.equal(validateReviewUpdate({}).ok, false);
    assert.equal(validateReviewUpdate({ comment: 'short' }).ok, false);
    assert.equal(validateReviewUpdate({ rating: 9 }).ok, false);
    assert.equal(validateReviewUpdate({ tvPhotoDataUrl: SPOOFED_PNG_DATA_URL }).ok, false);

    const missing = updateReviewById('non-existent-id', { city: 'York' }, temp.options);
    assert.equal(missing.ok, false);
    if (!missing.ok) assert.equal(missing.notFound, true);

    // 5. Manually deleted review is tombstoned and NEVER resurrects on subsequent loads
    const delSeeded = deleteReviewById('rev-tamas-onodi', temp.options);
    assert.equal(delSeeded.ok, true);
    const reloadedPublic = getPublicReviewsPayload(temp.options);
    assert.equal(
      reloadedPublic.reviews.some((r) => r.id === 'rev-tamas-onodi'),
      false,
      'Manually deleted review must never resurrect on store reload'
    );
  } finally {
    temp.cleanup();
  }
});

