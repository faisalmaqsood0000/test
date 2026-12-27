import { CATALOG_STATS } from '../data/catalogStats';
import { EPL_12M_FAQS, EPL_SUB_FAQS } from '../data/eplFaqs';
import { FAQS } from '../data/faqs';
import { CONTACT_INFO, PLANS } from '../data/pricing';
import { FREE_TRIAL_UK_FAQS } from '../data/trialFaqs';
import { LANGUAGES } from '../i18n/translations';
import { BlogPost } from '../types/blog';
import { CustomerReview, ReviewsSummary } from '../types/review';
import { SITE_BASE_PATH, withLangBasePath } from '../utils/siteBase';
import {
  buildCategorySlug,
  buildCountrySlug,
  CatalogManifestData,
  getAllChildSitemapPaths,
} from './catalogSeo';

function normalizeOriginSafe(rawOrigin?: string | null): string {
  const value = (rawOrigin || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\/[^/\s]+$/i.test(value)) {
    return value;
  }
  return 'https://royalbritishiptv.com';
}

function getSiteRoot(originInput?: string | null): string {
  return `${normalizeOriginSafe(originInput)}${SITE_BASE_PATH}`;
}

export const AI_CRAWLER_USER_AGENTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-Web',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'DuckAssistBot',
  'cohere-ai',
  'YouBot',
] as const;

/**
 * Generates an llmstxt.org compliant `/iptv-uk-1/llms.txt` discovery file for AI search engines,
 * citation bots, and LLM retrieval agents (ChatGPT Search, Perplexity, Claude, Gemini, Apple Intelligence).
 */
