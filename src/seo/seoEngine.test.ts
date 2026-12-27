import assert from 'node:assert/strict';
import test from 'node:test';
import {
  generatePublicReviewsSchemaPayload,
  generateReviewsRssXml,
  generateRobotsTxt,
  generateSitemapXml,
  injectSeoIntoHtml,
  resolveSeoMetadata,
} from './seoEngine';
import { CustomerReview } from '../types/review';
import { INITIAL_BLOG_POSTS } from '../data/initialBlogs';

const SAMPLE_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'Oliver Bennett',
    city: 'Manchester',
    rating: 5,
    comment: 'Zero buffering on Premier League 4K on my LG OLED.',
    tvPhotoUrl: '/api/review-uploads/manchester-tv.jpg',
    deviceUsed: 'LG Smart TV',
    status: 'approved',
    createdAt: '2026-11-10T18:30:00.000Z',
    reviewedAt: '2026-11-10T19:00:00.000Z',
  },
  {
    id: 'rev-2',
    customerName: 'Sophie Clarke',
    city: 'Edinburgh',
    rating: 5,
    comment: 'Super clear Sky Sports UHD and fast WhatsApp setup.',
    tvPhotoUrl: '/api/review-uploads/edinburgh-tv.jpg',
    deviceUsed: 'Amazon Firestick 4K Max',
    status: 'approved',
    createdAt: '2026-11-12T20:15:00.000Z',
    reviewedAt: '2026-11-12T20:30:00.000Z',
  },
  {
    id: 'rev-pending',
    customerName: 'Unapproved User',
    city: 'Leeds',
    rating: 4,
    comment: 'Pending review should never appear in public JSON-LD.',
    tvPhotoUrl: '/api/review-uploads/pending.jpg',
    status: 'pending',
    createdAt: '2026-11-15T10:00:00.000Z',
    reviewedAt: null,
  },
];

function collectNodesByType(root: unknown, targetType: string): Array<Record<string, unknown>> {
  const found: Array<Record<string, unknown>> = [];
  const visit = (node: unknown) => {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }
    const rec = node as Record<string, unknown>;
    if (rec['@type'] === targetType) {
      found.push(rec);
    }
    for (const v of Object.values(rec)) {
      visit(v);
    }
  };
  visit(root);
  return found;
}

test('Google Search Central Review Snippet compliance: single AggregateRating on Product only, zero self-serving LocalBusiness reviews, zero itemReviewed on nested Reviews', () => {
  for (const pathname of [
    '/iptv-uk-1/',
    '/iptv-uk-1/reviews',
    '/iptv-uk-1/community-reviews',
    '/iptv-uk-1/pricing',
  ]) {
    const seo = resolveSeoMetadata({
      origin: 'https://royalbritishiptv.com',
      pathname,
      reviews: SAMPLE_REVIEWS,
      reviewsSummary: { totalApproved: 2, averageRating: 5.0, fiveStarCount: 2 },
    });

    assert.ok(seo.jsonLd && Array.isArray(seo.jsonLd['@graph']));
    const graph = seo.jsonLd['@graph'] as Array<Record<string, unknown>>;

    if (pathname === '/iptv-uk-1/') {
      assert.ok(
        seo.title.includes('United Kingdom IPTV & British IPTV Subscription Plans'),
        'Home title must contain exact target keyword phrase'
      );
      assert.ok(
        seo.description.includes('United Kingdom IPTV & British IPTV Subscription Plans'),
        'Home description must contain exact target keyword phrase'
      );
    }

    // 1. LocalBusiness and Organization MUST NOT have self-serving review or aggregateRating
    const localBusiness = graph.find((n) => n['@type'] === 'LocalBusiness');
    assert.ok(localBusiness, `LocalBusiness must exist on ${pathname}`);
    assert.equal('aggregateRating' in localBusiness, false, `LocalBusiness must not have aggregateRating on ${pathname}`);
    assert.equal('review' in localBusiness, false, `LocalBusiness must not have review on ${pathname}`);
    assert.equal('email' in localBusiness, false, `LocalBusiness must not expose email on ${pathname}`);

    const org = graph.find((n) => n['@type'] === 'Organization');
    assert.ok(org, `Organization must exist on ${pathname}`);
    assert.equal('aggregateRating' in org, false);
    assert.equal('review' in org, false);
    assert.equal('email' in org, false, `Organization must not expose email on ${pathname}`);

    // 2. Exactly ONE AggregateRating on the entire page (prevents "Review has multiple aggregate ratings")
    const allAggRatings = collectNodesByType(seo.jsonLd, 'AggregateRating');
    assert.equal(
      allAggRatings.length,
      1,
      `Expected exactly 1 AggregateRating on ${pathname}, got ${allAggRatings.length}`
    );
    assert.equal(allAggRatings[0].ratingValue, 5);
    assert.equal(allAggRatings[0].bestRating, 5);
    assert.equal(allAggRatings[0].worstRating, 1);
    assert.equal(allAggRatings[0].ratingCount, 2);
    assert.equal(allAggRatings[0].reviewCount, 2);
    assert.equal('itemReviewed' in allAggRatings[0], false, 'Nested AggregateRating must not contain itemReviewed');

    // 3. Reviews nested cleanly inside Product only, with zero itemReviewed and valid Person authors
    const product = graph.find((n) => n['@type'] === 'Product');
    assert.ok(product, `Product node must exist on ${pathname}`);
    const productReviews = product.review as Array<Record<string, unknown>>;
    assert.equal(Array.isArray(productReviews), true);
    assert.equal(productReviews.length, 2, 'Only approved reviews should be indexed');

    const allReviews = collectNodesByType(seo.jsonLd, 'Review');
    assert.equal(allReviews.length, 2, `Total Review nodes on ${pathname} should equal 2`);

    for (const rev of allReviews) {
      assert.equal('itemReviewed' in rev, false, 'Nested Review must omit itemReviewed');
      assert.equal('publisher' in rev, false, 'Nested Review must avoid directional publisher cross-ref');
      const author = rev.author as Record<string, unknown>;
      assert.equal(author['@type'], 'Person');
      assert.ok(typeof author.name === 'string' && author.name.length > 0 && author.name.length < 100);
      const rating = rev.reviewRating as Record<string, unknown>;
      assert.equal(rating['@type'], 'Rating');
      assert.equal(typeof rating.ratingValue, 'number');
    }

    const serialized = JSON.stringify(seo.jsonLd);
    assert.ok(serialized.includes('Oliver Bennett'));
    assert.ok(!serialized.includes('Unapproved User'), 'Pending reviews must not leak to SEO');
    assert.ok(!/telegram|RanafaisalSKP|mailto:|info@royalbritishiptv/i.test(serialized));
  }
});

