import React, { useState } from 'react';
import {
  Check,
  Tv,
  Zap,
  ShieldCheck,
  Globe,
  Headphones,
  Play,
  Trophy,
  Film,
  ChevronDown,
  MessageCircle,
  Phone,
  Sparkles,
  Wifi,
  Clock,
  Crown,
  ArrowRight,
  Monitor,
  Smartphone,
  Laptop,
  Radio,
  Minus,
  Plus,
  Layers,
} from 'lucide-react';
import { CONTACT_INFO, CURRENCIES, CurrencyCode, Plan, PLANS } from '../data/pricing';
import { CATALOG_STATS } from '../data/catalogStats';
import { FAQS } from '../data/faqs';
import { NavView } from '../components/Navbar';
import { ReviewsSection } from '../components/ReviewsSection';
import { WhatsAppIcon } from '../components/BrandIcons';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { smoothScrollToId } from '../utils/smoothScroll';
import {
  calculateMultiDevicePricing,
  clampDeviceCount,
  MAX_DEVICES,
  MIN_DEVICES,
  resolvePlanDurationKey,
} from '../utils/multiDevicePricing';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';

interface HomeViewProps {
  onNavigate: (view: NavView) => void;
  onOpenTrialModal: () => void;
  onSelectPlan: (plan: Plan, devices?: number) => void;
  currency: CurrencyCode;
}

const DEVICE_MARQUEE_TOP = [
  { name: 'Amazon Firestick 4K', tag: 'Fire OS' },
  { name: 'Samsung Smart TV', tag: 'Tizen' },
  { name: 'LG Smart TV', tag: 'webOS' },
  { name: 'Apple TV 4K', tag: 'tvOS' },
  { name: 'Android TV & Google TV', tag: 'Android' },
  { name: 'Nvidia Shield Pro', tag: '4K HDR' },
  { name: 'MAG & Formuler Boxes', tag: 'STB' },
];

const DEVICE_MARQUEE_BOTTOM = [
  { name: 'IPTV Smarters Pro', tag: 'Recommended' },
  { name: 'TiviMate Player', tag: '4K EPG' },
  { name: 'IBO Player Pro', tag: 'Smart TV' },
  { name: 'iPhone & iPad', tag: 'iOS App' },
  { name: 'Android Smartphones', tag: 'Mobile' },
  { name: 'Windows PC & Mac', tag: 'Desktop' },
  { name: 'XCIPTV & VLC Player', tag: 'M3U / Xtream' },
];

const SPORTS_MARQUEE_TOP = [
  { title: 'Premier League', subtitle: '4K 60fps Live + 3PM Fixtures' },
  { title: 'UEFA Champions League', subtitle: 'Every European Match Night' },
  { title: 'FA Cup & EFL', subtitle: 'Full UK Football Coverage' },
  { title: 'Formula 1', subtitle: 'Live Onboard & UHD Feeds' },
  { title: 'UFC & Boxing PPV', subtitle: 'Main Cards Included Free' },
  { title: 'Six Nations Rugby', subtitle: 'Home Nations & Premiership' },
];

const SPORTS_MARQUEE_BOTTOM = [
  { title: 'La Liga & Serie A', subtitle: 'Top European Football' },
  { title: 'Bundesliga & Ligue 1', subtitle: 'Full HD Multi-Audio' },
  { title: 'England Cricket', subtitle: 'Tests, ODIs & T20 World' },
  { title: 'PGA Tour & Masters', subtitle: 'Live Golf Channels' },
  { title: 'Wimbledon & ATP', subtitle: 'Centre Court 4K Streams' },
  { title: 'NFL, NBA & NHL', subtitle: 'US Sports Pass Included' },
];

