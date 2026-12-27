import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Navbar, NavView } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageTransition } from './components/MotionPrimitives';
import { WhatsAppIcon } from './components/BrandIcons';
import { WelcomeVoicePlayer } from './components/WelcomeVoicePlayer';
import { HomeView } from './views/HomeView';
import { CurrencyCode, Plan } from './data/pricing';
import { usePageSeo } from './hooks/usePageSeo';
import { LANG_URL_CHANGE_EVENT, LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { buildWhatsAppLink } from './utils/whatsapp';
import { BlogPost } from './types/blog';
import { CatalogSeoContext, parseCatalogPath } from './seo/catalogSeo';
import { CustomerReview, ReviewsSummary } from './types/review';
import {
  initSmoothWheelScroll,
  scrollToIdWhenReady,
  smoothScrollToId,
  smoothScrollToTop,
} from './utils/smoothScroll';
import {
  isInsideSiteBase,
  stripBasePath,
  withBasePath,
  withLangBasePath,
} from './utils/siteBase';

// Route-level & modal code splitting: keeps the initial Home bundle lightweight so first load never breaks or stalls
const ChannelListView = lazy(() =>
  import('./views/ChannelListView').then((m) => ({ default: m.ChannelListView }))
);
const CatalogDirectoryView = lazy(() =>
  import('./views/CatalogDirectoryView').then((m) => ({ default: m.CatalogDirectoryView }))
);
const DevicesView = lazy(() =>
  import('./views/DevicesView').then((m) => ({ default: m.DevicesView }))
);
const GuideView = lazy(() =>
  import('./views/GuideView').then((m) => ({ default: m.GuideView }))
);
const BlogView = lazy(() =>
  import('./views/BlogView').then((m) => ({ default: m.BlogView }))
);
const FreeTrialView = lazy(() =>
  import('./views/FreeTrialView').then((m) => ({ default: m.FreeTrialView }))
);
const EplSeoLandingView = lazy(() =>
  import('./views/EplSeoLandingView').then((m) => ({ default: m.EplSeoLandingView }))
);
const AdminView = lazy(() =>
  import('./views/AdminView').then((m) => ({ default: m.AdminView }))
);
const ContactView = lazy(() =>
  import('./views/ContactView').then((m) => ({ default: m.ContactView }))
);
const CommunityReviewsSeoView = lazy(() =>
  import('./views/CommunityReviewsSeoView').then((m) => ({ default: m.CommunityReviewsSeoView }))
);
const FreeTrialModal = lazy(() =>
  import('./components/FreeTrialModal').then((m) => ({ default: m.FreeTrialModal }))
);
const CheckoutModal = lazy(() =>
  import('./components/CheckoutModal').then((m) => ({ default: m.CheckoutModal }))
);
const FestiveHolidayOverlay = lazy(() =>
  import('./components/FestiveHolidayOverlay').then((m) => ({ default: m.FestiveHolidayOverlay }))
);

const RouteLoadingFallback = () => (
  <div className="min-h-[65vh] bg-[#242424] flex items-center justify-center px-6 py-24">
    <div className="w-8 h-8 rounded-full border-2 border-[#d30707] border-t-transparent animate-spin" />
  </div>
);

const extractBlogSlug = (pathname: string): string | null => {
  const clean = stripBasePath(pathname);
  if (clean.startsWith('/blog/')) {
    return decodeURIComponent(clean.slice('/blog/'.length)) || null;
  }
  return null;
};

const pathToView = (pathname: string): NavView => {
  if (parseCatalogPath(pathname) !== null) {
    return 'channels';
  }
  const clean = stripBasePath(pathname);
  if (clean === '/blog' || clean.startsWith('/blog/')) {
    return 'blog';
  }
  switch (clean) {
    case '/pricing':
      return 'pricing';
    case '/channel-list':
    case '/channels':
      return 'channels';
    case '/devices':
      return 'devices';
    case '/iptv-guide':
    case '/guide':
      return 'guide';
    case '/free-iptv-trial-uk':
    case '/free-trial':
    case '/trial':
      return 'free-trial';
    case '/iptv-subscription-12-months-english-premier-league':
    case '/12-months-epl-iptv':
      return 'epl-12m';
    case '/subscription-epl-iptv':
    case '/epl-iptv-subscription':
      return 'epl-sub';
    case '/reviews':
      return 'reviews';
    case '/faq':
      return 'faq';
    case '/contact':
      return 'contact';
    case '/admin':
      return 'admin';
    default:
      return 'home';
  }
};

const viewToPath = (view: NavView, lang: string): string => {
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
      return withLangBasePath('/blog', lang);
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
      return withBasePath('/admin');
    case 'home':
    default:
      return withLangBasePath('/', lang);
  }
};