test('Non-review pages emit zero Review and zero AggregateRating nodes per Google visibility rules', () => {
  const nonReviewPaths = [
    '/iptv-uk-1/blog',
    '/iptv-uk-1/devices',
    '/iptv-uk-1/contact',
    '/iptv-uk-1/free-iptv-trial-uk',
    '/iptv-uk-1/channel-list',
    '/iptv-uk-1/movies',
    '/iptv-uk-1/series',
    '/iptv-uk-1/iptv-subscription-12-months-english-premier-league',
    '/iptv-uk-1/subscription-epl-iptv',
  ];
  for (const pathname of nonReviewPaths) {
    const seo = resolveSeoMetadata({
      origin: 'https://royalbritishiptv.com',
      pathname,
      reviews: SAMPLE_REVIEWS,
      reviewsSummary: { totalApproved: 2, averageRating: 5.0, fiveStarCount: 2 },
    });
    assert.equal(
      collectNodesByType(seo.jsonLd, 'AggregateRating').length,
      0,
      `Expected 0 AggregateRating on ${pathname}`
    );
    assert.equal(
      collectNodesByType(seo.jsonLd, 'Review').length,
      0,
      `Expected 0 Review nodes on ${pathname}`
    );
  }
});

test('Dedicated EPL SEO landing pages resolve unique titles, canonicals, and FAQPage schema under /iptv-uk-1/', () => {
  const epl12m = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: '/iptv-uk-1/iptv-subscription-12-months-english-premier-league',
  });
  assert.equal(epl12m.pageKey, 'epl-12m');
  assert.equal(
    epl12m.canonicalUrl,
    'https://royalbritishiptv.com/iptv-uk-1/iptv-subscription-12-months-english-premier-league'
  );
  assert.match(epl12m.title, /12 Months English Premier League/i);
  assert.equal(collectNodesByType(epl12m.jsonLd, 'FAQPage').length, 1);

  const eplSub = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: '/iptv-uk-1/subscription-epl-iptv',
  });
  assert.equal(eplSub.pageKey, 'epl-sub');
  assert.equal(eplSub.canonicalUrl, 'https://royalbritishiptv.com/iptv-uk-1/subscription-epl-iptv');
  assert.match(eplSub.title, /EPL IPTV/i);
  assert.equal(collectNodesByType(eplSub.jsonLd, 'FAQPage').length, 1);
});