const TELEVISION_CATEGORIES = [
  { name: 'UK Live Broadcasts', count: `${CATALOG_STATS.formatted.ukLiveChannels} Channels` },
  { name: 'UK & Global Sports 4K', count: `${CATALOG_STATS.formatted.sports} Channels` },
  { name: 'News & Business TV', count: `${CATALOG_STATS.formatted.news} Channels` },
  { name: 'Entertainment & Prime', count: `${CATALOG_STATS.formatted.entertainment} Channels` },
  { name: 'Music & Concert Channels', count: `${CATALOG_STATS.formatted.music} Channels` },
  { name: 'Movies & Cinema Feeds', count: `${CATALOG_STATS.formatted.moviesChannels} Channels` },
  { name: 'Documentary & Nature', count: `${CATALOG_STATS.formatted.documentary} Channels` },
  { name: 'Culture & Lifestyle', count: `${CATALOG_STATS.formatted.culture} Channels` },
  { name: 'Kids & Family TV', count: `${CATALOG_STATS.formatted.kids} Channels` },
  {
    name: 'On-Demand Movies & Series',
    count: `${CATALOG_STATS.formatted.moviesAndSeries} Movies & Series`,
  },
];

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenTrialModal,
  onSelectPlan,
  currency,
}) => {
  const { g, ec } = useLanguage();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [selectedDevices, setSelectedDevices] = useState<number>(1);
  const curr = CURRENCIES[currency];

  const localizedCategories = TELEVISION_CATEGORIES.map((cat, idx) => {
    const isVod = idx === TELEVISION_CATEGORIES.length - 1;
    const rawCount = cat.count.split(' ')[0];
    return {
      name: g.home.categoryNames[idx] || cat.name,
      count: `${rawCount} ${isVod ? g.home.moviesSeriesWord : g.home.channelsWord}`,
    };
  });

  const formatPrice = (gbp: number) => {
    const converted = gbp * curr.rate;
    return `${curr.symbol}${converted.toFixed(2)}`;
  };

  const heroWhatsAppUrl = buildWhatsAppLink({
    source: 'Home Hero — Direct Support',
    message:
      'Hello Royal British IPTV UK! I would like to subscribe or request a free 6-hour trial.',
  });

  return (
    <div className="bg-[#242424] text-white">
      {/* =====================================================================
          HERO SECTION (Royal British IPTV Brand Architecture)
      ===================================================================== */}
      <section className="relative overflow-hidden -mt-20 pt-28 pb-16 sm:pt-32 sm:pb-20">
        {/* Background Stadium Image with 75% Charcoal Dark Scrim */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage: `url('${withBasePath('/assets/images/hero_premier_league_1792306503169.jpg')}')`,
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#171717]/90 via-[#242424]/82 to-[#242424]"
          aria-hidden="true"
        />
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[320px] rounded-full bg-[#d30707]/15 blur-[110px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Crest Eyebrow */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1a1a1a]/90 border border-[#d30707]/35 text-xs sm:text-sm font-semibold text-white/95 mb-6 shadow-lg">
            <img
              src={withBasePath('/assets/aistudio/FavIcon_11d6a9b1.png')}
              alt="Royal British IPTV crest"
              className="w-5 h-5 object-contain"
            />
            <span>{g.home.eyebrow}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.18] max-w-5xl mx-auto text-balance">
            {g.home.h1Part1}{' '}
            <span className="bg-gradient-to-r from-[#ff4d4d] via-[#d30707] to-[#ff2a2a] bg-clip-text text-transparent">
              {g.home.h1Highlight}
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#c8c8c8] max-w-2xl mx-auto leading-relaxed">
            {g.home.heroDesc}
          </p>

          {/* Hero Primary & Secondary Pill CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => smoothScrollToId('pricing-section', 96, 950)}
              className="rb-pill-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-white transition-transform active:scale-95"
            >
              <span>{g.home.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenTrialModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-white/8 hover:bg-white/15 border border-white/25 transition-colors"
            >
              <Play className="w-4 h-4 text-[#ff4a4a] fill-[#ff4a4a]" />
              <span>{g.home.ctaTrial}</span>
            </button>
          </div>

          {/* Key Metric Strip (3 Focused Catalog Highlights) */}
          <div
            data-testid="hero-metric-strip"
            className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-3.5 max-w-2xl mx-auto"
          >
            {[
              { value: CATALOG_STATS.formatted.liveChannels, label: g.home.statLiveChannels },
              { value: CATALOG_STATS.formatted.countries, label: g.home.statCountries },
              { value: CATALOG_STATS.formatted.moviesAndSeries, label: g.home.statMoviesSeries },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-[#1a1a1a]/90 border border-white/10 px-2.5 py-3 sm:px-5 sm:py-4 backdrop-blur-sm"
              >
                <p className="text-lg sm:text-3xl font-extrabold text-white tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-xs text-[#b0b0b0] mt-1 font-medium leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Opposing Dual Device Compatibility Marquee */}
        <div className="relative mt-14 space-y-3 marquee-group overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#242424] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#242424] to-transparent z-10" />

          <div className="animate-marquee-left gap-3">
            {[...DEVICE_MARQUEE_TOP, ...DEVICE_MARQUEE_TOP].map((item, idx) => (
              <div
                key={`dev-top-${idx}`}
                className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#1a1a1a] border border-white/10 shrink-0"
              >
                <Monitor className="w-4 h-4 text-[#d30707]" />
                <span className="text-sm font-semibold text-white whitespace-nowrap">
                  {ec.homeMarquee.deviceNames[item.name] || item.name}
                </span>
                <span className="text-[11px] font-medium text-[#b0b0b0] bg-white/5 px-2 py-0.5 rounded-full">
                  {ec.homeMarquee.deviceTags[item.tag] || item.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right gap-3">
            {[...DEVICE_MARQUEE_BOTTOM, ...DEVICE_MARQUEE_BOTTOM].map((item, idx) => (
              <div
                key={`dev-bot-${idx}`}
                className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#1a1a1a] border border-[#d30707]/20 shrink-0"
              >
                <Smartphone className="w-4 h-4 text-[#ff4a4a]" />
                <span className="text-sm font-semibold text-white whitespace-nowrap">
                  {ec.homeMarquee.deviceNames[item.name] || item.name}
                </span>
                <span className="text-[11px] font-medium text-[#b0b0b0] bg-white/5 px-2 py-0.5 rounded-full">
                  {ec.homeMarquee.deviceTags[item.tag] || item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          WHY ROYAL BRITISH IPTV UK? (4-Card Core Features)
      ===================================================================== */}
      <section id="features" className="py-18 bg-[#1a1a1a] border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff4a4a]">
              {g.home.whyKicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {g.home.whyTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#b0b0b0] mt-3">
              {g.home.whySub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[Zap, Tv, Globe, Headphones].map((Icon, idx) => {
              const feature = g.home.whyCards[idx];
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl bg-[#242424] border border-white/10 hover:border-[#d30707]/45 p-6 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl rb-crimson-gradient flex items-center justify-center text-white mb-4 shadow-lg shadow-[#d30707]/25">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#b0b0b0] leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CRIMSON SECTION DIVIDER BANNER 1
      ===================================================================== */}
      <section className="rb-crimson-gradient py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {g.home.banner1Title}
            </h2>
            <p className="text-white/85 text-sm sm:text-base mt-2">
              {g.home.banner1Sub}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => smoothScrollToId('pricing-section', 96, 900)}
              className="px-7 py-3.5 rounded-full bg-white text-[#7b0404] hover:bg-neutral-100 text-sm font-extrabold shadow-lg transition-colors"
            >
              {g.home.banner1BtnPlans}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('channels')}
              className="px-6 py-3.5 rounded-full bg-black/25 hover:bg-black/40 border border-white/30 text-white text-sm font-bold transition-colors"
            >
              {g.home.banner1BtnChannels}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PREMIUM FEATURES 6-CARD DETAIL GRID + LIVE SPORTS MARQUEE
      ===================================================================== */}
      <section id="sports" className="py-20 bg-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff4a4a]">
              {g.home.suiteKicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {g.home.suiteTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {[Trophy, Film, Clock, Wifi, Laptop, ShieldCheck].map((Icon, idx) => {
              const item = g.home.suiteCards[idx];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#1a1a1a] border border-white/8 hover:border-[#d30707]/40 p-6 transition-colors"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#d30707]/15 border border-[#d30707]/35 text-[#ff4a4a] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-sm text-[#b0b0b0] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sports & Competitions Dual Marquee */}
        <div className="relative space-y-3 marquee-group overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#242424] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#242424] to-transparent z-10" />

          <div className="animate-marquee-left gap-4">
            {[...SPORTS_MARQUEE_TOP, ...SPORTS_MARQUEE_TOP].map((sport, idx) => (
              <div
                key={`sport-top-${idx}`}
                className="w-64 sm:w-72 rounded-2xl bg-[#1a1a1a] border border-white/10 px-5 py-4 shrink-0 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl rb-crimson-gradient flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{sport.title}</p>
                  <p className="text-xs text-[#b0b0b0] truncate">
                    {ec.homeMarquee.sportsSubtitles[sport.subtitle] || sport.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="animate-marquee-right gap-4">
            {[...SPORTS_MARQUEE_BOTTOM, ...SPORTS_MARQUEE_BOTTOM].map((sport, idx) => (
              <div
                key={`sport-bot-${idx}`}
                className="w-64 sm:w-72 rounded-2xl bg-[#1a1a1a] border border-[#d30707]/25 px-5 py-4 shrink-0 flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#242424] border border-[#d30707]/40 flex items-center justify-center shrink-0">
                  <Radio className="w-5 h-5 text-[#ff4a4a]" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{sport.title}</p>
                  <p className="text-xs text-[#b0b0b0] truncate">
                    {ec.homeMarquee.sportsSubtitles[sport.subtitle] || sport.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated English Premier League IPTV Guides (Internal SEO Link Equity) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href={withBasePath('/iptv-subscription-12-months-english-premier-league')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('epl-12m');
              }}
              className="group rounded-2xl bg-[#1a1a1a] hover:bg-[#211717] border border-white/10 hover:border-[#d30707]/45 p-5 flex items-center justify-between gap-4 transition-all"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff5a5a]">
                  Full Season 4K Pass · £60/Year
                </p>
                <h3 className="text-base font-extrabold text-white mt-1 group-hover:text-[#ff6b6b] transition-colors">
                  IPTV Subscription 12 Months English Premier League
                </h3>
                <p className="text-xs text-[#b0b0b0] mt-1">
                  All 380 EPL fixtures, Saturday 3pm international English feeds, Sky Sports UHD &amp; TNT Sports.
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-[#d30707] text-[#ff4a4a] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href={withBasePath('/subscription-epl-iptv')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('epl-sub');
              }}
              className="group rounded-2xl bg-[#1a1a1a] hover:bg-[#211717] border border-white/10 hover:border-[#d30707]/45 p-5 flex items-center justify-between gap-4 transition-all"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff5a5a]">
                  6, 12 &amp; 24 Month EPL Plans
                </p>
                <h3 className="text-base font-extrabold text-white mt-1 group-hover:text-[#ff6b6b] transition-colors">
                  Subscription EPL IPTV UK — Live Matchday Hub
                </h3>
                <p className="text-xs text-[#b0b0b0] mt-1">
                  Compare flexible English Premier League IPTV plans with instant WhatsApp activation &amp; 6h trial.
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-[#d30707] text-[#ff4a4a] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PRICING SECTION ("Choose Your Royal Plan" — 6M £40 / 12M £60 / 24M £100)
      ===================================================================== */}
      <section
        id="pricing-section"
        className="py-20 bg-[#1a1a1a] border-y border-[#d30707]/20 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d30707]/15 border border-[#d30707]/35 text-[#ff6b6b] text-xs font-bold uppercase tracking-wider mb-3">
              <Crown className="w-3.5 h-3.5" />
              <span>{g.home.pricingKicker}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              {g.home.pricingTitleStart}{' '}
              <span className="text-[#d30707]">{g.home.pricingTitleHighlight}</span>
            </h2>
            <p className="text-sm sm:text-base text-[#b0b0b0] mt-3">
              {g.home.pricingSub}
            </p>
          </div>

          {/* Interactive Multi-Device Selector (1 to 4 Devices Max · 20% Off Every Extra Device) */}
          <div
            data-testid="pricing-device-selector"
            className="max-w-3xl mx-auto mb-12 rounded-2xl bg-[#242424] border border-[#d30707]/35 p-5 sm:p-6 shadow-xl"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Layers className="w-4 h-4 text-[#ff4a4a]" />
                  <span>{g.home.bundleKicker}</span>
                </div>
                <h3 className="text-lg font-extrabold text-white mt-1">
                  {g.home.bundleTitle}{' '}
                  <span className="text-emerald-400">{g.home.bundleDiscountBadge}</span>
                </h3>
                <p className="text-xs text-[#b0b0b0] mt-1">
                  {selectedDevices === 1
                    ? g.home.bundleHintSingle
                    : `${g.home.bundleHintMultiPrefix} ${selectedDevices - 1} ${
                        selectedDevices - 1 === 1
                          ? g.home.bundleHintMultiSuffixSingle
                          : g.home.bundleHintMultiSuffixPlural
                      }`}
                </p>
              </div>

              {/* Stepper + Quick-Pick Buttons */}
              <div className="flex items-center justify-center w-full md:w-auto shrink-0">
                <div className="inline-flex items-center justify-between sm:justify-center gap-1 sm:gap-1.5 w-full sm:w-auto max-w-full bg-[#161616] border border-white/12 rounded-full p-1">
                  <button
                    type="button"
                    onClick={() => setSelectedDevices((prev) => clampDeviceCount(prev - 1))}
                    disabled={selectedDevices <= MIN_DEVICES}
                    aria-label="Decrease devices"
                    data-testid="pricing-devices-minus"
                    className="w-8 h-8 rounded-full bg-[#242424] hover:bg-[#d30707] disabled:opacity-35 disabled:hover:bg-[#242424] text-white flex items-center justify-center transition-colors shrink-0"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  {[1, 2, 3, 4].map((count) => {
                    const isActive = selectedDevices === count;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setSelectedDevices(count)}
                        aria-pressed={isActive}
                        aria-label={`${count} ${count === 1 ? g.home.deviceSingular : g.home.devicePlural}`}
                        data-testid={`pricing-devices-btn-${count}`}
                        className={`flex-1 sm:flex-initial px-2 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold transition-all whitespace-nowrap ${
                          isActive
                            ? 'rb-crimson-gradient text-white shadow-md'
                            : 'text-[#c8c8c8] hover:text-white hover:bg-white/8'
                        }`}
                      >
                        <span>{count}</span>
                        <span className="sm:hidden">
                          {' '}
                          {count === 1 ? g.home.devShortSingular : g.home.devShortPlural}
                        </span>
                        <span className="hidden sm:inline">
                          {' '}
                          {count === 1 ? g.home.deviceSingular : g.home.devicePlural}
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setSelectedDevices((prev) => clampDeviceCount(prev + 1))}
                    disabled={selectedDevices >= MAX_DEVICES}
                    aria-label="Increase devices"
                    data-testid="pricing-devices-plus"
                    className="w-8 h-8 rounded-full bg-[#242424] hover:bg-[#d30707] disabled:opacity-35 disabled:hover:bg-[#242424] text-white flex items-center justify-center transition-colors shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {PLANS.map((plan) => {
              const isHighlighted = Boolean(plan.isPopular);
              const planLoc =
                g.home.planDurations[resolvePlanDurationKey(plan.id, plan.durationMonths)];
              const displayDuration = planLoc?.duration || plan.duration;
              const displaySubtitle = planLoc?.subtitle || plan.subtitle;
              const displayBadge = planLoc?.badge || plan.badge;
              const displayPeriod = planLoc?.periodLabel || plan.periodLabel;
              const breakdown = calculateMultiDevicePricing(
                plan.priceGBP,
                selectedDevices,
                plan.durationMonths
              );
              return (
                <div
                  key={plan.id}
                  data-testid={`pricing-card-${plan.id}`}
                  className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-gradient-to-b from-[#2c1515] via-[#211818] to-[#1d1d1d] border-2 border-[#d30707] shadow-[0_20px_50px_rgba(211,7,7,0.22)] lg:-translate-y-2'
                      : 'bg-[#242424] border border-white/10 hover:border-[#d30707]/45'
                  }`}
                >
                  {displayBadge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-lg whitespace-nowrap ${
                          isHighlighted
                            ? 'rb-crimson-gradient text-white'
                            : 'bg-[#171717] text-[#ff6b6b] border border-[#d30707]/40'
                        }`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{displayBadge}</span>
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="text-center pb-6 border-b border-white/10">
                      <h3 className="text-2xl font-extrabold text-white">{displayDuration}</h3>
                      {displaySubtitle && (
                        <p className="text-xs text-[#b0b0b0] mt-1.5 min-h-[32px]">
                          {displaySubtitle}
                        </p>
                      )}

                      {selectedDevices > 1 ? (
                        <div className="mt-4 flex items-center justify-center gap-2 text-xs">
                          <span className="text-[#888888] line-through tabular-nums">
                            {formatPrice(breakdown.regularTotalGBP)}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold tabular-nums">
                            {g.home.savePrefix} {formatPrice(breakdown.savingsGBP)}{' '}
                            {g.home.offExtraTag}
                          </span>
                        </div>
                      ) : (
                        plan.originalPriceLabel &&
                        currency === 'GBP' && (
                          <p className="text-xs text-[#888888] line-through mt-4">
                            {plan.originalPriceLabel}
                          </p>
                        )
                      )}

                      <div className="mt-1 flex items-baseline justify-center gap-1.5">
                        <span
                          data-testid={`pricing-total-${plan.id}`}
                          className="text-4xl sm:text-5xl font-extrabold text-white tabular-nums"
                        >
                          {formatPrice(breakdown.finalTotalGBP)}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-[#ff6b6b] uppercase tracking-wider mt-1.5">
                        {displayPeriod} · {formatPrice(breakdown.monthlyEquivalentGBP)}
                        {g.home.moEq}
                      </p>
                      <p className="text-xs text-[#d4d4d4] mt-3 px-3 py-1.5 rounded-full bg-black/35 border border-white/10 inline-block">
                        {selectedDevices === 1
                          ? g.home.activeDeviceSingle
                          : `${selectedDevices} ${g.home.activeDevicesMulti} · ${selectedDevices - 1} ${g.home.offExtraTag}`}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat, featIdx) => {
                        const durationKey = resolvePlanDurationKey(plan.id, plan.durationMonths);
                        const localizedFeatText =
                          ec.planFeatures[durationKey]?.[featIdx] || feat.text;
                        return (
                          <li key={`${plan.id}-feat-${featIdx}`} className="flex items-start gap-2.5 text-sm">
                            <span className="mt-0.5 w-5 h-5 rounded-full bg-[#d30707]/20 border border-[#d30707]/45 flex items-center justify-center shrink-0">
                              <Check className="w-3 h-3 text-[#ff5a5a]" />
                            </span>
                            <span
                              className={
                                feat.isHighlighted ? 'text-white font-semibold' : 'text-[#c8c8c8]'
                              }
                            >
                              {localizedFeatText}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan, selectedDevices)}
                      data-testid={`order-plan-btn-${plan.id}`}
                      className={`w-full py-3.5 px-4 rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all active:scale-95 ${
                        isHighlighted
                          ? 'bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)]'
                          : 'bg-[#25D366]/15 hover:bg-[#25D366] text-emerald-300 hover:text-white border border-[#25D366]/45'
                      }`}
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {displayDuration} ({selectedDevices}{' '}
                        {selectedDevices === 1 ? g.home.deviceSingular : g.home.devicePlural}) ·{' '}
                        {g.home.orderOnWhatsapp}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Free 6-Hour Trial Strip */}
          <div className="mt-10 rounded-2xl bg-[#242424] border border-white/10 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-center md:text-left">
              <img
                src={withBasePath('/assets/aistudio/App_Icon_5c137d99.png')}
                alt="Royal British IPTV App Icon"
                className="w-12 h-12 rounded-xl object-contain shrink-0 hidden sm:block"
              />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  {g.home.trialStripTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#b0b0b0] mt-0.5">
                  {g.home.trialStripSub}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenTrialModal}
              className="px-6 py-3 rounded-full bg-[#d30707] hover:bg-[#ff1b1b] text-white text-sm font-bold shrink-0 transition-colors"
            >
              {g.home.trialStripBtn}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          TELEVISION CATEGORIES SHOWCASE
      ===================================================================== */}
      <section id="channels" className="py-20 bg-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ff4a4a]">
                {g.home.categoriesKicker}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {g.home.categoriesTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#b0b0b0] leading-relaxed">
                {g.home.categoriesSub}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('channels')}
                  className="rb-pill-cta inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white"
                >
                  <span>{g.home.categoriesBtnExplore}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('devices')}
                  className="px-5 py-3 rounded-full bg-[#1a1a1a] hover:bg-[#2f2f2f] border border-white/12 text-sm font-semibold text-white transition-colors"
                >
                  {g.home.categoriesBtnDevices}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {localizedCategories.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => onNavigate('channels')}
                  className="text-left rounded-2xl bg-[#1a1a1a] hover:bg-[#211717] border border-white/8 hover:border-[#d30707]/45 px-5 py-4 flex items-center justify-between gap-3 transition-all"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">{cat.name}</p>
                    <p className="text-xs text-[#999999] mt-0.5">{cat.count}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#ff4a4a] shrink-0">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          HOW ROYAL IPTV WORKS (3 Numbered Steps + 24/7 Support Strip)
      ===================================================================== */}
      <section className="py-20 bg-[#1a1a1a] border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff4a4a]">
              {g.home.stepsKicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {g.home.stepsTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#b0b0b0] mt-3">
              {g.home.stepsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {g.home.steps.map((item, idx) => (
              <div
                key={`step-${idx}`}
                className="rounded-2xl bg-[#242424] border border-white/10 p-7 relative overflow-hidden"
              >
                <span className="text-5xl font-black text-[#d30707]/25 tracking-tighter block mb-3">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#b0b0b0] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* 24/7 Direct Support Contact Bar */}
          <div className="mt-10 rounded-2xl bg-[#242424] border border-[#d30707]/25 px-6 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 text-sm">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#25D366] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#25D366]" />
                <span dir="ltr">{CONTACT_INFO.whatsappDisplay}</span>
              </a>
              <span className="text-xs text-[#b0b0b0]">{ec.contactExtra.whatsappOnlyNote}</span>
            </div>
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{g.home.chatWhatsappNow}</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CUSTOMER REVIEWS SECTION (Real TV Photos + Name + City + Place Review)
      ===================================================================== */}
      <ReviewsSection />

      {/* =====================================================================
          CRIMSON SECTION DIVIDER BANNER 2
      ===================================================================== */}
      <section className="rb-crimson-gradient py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {g.home.banner2Title}
          </h2>
          <p className="text-white/90 text-sm sm:text-base max-w-2xl mx-auto">
            {g.home.banner2Sub}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => smoothScrollToId('pricing-section', 96, 900)}
              className="px-8 py-3.5 rounded-full bg-white text-[#7b0404] hover:bg-neutral-100 text-sm font-extrabold shadow-lg transition-colors"
            >
              {g.home.banner2BtnFrom} {formatPrice(40)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('guide')}
              className="px-6 py-3.5 rounded-full bg-black/25 hover:bg-black/40 border border-white/30 text-white text-sm font-bold transition-colors"
            >
              {g.home.banner2BtnGuide}
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FAQ ACCORDION (2-Column Grid matching Royal British IPTV HTML)
      ===================================================================== */}
      <section id="faq-section" className="py-20 bg-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff4a4a]">
              {g.home.faqKicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              {g.home.faqTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {g.home.faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#1a1a1a] border-[#d30707]/50'
                      : 'bg-[#1a1a1a]/80 border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
                  >
                    <span className="text-sm sm:text-base font-bold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#ff4a4a] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-[#c8c8c8] leading-relaxed border-t border-white/8 pt-3.5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