const VIEW_LABELS: Record<NavView, string> = {
  home: 'Home Page',
  pricing: 'Pricing Section',
  channels: 'Channels Directory',
  reviews: 'Customer Reviews Section',
  devices: 'Devices & Apps Page',
  guide: 'Setup Guide Page',
  blog: 'Royal British IPTV Blog',
  'free-trial': 'Free IPTV Trial UK Page',
  'epl-12m': 'IPTV Subscription 12 Months English Premier League Page',
  'epl-sub': 'Subscription EPL IPTV Page',
  faq: 'FAQ Section',
  contact: 'Contact Support Page',
  admin: 'Admin Panel',
};

function AppContent() {
  const { language, isRtl, g } = useLanguage();
  const initialRouteView = typeof window !== 'undefined' ? pathToView(window.location.pathname) : 'home';
  const [currentView, setCurrentView] = useState<NavView>(
    initialRouteView === 'pricing' || initialRouteView === 'faq' || initialRouteView === 'reviews'
      ? 'home'
      : initialRouteView
  );
  const [currentPathname, setCurrentPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : withBasePath('/')
  );
  const [catalogContext, setCatalogContext] = useState<CatalogSeoContext | null>(null);
  const [seoView, setSeoView] = useState<NavView>(initialRouteView);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? extractBlogSlug(window.location.pathname) : null
  );
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [approvedReviews, setApprovedReviews] = useState<CustomerReview[]>([]);
  const [reviewsSummary, setReviewsSummary] = useState<ReviewsSummary | undefined>(undefined);
  const [currency, setCurrency] = useState<CurrencyCode>('GBP');
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<Plan | null>(null);
  const [selectedDevicesForCheckout, setSelectedDevicesForCheckout] = useState<number>(1);
  const [showFestiveOverlay, setShowFestiveOverlay] = useState(false);

  // Defer non-critical festive overlay until after first paint for snappy initial load
  useEffect(() => {
    const timer = window.setTimeout(() => setShowFestiveOverlay(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let active = true;
    fetch(withBasePath('/api/blogs'))
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { posts?: BlogPost[] } | null) => {
        if (active && data && Array.isArray(data.posts) && data.posts.length > 0) {
          setBlogPosts(data.posts);
        }
      })
      .catch(() => {
        // BlogView handles offline fallback lazily
      });
    return () => {
      active = false;
    };
  }, [currentView]);

  useEffect(() => {
    let active = true;
    fetch(withBasePath('/api/reviews'), { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { reviews?: CustomerReview[]; summary?: ReviewsSummary } | null) => {
        if (active && data && Array.isArray(data.reviews)) {
          setApprovedReviews(data.reviews);
          if (data.summary) setReviewsSummary(data.summary);
        }
      })
      .catch(() => {
        // Keep existing reviews state
      });
    return () => {
      active = false;
    };
  }, [currentView]);

  const activeBlogPost = activeBlogSlug
    ? blogPosts.find((post) => post.slug === activeBlogSlug) || null
    : null;

  const isCatalogSubRoute = parseCatalogPath(currentPathname) !== null;
  const isCommunityReviewsRoute = stripBasePath(currentPathname) === '/community-reviews';
  const [communityReviews, setCommunityReviews] = useState<CustomerReview[]>([]);
  const [communitySummary, setCommunitySummary] = useState<ReviewsSummary | undefined>(undefined);

  // Dynamically manage on-page SEO, clean Product Review JSON-LD, hreflang, catalog routes, OpenGraph, and Blogs
  usePageSeo(seoView, {
    currentPathname,
    activeBlogSlug,
    activeBlogPost,
    blogPosts,
    reviews: isCommunityReviewsRoute ? communityReviews : approvedReviews,
    reviewsSummary: isCommunityReviewsRoute ? communitySummary : reviewsSummary,
    catalogContext,
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && !isInsideSiteBase(window.location.pathname)) {
      const target = withLangBasePath(window.location.pathname, language) + window.location.search + window.location.hash;
      window.history.replaceState(null, '', target);
      setCurrentPathname(withLangBasePath(window.location.pathname, language));
    }
    const cleanupWheel = initSmoothWheelScroll();
    let cancelInitialScroll: (() => void) | null = null;
    if (initialRouteView === 'pricing') {
      cancelInitialScroll = scrollToIdWhenReady('pricing-section', 96, 0);
    } else if (initialRouteView === 'reviews') {
      cancelInitialScroll = scrollToIdWhenReady('reviews-section', 96, 0);
    } else if (initialRouteView === 'faq') {
      cancelInitialScroll = scrollToIdWhenReady('faq-section', 96, 0);
    }
    return () => {
      cleanupWheel();
      cancelInitialScroll?.();
    };
  }, []);

  useEffect(() => {
    let cancelPopScroll: (() => void) | null = null;
    const handlePopState = () => {
      cancelPopScroll?.();
      setCurrentPathname(window.location.pathname);
      const target = pathToView(window.location.pathname);
      setActiveBlogSlug(extractBlogSlug(window.location.pathname));
      setSeoView(target);
      if (target === 'pricing') {
        setCurrentView('home');
        cancelPopScroll = scrollToIdWhenReady('pricing-section', 96, 650);
      } else if (target === 'reviews') {
        setCurrentView('home');
        cancelPopScroll = scrollToIdWhenReady('reviews-section', 96, 650);
      } else if (target === 'faq') {
        setCurrentView('home');
        cancelPopScroll = scrollToIdWhenReady('faq-section', 96, 650);
      } else {
        setCurrentView(target);
      }
    };
    const handleLangUrlChange = (e: Event) => {
      const detail = (e as CustomEvent<{ pathname?: string }>).detail;
      if (detail?.pathname) {
        setCurrentPathname(detail.pathname);
      } else {
        setCurrentPathname(window.location.pathname);
      }
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener(LANG_URL_CHANGE_EVENT, handleLangUrlChange);
    return () => {
      cancelPopScroll?.();
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener(LANG_URL_CHANGE_EVENT, handleLangUrlChange);
    };
  }, []);

  useEffect(() => {
    const isModalOpen = isTrialModalOpen || selectedPlanForCheckout !== null;
    document.body.dataset.scrollLocked = isModalOpen ? 'true' : 'false';
    return () => {
      document.body.dataset.scrollLocked = 'false';
    };
  }, [isTrialModalOpen, selectedPlanForCheckout]);

  const handleNavigate = (view: NavView) => {
    const nextPath = viewToPath(view, language);
    setCurrentPathname(nextPath);
    setSeoView(view);
    if (view === 'blog') {
      setActiveBlogSlug(null);
    }
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({ view }, '', nextPath);
    }

    if (view === 'pricing') {
      if (currentView !== 'home') {
        setCurrentView('home');
        scrollToIdWhenReady('pricing-section', 96, 850);
      } else {
        smoothScrollToId('pricing-section', 96, 850);
      }
      return;
    }
    if (view === 'reviews') {
      if (currentView !== 'home') {
        setCurrentView('home');
        scrollToIdWhenReady('reviews-section', 96, 850);
      } else {
        smoothScrollToId('reviews-section', 96, 850);
      }
      return;
    }
    if (view === 'faq') {
      if (currentView !== 'home') {
        setCurrentView('home');
        scrollToIdWhenReady('faq-section', 96, 850);
      } else {
        smoothScrollToId('faq-section', 96, 850);
      }
      return;
    }
    setCurrentView(view);
    smoothScrollToTop(650);
  };

  const handleNavigatePath = (internalPath: string) => {
    const fullPath = withLangBasePath(internalPath, language);
    const targetView = pathToView(fullPath);
    setCurrentPathname(fullPath);
    setSeoView(targetView);
    setActiveBlogSlug(extractBlogSlug(fullPath));
    if (typeof window !== 'undefined' && window.location.pathname !== fullPath) {
      window.history.pushState({ view: targetView, path: fullPath }, '', fullPath);
    }
    setCurrentView(
      targetView === 'pricing' || targetView === 'reviews' || targetView === 'faq'
        ? 'home'
        : targetView
    );
    smoothScrollToTop(500);
  };

  const handleSelectBlogSlug = (slug: string | null) => {
    const nextPath = withLangBasePath(
      slug ? `/blog/${encodeURIComponent(slug)}` : '/blog',
      language
    );
    setCurrentPathname(nextPath);
    setSeoView('blog');
    setActiveBlogSlug(slug);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({ view: 'blog', slug }, '', nextPath);
    }
  };

  const handleSelectPlan = (plan: Plan, devices = 1) => {
    setSelectedDevicesForCheckout(devices);
    setSelectedPlanForCheckout(plan);
  };

  const floatingWhatsAppUrl = buildWhatsAppLink({
    source: `Floating WhatsApp Widget (${VIEW_LABELS[currentView]})`,
    message: `Hello Royal British IPTV UK! I am browsing the ${VIEW_LABELS[currentView]} and would like assistance with United Kingdom IPTV & British IPTV Subscription Plans or a free 6-hour trial.`,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#242424] text-white flex flex-col font-sans">
        {/* Deferred Festive Overlay (Never blocks first paint) */}
        {showFestiveOverlay && (
          <Suspense fallback={null}>
            <FestiveHolidayOverlay
              allowAutoModal={seoView === 'home'}
              onExplorePlans={() => handleNavigate('pricing')}
              onClaimTrial={() => setIsTrialModalOpen(true)}
            />
          </Suspense>
        )}

        {/* Top Navigation Bar */}
        <Navbar
          currentView={seoView}
          onNavigate={handleNavigate}
          onOpenTrialModal={() => setIsTrialModalOpen(true)}
          currency={currency}
          onCurrencyChange={setCurrency}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <PageTransition
              viewKey={
                isCatalogSubRoute || isCommunityReviewsRoute ? currentPathname : currentView
              }
            >
              {isCommunityReviewsRoute ? (
                <Suspense fallback={<RouteLoadingFallback />}>
                  <CommunityReviewsSeoView
                    onGoHome={() => handleNavigate('home')}
                    onOpenTrialModal={() => setIsTrialModalOpen(true)}
                    onDataLoaded={(list, sum) => {
                      setCommunityReviews(list);
                      setCommunitySummary(sum);
                    }}
                  />
                </Suspense>
              ) : currentView === 'home' ? (
                <HomeView
                  onNavigate={handleNavigate}
                  onOpenTrialModal={() => setIsTrialModalOpen(true)}
                  onSelectPlan={handleSelectPlan}
                  currency={currency}
                />
              ) : (
                <Suspense fallback={<RouteLoadingFallback />}>
                  {currentView === 'channels' &&
                    (isCatalogSubRoute ? (
                      <CatalogDirectoryView
                        pathname={currentPathname}
                        onNavigatePath={handleNavigatePath}
                        onOpenTrialModal={() => setIsTrialModalOpen(true)}
                        onCatalogContextResolved={setCatalogContext}
                      />
                    ) : (
                      <ChannelListView
                        onOpenTrialModal={() => setIsTrialModalOpen(true)}
                        onNavigatePath={handleNavigatePath}
                      />
                    ))}

                  {currentView === 'devices' && (
                    <DevicesView onOpenTrialModal={() => setIsTrialModalOpen(true)} />
                  )}

                  {currentView === 'guide' && (
                    <GuideView onOpenTrialModal={() => setIsTrialModalOpen(true)} />
                  )}

                  {currentView === 'blog' && (
                    <BlogView
                      onOpenTrialModal={() => setIsTrialModalOpen(true)}
                      initialSlug={activeBlogSlug}
                      onSelectSlug={handleSelectBlogSlug}
                      onPostsLoaded={setBlogPosts}
                    />
                  )}

                  {currentView === 'free-trial' && (
                    <FreeTrialView onNavigate={handleNavigate} />
                  )}

                  {(currentView === 'epl-12m' || currentView === 'epl-sub') && (
                    <EplSeoLandingView
                      variant={currentView}
                      currency={currency}
                      onSelectPlan={handleSelectPlan}
                      onOpenTrialModal={() => setIsTrialModalOpen(true)}
                      onNavigate={handleNavigate}
                      onNavigatePath={handleNavigatePath}
                    />
                  )}

                  {currentView === 'admin' && (
                    <AdminView
                      onOpenBlogSlug={(slug) => {
                        setCurrentView('blog');
                        handleSelectBlogSlug(slug);
                        smoothScrollToTop(450);
                      }}
                      onGoToPublicBlog={() => handleNavigate('blog')}
                    />
                  )}

                  {currentView === 'contact' && <ContactView />}
                </Suspense>
              )}
            </PageTransition>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <Footer
          onNavigate={handleNavigate}
          onNavigatePath={handleNavigatePath}
          onOpenTrialModal={() => setIsTrialModalOpen(true)}
        />

        {/* Interactive Overlays / Modals (Loaded lazily on open) */}
        {isTrialModalOpen && (
          <Suspense fallback={null}>
            <FreeTrialModal
              isOpen={isTrialModalOpen}
              onClose={() => setIsTrialModalOpen(false)}
            />
          </Suspense>
        )}

        {selectedPlanForCheckout !== null && (
          <Suspense fallback={null}>
            <CheckoutModal
              plan={selectedPlanForCheckout}
              isOpen={selectedPlanForCheckout !== null}
              onClose={() => setSelectedPlanForCheckout(null)}
              currency={currency}
              initialDevices={selectedDevicesForCheckout}
            />
          </Suspense>
        )}

        {/* Floating Bottom-Left Dock: Welcome Voice Greeting + Authentic WhatsApp Widget */}
        <div
          data-testid="floating-whatsapp-dock"
          className={`fixed bottom-3 sm:bottom-5 z-40 flex flex-col items-start gap-2 sm:gap-2.5 ${
            isRtl ? 'right-3 sm:right-5' : 'left-3 sm:left-5'
          }`}
        >
          <WelcomeVoicePlayer />

          <a
            href={floatingWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="floating-whatsapp-btn"
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] flex items-center justify-center transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-95 group relative ring-2 ring-white/20"
            aria-label={g.nav.whatsappTooltip}
          >
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            <span
              className={`absolute top-1/2 -translate-y-1/2 bg-[#161616] border border-white/15 text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl ${
                isRtl ? 'right-16' : 'left-16'
              }`}
            >
              {g.nav.whatsappTooltip}
            </span>
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#d30707] border-2 border-[#242424] rounded-full" />
          </a>
        </div>
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
