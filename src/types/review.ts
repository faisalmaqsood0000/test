export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export type ReviewOrigin = 'direct' | 'discussion-board';

export interface SecurityAuditSummary {
  verdict: 'clean' | 'quarantined' | 'blocked';
  riskScore: number; // 0 (safest) to 100 (highest risk)
  checksPassed: string[];
  flags: string[];
  checkedAt: string;
}

export interface ReviewReply {
  id: string;
  externalId?: string;
  reviewId: string;
  authorName: string;
  authorLocation?: string;
  body: string;
  status: ReviewStatus;
  source: ReviewOrigin;
  sourcePlatform?: string;
  createdAt: string;
  reviewedAt: string | null;
  securityAudit?: SecurityAuditSummary;
}

export interface CustomerReview {
  id: string;
  externalId?: string;
  customerName: string;
  city: string;
  rating: number; // 1 to 5
  comment: string;
  deviceUsed?: string;
  tvPhotoUrl: string;
  status: ReviewStatus;
  createdAt: string;
  reviewedAt: string | null;
  source?: ReviewOrigin;
  sourcePlatform?: string;
  showOnLanding?: boolean;
  securityAudit?: SecurityAuditSummary;
  replies?: ReviewReply[];
}

export interface ReviewsSummary {
  totalApproved: number;
  averageRating: number;
  fiveStarCount: number;
}

export interface PublicReviewsPayload {
  reviews: CustomerReview[];
  summary: ReviewsSummary;
}

export interface AdminReviewsPayload {
  reviews: CustomerReview[];
  counts: {
    all: number;
    pending: number;
    approved: number;
    rejected: number;
    pendingReplies?: number;
    landingVisible?: number;
    seoOnly?: number;
  };
  summary: ReviewsSummary;
}

export interface CreateReviewInput {
  customerName: string;
  city: string;
  rating: number;
  comment: string;
  deviceUsed?: string;
  tvPhotoDataUrl: string;
}

export interface UpdateReviewInput {
  customerName?: string;
  city?: string;
  rating?: number;
  comment?: string;
  deviceUsed?: string;
  status?: ReviewStatus;
  showOnLanding?: boolean;
  tvPhotoDataUrl?: string;
}

export interface DiscussionBridgeStatus {
  productFeedJsonUrl: string;
  productFeedXmlUrl: string;
  ingestWebhookUrl: string;
  bridgeSecretConfigured: boolean;
  externalFeedConfigured: boolean;
  allowedOriginsCount: number;
  autoApproveClean: boolean;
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