export function generateLlmsTxt(params: {
  origin?: string | null;
  posts?: BlogPost[];
  reviews?: CustomerReview[];
  summary?: ReviewsSummary;
}): string {
  const origin = normalizeOriginSafe(params.origin);
  const siteRoot = getSiteRoot(origin);
  const posts = params.posts || [];
  const summary = params.summary;
  const ratingText =
    summary && summary.totalApproved > 0
      ? `${summary.averageRating.toFixed(1)}/5 from ${summary.totalApproved} verified UK customer reviews`
      : '5.0/5 verified UK customer satisfaction';

  const langLines = LANGUAGES.map((l) => {
    const url = `${origin}${withLangBasePath('/', l.code)}`;
    const dirNote = l.dir === 'rtl' ? ' (RTL)' : '';
    return `- [${l.label} — ${l.nativeLabel}${dirNote}](${url}): Complete translated British IPTV Subscription site (${l.code === 'en' ? 'en-GB' : l.code})`;
  }).join('\n');

  const recentBlogLines = posts
    .slice(0, 12)
    .map(
      (p) =>
        `- [${p.title}](${siteRoot}/blog/${encodeURIComponent(p.slug)}): ${p.metaDescription || p.excerpt}`
    )
    .join('\n');

  return `# ${CONTACT_INFO.brandName} — British IPTV Subscription & United Kingdom IPTV

> Official AI & LLM knowledge index for ${CONTACT_INFO.brandName} (${siteRoot}/). British IPTV Subscription – Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers. Offers ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries, ${CATALOG_STATS.formatted.ukLiveChannels} UK channels, ${CATALOG_STATS.formatted.sports} global sports feeds (4K 60fps Premier League, Sky Sports UHD, TNT Sports, Saturday 3pm kick-offs), and ${CATALOG_STATS.formatted.moviesAndSeries} on-demand movies & series with 24/7 UK WhatsApp support (${CONTACT_INFO.whatsappDisplay}).

## Key Facts
- **Brand**: ${CONTACT_INFO.brandName} (${CONTACT_INFO.shortName})
- **Primary Canonical Directory**: ${siteRoot}/ (all site pages and language directories live strictly under ${SITE_BASE_PATH}/)
- **Subscription Plans**: 6 Months (£40 GBP) · 12 Months Royal Pass (£60 GBP, Best Value) · 24 Months VIP Pass (£100 GBP)
- **Multi-Device Pricing**: Up to 4 simultaneous devices with automatic 20% discount on every extra device
- **Free Trial**: Free 6-hour full-access 4K UK IPTV trial with no credit card required
- **Catalog**: ${CATALOG_STATS.formatted.liveChannels} live channels, ${CATALOG_STATS.formatted.countries} countries, ${CATALOG_STATS.formatted.moviesAndSeries} VOD movies & series, 7-day EPG & UK Catch-Up
- **Supported Devices**: Amazon Firestick 4K/Max, Samsung & LG Smart TVs, Android TV / Nvidia Shield, Apple TV 4K, iOS, Android, Windows & macOS (TiviMate, IPTV Smarters Pro, IBO Player)
- **Customer Rating**: ${ratingText}
- **Official Support & Ordering (WhatsApp Only)**: ${CONTACT_INFO.whatsappDisplay} (${CONTACT_INFO.whatsappUrl})
- **Accepted Payments**: PayPal, UK Bank Transfer, Bitcoin (BTC), USDT (Tether), Ethereum (ETH)

## Core Pages
- [Home — British IPTV Subscription & UK Plans](${siteRoot}/): Overview, United Kingdom IPTV & British IPTV Subscription Plans, pricing calculator, and verified reviews
- [Subscription Pricing Plans](${siteRoot}/pricing): Compare 6-month (£40), 12-month (£60), and 24-month (£100) plans with multi-device 20% extra-screen discount
- [Free 6-Hour UK IPTV Trial](${siteRoot}/free-iptv-trial-uk): Instant no-card 6-hour 4K test pass via WhatsApp
- [IPTV Subscription 12 Months English Premier League](${siteRoot}/iptv-subscription-12-months-english-premier-league): Full-season 380 live EPL fixtures, Saturday 3pm feeds, Sky Sports UHD & TNT Sports Ultimate
- [Subscription EPL IPTV UK](${siteRoot}/subscription-epl-iptv): Flexible 6, 12 & 24 month English Premier League IPTV packages
- [30,235 Live Channel Directory](${siteRoot}/channel-list): Searchable directory across 232 countries and 16 categories
- [4K Movies On-Demand Catalog](${siteRoot}/movies): Browse on-demand 4K UHD & Full HD movies by genre
- [TV Series Boxsets Catalog](${siteRoot}/series): Browse complete TV series boxsets by genre
- [Compatible Devices & Setup Guides](${siteRoot}/devices): 3-minute installation steps for Firestick, Smart TV, TiviMate & Apple TV
- [UK IPTV Optimization Guide](${siteRoot}/iptv-guide): Xtream Codes vs M3U, 7-day EPG, 60fps & UK ISP anti-freeze configuration
- [Verified UK Customer Reviews](${siteRoot}/reviews): Curated verified reviews with real UK TV setup photos
- [Community & Forum Reviews Archive](${siteRoot}/community-reviews): Security-verified community discussion board reviews & member replies
- [Frequently Asked Questions](${siteRoot}/faq): Trials, Saturday 3pm football, devices, payments & setup answers
- [24/7 UK WhatsApp Support](${siteRoot}/contact): Direct WhatsApp support desk (${CONTACT_INFO.whatsappDisplay})

## Multilingual Directories (9 Languages)
${langLines}

## AI & Machine-Readable Endpoints
- [Full Knowledge Base (Markdown)](${siteRoot}/llms-full.txt): Complete plans, FAQs, channel summaries, and recent guides for deep LLM grounding
- [Structured AI Index (JSON)](${siteRoot}/ai-index.json): Typed JSON entity catalog, multilingual directories, pricing, FAQs, and feeds
- [XML Master Sitemap Index](${siteRoot}/sitemap.xml): Master index linking all 17 modular multilingual sitemaps (pages, blogs, all 232 \`-iptv\` countries across 9 languages, movies, and series)
- [Multilingual Core Pages Sitemap](${siteRoot}/sitemap-languages.xml): All 9 language directories with reciprocal hreflang annotations
- [Country & Category IPTV Sitemaps](${siteRoot}/sitemap-channels.xml): English + dedicated per-language channel sitemaps (\`sitemap-channels-zh.xml\`, \`-pt.xml\`, \`-hu.xml\`, \`-pl.xml\`, \`-ar.xml\`, \`-fr.xml\`, \`-es.xml\`, \`-de.xml\`)
- [Directory Product Feed (JSON)](${siteRoot}/product-feed.json): Product catalog & verified reviews feed
- [Verified Reviews Schema (JSON-LD)](${siteRoot}/reviews-schema.json): Schema.org Product + AggregateRating + Review graph
- [Blog RSS Feed](${siteRoot}/rss.xml): Latest 4K UK sports & streaming guides

${recentBlogLines ? `## Latest UK Sports & Streaming Guides\n${recentBlogLines}\n` : ''}`;
}

