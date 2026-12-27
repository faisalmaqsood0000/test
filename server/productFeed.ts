import { CATALOG_STATS } from '../src/data/catalogStats';
import { CONTACT_INFO, PLANS } from '../src/data/pricing';
import { CustomerReview, ReviewsSummary } from '../src/types/review';
import { SITE_BASE_PATH, SITE_BASE_PREFIX, withBasePath } from '../src/utils/siteBase';

export interface DirectoryProductFeedJson {
  schemaVersion: '1.0';
  feedType: 'product-directory-discussion-feed';
  generatedAt: string;
  product: {
    id: string;
    sku: string;
    brand: string;
    name: string;
    shortName: string;
    category: string;
    directoryPath: string;
    canonicalUrl: string;
    description: string;
    images: string[];
    whatsappSupport: string;
    catalogStats: {
      liveChannels: number;
      countries: number;
      moviesAndSeries: number;
      sportsChannels: number;
    };
    plans: Array<{
      id: string;
      name: string;
      durationMonths: number;
      priceGbp: number;
      currency: 'GBP';
      multiDeviceDiscountPercent: number;
      maxDevices: number;
      popular: boolean;
      url: string;
    }>;
    ratingSummary: {
      averageRating: number;
      totalApprovedReviews: number;
      fiveStarCount: number;
      bestRating: 5;
      worstRating: 1;
    };
  };
  discussionThreads: Array<{
    reviewId: string;
    customerName: string;
    city: string;
    rating: number;
    comment: string;
    deviceUsed: string | null;
    tvPhotoUrl: string;
    createdAt: string;
    source: string;
    replyCount: number;
    replies: Array<{
      id: string;
      authorName: string;
      authorLocation: string | null;
      body: string;
      createdAt: string;
      sourcePlatform: string;
    }>;
  }>;
  federation: {
    purpose: 'External discussion board product feed & heavy-security review/reply bridge';
    endpoints: {
      productFeedJson: string;
      productFeedXml: string;
      publicReviewsJson: string;
      communityReviewsSeoPage: string;
      reviewsSchemaJson: string;
      ingestWebhookPost: string;
    };
    security: {
      requiredHeaders: ['X-Discussion-Signature', 'X-Discussion-Timestamp'];
      optionalHeaders: ['X-Discussion-Nonce'];
      signatureAlgorithm: 'HMAC-SHA256';
      signatureFormat: 'sha256=<hex(HMAC_SHA256(secret, timestamp + "." + rawJsonBody))>';
      replayWindowSeconds: 300;
      contentPolicy: 'Plain text only; HTML/scripts, external URLs, SQL/NoSQL/template injection, and spoofed media are automatically blocked.';
    };
    supportedIngestPayload: {
      reviews: 'Array<{ externalId?, customerName, city?, rating (1-5), comment, deviceUsed?, tvPhotoDataUrl?, createdAt?, sourcePlatform? }>';
      replies: 'Array<{ externalId?, reviewId, authorName, authorLocation?, body, createdAt?, sourcePlatform? }>';
    };
  };
}

function normalizeOrigin(originInput: string | null | undefined): string {
  const cleaned = (originInput || 'https://royalbritishiptv.com').trim().replace(/\/+$/, '');
  return /^https?:\/\/[^/\s]+$/i.test(cleaned) ? cleaned : 'https://royalbritishiptv.com';
}

