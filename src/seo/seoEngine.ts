import { CATALOG_STATS } from '../data/catalogStats';
import { FAQS } from '../data/faqs';
import { CONTACT_INFO, PLANS } from '../data/pricing';
import { FREE_TRIAL_UK_FAQS } from '../data/trialFaqs';
import { EPL_12M_FAQS, EPL_SUB_FAQS } from '../data/eplFaqs';
import { BlogPost } from '../types/blog';
import { CustomerReview, ReviewsSummary } from '../types/review';
import {
  ALL_SITE_LANGUAGES,
  extractLangFromPath,
  SITE_BASE_PATH,
  SiteLangCode,
  stripBasePath,
  withBasePath,
  withLangBasePath,
} from '../utils/siteBase';
import { getLocalizedPagesAndSeo } from '../i18n/localizedPagesAndSeo';
import { buildLocalizedCountryIptvCopy } from '../i18n/countryIptvSeo';
import { AI_CRAWLER_USER_AGENTS } from './aiOptimization';

import {
  buildCategorySlug,
  buildCountrySlug,
  buildMovieSlug,
  buildSeriesSlug,
  CatalogSeoContext,
  parseCatalogPath,
  stripCountryIptvSuffix,
} from './catalogSeo';

export type SeoPageKey =
  | 'home'
  | 'pricing'
  | 'channels'
  | 'channel-country'
  | 'channel-category'
  | 'movies-hub'
  | 'movies-genre'
  | 'movie-detail'
  | 'series-hub'
  | 'series-genre'
  | 'series-detail'
  | 'reviews'
  | 'community-reviews'
  | 'devices'
  | 'guide'
  | 'blog'
  | 'blog-post'
  | 'free-trial'
  | 'epl-12m'
  | 'epl-sub'
  | 'faq'
  | 'contact'
  | 'admin';

export interface ResolvedSeoMetadata {
  pageKey: SeoPageKey;
  languageCode: SiteLangCode;
  htmlLang: string;
  htmlDir: 'ltr' | 'rtl';
  title: string;
  description: string;
  keywords: string;
  robots: string;
  canonicalUrl: string;
  alternates: Array<{ hreflang: string; href: string }>;
  ogType: 'website' | 'article';
  ogLocale: string;
  ogAlternateLocales: string[];
  ogLogo: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageType?: string;
  aiDiscovery: {
    llmsTxt: string;
    llmsFullTxt: string;
    aiIndexJson: string;
  };
  articleMeta?: {
    publishedTime: string;
    modifiedTime: string;
    section: string;
    author: string;
    tags: string[];
  };
  jsonLd: Record<string, unknown> | null;
}

export const DEFAULT_SITE_ORIGIN = 'https://royalbritishiptv.com';

const LANGUAGE_TO_LOCALE: Record<
  SiteLangCode,
  { htmlLang: string; ogLocale: string; dir: 'ltr' | 'rtl' }
> = {
  en: { htmlLang: 'en-GB', ogLocale: 'en_GB', dir: 'ltr' },
  zh: { htmlLang: 'zh-CN', ogLocale: 'zh_CN', dir: 'ltr' },
  pt: { htmlLang: 'pt-PT', ogLocale: 'pt_PT', dir: 'ltr' },
  hu: { htmlLang: 'hu-HU', ogLocale: 'hu_HU', dir: 'ltr' },
  pl: { htmlLang: 'pl-PL', ogLocale: 'pl_PL', dir: 'ltr' },
  ar: { htmlLang: 'ar', ogLocale: 'ar_AR', dir: 'rtl' },
  fr: { htmlLang: 'fr-FR', ogLocale: 'fr_FR', dir: 'ltr' },
  es: { htmlLang: 'es-ES', ogLocale: 'es_ES', dir: 'ltr' },
  de: { htmlLang: 'de-DE', ogLocale: 'de_DE', dir: 'ltr' },
};

export function getLocaleInfo(langCode?: string): {
  htmlLang: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
} {
  const key = (langCode || 'en') as SiteLangCode;
  return LANGUAGE_TO_LOCALE[key] || LANGUAGE_TO_LOCALE.en;
}

export function buildHreflangAlternates(
  origin: string,
  internalPath: string
): Array<{ hreflang: string; href: string }> {
  const list = ALL_SITE_LANGUAGES.map((code) => ({
    hreflang: LANGUAGE_TO_LOCALE[code].htmlLang,
    href: `${origin}${withLangBasePath(internalPath, code)}`,
  }));
  list.push({
    hreflang: 'x-default',
    href: `${origin}${withLangBasePath(internalPath, 'en')}`,
  });
  return list;
}

function getAlternateOgLocales(currentLang: SiteLangCode): string[] {
  return ALL_SITE_LANGUAGES.filter((c) => c !== currentLang).map(
    (c) => LANGUAGE_TO_LOCALE[c].ogLocale
  );
}

export function normalizeOrigin(rawOrigin?: string | null): string {
  const value = (rawOrigin || '').trim().replace(/\/+$/, '');
  if (/^https?:\/\/[^/\s]+$/i.test(value)) {
    return value;
  }
  return DEFAULT_SITE_ORIGIN;
}

function truncateText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function formatBlogSeoTitle(postTitle: string): string {
  const clean = postTitle.replace(/\s+/g, ' ').trim();
  const suffix = ' | Royal British IPTV';
  if (clean.length + suffix.length <= 64) {
    return `${clean}${suffix}`;
  }
  if (clean.length <= 62) {
    return clean;
  }
  return truncateText(clean, 60);
}

function computeWordCount(post: BlogPost): number {
  const chunks: string[] = [post.title, post.subtitle, post.excerpt];
  for (const section of post.sections || []) {
    chunks.push(section.heading);
    for (const p of section.paragraphs || []) chunks.push(p);
    for (const b of section.bullets || []) chunks.push(b);
  }
  for (const k of post.keyTakeaways || []) chunks.push(k);
  for (const faq of post.faqs || []) {
    chunks.push(faq.question, faq.answer);
  }
  return chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function dedupeKeywords(items: string[], maxCount = 16): string {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of items) {
    const clean = raw.replace(/\s+/g, ' ').trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
    if (result.length >= maxCount) break;
  }
  return result.join(', ');
}

function toAbsoluteUrl(origin: string, pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith('/src/assets/images/')
    ? `/assets/images/${pathOrUrl.slice('/src/assets/images/'.length)}`
    : pathOrUrl;
  return `${origin}${withBasePath(normalizedPath)}`;
}

function getSiteRoot(origin: string): string {
  return `${origin}${SITE_BASE_PATH}`;
}

function computeAggregateRating(
  approvedReviews: CustomerReview[],
  summary?: ReviewsSummary
): { ratingValue: string; reviewCount: number } | null {
  const total = summary?.totalApproved ?? approvedReviews.length;
  if (total <= 0) return null;
  const avg =
    typeof summary?.averageRating === 'number' && summary.averageRating > 0
      ? summary.averageRating
      : approvedReviews.reduce((acc, r) => acc + r.rating, 0) / approvedReviews.length;
  return {
    ratingValue: Number(avg).toFixed(1),
    reviewCount: total,
  };
}

function buildReviewSchemaNodes(
  approvedReviews: CustomerReview[]
): Record<string, unknown>[] {
  return approvedReviews
    .filter((rev) => rev.status === 'approved' && rev.customerName?.trim() && rev.rating >= 1)
    .slice(0, 25)
    .map((rev) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: rev.customerName.trim().slice(0, 95),
      },
      datePublished: rev.createdAt,
      name: `${rev.customerName.trim().slice(0, 60)} (${rev.city}) — Verified Review`,
      reviewBody: rev.comment,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: Number(rev.rating),
        bestRating: 5,
        worstRating: 1,
      },
    }));
}

function buildOrganizationNode(origin: string) {
  const siteRoot = getSiteRoot(origin);
  const logoUrl = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;
  return {
    '@type': 'Organization',
    '@id': `${siteRoot}/#organization`,
    name: CONTACT_INFO.brandName,
    alternateName: CONTACT_INFO.shortName,
    url: `${siteRoot}/`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${siteRoot}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
      width: 512,
      height: 512,
      caption: `${CONTACT_INFO.brandName} Logo`,
    },
    image: { '@id': `${siteRoot}/#logo` },
    telephone: CONTACT_INFO.whatsappNumber,
    sameAs: [CONTACT_INFO.whatsappUrl],
    knowsAbout: [
      'British IPTV Subscription',
      'United Kingdom IPTV',
      'UK IPTV Subscription',
      '4K Ultra HD Sports Streaming',
      'English Premier League Live Broadcasts',
      'Xtream Codes and M3U IPTV Playlists',
      'Amazon Firestick and Smart TV IPTV Setup',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_INFO.whatsappNumber,
        contactType: 'customer support',
        areaServed: ['GB', 'IE', 'EU', 'US', 'CA'],
        availableLanguage: [
          'English',
          'Chinese',
          'Portuguese',
          'Hungarian',
          'Polish',
          'Arabic',
          'French',
          'Spanish',
          'German',
        ],
      },
    ],
  };
}