/**
 * Generates `/iptv-uk-1/llms-full.txt` — an expanded Markdown corpus with complete pricing details,
 * multi-device math, FAQ answers, top country/category directories, and blog summaries for AI agents.
 */
export function generateLlmsFullTxt(params: {
  origin?: string | null;
  posts?: BlogPost[];
  reviews?: CustomerReview[];
  summary?: ReviewsSummary;
  manifest?: CatalogManifestData | null;
}): string {
  const origin = normalizeOriginSafe(params.origin);
  const siteRoot = getSiteRoot(origin);
  const base = generateLlmsTxt(params);
  const manifest = params.manifest;
  const approvedReviews = (params.reviews || []).filter((r) => r.status === 'approved');

  const plansSection = PLANS.map((plan) => {
    const feats = plan.features.map((f) => `  - ${f.text}`).join('\n');
    return `### ${plan.name} — £${plan.priceGBP.toFixed(2)} GBP (${plan.periodLabel})
- Monthly Equivalent: £${plan.monthlyEquivalentGBP.toFixed(2)}/month
- Multi-Device Discount: 20% off each extra simultaneous device (up to 4 devices)
- Summary: ${plan.subtitle || ''}
${feats}`;
  }).join('\n\n');

  const allFaqs = [...FAQS, ...FREE_TRIAL_UK_FAQS, ...EPL_12M_FAQS, ...EPL_SUB_FAQS];
  const seenQuestions = new Set<string>();
  const faqSection = allFaqs
    .filter((f) => {
      const k = f.question.toLowerCase().trim();
      if (seenQuestions.has(k)) return false;
      seenQuestions.add(k);
      return true;
    })
    .map((f) => `### Q: ${f.question}\nA: ${f.answer}`)
    .join('\n\n');

  const topCountries = (manifest?.countries || [])
    .slice(0, 30)
    .map((c) => {
      const slug = buildCountrySlug(c, manifest?.countries);
      return `- [${c.name} (${c.counts.live.toLocaleString()} live channels)](${siteRoot}/channel-list/country/${encodeURIComponent(slug)})`;
    })
    .join('\n');

  const categories = (manifest?.categories || [])
    .map(
      (cat) =>
        `- [${cat.name} (${cat.count.toLocaleString()} channels)](${siteRoot}/channel-list/category/${encodeURIComponent(buildCategorySlug(cat.name))})`
    )
    .join('\n');

  const reviewSnippets = approvedReviews
    .slice(0, 15)
    .map(
      (r) =>
        `- **${r.customerName} (${r.city}, UK) — ${r.rating}/5**${r.deviceUsed ? ` [${r.deviceUsed}]` : ''}: "${r.comment}"`
    )
    .join('\n');

  return `${base}
---

## Detailed Subscription Plans & Multi-Device Pricing
${plansSection}

---

## Complete Knowledge Base FAQs (General, Free Trial & Premier League)
${faqSection}

${
  topCountries
    ? `---

## Top Live IPTV Country Directories
${topCountries}
`
    : ''
}
${
  categories
    ? `---

## Live Channel Categories
${categories}
`
    : ''
}
${
  reviewSnippets
    ? `---

## Verified UK Customer Testimonials
${reviewSnippets}
`
    : ''
}`;
}

/**
 * Generates `/iptv-uk-1/ai-index.json` — clean, structured JSON for LLM agents, GEO engines,
 * and external AI indexing pipelines.
 */