function toAbsolute(origin: string, rawPath: string): string {
  if (!rawPath) return `${origin}${SITE_BASE_PATH}/assets/aistudio/App_Icon_5c137d99.png`;
  if (/^https?:\/\//i.test(rawPath)) return rawPath;
  if (rawPath.startsWith('data:image/')) return `${origin}${SITE_BASE_PATH}/assets/aistudio/App_Icon_5c137d99.png`;
  return `${origin}${withBasePath(rawPath)}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildDirectoryProductFeedJson(params: {
  origin: string;
  approvedReviews: CustomerReview[];
  summary: ReviewsSummary;
}): DirectoryProductFeedJson {
  const origin = normalizeOrigin(params.origin);
  const siteRoot = `${origin}${SITE_BASE_PATH}`;

  const threads = params.approvedReviews
    .filter((r) => r.status === 'approved')
    .map((r) => {
      const approvedReplies = (r.replies || [])
        .filter((rep) => rep.status === 'approved')
        .map((rep) => ({
          id: rep.id,
          authorName: rep.authorName,
          authorLocation: rep.authorLocation || null,
          body: rep.body,
          createdAt: rep.createdAt,
          sourcePlatform: rep.sourcePlatform || 'Royal British IPTV Community',
        }));

      return {
        reviewId: r.id,
        customerName: r.customerName,
        city: r.city,
        rating: r.rating,
        comment: r.comment,
        deviceUsed: r.deviceUsed || null,
        tvPhotoUrl: toAbsolute(origin, r.tvPhotoUrl),
        createdAt: r.createdAt,
        source: r.source || 'direct',
        replyCount: approvedReplies.length,
        replies: approvedReplies,
      };
    });

  return {
    schemaVersion: '1.0',
    feedType: 'product-directory-discussion-feed',
    generatedAt: new Date().toISOString(),
    product: {
      id: 'royal-british-iptv-uk-directory',
      sku: 'RB-IPTV-UK-1',
      brand: 'Royal British IPTV UK',
      name: 'United Kingdom IPTV & British IPTV Subscription Plans — Royal British IPTV UK',
      shortName: 'Royal British IPTV UK',
      category: 'Television & 4K Sports Streaming Subscription',
      directoryPath: SITE_BASE_PREFIX,
      canonicalUrl: `${siteRoot}/`,
      description: `United Kingdom IPTV & British IPTV Subscription Plans featuring ${CATALOG_STATS.formatted.liveChannels} live UK & international TV channels across ${CATALOG_STATS.formatted.countries} countries, 4K 60fps English Premier League sports, and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series with instant WhatsApp activation.`,
      images: [
        `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
        `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`,
        `${siteRoot}/assets/images/hero_premier_league_1792306503169.jpg`,
      ],
      whatsappSupport: CONTACT_INFO.whatsappDisplay,
      catalogStats: {
        liveChannels: CATALOG_STATS.liveChannels,
        countries: CATALOG_STATS.countries,
        moviesAndSeries: CATALOG_STATS.moviesAndSeries,
        sportsChannels: CATALOG_STATS.categoryCounts.sports,
      },
      plans: PLANS.map((plan) => ({
        id: plan.id,
        name: `${plan.name} — United Kingdom IPTV & British IPTV Subscription Plan`,
        durationMonths: plan.durationMonths,
        priceGbp: plan.priceGBP,
        currency: 'GBP',
        multiDeviceDiscountPercent: 20,
        maxDevices: 4,
        popular: Boolean(plan.isPopular),
        url: `${siteRoot}/pricing`,
      })),
      ratingSummary: {
        averageRating: params.summary.averageRating,
        totalApprovedReviews: params.summary.totalApproved,
        fiveStarCount: params.summary.fiveStarCount,
        bestRating: 5,
        worstRating: 1,
      },
    },
    discussionThreads: threads,
    federation: {
      purpose: 'External discussion board product feed & heavy-security review/reply bridge',
      endpoints: {
        productFeedJson: `${siteRoot}/product-feed.json`,
        productFeedXml: `${siteRoot}/product-feed.xml`,
        publicReviewsJson: `${siteRoot}/api/reviews`,
        communityReviewsSeoPage: `${siteRoot}/community-reviews`,
        reviewsSchemaJson: `${siteRoot}/reviews-schema.json`,
        ingestWebhookPost: `${siteRoot}/api/discussion/ingest`,
      },
      security: {
        requiredHeaders: ['X-Discussion-Signature', 'X-Discussion-Timestamp'],
        optionalHeaders: ['X-Discussion-Nonce'],
        signatureAlgorithm: 'HMAC-SHA256',
        signatureFormat: 'sha256=<hex(HMAC_SHA256(secret, timestamp + "." + rawJsonBody))>',
        replayWindowSeconds: 300,
        contentPolicy:
          'Plain text only; HTML/scripts, external URLs, SQL/NoSQL/template injection, and spoofed media are automatically blocked.',
      },
      supportedIngestPayload: {
        reviews:
          'Array<{ externalId?, customerName, city?, rating (1-5), comment, deviceUsed?, tvPhotoDataUrl?, createdAt?, sourcePlatform? }>',
        replies:
          'Array<{ externalId?, reviewId, authorName, authorLocation?, body, createdAt?, sourcePlatform? }>',
      },
    },
  };
}

export function buildDirectoryProductFeedXml(params: {
  origin: string;
  approvedReviews: CustomerReview[];
  summary: ReviewsSummary;
}): string {
  const feed = buildDirectoryProductFeedJson(params);
  const { product, discussionThreads, federation } = feed;

  const planItemsXml = product.plans
    .map(
      (plan) => `    <item>
      <g:id>${escapeXml(plan.id)}</g:id>
      <title>${escapeXml(plan.name)}</title>
      <link>${escapeXml(plan.url)}</link>
      <guid isPermaLink="false">${escapeXml(`product:${product.id}:${plan.id}`)}</guid>
      <description>${escapeXml(product.description)}</description>
      <g:brand>${escapeXml(product.brand)}</g:brand>
      <g:availability>in stock</g:availability>
      <g:condition>new</g:condition>
      <g:price>${plan.priceGbp.toFixed(2)} GBP</g:price>
      <g:image_link>${escapeXml(product.images[0])}</g:image_link>
      <g:product_type>${escapeXml(product.category)}</g:product_type>
    </item>`
    )
    .join('\n');

  const threadsXml = discussionThreads
    .map((thread) => {
      const repliesXml = thread.replies
        .map(
          (rep) => `        <reply id="${escapeXml(rep.id)}" author="${escapeXml(rep.authorName)}" createdAt="${escapeXml(rep.createdAt)}" platform="${escapeXml(rep.sourcePlatform)}">${escapeXml(rep.body)}</reply>`
        )
        .join('\n');
      return `    <review id="${escapeXml(thread.reviewId)}" rating="${thread.rating}" city="${escapeXml(thread.city)}" createdAt="${escapeXml(thread.createdAt)}">
      <author>${escapeXml(thread.customerName)}</author>
      <comment>${escapeXml(thread.comment)}</comment>
      <photo>${escapeXml(thread.tvPhotoUrl)}</photo>
      <replies count="${thread.replyCount}">
${repliesXml}
      </replies>
    </review>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(product.name)}</title>
    <link>${escapeXml(product.canonicalUrl)}</link>
    <description>${escapeXml(product.description)}</description>
    <language>en-GB</language>
    <lastBuildDate>${new Date(feed.generatedAt).toUTCString()}</lastBuildDate>
    <productId>${escapeXml(product.id)}</productId>
    <sku>${escapeXml(product.sku)}</sku>
    <averageRating>${product.ratingSummary.averageRating}</averageRating>
    <reviewCount>${product.ratingSummary.totalApprovedReviews}</reviewCount>
    <ingestWebhook>${escapeXml(federation.endpoints.ingestWebhookPost)}</ingestWebhook>
${planItemsXml}
    <discussionThreads>
${threadsXml}
    </discussionThreads>
  </channel>
</rss>`;
}
