import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Crown,
  Layers,
  Minus,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  Trophy,
  Tv,
  Wifi,
  Zap,
} from 'lucide-react';
import { CURRENCIES, CurrencyCode, Plan, PLANS } from '../data/pricing';
import { CATALOG_STATS } from '../data/catalogStats';
import { WhatsAppIcon } from '../components/BrandIcons';
import { buildWhatsAppLink } from '../utils/whatsapp';
import {
  calculateMultiDevicePricing,
  clampDeviceCount,
  MAX_DEVICES,
  MIN_DEVICES,
} from '../utils/multiDevicePricing';
import { withBasePath } from '../utils/siteBase';
import { NavView } from '../components/Navbar';
import { EPL_12M_FAQS, EPL_SUB_FAQS } from '../data/eplFaqs';
import { useLanguage } from '../i18n/LanguageContext';

export { EPL_12M_FAQS, EPL_SUB_FAQS };
export type EplLandingVariant = 'epl-12m' | 'epl-sub';

interface EplSeoLandingViewProps {
  variant: EplLandingVariant;
  currency: CurrencyCode;
  onSelectPlan: (plan: Plan, devices?: number) => void;
  onOpenTrialModal: () => void;
  onNavigate: (view: NavView) => void;
  onNavigatePath: (internalPath: string) => void;
}

const ARCH_ICONS = [Zap, Wifi, Tv, ShieldCheck];