function buildLocalBusinessNode(origin: string) {
  const siteRoot = getSiteRoot(origin);
  const logoUrl = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;
  const businessId = `${siteRoot}/#localbusiness`;

  // Per Google Search Central Review Snippet rules, self-serving reviews and aggregateRating
  // must NOT be placed on LocalBusiness / Organization entities. All verified customer reviews
  // and AggregateRating belong solely on the Product entity where reviews are visibly shown.
  return {
    '@type': 'LocalBusiness',
    '@id': businessId,
    name: CONTACT_INFO.brandName,
    alternateName: CONTACT_INFO.shortName,
    description: `United Kingdom 4K IPTV subscription provider offering ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series with 24/7 UK WhatsApp support.`,
    url: `${siteRoot}/`,
    image: [
      logoUrl,
      `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`,
    ],
    logo: logoUrl,
    telephone: CONTACT_INFO.whatsappNumber,
    priceRange: '£40 - £100',
    currenciesAccepted: 'GBP, USD, EUR',
    paymentAccepted: 'PayPal, UK Bank Transfer, Bitcoin, USDT, Ethereum',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT_INFO.streetAddress,
      addressLocality: CONTACT_INFO.city,
      addressRegion: CONTACT_INFO.region,
      postalCode: CONTACT_INFO.postalCode,
      addressCountry: CONTACT_INFO.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.5145,
      longitude: -0.1235,
    },
    areaServed: [
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'City', name: 'London' },
      { '@type': 'City', name: 'Manchester' },
      { '@type': 'City', name: 'Birmingham' },
      { '@type': 'City', name: 'Edinburgh' },
      { '@type': 'City', name: 'Glasgow' },
      { '@type': 'City', name: 'Leeds' },
      { '@type': 'City', name: 'Liverpool' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    sameAs: [CONTACT_INFO.whatsappUrl],
  };
}

function buildWebSiteNode(origin: string, htmlLang: string) {
  const siteRoot = getSiteRoot(origin);
  return {
    '@type': 'WebSite',
    '@id': `${siteRoot}/#website`,
    url: `${siteRoot}/`,
    name: CONTACT_INFO.brandName,
    description: `4K Ultra HD UK and global live sports IPTV service featuring ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.`,
    publisher: { '@id': `${siteRoot}/#organization` },
    inLanguage: htmlLang,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteRoot}/channel-list?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

function buildBreadcrumbNode(
  origin: string,
  canonicalUrl: string,
  items: Array<{ name: string; path: string }>,
  lang: SiteLangCode = 'en'
) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${withLangBasePath(item.path, lang)}`,
    })),
  };
}

function buildSpeakableSpec() {
  return {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', 'main p', '.ssr-seo-hero'],
  };
}

function buildProductNode(
  origin: string,
  canonicalUrl: string,
  description: string,
  approvedReviews: CustomerReview[],
  reviewsSummary?: ReviewsSummary
) {
  const siteRoot = getSiteRoot(origin);
  const aggregate = computeAggregateRating(approvedReviews, reviewsSummary);
  const reviewNodes = buildReviewSchemaNodes(approvedReviews);
  const productId = `${siteRoot}/pricing#product`;

  const product: Record<string, unknown> = {
    '@type': 'Product',
    '@id': productId,
    name: 'Royal British IPTV UK 4K Subscription',
    description,
    image: [
      `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
      `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`,
    ],
    brand: {
      '@type': 'Brand',
      name: CONTACT_INFO.brandName,
    },
    category: 'Streaming Television Subscription',
    url: canonicalUrl,
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: 40,
      highPrice: 100,
      priceCurrency: 'GBP',
      offerCount: PLANS.length,
      offers: PLANS.map((plan) => ({
        '@type': 'Offer',
        name: `Royal British IPTV ${plan.duration}`,
        price: Number(plan.priceGBP.toFixed(2)),
        priceCurrency: 'GBP',
        availability: 'https://schema.org/InStock',
        url: `${siteRoot}/pricing`,
        description: `${plan.duration} plan with ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series (20% off extra devices, up to 4).`,
      })),
    },
  };

  if (aggregate && aggregate.reviewCount > 0) {
    product.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: Number(aggregate.ratingValue),
      bestRating: 5,
      worstRating: 1,
      ratingCount: aggregate.reviewCount,
      reviewCount: aggregate.reviewCount,
    };
  }

  if (reviewNodes.length > 0) {
    product.review = reviewNodes;
  }

  return product;
}

function buildFaqNode(canonicalUrl: string, items: Array<{ question: string; answer: string }>) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildBlogPostingNode(origin: string, post: BlogPost, isFullView: boolean) {
  const siteRoot = getSiteRoot(origin);
  const postUrl = `${siteRoot}/blog/${encodeURIComponent(post.slug)}`;
  const resolvedImage = toAbsoluteUrl(origin, post.imageUrl);
  const keywordsList = dedupeKeywords(
    [post.targetKeyword, ...(post.secondaryKeywords || []), ...(post.tags || []), post.category],
    12
  );
  const node: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    url: postUrl,
    headline: post.title,
    alternativeHeadline: post.subtitle,
    description: truncateText(post.metaDescription || post.excerpt, 160),
    image: {
      '@type': 'ImageObject',
      url: resolvedImage,
      caption: post.imageAlt || post.title,
    },
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: post.author || 'Royal British IPTV Editorial Desk',
      url: `${siteRoot}/blog`,
    },
    publisher: {
      '@id': `${siteRoot}/#organization`,
    },
    articleSection: post.category,
    keywords: keywordsList,
    inLanguage: 'en-GB',
    isPartOf: {
      '@id': `${siteRoot}/blog#blog`,
    },
  };

  if (isFullView) {
    node.wordCount = computeWordCount(post);
    node.timeRequired = `PT${Math.max(1, post.readingTimeMinutes || 5)}M`;
  }

  return node;
}

export function resolvePathToSeoKey(pathname: string): {
  pageKey: SeoPageKey;
  blogSlug: string | null;
} {
  const parsedCatalog = parseCatalogPath(pathname);
  if (parsedCatalog) {
    switch (parsedCatalog.kind) {
      case 'country':
        return { pageKey: 'channel-country', blogSlug: null };
      case 'category':
        return { pageKey: 'channel-category', blogSlug: null };
      case 'movies-hub':
        return { pageKey: 'movies-hub', blogSlug: null };
      case 'movies-genre':
        return { pageKey: 'movies-genre', blogSlug: null };
      case 'movie-detail':
        return { pageKey: 'movie-detail', blogSlug: null };
      case 'series-hub':
        return { pageKey: 'series-hub', blogSlug: null };
      case 'series-genre':
        return { pageKey: 'series-genre', blogSlug: null };
      case 'series-detail':
        return { pageKey: 'series-detail', blogSlug: null };
    }
  }

  const clean = stripBasePath(pathname);
  if (clean.startsWith('/blog/')) {
    const slug = decodeURIComponent(clean.slice('/blog/'.length)).trim();
    if (slug) {
      return { pageKey: 'blog-post', blogSlug: slug };
    }
    return { pageKey: 'blog', blogSlug: null };
  }
  switch (clean) {
    case '/pricing':
      return { pageKey: 'pricing', blogSlug: null };
    case '/channel-list':
    case '/channels':
      return { pageKey: 'channels', blogSlug: null };
    case '/reviews':
      return { pageKey: 'reviews', blogSlug: null };
    case '/community-reviews':
      return { pageKey: 'community-reviews', blogSlug: null };
    case '/devices':
      return { pageKey: 'devices', blogSlug: null };
    case '/iptv-guide':
    case '/guide':
      return { pageKey: 'guide', blogSlug: null };
    case '/blog':
      return { pageKey: 'blog', blogSlug: null };
    case '/free-iptv-trial-uk':
    case '/free-trial':
    case '/trial':
      return { pageKey: 'free-trial', blogSlug: null };
    case '/iptv-subscription-12-months-english-premier-league':
    case '/12-months-epl-iptv':
      return { pageKey: 'epl-12m', blogSlug: null };
    case '/subscription-epl-iptv':
    case '/epl-iptv-subscription':
      return { pageKey: 'epl-sub', blogSlug: null };
    case '/faq':
      return { pageKey: 'faq', blogSlug: null };
    case '/contact':
      return { pageKey: 'contact', blogSlug: null };
    case '/admin':
      return { pageKey: 'admin', blogSlug: null };
    default:
      return { pageKey: 'home', blogSlug: null };
  }
}

