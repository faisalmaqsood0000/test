import { useEffect } from 'react';
import { NavView } from '../components/Navbar';
import { useLanguage } from '../i18n/LanguageContext';
import { BlogPost } from '../types/blog';
import { CustomerReview, ReviewsSummary } from '../types/review';
import { getLocaleInfo, resolveSeoMetadata } from '../seo/seoEngine';
import { CatalogSeoContext, parseCatalogPath } from '../seo/catalogSeo';
import { SiteLangCode, stripBasePath, withLangBasePath } from '../utils/siteBase';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeElements(selector: string) {
  document.querySelectorAll(selector).forEach((el) => el.remove());
}

function viewToSeoPath(
  view: NavView,
  activeBlogSlug: string | null,
  lang: SiteLangCode
): string {
  switch (view) {
    case 'pricing':
      return withLangBasePath('/pricing', lang);
    case 'channels':
      return withLangBasePath('/channel-list', lang);
    case 'reviews':
      return withLangBasePath('/reviews', lang);
    case 'devices':
      return withLangBasePath('/devices', lang);
    case 'guide':
      return withLangBasePath('/iptv-guide', lang);
    case 'blog':
      return withLangBasePath(
        activeBlogSlug ? `/blog/${encodeURIComponent(activeBlogSlug)}` : '/blog',
        lang
      );
    case 'free-trial':
      return withLangBasePath('/free-iptv-trial-uk', lang);
    case 'epl-12m':
      return withLangBasePath('/iptv-subscription-12-months-english-premier-league', lang);
    case 'epl-sub':
      return withLangBasePath('/subscription-epl-iptv', lang);
    case 'faq':
      return withLangBasePath('/faq', lang);
    case 'contact':
      return withLangBasePath('/contact', lang);
    case 'admin':
      return withLangBasePath('/admin', 'en');
    case 'home':
    default:
      return withLangBasePath('/', lang);
  }
}

export const usePageSeo = (
  view: NavView,
  options?: {
    currentPathname?: string;
    activeBlogSlug?: string | null;
    activeBlogPost?: BlogPost | null;
    blogPosts?: BlogPost[];
    reviews?: CustomerReview[];
    reviewsSummary?: ReviewsSummary;
    catalogContext?: CatalogSeoContext | null;
  }
) => {
  const { language } = useLanguage();
  const currentPathname = options?.currentPathname;
  const activeBlogSlug = options?.activeBlogSlug ?? null;
  const activeBlogPost = options?.activeBlogPost ?? null;
  const blogPosts = options?.blogPosts ?? [];
  const reviews = options?.reviews ?? [];
  const reviewsSummary = options?.reviewsSummary;
  const catalogContext = options?.catalogContext ?? null;

  useEffect(() => {
    const isCatalogPath = currentPathname && parseCatalogPath(currentPathname) !== null;
    const isCommunityReviewsPath =
      currentPathname && stripBasePath(currentPathname) === '/community-reviews';
    const pathname =
      isCatalogPath || isCommunityReviewsPath
        ? currentPathname!
        : viewToSeoPath(view, activeBlogSlug, language as SiteLangCode);
    const hasSearchQuery =
      typeof window !== 'undefined' && Boolean(window.location.search?.trim());
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://royalbritishiptv.com';

    const seo = resolveSeoMetadata({
      origin,
      pathname,
      posts: blogPosts,
      activePost: activeBlogPost,
      reviews,
      reviewsSummary,
      languageCode: language,
      catalogContext,
      hasSearchQuery,
    });

    const { htmlLang, dir } = getLocaleInfo(language);

    document.documentElement.lang = htmlLang;
    document.documentElement.dir = dir;
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'robots', seo.robots);
    upsertMeta('name', 'language', htmlLang);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonicalUrl);

    // Reciprocal hreflang alternates across all 9 language directories + x-default
    removeElements('link[rel="alternate"][hreflang]');
    for (const alt of seo.alternates) {
      const link = document.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', alt.hreflang);
      link.setAttribute('href', alt.href);
      document.head.appendChild(link);
    }

    // AI / LLM discovery links (llms.txt, llms-full.txt, ai-index.json)
    removeElements('link[data-ai-discovery="true"]');
    if (seo.pageKey !== 'admin') {
      const aiLinks: Array<{ type: string; title: string; href: string }> = [
        { type: 'text/markdown', title: 'LLMs.txt AI Knowledge Index', href: seo.aiDiscovery.llmsTxt },
        {
          type: 'text/markdown',
          title: 'LLMs Full Knowledge Corpus',
          href: seo.aiDiscovery.llmsFullTxt,
        },
        {
          type: 'application/json',
          title: 'Structured AI Knowledge Index',
          href: seo.aiDiscovery.aiIndexJson,
        },
      ];
      for (const item of aiLinks) {
        const el = document.createElement('link');
        el.setAttribute('rel', 'alternate');
        el.setAttribute('type', item.type);
        el.setAttribute('title', item.title);
        el.setAttribute('href', item.href);
        el.setAttribute('data-ai-discovery', 'true');
        document.head.appendChild(el);
      }
    }

    upsertMeta('property', 'og:locale', seo.ogLocale);
    removeElements('meta[property="og:locale:alternate"]');
    for (const altLocale of seo.ogAlternateLocales) {
      const el = document.createElement('meta');
      el.setAttribute('property', 'og:locale:alternate');
      el.setAttribute('content', altLocale);
      document.head.appendChild(el);
    }
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:site_name', 'Royal British IPTV UK');
    upsertMeta('property', 'og:url', seo.canonicalUrl);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:logo', seo.ogLogo);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('property', 'og:image:secure_url', seo.ogImage);
    upsertMeta('property', 'og:image:alt', seo.ogImageAlt);
    if (seo.ogImageType) {
      upsertMeta('property', 'og:image:type', seo.ogImageType);
    }
    if (seo.ogImageWidth) {
      upsertMeta('property', 'og:image:width', String(seo.ogImageWidth));
    } else {
      removeElements('meta[property="og:image:width"]');
    }
    if (seo.ogImageHeight) {
      upsertMeta('property', 'og:image:height', String(seo.ogImageHeight));
    } else {
      removeElements('meta[property="og:image:height"]');
    }

    removeElements(
      'meta[property="article:published_time"], meta[property="article:modified_time"], meta[property="article:section"], meta[property="article:tag"]'
    );
    if (seo.articleMeta) {
      upsertMeta('property', 'article:published_time', seo.articleMeta.publishedTime);
      upsertMeta('property', 'article:modified_time', seo.articleMeta.modifiedTime);
      upsertMeta('property', 'article:section', seo.articleMeta.section);
      for (const tag of seo.articleMeta.tags) {
        const tagMeta = document.createElement('meta');
        tagMeta.setAttribute('property', 'article:tag');
        tagMeta.setAttribute('content', tag);
        document.head.appendChild(tagMeta);
      }
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);
    upsertMeta('name', 'twitter:image:alt', seo.ogImageAlt);
    removeElements('meta[name="twitter:site"], meta[name="twitter:creator"]');

    const legacyDynamic = document.getElementById('dynamic-page-schema');
    if (legacyDynamic) legacyDynamic.remove();

    let scriptEl = document.getElementById('site-schema');
    if (seo.jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'site-schema';
        scriptEl.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(seo.jsonLd);
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [
    view,
    currentPathname,
    activeBlogSlug,
    activeBlogPost,
    blogPosts,
    reviews,
    reviewsSummary,
    catalogContext,
    language,
  ]);
};
