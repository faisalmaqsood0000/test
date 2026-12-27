# Firestore Security Specification — Royal British IPTV UK

## 1. Data Invariants
1. **Default Deny**: All unmatched paths under `/databases/{database}/documents` are denied for both reads and writes (`allow read, write: if false;`).
2. **Verified Admin RBAC**: Admin access requires `request.auth != null && request.auth.token.email_verified == true` AND either the bootstrapped project owner email (`faisalmaqsood0000@gmail.com`) or an explicit document at `/admins/$(request.auth.uid)` with `role == 'admin'`.
3. **Public Review Visibility**: Unauthenticated and non-admin visitors may ONLY `get` or `list` `/reviews/{reviewId}` documents where `resource.data.status == 'approved'`. Pending and rejected reviews are strictly invisible to non-admins.
4. **Pending-Only Public Creation**: Public customer submissions to `/reviews/{reviewId}` MUST set `status == 'pending'`, match `id == reviewId`, enforce strict schema keys (`hasAll` + `hasOnly`), enforce string/int bounds, and stamp `createdAt == request.time` and `updatedAt == request.time`.
5. **Atomic Review + Photo Creation**: Public creation of `/reviewImages/{reviewId}` MUST occur atomically in the same batch as a valid pending `/reviews/{reviewId}` document (`existsAfter` + `getAfter(...).data.status == 'pending'`) and MUST stay <= 560,000 bytes.
6. **Manual-Only Admin Deletion & Immutability**: Only verified admins may `update` or `delete` `/reviews/{reviewId}` or `/reviewImages/{reviewId}`. On updates, `id` and `createdAt` are immutable, `updatedAt == request.time`, and only allowlisted fields may change.
7. **PII / Admin Protection**: `/admins/{uid}` is never publicly readable or writable; no user can self-escalate to admin.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Approved Public Review (State Shortcutting)**: Unauthenticated create on `/reviews/rev-hack-1` with `status: "approved"`. Expected: `PERMISSION_DENIED`.
2. **Ghost/Shadow Field Injection**: Create on `/reviews/rev-hack-2` with extra field `isAdminVerified: true`. Expected: `PERMISSION_DENIED`.
3. **Spoofed Backdated Timestamp**: Create on `/reviews/rev-hack-3` with client-forged `createdAt` instead of `request.time`. Expected: `PERMISSION_DENIED`.
4. **ID Poisoning Attack**: Create on `/reviews/../../evil$id!` or 200-char ID. Expected: `PERMISSION_DENIED`.
5. **Denial-of-Wallet Oversized Comment**: Create on `/reviews/rev-hack-5` with 10,000-character `comment`. Expected: `PERMISSION_DENIED`.
6. **Out-of-Range Rating**: Create on `/reviews/rev-hack-6` with `rating: 99` or `rating: "5"`. Expected: `PERMISSION_DENIED`.
7. **Public Read of Pending Review**: Unauthenticated `get` or `list` of a review with `status: "pending"`. Expected: `PERMISSION_DENIED`.
8. **Unauthenticated Delete Attempt**: Non-admin `delete` on `/reviews/rev-seed-1`. Expected: `PERMISSION_DENIED`.
9. **Orphaned Review Image Upload**: Unauthenticated create on `/reviewImages/orphan-99` without an atomic parent review batch write. Expected: `PERMISSION_DENIED`.
10. **Email Spoofing Attack**: Authenticated user with `email: "faisalmaqsood0000@gmail.com"` and `email_verified: false` attempting admin update/delete. Expected: `PERMISSION_DENIED`.
11. **Privilege Escalation on `/admins`**: Non-admin creating `/admins/<theirUid>` with `role: "admin"`. Expected: `PERMISSION_DENIED`.
12. **Immutable Field Tampering**: Admin update attempting to mutate `createdAt` or `id` on an existing review. Expected: `PERMISSION_DENIED`.