export function resolveSeoMetadata(params: {
  origin?: string | null;
  pathname: string;
  posts?: BlogPost[];
  activePost?: BlogPost | null;
  reviews?: CustomerReview[];
  reviewsSummary?: ReviewsSummary;
  languageCode?: string;
  catalogContext?: CatalogSeoContext | null;
  hasSearchQuery?: boolean;
}): ResolvedSeoMetadata {
  const origin = normalizeOrigin(params.origin);
  const siteRoot = getSiteRoot(origin);
  const resolvedLang: SiteLangCode =
    params.languageCode && params.languageCode in LANGUAGE_TO_LOCALE
      ? (params.languageCode as SiteLangCode)
      : extractLangFromPath(params.pathname);
  const { htmlLang, ogLocale, dir: htmlDir } = getLocaleInfo(resolvedLang);
  const ogAlternateLocales = getAlternateOgLocales(resolvedLang);
  const aiDiscovery = {
    llmsTxt: `${siteRoot}/llms.txt`,
    llmsFullTxt: `${siteRoot}/llms-full.txt`,
    aiIndexJson: `${siteRoot}/ai-index.json`,
  };
  const locPack = getLocalizedPagesAndSeo(resolvedLang);
  const locSeo = locPack.seo;
  const langCanonical = (internalPath: string) =>
    `${origin}${withLangBasePath(internalPath, resolvedLang)}`;
  const { pageKey: rawKey, blogSlug } = resolvePathToSeoKey(params.pathname);
  const posts = Array.isArray(params.posts) ? params.posts : [];
  const approvedReviews = Array.isArray(params.reviews)
    ? params.reviews.filter((r) => r.status === 'approved')
    : [];

  const matchedPost =
    params.activePost ||
    (rawKey === 'blog-post' && blogSlug
      ? posts.find((p) => p.slug === blogSlug) || null
      : null);

  const pageKey: SeoPageKey = rawKey === 'blog-post' && !matchedPost ? 'blog' : rawKey;

  const logoUrl = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;
  const defaultHeroImage = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;

  const indexRobots = params.hasSearchQuery
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  const organizationNode = buildOrganizationNode(origin);
  const localBusinessNode = buildLocalBusinessNode(origin);
  const websiteNode = buildWebSiteNode(origin, htmlLang);

  const finalize = (
    internalPath: string,
    payload: Omit<
      ResolvedSeoMetadata,
      'languageCode' | 'htmlLang' | 'htmlDir' | 'alternates' | 'ogAlternateLocales' | 'aiDiscovery'
    >
  ): ResolvedSeoMetadata => ({
    ...payload,
    languageCode: resolvedLang,
    htmlLang,
    htmlDir,
    alternates: payload.pageKey === 'admin' ? [] : buildHreflangAlternates(origin, internalPath),
    ogAlternateLocales: payload.pageKey === 'admin' ? [] : ogAlternateLocales,
    aiDiscovery,
  });

  // Admin panel is strictly private and non-indexed
  if (pageKey === 'admin') {
    const canonicalUrl = `${siteRoot}/admin`;
    return finalize('/admin', {
      pageKey: 'admin',
      title: 'Admin Panel | Royal British IPTV UK',
      description: 'Protected Royal British IPTV UK customer review moderation and blog management console.',
      keywords: 'Royal British IPTV admin',
      robots: 'noindex, nofollow, noarchive',
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Royal British IPTV UK',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: null,
    });
  }

  // Verified Customer Reviews (/iptv-uk-1/reviews & /{lang}/reviews)
  if (pageKey === 'reviews') {
    const canonicalUrl = langCanonical('/reviews');
    const agg = computeAggregateRating(approvedReviews, params.reviewsSummary);
    const title =
      resolvedLang === 'en'
        ? 'Verified UK Customer Reviews & TV Photos | Royal British IPTV'
        : locSeo.reviewsTitle;
    const description =
      resolvedLang === 'en'
        ? agg
          ? `Read ${agg.reviewCount} verified UK customer reviews (${agg.ratingValue}/5 stars) with real living-room TV setup photos for Royal British IPTV UK across Britain.`
          : 'Read verified UK customer reviews with real living-room TV setup photos, names, and UK cities for Royal British IPTV UK 4K streaming.'
        : locSeo.reviewsDescription;
    const firstReviewPhoto = approvedReviews[0]?.tvPhotoUrl
      ? toAbsoluteUrl(origin, approvedReviews[0].tvPhotoUrl)
      : defaultHeroImage;
    const keywords = dedupeKeywords([
      'Royal British IPTV reviews',
      'Royal British IPTV UK customer reviews',
      'UK IPTV verified reviews',
      'British IPTV TV photos',
      '4K IPTV UK testimonials',
      ...approvedReviews.slice(0, 8).map((r) => `IPTV review ${r.city}`),
    ]);

    return finalize('/reviews', {
      pageKey: 'reviews',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: firstReviewPhoto,
      ogImageAlt: 'Verified Royal British IPTV UK Customer TV Setup Reviews',
      ogImageWidth: approvedReviews[0]?.tvPhotoUrl ? undefined : 512,
      ogImageHeight: approvedReviews[0]?.tvPhotoUrl ? undefined : 512,
      ogImageType: approvedReviews[0]?.tvPhotoUrl ? 'image/jpeg' : 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            about: { '@id': `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: firstReviewPhoto,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Customer Reviews', path: '/reviews' },
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl, description, approvedReviews, params.reviewsSummary),
        ],
      },
    });
  }

  // Dedicated SEO Community & Discussion Board Reviews Archive (/iptv-uk-1/community-reviews)
  if (pageKey === 'community-reviews') {
    const canonicalUrl = langCanonical('/community-reviews');
    const agg = computeAggregateRating(approvedReviews, params.reviewsSummary);
    const title =
      resolvedLang === 'en'
        ? 'Verified Community & Forum Reviews Archive | Royal British IPTV UK'
        : locSeo.communityReviewsTitle;
    const description =
      resolvedLang === 'en'
        ? agg
          ? `Browse ${agg.reviewCount} verified community and public forum customer reviews (${agg.ratingValue}/5 stars) and member discussions for Royal British IPTV UK.`
          : 'Browse verified community and public forum customer reviews and member discussions for Royal British IPTV UK 4K streaming subscriptions.'
        : locSeo.communityReviewsDescription;
    const firstReviewPhoto = approvedReviews[0]?.tvPhotoUrl
      ? toAbsoluteUrl(origin, approvedReviews[0].tvPhotoUrl)
      : defaultHeroImage;
    const keywords = dedupeKeywords([
      'Royal British IPTV community reviews',
      'Royal British IPTV forum reviews',
      'United Kingdom IPTV & British IPTV Subscription Plans reviews',
      'UK IPTV customer feedback',
      'British IPTV discussion reviews',
      ...approvedReviews.slice(0, 10).map((r) => `IPTV review ${r.city}`),
    ]);

    return finalize('/community-reviews', {
      pageKey: 'community-reviews',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: firstReviewPhoto,
      ogImageAlt: 'Royal British IPTV UK Verified Community & Forum Reviews',
      ogImageWidth: approvedReviews[0]?.tvPhotoUrl ? undefined : 512,
      ogImageHeight: approvedReviews[0]?.tvPhotoUrl ? undefined : 512,
      ogImageType: approvedReviews[0]?.tvPhotoUrl ? 'image/jpeg' : 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            about: { '@id': `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: firstReviewPhoto,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Community Reviews Archive', path: '/community-reviews' },
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl, description, approvedReviews, params.reviewsSummary),
        ],
      },
    });
  }

  // Individual Blog Article (/iptv-uk-1/blog/:slug)
  if (pageKey === 'blog-post' && matchedPost) {
    const postInternalPath = `/blog/${encodeURIComponent(matchedPost.slug)}`;
    const canonicalUrl = langCanonical(postInternalPath);
    const postImageUrl = matchedPost.imageUrl ? toAbsoluteUrl(origin, matchedPost.imageUrl) : defaultHeroImage;
    const title = formatBlogSeoTitle(matchedPost.title);
    const description = truncateText(matchedPost.metaDescription || matchedPost.excerpt, 158);
    const keywords = dedupeKeywords(
      [
        matchedPost.targetKeyword,
        ...(matchedPost.secondaryKeywords || []),
        ...(matchedPost.tags || []),
        matchedPost.category,
        'Royal British IPTV UK',
        'UK 4K sports streaming',
      ],
      14
    );

    const graph: Record<string, unknown>[] = [
      organizationNode,
      localBusinessNode,
      websiteNode,
      {
        '@type': 'WebPage',
        '@id': canonicalUrl,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${siteRoot}/#website` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: postImageUrl,
          caption: matchedPost.imageAlt || matchedPost.title,
        },
        datePublished: matchedPost.publishedAt,
        dateModified: matchedPost.publishedAt,
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
        speakable: buildSpeakableSpec(),
        inLanguage: htmlLang,
      },
      buildBreadcrumbNode(
        origin,
        canonicalUrl,
        [
          { name: 'Home', path: '/' },
          { name: 'Royal British IPTV Blog', path: '/blog' },
          { name: matchedPost.title, path: postInternalPath },
        ],
        resolvedLang
      ),
      buildBlogPostingNode(origin, matchedPost, true),
    ];

    if (matchedPost.faqs && matchedPost.faqs.length > 0) {
      graph.push(buildFaqNode(canonicalUrl, matchedPost.faqs));
    }

    return finalize(postInternalPath, {
      pageKey: 'blog-post',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'article',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: postImageUrl,
      ogImageAlt: matchedPost.imageAlt || matchedPost.title,
      ogImageWidth: matchedPost.imageUrl ? undefined : 512,
      ogImageHeight: matchedPost.imageUrl ? undefined : 512,
      ogImageType: matchedPost.imageUrl ? 'image/jpeg' : 'image/png',
      articleMeta: {
        publishedTime: matchedPost.publishedAt,
        modifiedTime: matchedPost.publishedAt,
        section: matchedPost.category,
        author: matchedPost.author || 'Royal British IPTV Editorial Desk',
        tags: [matchedPost.targetKeyword, ...(matchedPost.tags || [])].filter(Boolean).slice(0, 6),
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': graph,
      },
    });
  }

  // Blog Index (/iptv-uk-1/blog)
  if (pageKey === 'blog') {
    const canonicalUrl = langCanonical('/blog');
    const title =
      resolvedLang === 'en'
        ? 'Royal British IPTV Blog – 4K Matchday & UK Streaming Guides'
        : locSeo.blogTitle;
    const description =
      resolvedLang === 'en'
        ? 'Read Royal British IPTV UK matchday guides for Premier League, Formula 1, Champions League, Boxing, Rugby, and Cricket with 4K 60fps UK streaming tips.'
        : locSeo.blogDescription;
    const dynamicKeywords = dedupeKeywords(
      [
        'Royal British IPTV Blog',
        'Premier League 4K streaming guide',
        'Formula 1 Silverstone 4K UK',
        'Champions League IPTV guide',
        'UK sports IPTV blog',
        'Firestick 4K sports setup',
        ...posts.slice(0, 8).map((p) => p.targetKeyword),
        ...posts.slice(0, 6).map((p) => p.category),
      ],
      16
    );
    const featuredImage = posts[0]?.imageUrl
      ? toAbsoluteUrl(origin, posts[0].imageUrl)
      : defaultHeroImage;
    const latestPublishedAt = posts[0]?.publishedAt || new Date().toISOString();

    return finalize('/blog', {
      pageKey: 'blog',
      title,
      description,
      keywords: dynamicKeywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: featuredImage,
      ogImageAlt: posts[0]?.imageAlt || 'Royal British IPTV UK Editorial Blog',
      ogImageWidth: posts[0]?.imageUrl ? undefined : 512,
      ogImageHeight: posts[0]?.imageUrl ? undefined : 512,
      ogImageType: posts[0]?.imageUrl ? 'image/jpeg' : 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: featuredImage,
            },
            dateModified: latestPublishedAt,
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Royal British IPTV Blog', path: '/blog' },
            ],
            resolvedLang
          ),
          {
            '@type': 'Blog',
            '@id': `${siteRoot}/blog#blog`,
            url: canonicalUrl,
            name: 'Royal British IPTV UK Editorial Blog',
            description,
            image: featuredImage,
            publisher: { '@id': `${siteRoot}/#organization` },
            inLanguage: htmlLang,
            blogPost: posts.slice(0, 30).map((post) => buildBlogPostingNode(origin, post, false)),
          },
        ],
      },
    });
  }

  // Pricing (/iptv-uk-1/pricing)
  if (pageKey === 'pricing') {
    const canonicalUrl = langCanonical('/pricing');
    const title =
      resolvedLang === 'en'
        ? 'Royal British IPTV UK Pricing | 6, 12 & 24 Month Plans'
        : locSeo.pricingTitle;
    const description =
      resolvedLang === 'en'
        ? `Compare Royal British IPTV UK plans: 6 Months (£40), 12 Months (£60), and 24 Months (£100). Includes ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries & VOD.`
        : locSeo.pricingDescription;
    const keywords = dedupeKeywords([
      'Royal British IPTV UK pricing',
      'UK IPTV subscription plans',
      'cheap 4K IPTV UK',
      '12 month IPTV UK',
      'PayPal IPTV UK',
      'Crypto IPTV UK',
      'Premier League IPTV price',
      'IPTV free trial UK',
    ]);

    return finalize('/pricing', {
      pageKey: 'pricing',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Royal British IPTV UK 4K Subscription Plans',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Pricing Plans', path: '/pricing' },
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl, description, approvedReviews, params.reviewsSummary),
        ],
      },
    });
  }

  // Channel List (/iptv-uk-1/channel-list)
  if (pageKey === 'channels') {
    const canonicalUrl = langCanonical('/channel-list');
    const title =
      resolvedLang === 'en'
        ? `${CATALOG_STATS.formatted.liveChannels} UK & Global IPTV Channels | Royal British IPTV`
        : locSeo.channelsTitle;
    const description =
      resolvedLang === 'en'
        ? `Browse ${CATALOG_STATS.formatted.liveChannels} live IPTV channels across ${CATALOG_STATS.formatted.countries} countries, including ${CATALOG_STATS.formatted.ukLiveChannels} UK feeds, ${CATALOG_STATS.formatted.sports} sports channels, and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.`
        : locSeo.channelsDescription;
    const keywords = dedupeKeywords([
      'UK IPTV channel list',
      '30235 IPTV channels directory',
      'Sky Sports IPTV channels',
      'TNT Sports 4K IPTV',
      'Premier League channels list',
      'global IPTV directory',
      'British TV channels live',
      'international IPTV channels',
    ]);

    const featuredCategories = [
      `UK Live Channels (${CATALOG_STATS.formatted.ukLiveChannels} British Feeds)`,
      `Live Sports & 4K Matchday (${CATALOG_STATS.formatted.sports} Channels)`,
      `News & Business Broadcasts (${CATALOG_STATS.formatted.news} Channels)`,
      `Entertainment & Prime TV (${CATALOG_STATS.formatted.entertainment} Channels)`,
      `Movies & Cinema Networks (${CATALOG_STATS.formatted.moviesChannels} Channels)`,
      `On-Demand Catalog (${CATALOG_STATS.formatted.moviesAndSeries} Movies & Series)`,
    ];

    return finalize('/channel-list', {
      pageKey: 'channels',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `Royal British IPTV UK ${CATALOG_STATS.formatted.liveChannels} Channel Directory`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Channel List', path: '/channel-list' },
            ],
            resolvedLang
          ),
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#channellist`,
            name: 'Royal British IPTV UK Global Channel Directory',
            description,
            numberOfItems: CATALOG_STATS.totalItems,
            itemListElement: featuredCategories.map((name, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name,
            })),
          },
        ],
      },
    });
  }

  // Country Live Channel Directory (/iptv-uk-1/[lang/]channel-list/country/:slug-iptv)
  if (pageKey === 'channel-country') {
    const parsed = parseCatalogPath(params.pathname);
    const country = params.catalogContext?.country;
    const rawSlug =
      parsed && 'slug' in parsed ? parsed.slug : 'united-kingdom-iptv';
    const countrySlug = country
      ? buildCountrySlug(country, params.catalogContext?.manifest?.countries)
      : rawSlug.endsWith('-iptv')
      ? rawSlug
      : `${rawSlug}-iptv`;
    const countryName =
      country?.name ||
      stripCountryIptvSuffix(countrySlug)
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
    const regionName = country?.region || 'Global';
    const liveCount = country?.counts.live ?? params.catalogContext?.countryChannels?.length ?? 0;
    const sampleChannels = (params.catalogContext?.countryChannels || []).slice(0, 60);
    const countryInternalPath = `/channel-list/country/${encodeURIComponent(countrySlug)}`;
    const canonicalUrl = langCanonical(countryInternalPath);
    const countryCopy = buildLocalizedCountryIptvCopy({
      lang: resolvedLang,
      countryName,
      regionName,
      liveCount,
      sampleChannelNames: sampleChannels.slice(0, 4).map((c) => c.name),
    });

    const title = truncateText(countryCopy.metaTitle, 72);
    const description = truncateText(countryCopy.metaDescription, 160);

    return finalize(countryInternalPath, {
      pageKey: 'channel-country',
      title,
      description,
      keywords: dedupeKeywords([
        ...countryCopy.keywords,
        ...sampleChannels.slice(0, 6).map((c) => c.name),
      ]),
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: countryCopy.ogImageAlt,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: htmlLang,
            keywords: countryCopy.keywords.join(', '),
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: countryCopy.breadcrumbHome, path: '/' },
              { name: countryCopy.breadcrumbChannels, path: '/channel-list' },
              { name: countryCopy.breadcrumbCountry, path: countryInternalPath },
            ],
            resolvedLang
          ),
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#channels`,
            name: countryCopy.itemListName,
            numberOfItems: liveCount || sampleChannels.length,
            itemListElement: sampleChannels.map((ch, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'BroadcastChannel',
                name: ch.name,
                genre: ch.category,
                inBroadcastLineup: countryCopy.broadcastLineupName,
              },
            })),
          },
          {
            '@type': 'FAQPage',
            '@id': `${canonicalUrl}#faq`,
            inLanguage: htmlLang,
            mainEntity: countryCopy.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      },
    });
  }

  // Category Channel Directory (/iptv-uk/channel-list/category/:slug)
  if (pageKey === 'channel-category') {
    const parsed = parseCatalogPath(params.pathname);
    const catName =
      params.catalogContext?.categoryName ||
      (parsed && 'slug' in parsed
        ? parsed.slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
        : 'Sports');
    const catSlug = buildCategorySlug(catName);
    const totalCount =
      params.catalogContext?.categoryTotalCount ?? params.catalogContext?.categoryChannels?.length ?? 0;
    const sampleChannels = (params.catalogContext?.categoryChannels || []).slice(0, 60);
    const catInternalPath = `/channel-list/category/${encodeURIComponent(catSlug)}`;
    const canonicalUrl = langCanonical(catInternalPath);
    const title = truncateText(
      `${catName} IPTV Channels (${totalCount > 0 ? `${totalCount.toLocaleString()} Feeds` : '4K & HD'}) | Royal British IPTV`,
      64
    );
    const description = truncateText(
      `Stream ${totalCount > 0 ? `${totalCount.toLocaleString()} ` : ''}${catName} live IPTV channels across 232 countries in 4K & 60fps. Order via WhatsApp with 20% off extra devices.`,
      158
    );

    return finalize(catInternalPath, {
      pageKey: 'channel-category',
      title,
      description,
      keywords: dedupeKeywords([
        `${catName} IPTV channels`,
        `live ${catName} TV UK`,
        `4K ${catName} streaming`,
        'Royal British IPTV UK',
        ...sampleChannels.slice(0, 6).map((c) => c.name),
      ]),
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `${catName} Live IPTV Channels`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Channel List', path: '/channel-list' },
              { name: `${catName} Channels`, path: catInternalPath },
            ],
            resolvedLang
          ),
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#channels`,
            name: `${catName} IPTV Channels`,
            numberOfItems: totalCount || sampleChannels.length,
            itemListElement: sampleChannels.map((ch, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              item: {
                '@type': 'BroadcastChannel',
                name: ch.name,
                genre: ch.category,
              },
            })),
          },
        ],
      },
    });
  }

  // Movies Hub & Genre Directory (/iptv-uk/movies and /iptv-uk/movies/:genreSlug)
  if (pageKey === 'movies-hub' || pageKey === 'movies-genre') {
    const parsed = parseCatalogPath(params.pathname);
    const movies = params.catalogContext?.movies || [];
    const genreName =
      pageKey === 'movies-genre'
        ? params.catalogContext?.genreName ||
          (parsed && 'slug' in parsed
            ? parsed.slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
            : null)
        : null;
    const genreSlug = genreName ? buildCategorySlug(genreName) : null;
    const filtered = genreName ? movies.filter((m) => m.category === genreName) : movies;
    const moviesInternalPath = genreSlug ? `/movies/${encodeURIComponent(genreSlug)}` : '/movies';
    const canonicalUrl = langCanonical(moviesInternalPath);
    const title = genreName
      ? truncateText(`${genreName} 4K Movies On-Demand | Royal British IPTV UK`, 64)
      : '4K & Full HD Movies On-Demand Catalog | Royal British IPTV UK';
    const description = genreName
      ? truncateText(
          `Browse ${filtered.length} featured ${genreName} movies in 4K UHD & Full HD included in our ${CATALOG_STATS.formatted.moviesAndSeries} on-demand movies & series library.`,
          158
        )
      : truncateText(
          `Explore featured 4K UHD & Full HD movies from our ${CATALOG_STATS.formatted.moviesAndSeries} on-demand movies & series catalog. Instant UK WhatsApp setup.`,
          158
        );

    return finalize(moviesInternalPath, {
      pageKey,
      title,
      description,
      keywords: dedupeKeywords([
        genreName ? `${genreName} movies 4K IPTV` : '4K movies IPTV UK',
        'on-demand movies UK IPTV',
        '15739 movies and series IPTV',
        'Royal British IPTV UK movies',
        ...filtered.slice(0, 6).map((m) => m.title),
      ]),
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: title,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            genreName && genreSlug
              ? [
                  { name: 'Home', path: '/' },
                  { name: 'Movies', path: '/movies' },
                  { name: genreName, path: `/movies/${encodeURIComponent(genreSlug)}` },
                ]
              : [
                  { name: 'Home', path: '/' },
                  { name: 'Movies', path: '/movies' },
                ],
            resolvedLang
          ),
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#movies`,
            name: title,
            numberOfItems: filtered.length,
            itemListElement: filtered.slice(0, 50).map((m, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${siteRoot}/movies/title/${encodeURIComponent(buildMovieSlug(m, movies))}`,
              item: {
                '@type': 'Movie',
                name: m.title,
                dateCreated: m.year,
                genre: m.category,
              },
            })),
          },
        ],
      },
    });
  }

  // Individual Movie Detail (/iptv-uk/movies/title/:movieSlug)
  if (pageKey === 'movie-detail') {
    const parsed = parseCatalogPath(params.pathname);
    const movie = params.catalogContext?.movie;
    const movieSlug = movie
      ? buildMovieSlug(movie, params.catalogContext?.movies)
      : parsed && 'slug' in parsed
      ? parsed.slug
      : 'movie';
    const movieTitle =
      movie?.title || movieSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const movieInternalPath = `/movies/title/${encodeURIComponent(movieSlug)}`;
    const canonicalUrl = langCanonical(movieInternalPath);
    const title = truncateText(
      `Watch ${movieTitle}${movie?.year ? ` (${movie.year})` : ''} in ${movie?.format || '4K UHD'} | Royal British IPTV`,
      64
    );
    const description = truncateText(
      `Stream ${movieTitle}${movie?.year ? ` (${movie.year})` : ''}${movie?.category ? `, ${movie.category}` : ''} in ${movie?.format || '4K UHD'}${movie?.rating ? ` (IMDb ${movie.rating}/10)` : ''} on Firestick, Smart TV & Apple TV with Royal British IPTV UK.`,
      158
    );

    return finalize(movieInternalPath, {
      pageKey: 'movie-detail',
      title,
      description,
      keywords: dedupeKeywords([
        `watch ${movieTitle} 4K UK`,
        `${movieTitle} IPTV`,
        movie?.category ? `${movie.category} movies UK` : '4K movies UK',
        'Royal British IPTV UK',
      ]),
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `${movieTitle} — Royal British IPTV UK 4K On-Demand`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Movies', path: '/movies' },
              ...(movie?.category
                ? [{ name: movie.category, path: `/movies/${encodeURIComponent(buildCategorySlug(movie.category))}` }]
                : []),
              { name: movieTitle, path: movieInternalPath },
            ],
            resolvedLang
          ),
          {
            '@type': 'Movie',
            '@id': `${canonicalUrl}#movie`,
            name: movieTitle,
            url: canonicalUrl,
            dateCreated: movie?.year,
            genre: movie?.category,
            countryOfOrigin: movie?.country ? { '@type': 'Country', name: movie.country } : undefined,
            description,
          },
        ],
      },
    });
  }

  // Series Hub & Genre Directory (/iptv-uk/series and /iptv-uk/series/:genreSlug)
  if (pageKey === 'series-hub' || pageKey === 'series-genre') {
    const parsed = parseCatalogPath(params.pathname);
    const seriesList = params.catalogContext?.series || [];
    const genreName =
      pageKey === 'series-genre'
        ? params.catalogContext?.genreName ||
          (parsed && 'slug' in parsed
            ? parsed.slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
            : null)
        : null;
    const genreSlug = genreName ? buildCategorySlug(genreName) : null;
    const filtered = genreName ? seriesList.filter((s) => s.category === genreName) : seriesList;
    const seriesInternalPath = genreSlug ? `/series/${encodeURIComponent(genreSlug)}` : '/series';
    const canonicalUrl = langCanonical(seriesInternalPath);
    const title = genreName
      ? truncateText(`${genreName} TV Series Boxsets | Royal British IPTV UK`, 64)
      : '4K & Full HD TV Series Boxsets Catalog | Royal British IPTV UK';
    const description = genreName
      ? truncateText(
          `Watch ${filtered.length} complete ${genreName} TV series boxsets in 4K & HD included in our ${CATALOG_STATS.formatted.moviesAndSeries} on-demand library.`,
          158
        )
      : truncateText(
          `Browse complete UK & international TV series boxsets in 4K UHD & HD from our ${CATALOG_STATS.formatted.moviesAndSeries} movies & series catalog.`,
          158
        );

    return finalize(seriesInternalPath, {
      pageKey,
      title,
      description,
      keywords: dedupeKeywords([
        genreName ? `${genreName} TV series IPTV` : 'TV series boxsets IPTV UK',
        'on-demand boxsets UK IPTV',
        '15739 movies and series IPTV',
        'Royal British IPTV UK series',
        ...filtered.slice(0, 6).map((s) => s.title),
      ]),
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: title,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'CollectionPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            genreName && genreSlug
              ? [
                  { name: 'Home', path: '/' },
                  { name: 'TV Series', path: '/series' },
                  { name: genreName, path: `/series/${encodeURIComponent(genreSlug)}` },
                ]
              : [
                  { name: 'Home', path: '/' },
                  { name: 'TV Series', path: '/series' },
                ],
            resolvedLang
          ),
          {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#series`,
            name: title,
            numberOfItems: filtered.length,
            itemListElement: filtered.slice(0, 50).map((s, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${siteRoot}/series/title/${encodeURIComponent(buildSeriesSlug(s, seriesList))}`,
              item: {
                '@type': 'TVSeries',
                name: s.title,
                genre: s.genre || s.category,
              },
            })),
          },
        ],
      },
    });
  }

  // Individual TV Series Detail (/iptv-uk/series/title/:seriesSlug)
  if (pageKey === 'series-detail') {
    const parsed = parseCatalogPath(params.pathname);
    const seriesItem = params.catalogContext?.seriesItem;
    const seriesSlug = seriesItem
      ? buildSeriesSlug(seriesItem, params.catalogContext?.series)
      : parsed && 'slug' in parsed
      ? parsed.slug
      : 'series';
    const seriesTitle =
      seriesItem?.title || seriesSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const seriesDetailPath = `/series/title/${encodeURIComponent(seriesSlug)}`;
    const canonicalUrl = langCanonical(seriesDetailPath);
    const title = truncateText(`Watch ${seriesTitle} Online 4K/HD | Royal British IPTV`, 64);
    const description = truncateText(
      `Stream ${seriesTitle}${seriesItem?.seasons ? ` (${seriesItem.seasons})` : ''}${seriesItem?.genre ? ` — ${seriesItem.genre}` : ''} on-demand in 4K & HD across Firestick, Smart TV & Apple TV with Royal British IPTV UK.`,
      158
    );

    return finalize(seriesDetailPath, {
      pageKey: 'series-detail',
      title,
      description,
      keywords: dedupeKeywords([
        `watch ${seriesTitle} UK IPTV`,
        `${seriesTitle} boxset streaming`,
        seriesItem?.category ? `${seriesItem.category} TV series UK` : 'TV series UK',
        'Royal British IPTV UK',
      ]),
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `${seriesTitle} — Royal British IPTV UK Boxsets`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'TV Series', path: '/series' },
              ...(seriesItem?.category
                ? [{ name: seriesItem.category, path: `/series/${encodeURIComponent(buildCategorySlug(seriesItem.category))}` }]
                : []),
              { name: seriesTitle, path: seriesDetailPath },
            ],
            resolvedLang
          ),
          {
            '@type': 'TVSeries',
            '@id': `${canonicalUrl}#tvseries`,
            name: seriesTitle,
            url: canonicalUrl,
            genre: seriesItem?.genre || seriesItem?.category,
            countryOfOrigin: seriesItem?.country
              ? { '@type': 'Country', name: seriesItem.country }
              : undefined,
            description,
          },
        ],
      },
    });
  }

  // Devices (/iptv-uk-1/devices)
  if (pageKey === 'devices') {
    const canonicalUrl = langCanonical('/devices');
    const title =
      resolvedLang === 'en'
        ? 'IPTV Setup Guides: Firestick, Smart TV & Apple TV | UK'
        : locSeo.devicesTitle;
    const description =
      resolvedLang === 'en'
        ? 'Step-by-step setup guides for Royal British IPTV UK on Amazon Firestick, Samsung & LG Smart TV, Android TV, Apple TV 4K, iOS, and PC in under 3 minutes.'
        : locSeo.devicesDescription;
    const keywords = dedupeKeywords([
      'IPTV Firestick setup guide',
      'Samsung Smart TV IPTV',
      'LG webOS IPTV setup',
      'TiviMate setup UK',
      'IPTV Smarters Pro guide',
      'Apple TV 4K IPTV',
      'Android TV box IPTV',
      'IBO Player setup',
    ]);

    return finalize('/devices', {
      pageKey: 'devices',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Royal British IPTV UK Compatible Streaming Devices',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Devices & Setup', path: '/devices' },
            ],
            resolvedLang
          ),
          {
            '@type': 'HowTo',
            '@id': `${canonicalUrl}#howto`,
            name: 'How to Install Royal British IPTV UK on Firestick, Smart TV, and Android',
            description,
            image: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            totalTime: 'PT3M',
            step: [
              {
                '@type': 'HowToStep',
                position: 1,
                name: 'Install an IPTV Player App',
                text: 'Install TiviMate, IPTV Smarters Pro, or IBO Player Pro on your Firestick, Smart TV, Apple TV, or mobile device.',
              },
              {
                '@type': 'HowToStep',
                position: 2,
                name: 'Request Your Credentials or Free 6-Hour Trial',
                text: `Order a subscription or start a free 6-hour trial via WhatsApp (${CONTACT_INFO.whatsappDisplay}) to receive your Xtream Codes login and M3U playlist link.`,
              },
              {
                '@type': 'HowToStep',
                position: 3,
                name: 'Sign In and Start Streaming in 4K',
                text: `Enter your Server URL, Username, and Password to load ${CATALOG_STATS.formatted.liveChannels} live channels, 7-day EPG, and 4K sports immediately.`,
              },
            ],
          },
        ],
      },
    });
  }

  // IPTV Guide (/iptv-uk-1/iptv-guide)
  if (pageKey === 'guide') {
    const canonicalUrl = langCanonical('/iptv-guide');
    const title =
      resolvedLang === 'en'
        ? 'UK IPTV Guide: Buffer-Free 4K, EPG & Xtream Codes Setup'
        : locSeo.guideTitle;
    const description =
      resolvedLang === 'en'
        ? 'Master buffer-free 4K IPTV streaming in the UK: Xtream Codes vs M3U playlists, 7-day EPG setup, 60fps player settings, and bypassing peak ISP throttling.'
        : locSeo.guideDescription;
    const keywords = dedupeKeywords([
      'UK IPTV guide 2026',
      'Xtream Codes vs M3U',
      'stop IPTV buffering UK',
      'EPG TV guide setup',
      'UK ISP throttling IPTV',
      '4K 60fps IPTV settings',
      'TiviMate optimization guide',
      'anti-freeze IPTV UK',
    ]);

    return finalize('/iptv-guide', {
      pageKey: 'guide',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'article',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Royal British IPTV UK Streaming Optimization Guide',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'IPTV Guide', path: '/iptv-guide' },
            ],
            resolvedLang
          ),
          {
            '@type': 'TechArticle',
            '@id': `${canonicalUrl}#article`,
            headline: 'Complete UK IPTV Guide: Xtream Codes, 7-Day EPG & Zero-Buffering 4K Setup',
            description,
            image: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            author: { '@id': `${siteRoot}/#organization` },
            publisher: { '@id': `${siteRoot}/#organization` },
            mainEntityOfPage: { '@id': canonicalUrl },
            inLanguage: htmlLang,
            keywords,
          },
        ],
      },
    });
  }

  // Free IPTV Trial UK (/iptv-uk-1/free-iptv-trial-uk)
  if (pageKey === 'free-trial') {
    const canonicalUrl = langCanonical('/free-iptv-trial-uk');
    const title =
      resolvedLang === 'en'
        ? 'Free IPTV Trial UK – 6-Hour 4K Test | Royal British IPTV'
        : locSeo.freeTrialTitle;
    const description =
      resolvedLang === 'en'
        ? `Start a free 6-hour UK IPTV trial with no credit card. Test ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries, 4K sports & ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.`
        : locSeo.freeTrialDescription;
    const keywords = dedupeKeywords([
      'free IPTV trial UK',
      'IPTV free trial UK 2026',
      '6 hour IPTV trial UK',
      'free UK IPTV test line',
      'Firestick IPTV free trial UK',
      '4K Premier League IPTV trial',
      'Sky Sports IPTV trial',
      'no credit card IPTV trial',
      'best IPTV trial UK',
      'M3U free trial UK',
      'Xtream Codes test UK',
      'Royal British IPTV UK free trial',
    ]);

    return finalize('/free-iptv-trial-uk', {
      pageKey: 'free-trial',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Free IPTV Trial UK – 6-Hour 4K Sports & Live UK TV Test Pass',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Free IPTV Trial UK', path: '/free-iptv-trial-uk' },
            ],
            resolvedLang
          ),
          {
            '@type': 'Service',
            '@id': `${canonicalUrl}#service`,
            name: 'Free 6-Hour UK IPTV Trial Pass',
            serviceType: '4K Live Sports & UK IPTV Free Trial',
            description,
            image: defaultHeroImage,
            provider: { '@id': `${siteRoot}/#localbusiness` },
            areaServed: {
              '@type': 'Country',
              name: 'United Kingdom',
            },
            offers: {
              '@type': 'Offer',
              name: 'Free 6-Hour UK IPTV Trial (No Credit Card)',
              price: '0.00',
              priceCurrency: 'GBP',
              availability: 'https://schema.org/InStock',
              url: canonicalUrl,
              description: `Full 6-hour UK IPTV trial with ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries, 4K UK sports, ${CATALOG_STATS.formatted.moviesAndSeries} movies & series, and instant WhatsApp activation.`,
            },
          },
          {
            '@type': 'HowTo',
            '@id': `${canonicalUrl}#howto`,
            name: 'How to Start Your Free IPTV Trial UK in Under 3 Minutes',
            description:
              'Activate a 6-hour free UK IPTV test line on Firestick, Samsung/LG Smart TV, Android TV, or Apple TV with zero credit card.',
            image: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            totalTime: 'PT3M',
            step: [
              {
                '@type': 'HowToStep',
                position: 1,
                name: 'Request Your Free 6-Hour UK Trial Pass',
                text: `Choose your streaming device and IPTV player app, then tap WhatsApp (${CONTACT_INFO.whatsappDisplay}) to request your free test pass with no card required.`,
              },
              {
                '@type': 'HowToStep',
                position: 2,
                name: 'Receive Instant Xtream Codes & M3U Credentials',
                text: 'Receive your Server URL, Username, Password, and M3U + EPG link within 2 to 3 minutes from Royal British IPTV UK support.',
              },
              {
                '@type': 'HowToStep',
                position: 3,
                name: 'Watch Live 4K UK Sports & Movies Free for 6 Hours',
                text: `Sign in on TiviMate, IPTV Smarters Pro, or IBO Player and test ${CATALOG_STATS.formatted.liveChannels} live channels, 4K UK sports, and on-demand titles for 6 full hours.`,
              },
            ],
          },
          buildFaqNode(canonicalUrl, FREE_TRIAL_UK_FAQS),
        ],
      },
    });
  }

  // FAQ (/iptv-uk-1/faq)
  if (pageKey === 'faq') {
    const canonicalUrl = langCanonical('/faq');
    const title =
      resolvedLang === 'en'
        ? 'Royal British IPTV UK FAQ – Trials, 3pm Games & Support'
        : locSeo.faqTitle;
    const description =
      resolvedLang === 'en'
        ? 'Find answers on Royal British IPTV UK free 6-hour trials, Saturday 3pm Premier League matches, compatible devices, PayPal, Bank Transfer & Crypto payments.'
        : locSeo.faqDescription;
    const keywords = dedupeKeywords([
      'Royal British IPTV UK FAQ',
      'UK IPTV questions',
      '3pm Premier League IPTV',
      'IPTV free trial FAQ',
      'do I need VPN for IPTV UK',
      'IPTV PayPal UK',
      'IPTV Crypto payment UK',
      'Royal British IPTV reviews',
    ]);

    return finalize('/faq', {
      pageKey: 'faq',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Royal British IPTV UK Frequently Asked Questions',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'FAQ', path: '/faq' },
            ],
            resolvedLang
          ),
          buildFaqNode(canonicalUrl, FAQS),
        ],
      },
    });
  }

  // Contact (/iptv-uk-1/contact) — WhatsApp-Only 24/7 UK Support
  if (pageKey === 'contact') {
    const canonicalUrl = langCanonical('/contact');
    const title =
      resolvedLang === 'en'
        ? '24/7 UK WhatsApp Support Desk | Royal British IPTV'
        : locSeo.contactTitle;
    const description =
      resolvedLang === 'en'
        ? `Contact Royal British IPTV UK 24/7 directly via WhatsApp (${CONTACT_INFO.whatsappDisplay}) for instant 6-hour trials, subscriptions, and Firestick/Smart TV setup help.`
        : locSeo.contactDescription;
    const keywords = dedupeKeywords([
      'Royal British IPTV UK contact',
      'UK IPTV WhatsApp support',
      'IPTV live chat support UK',
      'instant IPTV activation UK',
      '24/7 IPTV customer service',
      'free 6 hour IPTV trial UK',
    ]);

    return finalize('/contact', {
      pageKey: 'contact',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Contact Royal British IPTV UK 24/7 Support',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'ContactPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            mainEntity: { '@id': `${siteRoot}/#localbusiness` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Contact Support', path: '/contact' },
            ],
            resolvedLang
          ),
        ],
      },
    });
  }

  // SEO Landing Page: IPTV Subscription 12 Months English Premier League
  if (pageKey === 'epl-12m') {
    const canonicalUrl = langCanonical('/iptv-subscription-12-months-english-premier-league');
    const title =
      resolvedLang === 'en'
        ? 'IPTV Subscription 12 Months English Premier League 4K | Royal British IPTV UK'
        : locSeo.epl12mTitle;
    const description =
      resolvedLang === 'en'
        ? 'Order your IPTV Subscription 12 Months English Premier League plan (£60/yr) with all 380 EPL fixtures in 4K 60fps, Saturday 3pm feeds, Sky Sports UHD, and TNT Sports via United Kingdom IPTV & British IPTV Subscription Plans.'
        : locSeo.epl12mDescription;
    const keywords = dedupeKeywords([
      'iptv subscription 12 months english premier league',
      'i p t v subscription 12 months english premier league',
      '12 months english premier league iptv',
      'subscription epl iptv',
      'United Kingdom IPTV & British IPTV Subscription Plans',
      'Premier League 4K IPTV UK',
      'Sky Sports UHD IPTV 12 months',
      'TNT Sports 4K IPTV UK',
      'Saturday 3pm Premier League IPTV',
      'Royal British IPTV UK',
    ]);

    return finalize('/iptv-subscription-12-months-english-premier-league', {
      pageKey: 'epl-12m',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'IPTV Subscription 12 Months English Premier League 4K — Royal British IPTV UK',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            about: { '@id': `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Subscription EPL IPTV', path: '/subscription-epl-iptv' },
              {
                name: 'IPTV Subscription 12 Months English Premier League',
                path: '/iptv-subscription-12-months-english-premier-league',
              },
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl, description, [], undefined),
          buildFaqNode(
            canonicalUrl,
            resolvedLang === 'en' ? EPL_12M_FAQS : locPack.epl.faqs12m
          ),
        ],
      },
    });
  }

  // SEO Landing Page: Subscription EPL IPTV
  if (pageKey === 'epl-sub') {
    const canonicalUrl = langCanonical('/subscription-epl-iptv');
    const title =
      resolvedLang === 'en'
        ? 'Subscription EPL IPTV UK — Live 4K Premier League Plans | Royal British IPTV'
        : locSeo.eplSubTitle;
    const description =
      resolvedLang === 'en'
        ? 'Get the #1 Subscription EPL IPTV service in the UK with zero-buffer 4K 60fps English Premier League matches, Sky Sports UHD, TNT Sports, 30,235 live channels, and instant WhatsApp activation.'
        : locSeo.eplSubDescription;
    const keywords = dedupeKeywords([
      'subscription epl iptv',
      'subription epl i p t v',
      'epl iptv subscription uk',
      'iptv subscription 12 months english premier league',
      'United Kingdom IPTV & British IPTV Subscription Plans',
      'watch English Premier League IPTV UK',
      '4K EPL streaming UK',
      'Royal British IPTV UK',
    ]);

    return finalize('/subscription-epl-iptv', {
      pageKey: 'epl-sub',
      title,
      description,
      keywords,
      robots: indexRobots,
      canonicalUrl,
      ogType: 'website',
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: 'Subscription EPL IPTV UK — Royal British IPTV UK',
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: 'image/png',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            '@type': 'WebPage',
            '@id': canonicalUrl,
            url: canonicalUrl,
            name: title,
            description,
            isPartOf: { '@id': `${siteRoot}/#website` },
            about: { '@id': `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: defaultHeroImage,
              width: 512,
              height: 512,
            },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang,
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl,
            [
              { name: 'Home', path: '/' },
              { name: 'Subscription EPL IPTV', path: '/subscription-epl-iptv' },
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl, description, [], undefined),
          buildFaqNode(
            canonicalUrl,
            resolvedLang === 'en' ? EPL_SUB_FAQS : locPack.epl.faqsSub
          ),
        ],
      },
    });
  }

  // Home (/iptv-uk-1/ & /iptv-uk-1/{lang}/) — Full LocalBusiness + Live Approved Customer Reviews + Product + FAQ + Blog Graph
  const canonicalUrl = langCanonical('/');
  const title =
    resolvedLang === 'en'
      ? 'British IPTV Subscription – Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans'
      : locSeo.homeTitle;
  const description =
    resolvedLang === 'en'
      ? `Get a British IPTV Subscription from the Best IPTV Provider in the UK. Explore UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans for British Viewers with ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.`
      : locSeo.homeDescription;
  const keywords = dedupeKeywords([
    ...(resolvedLang !== 'en' ? locSeo.homeKeywords : []),
    'British IPTV Subscription',
    'Best IPTV Provider in the UK',
    'UK IPTV Subscription',
    'United Kingdom IPTV',
    'United Kingdom IPTV for British Viewers',
    'British Viewers IPTV',
    'United Kingdom IPTV & British IPTV Subscription Plans',
    'British IPTV Subscription Plans',
    'Royal British IPTV',
    'Royal British IPTV UK',
    '4K IPTV UK',
    'Sky Sports IPTV',
    'Premier League 4K IPTV',
    'iptv subscription 12 months english premier league',
    'subscription epl iptv',
    'IPTV free trial UK',
  ]);

  const homeGraph: Record<string, unknown>[] = [
    organizationNode,
    localBusinessNode,
    websiteNode,
    {
      '@type': 'WebPage',
      '@id': canonicalUrl,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { '@id': `${siteRoot}/#website` },
      about: { '@id': `${siteRoot}/#localbusiness` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: defaultHeroImage,
        width: 512,
        height: 512,
      },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      speakable: buildSpeakableSpec(),
      inLanguage: htmlLang,
    },
    buildBreadcrumbNode(origin, canonicalUrl, [{ name: 'Home', path: '/' }], resolvedLang),
    buildProductNode(origin, canonicalUrl, description, approvedReviews, params.reviewsSummary),
    buildFaqNode(canonicalUrl, FAQS),
  ];

  if (posts.length > 0) {
    homeGraph.push({
      '@type': 'Blog',
      '@id': `${siteRoot}/blog#blog`,
      url: `${siteRoot}/blog`,
      name: 'Royal British IPTV UK Editorial Blog',
      image: posts[0]?.imageUrl ? toAbsoluteUrl(origin, posts[0].imageUrl) : defaultHeroImage,
      publisher: { '@id': `${siteRoot}/#organization` },
      blogPost: posts.slice(0, 6).map((post) => buildBlogPostingNode(origin, post, false)),
    });
  }

  return finalize('/', {
    pageKey: 'home',
    title,
    description,
    keywords,
    robots: indexRobots,
    canonicalUrl,
    ogType: 'website',
    ogLocale,
    ogLogo: logoUrl,
    ogImage: defaultHeroImage,
    ogImageAlt: 'Royal British IPTV UK 4K Live Sports & TV Streaming',
    ogImageWidth: 512,
    ogImageHeight: 512,
    ogImageType: 'image/png',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': homeGraph,
    },
  });
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(
  originInput: string | null | undefined,
  posts: BlogPost[],
  approvedReviews: CustomerReview[] = []
): string {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot(origin);
  const today = new Date().toISOString().slice(0, 10);
  const latestBlogDate = posts[0]?.publishedAt
    ? new Date(posts[0].publishedAt).toISOString().slice(0, 10)
    : today;
  const latestReviewDate = approvedReviews[0]?.createdAt
    ? new Date(approvedReviews[0].createdAt).toISOString().slice(0, 10)
    : today;

  const reviewImages = approvedReviews.slice(0, 30).map((r) => ({
    url: toAbsoluteUrl(origin, r.tvPhotoUrl),
    title: `${r.customerName} (${r.city}, UK) — ${r.rating}/5 Royal British IPTV TV Review`,
  }));

  const staticRoutes: Array<{
    path: string;
    lastmod: string;
    changefreq: string;
    priority: string;
    images?: Array<{ url: string; title: string }>;
  }> = [
    {
      path: '/',
      lastmod: latestBlogDate,
      changefreq: 'daily',
      priority: '1.0',
      images: [
        { url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Royal British IPTV UK Brand Icon' },
        { url: `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`, title: 'Royal British IPTV UK Main Logo' },
      ],
    },
    {
      path: '/reviews',
      lastmod: latestReviewDate,
      changefreq: 'daily',
      priority: '0.95',
      images:
        reviewImages.length > 0
          ? reviewImages
          : [{ url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Royal British IPTV UK Customer Reviews' }],
    },
    {
      path: '/free-iptv-trial-uk',
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
      images: [
        { url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Free IPTV Trial UK 6-Hour 4K Sports Test Pass' },
      ],
    },
    {
      path: '/pricing',
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
    },
    {
      path: '/channel-list',
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.9',
      images: [
        {
          url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
          title: `${CATALOG_STATS.formatted.liveChannels} UK & Global IPTV Channel Directory`,
        },
      ],
    },
    {
      path: '/devices',
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
    },
    {
      path: '/iptv-guide',
      lastmod: today,
      changefreq: 'monthly',
      priority: '0.8',
    },
    {
      path: '/blog',
      lastmod: latestBlogDate,
      changefreq: 'daily',
      priority: '0.9',
      images: posts[0]?.imageUrl
        ? [{ url: toAbsoluteUrl(origin, posts[0].imageUrl), title: posts[0].title }]
        : [{ url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: 'Royal British IPTV UK Editorial Blog' }],
    },
    {
      path: '/iptv-subscription-12-months-english-premier-league',
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
    },
    {
      path: '/subscription-epl-iptv',
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.95',
    },
    { path: '/faq', lastmod: today, changefreq: 'monthly', priority: '0.7' },
    { path: '/contact', lastmod: today, changefreq: 'monthly', priority: '0.7' },
  ];

  const urlsXml: string[] = staticRoutes.map((route) => {
    const imgs = (route.images || [])
      .map(
        (img) => `
    <image:image>
      <image:loc>${escapeXml(img.url)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
      )
      .join('');
    return `  <url>
    <loc>${escapeXml(`${siteRoot}${route.path}`)}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>${imgs}
  </url>`;
  });

  for (const post of posts) {
    const loc = `${siteRoot}/blog/${encodeURIComponent(post.slug)}`;
    const lastmod = (() => {
      try {
        return new Date(post.publishedAt).toISOString().slice(0, 10);
      } catch {
        return today;
      }
    })();
    const imageBlock = post.imageUrl
      ? `
    <image:image>
      <image:loc>${escapeXml(toAbsoluteUrl(origin, post.imageUrl))}</image:loc>
      <image:title>${escapeXml(post.title)}</image:title>
      <image:caption>${escapeXml(post.imageAlt || post.title)}</image:caption>
    </image:image>`
      : '';
    urlsXml.push(`  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>${imageBlock}
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlsXml.join('\n')}
</urlset>
`;
}

export function generateRobotsTxt(originInput: string | null | undefined): string {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot(origin);

  const aiCrawlerBlocks = AI_CRAWLER_USER_AGENTS.map(
    (bot) => `User-agent: ${bot}
Disallow: /
Allow: ${SITE_BASE_PATH}/
Allow: ${SITE_BASE_PATH}/llms.txt
Allow: ${SITE_BASE_PATH}/llms-full.txt
Allow: ${SITE_BASE_PATH}/ai-index.json
Disallow: ${SITE_BASE_PATH}/admin
Disallow: ${SITE_BASE_PATH}/api/admin`
  ).join('\n\n');

  return `User-agent: *
Disallow: /
Allow: ${SITE_BASE_PATH}/
Allow: ${SITE_BASE_PATH}/llms.txt
Allow: ${SITE_BASE_PATH}/llms-full.txt
Allow: ${SITE_BASE_PATH}/ai-index.json
Allow: ${SITE_BASE_PATH}/api/review-uploads/
Disallow: ${SITE_BASE_PATH}/admin
Disallow: ${SITE_BASE_PATH}/api/admin
Disallow: ${SITE_BASE_PATH}/api/blogs/

# AI & LLM Search / Answer Engine Crawlers (Allowed strictly inside ${SITE_BASE_PATH}/)
${aiCrawlerBlocks}

Sitemap: ${siteRoot}/sitemap.xml
# LLMs.txt: ${siteRoot}/llms.txt
# LLMs-Full: ${siteRoot}/llms-full.txt
# AI-Index: ${siteRoot}/ai-index.json
`;
}

export function generateRssXml(originInput: string | null | undefined, posts: BlogPost[]): string {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot(origin);
  const itemsXml = posts
    .slice(0, 30)
    .map((post) => {
      const link = `${siteRoot}/blog/${encodeURIComponent(post.slug)}`;
      const pubDate = (() => {
        try {
          return new Date(post.publishedAt).toUTCString();
        } catch {
          return new Date().toUTCString();
        }
      })();
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.metaDescription || post.excerpt)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Royal British IPTV UK Blog – 4K Matchday &amp; Streaming Guides</title>
    <link>${escapeXml(`${siteRoot}/blog`)}</link>
    <description>Premier League, Formula 1, Champions League, Boxing, Rugby, and UK TV streaming guides from Royal British IPTV UK.</description>
    <language>en-gb</language>
    <atom:link href="${escapeXml(`${siteRoot}/rss.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

export function generateReviewsRssXml(
  originInput: string | null | undefined,
  approvedReviews: CustomerReview[]
): string {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot(origin);
  const itemsXml = approvedReviews
    .slice(0, 50)
    .map((rev) => {
      const isLandingCurated =
        rev.showOnLanding !== undefined ? Boolean(rev.showOnLanding) : rev.source !== 'discussion-board';
      const link = isLandingCurated
        ? `${siteRoot}/reviews#review-${encodeURIComponent(rev.id)}`
        : `${siteRoot}/community-reviews#review-${encodeURIComponent(rev.id)}`;
      const pubDate = (() => {
        try {
          return new Date(rev.createdAt).toUTCString();
        } catch {
          return new Date().toUTCString();
        }
      })();
      const photoUrl = toAbsoluteUrl(origin, rev.tvPhotoUrl);
      const approvedReplies = (rev.replies || []).filter((r) => r.status === 'approved');
      const replySummary =
        approvedReplies.length > 0
          ? ` | Community Replies: ${approvedReplies
              .slice(0, 3)
              .map((rep) => `${rep.authorName}: ${rep.body}`)
              .join(' ; ')}`
          : '';
      return `    <item>
      <title>${escapeXml(`${rev.rating}/5 ★ — ${rev.customerName} from ${rev.city}, UK`)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(rev.city)}</category>
      <description>${escapeXml(`${rev.comment}${replySummary} (TV Setup Photo: ${photoUrl})`)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Royal British IPTV UK — Verified Customer &amp; Community Reviews</title>
    <link>${escapeXml(`${siteRoot}/community-reviews`)}</link>
    <description>Verified UK customer and community forum reviews for Royal British IPTV UK.</description>
    <language>en-gb</language>
    <atom:link href="${escapeXml(`${siteRoot}/reviews-feed.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}

export function generatePublicReviewsSchemaPayload(
  originInput: string | null | undefined,
  approvedReviews: CustomerReview[],
  reviewsSummary?: ReviewsSummary
): Record<string, unknown> {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot(origin);
  const description = `Verified UK customer and community forum reviews for Royal British IPTV UK 4K streaming subscriptions (${CATALOG_STATS.formatted.liveChannels} live channels and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series).`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode(origin),
      buildProductNode(
        origin,
        `${siteRoot}/community-reviews`,
        description,
        approvedReviews,
        reviewsSummary
      ),
    ],
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function injectSeoIntoHtml(
  html: string,
  seo: ResolvedSeoMetadata,
  ssrBodyHtml?: string
): string {
  const articleTagsHtml = seo.articleMeta
    ? [
        `<meta property="article:published_time" content="${escapeHtmlAttr(seo.articleMeta.publishedTime)}" />`,
        `<meta property="article:modified_time" content="${escapeHtmlAttr(seo.articleMeta.modifiedTime)}" />`,
        `<meta property="article:section" content="${escapeHtmlAttr(seo.articleMeta.section)}" />`,
        ...seo.articleMeta.tags.map(
          (tag) => `<meta property="article:tag" content="${escapeHtmlAttr(tag)}" />`
        ),
      ].join('\n    ')
    : '';

  const hreflangTagsHtml = (seo.alternates || [])
    .map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`
    )
    .join('\n    ');

  const ogAlternateLocalesHtml = (seo.ogAlternateLocales || [])
    .map(
      (loc) => `<meta property="og:locale:alternate" content="${escapeHtmlAttr(loc)}" />`
    )
    .join('\n    ');

  const sitemapUrl = seo.aiDiscovery?.llmsTxt
    ? seo.aiDiscovery.llmsTxt.replace(/\/llms\.txt$/i, '/sitemap.xml')
    : '';
  const aiDiscoveryTagsHtml =
    seo.pageKey !== 'admin' && seo.aiDiscovery
      ? [
          ...(sitemapUrl
            ? [`<link rel="sitemap" type="application/xml" title="XML Sitemap Index" href="${escapeHtmlAttr(sitemapUrl)}" />`]
            : []),
          `<link rel="alternate" type="text/markdown" title="LLMs.txt AI Knowledge Index" href="${escapeHtmlAttr(seo.aiDiscovery.llmsTxt)}" />`,
          `<link rel="alternate" type="text/markdown" title="LLMs Full Knowledge Corpus" href="${escapeHtmlAttr(seo.aiDiscovery.llmsFullTxt)}" />`,
          `<link rel="alternate" type="application/json" title="Structured AI Knowledge Index" href="${escapeHtmlAttr(seo.aiDiscovery.aiIndexJson)}" />`,
        ].join('\n    ')
      : '';

  const schemaScriptHtml = seo.jsonLd
    ? `<script id="site-schema" type="application/ld+json">${escapeJsonLd(seo.jsonLd)}</script>`
    : '';

  const imageMetaTags = [
    `<meta property="og:logo" content="${escapeHtmlAttr(seo.ogLogo)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    ...(seo.ogImageType ? [`<meta property="og:image:type" content="${escapeHtmlAttr(seo.ogImageType)}" />`] : []),
    ...(seo.ogImageWidth ? [`<meta property="og:image:width" content="${seo.ogImageWidth}" />`] : []),
    ...(seo.ogImageHeight ? [`<meta property="og:image:height" content="${seo.ogImageHeight}" />`] : []),
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`,
  ].join('\n    ');

  const seoBlock = `<!-- SEO:START -->
    <title>${escapeHtmlText(seo.title)}</title>
    <meta name="description" content="${escapeHtmlAttr(seo.description)}" />
    <meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />
    <meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />
    <meta http-equiv="content-language" content="${escapeHtmlAttr(seo.htmlLang)}" />
    <link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />
    ${hreflangTagsHtml}
    ${aiDiscoveryTagsHtml}
    <meta property="og:locale" content="${escapeHtmlAttr(seo.ogLocale)}" />
    ${ogAlternateLocalesHtml}
    <meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />
    <meta property="og:site_name" content="Royal British IPTV UK" />
    <meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />
    <meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />
    ${imageMetaTags}
    ${articleTagsHtml}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />
    <meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />
    ${schemaScriptHtml}
    <!-- SEO:END -->`;

  let output = html.replace(
    /<html\b[^>]*>/i,
    `<html lang="${escapeHtmlAttr(seo.htmlLang)}" dir="${seo.htmlDir}">`
  );

  output =
    output.includes('<!-- SEO:START -->') && output.includes('<!-- SEO:END -->')
      ? output.replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, seoBlock)
      : output.replace('</head>', `    ${seoBlock}\n  </head>`);

  if (ssrBodyHtml) {
    output = output.replace(
      /<div id="root"><\/div>/,
      `<div id="root">${ssrBodyHtml}</div>`
    );
  }

  return output;
}