export const EplSeoLandingView: React.FC<EplSeoLandingViewProps> = ({
  variant,
  currency,
  onSelectPlan,
  onOpenTrialModal,
  onNavigate,
  onNavigatePath,
}) => {
  const { lp, g, ec, langPath } = useLanguage();
  const epl = lp.epl;

  const [selectedDevices, setSelectedDevices] = useState<number>(1);
  const isAnnualFocused = variant === 'epl-12m';
  const faqs = isAnnualFocused ? epl.faqs12m : epl.faqsSub;
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);
  const curr = CURRENCIES[currency];

  useEffect(() => {
    setOpenFaqId(faqs[0]?.id ?? null);
  }, [variant, faqs]);

  const formatPrice = (gbp: number) => `${curr.symbol}${(gbp * curr.rate).toFixed(2)}`;
  const annualPlan = PLANS.find((p) => p.id === 'royal-12m') || PLANS[1];
  const annualBreakdown = calculateMultiDevicePricing(
    annualPlan.priceGBP,
    selectedDevices,
    annualPlan.durationMonths
  );

  const directWhatsAppUrl = buildWhatsAppLink({
    source: isAnnualFocused
      ? 'SEO Page — IPTV Subscription 12 Months English Premier League'
      : 'SEO Page — Subscription EPL IPTV',
    message: isAnnualFocused
      ? `Hello Royal British IPTV UK! I would like to order the IPTV Subscription 12 Months English Premier League plan (${selectedDevices} device${selectedDevices > 1 ? 's' : ''}).`
      : `Hello Royal British IPTV UK! I would like a Subscription EPL IPTV plan or a Free 6-Hour Premier League Trial (${selectedDevices} device${selectedDevices > 1 ? 's' : ''}).`,
  });

  return (
    <div className="bg-[#242424] text-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden -mt-20 pt-28 pb-16 sm:pt-32 sm:pb-20 border-b border-white/8">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('${withBasePath('/assets/images/hero_premier_league_1792306503169.jpg')}')`,
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#171717]/92 via-[#242424]/86 to-[#242424]"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1a1a1a]/90 border border-[#d30707]/40 text-xs sm:text-sm font-semibold text-white/95 mb-5 shadow-lg">
            <Trophy className="w-4 h-4 text-[#ff4a4a]" />
            <span>{isAnnualFocused ? epl.badge12m : epl.badgeSub}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.12] max-w-4xl mx-auto">
            {isAnnualFocused ? (
              <>
                {epl.h1Start12m}{' '}
                <span className="bg-gradient-to-r from-[#ff4d4d] via-[#d30707] to-[#ff2a2a] bg-clip-text text-transparent">
                  {epl.h1Highlight12m}
                </span>
              </>
            ) : (
              <>
                {epl.h1StartSub}{' '}
                <span className="bg-gradient-to-r from-[#ff4d4d] via-[#d30707] to-[#ff2a2a] bg-clip-text text-transparent">
                  {epl.h1HighlightSub}
                </span>
              </>
            )}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#c8c8c8] max-w-3xl mx-auto leading-relaxed">
            {isAnnualFocused ? epl.desc12m : epl.descSub}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onSelectPlan(annualPlan, selectedDevices)}
              className="rb-pill-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-white transition-transform active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>
                {isAnnualFocused
                  ? `${epl.ctaOrder12mPrefix} (${formatPrice(annualBreakdown.finalTotalGBP)})`
                  : epl.ctaOrderSub}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenTrialModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-white/8 hover:bg-white/15 border border-white/25 transition-colors"
            >
              <Play className="w-4 h-4 text-[#ff4a4a] fill-[#ff4a4a]" />
              <span>{epl.ctaTrial}</span>
            </button>
          </div>

          <div className="mt-9 grid grid-cols-3 gap-3 max-w-2xl mx-auto">
            {[
              { value: '380 / 380', label: epl.stat1Label },
              { value: CATALOG_STATS.formatted.sports, label: epl.stat2Label },
              { value: '4K 60fps', label: epl.stat3Label },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[#1a1a1a]/90 border border-white/10 px-3 py-3.5 sm:px-5 sm:py-4"
              >
                <p className="text-lg sm:text-2xl font-extrabold text-white tabular-nums">
                  {item.value}
                </p>
                <p className="text-[11px] sm:text-xs text-[#b0b0b0] mt-1 font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MULTI-DEVICE PRICING SECTION */}
      <section className="py-16 sm:py-20 bg-[#1a1a1a] border-b border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d30707]/15 border border-[#d30707]/35 text-[#ff6b6b] text-xs font-bold uppercase tracking-wider mb-3">
              <Crown className="w-3.5 h-3.5" />
              <span>{epl.pricingKicker}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {isAnnualFocused ? epl.pricingTitle12m : epl.pricingTitleSub}
            </h2>
            <p className="text-sm sm:text-base text-[#b0b0b0] mt-3">{epl.pricingSub}</p>
          </div>

          {/* Device Selector */}
          <div className="max-w-3xl mx-auto mb-10 rounded-2xl bg-[#242424] border border-[#d30707]/35 p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Layers className="w-4 h-4 text-[#ff4a4a]" />
                  <span>{epl.bundleKicker}</span>
                </div>
                <p className="text-sm font-bold text-white mt-1">
                  {epl.bundleTitle}{' '}
                  <span className="text-emerald-400">{epl.bundleDiscount}</span>
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 bg-[#161616] border border-white/12 rounded-full p-1 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setSelectedDevices((p) => clampDeviceCount(p - 1))}
                  disabled={selectedDevices <= MIN_DEVICES}
                  aria-label="Decrease devices"
                  className="w-8 h-8 rounded-full bg-[#242424] hover:bg-[#d30707] disabled:opacity-35 text-white flex items-center justify-center"
                >
                  <Minus className="w-4 h-4" />
                </button>
                {[1, 2, 3, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setSelectedDevices(count)}
                    className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                      selectedDevices === count
                        ? 'rb-crimson-gradient text-white'
                        : 'text-[#c8c8c8] hover:text-white hover:bg-white/8'
                    }`}
                  >
                    {count} {count === 1 ? g.home.deviceSingular : g.home.devicePlural}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSelectedDevices((p) => clampDeviceCount(p + 1))}
                  disabled={selectedDevices >= MAX_DEVICES}
                  aria-label="Increase devices"
                  className="w-8 h-8 rounded-full bg-[#242424] hover:bg-[#d30707] disabled:opacity-35 text-white flex items-center justify-center"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {PLANS.map((plan) => {
              const isHighlighted = plan.id === 'royal-12m';
              const planKey =
                plan.durationMonths === 6
                  ? '6-months'
                  : plan.durationMonths === 12
                  ? '12-months'
                  : '24-months';
              const locMeta = g.home.planDurations[planKey];
              const locFeatures = ec.planFeatures[planKey] || plan.features.map((f) => f.text);
              const breakdown = calculateMultiDevicePricing(
                plan.priceGBP,
                selectedDevices,
                plan.durationMonths
              );
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl p-7 flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-gradient-to-b from-[#2c1515] via-[#211818] to-[#1d1d1d] border-2 border-[#d30707] shadow-[0_20px_50px_rgba(211,7,7,0.22)] lg:-translate-y-2'
                      : 'bg-[#242424] border border-white/10'
                  }`}
                >
                  {isHighlighted && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider rb-crimson-gradient text-white shadow-lg whitespace-nowrap">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{epl.choiceBadge}</span>
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="text-center pb-5 border-b border-white/10">
                      <h3 className="text-2xl font-extrabold text-white">
                        {locMeta?.duration || plan.duration}
                      </h3>
                      <p className="text-xs text-[#b0b0b0] mt-1">
                        {locMeta?.subtitle || plan.subtitle}
                      </p>
                      <div className="mt-3 text-4xl sm:text-5xl font-extrabold text-white tabular-nums">
                        {formatPrice(breakdown.finalTotalGBP)}
                      </div>
                      <p className="text-xs font-semibold text-[#ff6b6b] uppercase tracking-wider mt-1.5">
                        {locMeta?.periodLabel || plan.periodLabel} ·{' '}
                        {formatPrice(breakdown.monthlyEquivalentGBP)}
                        {g.home.moEq}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {locFeatures.slice(0, 6).map((featText, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#d30707]/20 border border-[#d30707]/45 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-[#ff5a5a]" />
                          </span>
                          <span
                            className={
                              plan.features[idx]?.isHighlighted
                                ? 'text-white font-semibold'
                                : 'text-[#c8c8c8]'
                            }
                          >
                            {featText}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan, selectedDevices)}
                      className={`w-full py-3.5 px-4 rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-all ${
                        isHighlighted
                          ? 'bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)]'
                          : 'bg-[#25D366]/15 hover:bg-[#25D366] text-emerald-300 hover:text-white border border-[#25D366]/45'
                      }`}
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>
                        {epl.orderBtnPrefix} {locMeta?.duration || plan.duration} ({selectedDevices}{' '}
                        {selectedDevices === 1
                          ? g.home.devShortSingular
                          : g.home.devShortPlural}
                        )
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGLISH PREMIER LEAGUE BROADCASTER & ANTI-FREEZE ARCHITECTURE */}
      <section className="py-16 sm:py-20 bg-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ff4a4a]">
                {isAnnualFocused ? epl.archKicker12m : epl.archKickerSub}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {isAnnualFocused ? epl.archTitle12m : epl.archTitleSub}
              </h2>
              <p className="text-sm sm:text-base text-[#b0b0b0] leading-relaxed">
                {isAnnualFocused ? epl.archDesc12m : epl.archDescSub}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {epl.archFeatures.map((feat, idx) => {
                  const Icon = ARCH_ICONS[idx % ARCH_ICONS.length];
                  return (
                    <div
                      key={feat.title}
                      className="rounded-xl bg-[#1a1a1a] border border-white/8 p-4 space-y-1.5"
                    >
                      <Icon className="w-4 h-4 text-[#ff4a4a]" />
                      <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                      <p className="text-xs text-[#b0b0b0]">{feat.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {epl.bouquets.map((bouquet) => (
                <div
                  key={bouquet.name}
                  className="rounded-2xl bg-[#1a1a1a] border border-white/10 hover:border-[#d30707]/45 p-5 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-8 h-8 rounded-lg rb-crimson-gradient flex items-center justify-center shrink-0">
                      <Trophy className="w-4 h-4 text-white" />
                    </span>
                    <h3 className="text-sm font-bold text-white">{bouquet.name}</h3>
                  </div>
                  <p className="text-xs text-[#b0b0b0] leading-relaxed">{bouquet.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Internal SEO Cross-Links */}
          <div className="rounded-2xl bg-[#1a1a1a] border border-[#d30707]/30 p-6 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center lg:text-start">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a]">
                {epl.crossKicker}
              </p>
              <p className="text-sm text-[#d4d4d4]">{epl.crossDesc}</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              {isAnnualFocused ? (
                <a
                  href={langPath('/subscription-epl-iptv')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/subscription-epl-iptv');
                  }}
                  className="px-4 py-2.5 rounded-full bg-[#242424] hover:bg-[#d30707] border border-white/15 text-xs font-bold text-white transition-colors"
                >
                  {epl.crossBtnSub}
                </a>
              ) : (
                <a
                  href={langPath('/iptv-subscription-12-months-english-premier-league')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/iptv-subscription-12-months-english-premier-league');
                  }}
                  className="px-4 py-2.5 rounded-full bg-[#242424] hover:bg-[#d30707] border border-white/15 text-xs font-bold text-white transition-colors"
                >
                  {epl.crossBtn12m}
                </a>
              )}
              <button
                type="button"
                onClick={() => onNavigate('channels')}
                className="px-4 py-2.5 rounded-full bg-[#242424] hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-colors"
              >
                {epl.crossBtnChannels}
              </button>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-xs font-bold text-white"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>{epl.crossBtnWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EPL FAQ SECTION */}
      <section className="py-16 bg-[#1a1a1a] border-t border-white/8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff4a4a]">
              {epl.faqKicker}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              {isAnnualFocused ? epl.faqTitle12m : epl.faqTitleSub}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? 'bg-[#242424] border-[#d30707]/50' : 'bg-[#242424]/70 border-white/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-start flex items-center justify-between gap-4"
                  >
                    <span className="text-sm sm:text-base font-bold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#ff4a4a] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-white/8 text-sm text-[#c8c8c8] leading-relaxed">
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
