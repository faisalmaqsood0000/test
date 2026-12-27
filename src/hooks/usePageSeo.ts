import { useEffect } from 'react';
import { NavView } from '../components/Navbar';
import { useLanguage } from '../i18n/LanguageContext';
import { BlogPost } from '../types/blog';
import { CustomerReview, ReviewsSummary } from '../types/review';
import { getLocaleInfo, resolveSeoMetadata } from '../seo/seoEngine';
import { CatalogSeoContext, parseCatalogPath } from '../seo/catalogSeo';
import { stripBasePath, withBasePath } from '../utils/siteBase';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMetas(selector: string) {
  document.querySelectorAll(selector).forEach((el) => el.remove());
}

function viewToSeoPath(view: NavView, activeBlogSlug: string | null): string {
  switch (view) {
    case 'pricing':
      return withBasePath('/pricing');
    case 'channels':
      return withBasePath('/channel-list');
    case 'reviews':
      return withBasePath('/reviews');
    case 'devices':
      return withBasePath('/devices');
    case 'guide':
      return withBasePath('/iptv-guide');
    case 'blog':
      return withBasePath(activeBlogSlug ? `/blog/${encodeURIComponent(activeBlogSlug)}` : '/blog');
    case 'free-trial':
      return withBasePath('/free-iptv-trial-uk');
    case 'epl-12m':
      return withBasePath('/iptv-subscription-12-months-english-premier-league');
    case 'epl-sub':
      return withBasePath('/subscription-epl-iptv');
    case 'faq':
      return withBasePath('/faq');
    case 'contact':
      return withBasePath('/contact');
    case 'admin':
      return withBasePath('/admin');
    case 'home':
    default:
      return withBasePath('/');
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
        : viewToSeoPath(view, activeBlogSlug);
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

    const { htmlLang } = getLocaleInfo(language);

    document.documentElement.lang = htmlLang;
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

    upsertMeta('property', 'og:locale', seo.ogLocale);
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
      removeMetas('meta[property="og:image:width"]');
    }
    if (seo.ogImageHeight) {
      upsertMeta('property', 'og:image:height', String(seo.ogImageHeight));
    } else {
      removeMetas('meta[property="og:image:height"]');
    }

    removeMetas(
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
    removeMetas('meta[name="twitter:site"], meta[name="twitter:creator"]');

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