test('Public reviews schema JSON endpoint uses single Product with clean nested reviews and single AggregateRating', () => {
  const approved = SAMPLE_REVIEWS.filter((r) => r.status === 'approved');
  const payload = generatePublicReviewsSchemaPayload('https://royalbritishiptv.com', approved, {
    totalApproved: 2,
    averageRating: 5,
    fiveStarCount: 2,
  });
  assert.equal(collectNodesByType(payload, 'AggregateRating').length, 1);
  assert.equal(collectNodesByType(payload, 'Review').length, 2);
  assert.equal(collectNodesByType(payload, 'LocalBusiness').length, 0);
  assert.equal(collectNodesByType(payload, 'Product').length, 1);
});

test('Free IPTV Trial UK and Contact SEO are WhatsApp-only with zero email or Telegram references', () => {
  const trialSeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: '/iptv-uk-1/free-iptv-trial-uk',
    reviews: SAMPLE_REVIEWS,
  });

  assert.equal(trialSeo.pageKey, 'free-trial');
  assert.equal(trialSeo.canonicalUrl, 'https://royalbritishiptv.com/iptv-uk-1/free-iptv-trial-uk');
  assert.match(trialSeo.description, /30,235/);
  assert.match(trialSeo.description, /232/);
  assert.ok(!/telegram|RanafaisalSKP|mailto:|info@royalbritishiptv/i.test(JSON.stringify(trialSeo)));

  const contactSeo = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: '/iptv-uk-1/contact',
  });
  assert.ok(!/email|mailto:|info@royalbritishiptv/i.test(JSON.stringify(contactSeo)));

  const html = injectSeoIntoHtml(
    '<head><!-- SEO:START --><!-- SEO:END --></head><body><div id="root"></div></body>',
    trialSeo,
    '<main><h1>Free Trial</h1></main>'
  );
  assert.ok(html.includes('<div id="root"><main><h1>Free Trial</h1></main></div>'));
});

test('INITIAL_BLOG_POSTS includes all 10 low-KD UK articles and 6 Google Trends UK sports articles with unique slugs and zero emails', () => {
  assert.ok(INITIAL_BLOG_POSTS.length >= 29, `Expected at least 29 seeded blogs, got ${INITIAL_BLOG_POSTS.length}`);
  const lowKdPosts = INITIAL_BLOG_POSTS.filter((p) => p.id.startsWith('blog-lowkd-'));
  assert.equal(lowKdPosts.length, 10, 'Expected exactly 10 low-KD UK sports articles');
  const trendPosts = INITIAL_BLOG_POSTS.filter((p) => p.id.startsWith('blog-google-trends-sports-'));
  assert.equal(trendPosts.length, 6, 'Expected exactly 6 Google Trends UK sports articles');
  const slugs = new Set(INITIAL_BLOG_POSTS.map((p) => p.slug));
  assert.equal(slugs.size, INITIAL_BLOG_POSTS.length, 'Every blog post must have a unique slug');

  for (const post of [...lowKdPosts, ...trendPosts]) {
    assert.ok(post.targetKeyword.trim().length >= 15, `Target keyword too short on ${post.id}`);
    assert.ok(post.sections.length >= 2, `Expected >=2 sections on ${post.id}`);
    assert.ok(post.faqs.length >= 2, `Expected >=2 FAQs on ${post.id}`);
    assert.ok(!/mailto:|info@royalbritishiptv|telegram/i.test(JSON.stringify(post)), `Email/Telegram leaked in ${post.id}`);
  }
});

test('Reviews RSS feed and legacy sitemap expose approved customer reviews under /iptv-uk-1/', () => {
  const approved = SAMPLE_REVIEWS.filter((r) => r.status === 'approved');
  const sitemap = generateSitemapXml('https://royalbritishiptv.com', [], approved);
  assert.ok(sitemap.includes('https://royalbritishiptv.com/iptv-uk-1/reviews'));
  assert.ok(sitemap.includes('https://royalbritishiptv.com/iptv-uk-1/api/review-uploads/manchester-tv.jpg'));

  const rss = generateReviewsRssXml('https://royalbritishiptv.com', approved);
  assert.ok(rss.includes('https://royalbritishiptv.com/iptv-uk-1/reviews'));
  assert.ok(rss.includes('Oliver Bennett from Manchester, UK'));
});