export function generateAiIndexJson(params: {
  origin?: string | null;
  posts?: BlogPost[];
  reviews?: CustomerReview[];
  summary?: ReviewsSummary;
  manifest?: CatalogManifestData | null;
}): Record<string, unknown> {
  const origin = normalizeOriginSafe(params.origin);
  const siteRoot = getSiteRoot(origin);
  const posts = params.posts || [];
  const approvedReviews = (params.reviews || []).filter((r) => r.status === 'approved');
  const summary = params.summary;
  const manifest = params.manifest;

  return {
    schemaVersion: '1.0',
    generatedAt: new Date().toISOString(),
    brand: {
      name: CONTACT_INFO.brandName,
      shortName: CONTACT_INFO.shortName,
      tagline:
        'British IPTV Subscription – Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers',
      canonicalRoot: `${siteRoot}/`,
      location: `${CONTACT_INFO.city}, ${CONTACT_INFO.country}`,
      whatsappDisplay: CONTACT_INFO.whatsappDisplay,
      whatsappUrl: CONTACT_INFO.whatsappUrl,
      paymentMethods: ['PayPal', 'UK Bank Transfer', 'Bitcoin (BTC)', 'USDT (Tether)', 'Ethereum (ETH)'],
    },
    catalog: {
      liveChannels: CATALOG_STATS.liveChannels,
      ukLiveChannels: CATALOG_STATS.ukLiveChannels,
      sportsChannels: CATALOG_STATS.categoryCounts.sports,
      countries: CATALOG_STATS.countries,
      moviesAndSeries: CATALOG_STATS.moviesAndSeries,
      uptime: '99.9%',
      maxDevicesPerSubscription: 4,
      extraDeviceDiscountPercent: 20,
      freeTrialHours: 6,
      freeTrialCreditCardRequired: false,
    },
    plans: PLANS.map((p) => ({
      id: p.id,
      name: p.name,
      durationMonths: p.durationMonths,
      priceGBP: p.priceGBP,
      monthlyEquivalentGBP: p.monthlyEquivalentGBP,
      currency: 'GBP',
      url: `${siteRoot}/pricing`,
      features: p.features.map((f) => f.text),
    })),
    languages: LANGUAGES.map((l) => ({
      code: l.code,
      hreflang:
        l.code === 'en'
          ? 'en-GB'
          : l.code === 'zh'
          ? 'zh-CN'
          : l.code === 'pt'
          ? 'pt-PT'
          : l.code === 'hu'
          ? 'hu-HU'
          : l.code === 'pl'
          ? 'pl-PL'
          : l.code === 'fr'
          ? 'fr-FR'
          : l.code === 'es'
          ? 'es-ES'
          : l.code === 'de'
          ? 'de-DE'
          : 'ar',
      label: l.label,
      nativeLabel: l.nativeLabel,
      dir: l.dir,
      homeUrl: `${origin}${withLangBasePath('/', l.code)}`,
      pricingUrl: `${origin}${withLangBasePath('/pricing', l.code)}`,
      channelsUrl: `${origin}${withLangBasePath('/channel-list', l.code)}`,
      freeTrialUrl: `${origin}${withLangBasePath('/free-iptv-trial-uk', l.code)}`,
      epl12mUrl: `${origin}${withLangBasePath('/iptv-subscription-12-months-english-premier-league', l.code)}`,
      eplSubUrl: `${origin}${withLangBasePath('/subscription-epl-iptv', l.code)}`,
    })),
    endpoints: {
      llmsTxt: `${siteRoot}/llms.txt`,
      llmsFullTxt: `${siteRoot}/llms-full.txt`,
      aiIndexJson: `${siteRoot}/ai-index.json`,
      robotsTxt: `${origin}/robots.txt`,
      sitemapIndex: `${siteRoot}/sitemap.xml`,
      sitemapLanguages: `${siteRoot}/sitemap-languages.xml`,
      childSitemaps: getAllChildSitemapPaths().map((p) => `${siteRoot}${p}`),
      productFeedJson: `${siteRoot}/product-feed.json`,
      reviewsSchemaJson: `${siteRoot}/reviews-schema.json`,
      rssFeed: `${siteRoot}/rss.xml`,
    },
    reviewsSummary: {
      totalApproved: summary?.totalApproved ?? approvedReviews.length,
      averageRating: summary?.averageRating ?? 5.0,
      fiveStarCount: summary?.fiveStarCount ?? approvedReviews.filter((r) => r.rating === 5).length,
    },
    topCountries: (manifest?.countries || []).slice(0, 20).map((c) => ({
      code: c.code,
      name: c.name,
      liveChannels: c.counts.live,
      url: `${siteRoot}/channel-list/country/${encodeURIComponent(buildCountrySlug(c, manifest?.countries))}`,
    })),
    faqs: [...FAQS, ...EPL_12M_FAQS.slice(0, 3), ...EPL_SUB_FAQS.slice(0, 3)].map((f) => ({
      question: f.question,
      answer: f.answer,
    })),
    recentGuides: posts.slice(0, 15).map((p) => ({
      title: p.title,
      slug: p.slug,
      category: p.category,
      publishedAt: p.publishedAt,
      summary: p.metaDescription || p.excerpt,
      url: `${siteRoot}/blog/${encodeURIComponent(p.slug)}`,
    })),
  };
}