test('robots.txt blocks root and all other directories while welcoming search & AI/LLM crawlers strictly inside /iptv-uk-1/', () => {
  const robots = generateRobotsTxt('https://royalbritishiptv.com');
  assert.match(robots, /^Disallow:\s*\/$/m);
  assert.doesNotMatch(robots, /^Allow:\s*\/$/m);
  assert.match(robots, /^Allow:\s*\/iptv-uk-1\/$/m);
  assert.match(robots, /^Allow:\s*\/iptv-uk-1\/llms\.txt$/m);
  assert.match(robots, /^Allow:\s*\/iptv-uk-1\/llms-full\.txt$/m);
  assert.match(robots, /^Allow:\s*\/iptv-uk-1\/ai-index\.json$/m);
  assert.match(robots, /^Disallow:\s*\/iptv-uk-1\/admin$/m);
  assert.match(robots, /^Sitemap:\s*https:\/\/royalbritishiptv\.com\/iptv-uk-1\/sitemap\.xml$/m);

  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `Expected robots.txt to include ${bot}`);
  }
});

test('Multilingual directory SEO emits reciprocal hreflang, localized titles, RTL html dir, and AI discovery links', async () => {
  const frHome = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: '/iptv-uk-1/fr/',
    reviews: SAMPLE_REVIEWS,
  });
  assert.equal(frHome.languageCode, 'fr');
  assert.equal(frHome.htmlLang, 'fr-FR');
  assert.equal(frHome.htmlDir, 'ltr');
  assert.equal(frHome.canonicalUrl, 'https://royalbritishiptv.com/iptv-uk-1/fr/');
  assert.equal(frHome.alternates.length, 10, '9 language locales + x-default');
  assert.ok(frHome.alternates.some((a) => a.hreflang === 'x-default' && a.href === 'https://royalbritishiptv.com/iptv-uk-1/'));
  assert.ok(frHome.alternates.some((a) => a.hreflang === 'ar' && a.href === 'https://royalbritishiptv.com/iptv-uk-1/ar/'));

  const arPricing = resolveSeoMetadata({
    origin: 'https://royalbritishiptv.com',
    pathname: '/iptv-uk-1/ar/pricing',
    reviews: SAMPLE_REVIEWS,
  });
  assert.equal(arPricing.languageCode, 'ar');
  assert.equal(arPricing.htmlLang, 'ar');
  assert.equal(arPricing.htmlDir, 'rtl');
  assert.equal(arPricing.canonicalUrl, 'https://royalbritishiptv.com/iptv-uk-1/ar/pricing');

  const rendered = injectSeoIntoHtml(
    '<!doctype html><html lang="en-GB"><head><!-- SEO:START --><!-- SEO:END --></head><body><div id="root"></div></body></html>',
    arPricing
  );
  assert.ok(rendered.includes('<html lang="ar" dir="rtl">'));
  assert.ok(rendered.includes('hreflang="fr-FR" href="https://royalbritishiptv.com/iptv-uk-1/fr/pricing"'));
  assert.ok(rendered.includes('href="https://royalbritishiptv.com/iptv-uk-1/llms.txt"'));
  assert.ok(rendered.includes('href="https://royalbritishiptv.com/iptv-uk-1/ai-index.json"'));

  const { generateAiIndexJson, generateLlmsFullTxt, generateLlmsTxt } = await import('./aiOptimization');
  const llms = generateLlmsTxt({
    origin: 'https://royalbritishiptv.com',
    posts: INITIAL_BLOG_POSTS,
    reviews: SAMPLE_REVIEWS,
  });
  assert.ok(llms.includes('# Royal British IPTV UK'));
  assert.ok(llms.includes('https://royalbritishiptv.com/iptv-uk-1/fr/'));
  assert.ok(llms.includes('https://royalbritishiptv.com/iptv-uk-1/ar/'));
  assert.equal(/mailto:|info@royalbritishiptv|telegram/i.test(llms), false);

  const llmsFull = generateLlmsFullTxt({
    origin: 'https://royalbritishiptv.com',
    posts: INITIAL_BLOG_POSTS,
    reviews: SAMPLE_REVIEWS,
  });
  assert.ok(llmsFull.length > llms.length);
  assert.ok(llmsFull.includes('Detailed Subscription Plans'));

  const aiIndex = generateAiIndexJson({
    origin: 'https://royalbritishiptv.com',
    posts: INITIAL_BLOG_POSTS,
    reviews: SAMPLE_REVIEWS,
  }) as { languages: Array<{ code: string }>; endpoints: Record<string, string> };
  assert.equal(aiIndex.languages.length, 9);
  assert.equal(aiIndex.endpoints.llmsTxt, 'https://royalbritishiptv.com/iptv-uk-1/llms.txt');
  assert.equal(aiIndex.endpoints.sitemapLanguages, 'https://royalbritishiptv.com/iptv-uk-1/sitemap-languages.xml');
});
