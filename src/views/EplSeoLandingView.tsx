import React, { useState } from 'react';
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
import { CONTACT_INFO, CURRENCIES, CurrencyCode, Plan, PLANS } from '../data/pricing';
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

const EPL_BROADCASTER_BOUQUETS = [
  { name: 'Sky Sports Main Event 4K UHD', detail: '50fps / 60fps HDR Premier League Headline Matches' },
  { name: 'Sky Sports Premier League FHD', detail: 'Dedicated 24/7 EPL Live Games, Analysis & Highlights' },
  { name: 'TNT Sports Ultimate 4K', detail: 'Saturday 12:30pm Kick-Offs & Midweek EPL Rounds' },
  { name: 'International 3PM English Feeds', detail: 'Peacock, Optus Sport, Hub Premier & SuperSport EPL' },
  { name: 'Club TV & Matchday Channels', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal & Spurs Coverage' },
  { name: 'Cup & European Football 4K', detail: 'FA Cup, Carabao Cup, UEFA Champions League & Europa' },
];

export const EplSeoLandingView: React.FC<EplSeoLandingViewProps> = ({
  variant,
  currency,
  onSelectPlan,
  onOpenTrialModal,
  onNavigate,
  onNavigatePath,
}) => {
  const [selectedDevices, setSelectedDevices] = useState<number>(1);
  const faqs = variant === 'epl-12m' ? EPL_12M_FAQS : EPL_SUB_FAQS;
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);
  const curr = CURRENCIES[currency];

  const formatPrice = (gbp: number) => `${curr.symbol}${(gbp * curr.rate).toFixed(2)}`;
  const annualPlan = PLANS.find((p) => p.id === 'royal-12m') || PLANS[1];
  const annualBreakdown = calculateMultiDevicePricing(
    annualPlan.priceGBP,
    selectedDevices,
    annualPlan.durationMonths
  );

  const isAnnualFocused = variant === 'epl-12m';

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
            <span>
              {isAnnualFocused
                ? 'United Kingdom IPTV & British IPTV Subscription Plans · 380 Live EPL Fixtures'
                : 'United Kingdom IPTV & British IPTV Subscription Plans · 4K 60fps Premier League'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.12] max-w-4xl mx-auto">
            {isAnnualFocused ? (
              <>
                IPTV Subscription 12 Months{' '}
                <span className="bg-gradient-to-r from-[#ff4d4d] via-[#d30707] to-[#ff2a2a] bg-clip-text text-transparent">
                  English Premier League
                </span>
              </>
            ) : (
              <>
                Subscription EPL IPTV —{' '}
                <span className="bg-gradient-to-r from-[#ff4d4d] via-[#d30707] to-[#ff2a2a] bg-clip-text text-transparent">
                  4K English Premier League UK
                </span>
              </>
            )}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#c8c8c8] max-w-3xl mx-auto leading-relaxed">
            {isAnnualFocused
              ? 'Lock in our flagship 12-month English Premier League IPTV subscription (£60/year) as part of our United Kingdom IPTV & British IPTV Subscription Plans. Stream all 380 live EPL matches, Saturday 3pm English feeds, Sky Sports 4K UHD, TNT Sports Ultimate, 30,235 live channels, and 15,739 movies & series with instant WhatsApp activation.'
              : 'Get an anti-freeze Subscription EPL IPTV pass engineered for British football supporters. Compare our 6-month, 12-month, and 24-month United Kingdom IPTV & British IPTV Subscription Plans with true 4K 60fps Premier League feeds, Saturday 3pm coverage, multi-device 20% discounts, and 24/7 UK WhatsApp support.'}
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
                  ? `Order 12-Month EPL Plan (${formatPrice(annualBreakdown.finalTotalGBP)})`
                  : 'Order Subscription EPL IPTV on WhatsApp'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenTrialModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-white/8 hover:bg-white/15 border border-white/25 transition-colors"
            >
              <Play className="w-4 h-4 text-[#ff4a4a] fill-[#ff4a4a]" />
              <span>Claim Free 6-Hour EPL Trial</span>
            </button>
          </div>

          <div className="mt-9 grid grid-cols-3 gap-3 max-w-2xl mx-auto">
            {[
              { value: '380 / 380', label: 'Live EPL Fixtures + 3PMs' },
              { value: CATALOG_STATS.formatted.sports, label: 'Global Sports Channels' },
              { value: '4K 60fps', label: 'Anti-Freeze UK Nodes' },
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
              <span>United Kingdom IPTV &amp; British IPTV Subscription Plans</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              {isAnnualFocused
                ? '12-Month English Premier League Plan & Multi-Year Savings'
                : 'Compare Subscription EPL IPTV Packages (6, 12 & 24 Months)'}
            </h2>
            <p className="text-sm sm:text-base text-[#b0b0b0] mt-3">
              Every plan delivers identical 4K Premier League channels, Saturday 3pm fixtures, 30,235 live channels across 232 countries, and 15,739 movies &amp; series—ordered exclusively via WhatsApp.
            </p>
          </div>

          {/* Device Selector */}
          <div className="max-w-3xl mx-auto mb-10 rounded-2xl bg-[#242424] border border-[#d30707]/35 p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Layers className="w-4 h-4 text-[#ff4a4a]" />
                  <span>Multi-Room Football Bundle · Up to 4 Devices</span>
                </div>
                <p className="text-sm font-bold text-white mt-1">
                  Select Devices <span className="text-emerald-400">(20% OFF Every Extra Screen)</span>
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
                    {count} {count === 1 ? 'Device' : 'Devices'}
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
                        <span>#1 EPL 12-Month Choice</span>
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="text-center pb-5 border-b border-white/10">
                      <h3 className="text-2xl font-extrabold text-white">{plan.duration}</h3>
                      <p className="text-xs text-[#b0b0b0] mt-1">{plan.subtitle}</p>
                      <div className="mt-3 text-4xl sm:text-5xl font-extrabold text-white tabular-nums">
                        {formatPrice(breakdown.finalTotalGBP)}
                      </div>
                      <p className="text-xs font-semibold text-[#ff6b6b] uppercase tracking-wider mt-1.5">
                        {plan.periodLabel} · {formatPrice(breakdown.monthlyEquivalentGBP)}/mo eq.
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {plan.features.slice(0, 6).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm">
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#d30707]/20 border border-[#d30707]/45 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-[#ff5a5a]" />
                          </span>
                          <span className={feat.isHighlighted ? 'text-white font-semibold' : 'text-[#c8c8c8]'}>
                            {feat.text}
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
                        Order {plan.duration} ({selectedDevices} {selectedDevices === 1 ? 'Dev' : 'Devs'})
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
                {isAnnualFocused
                  ? 'Full-Season EPL Broadcast Coverage'
                  : 'Anti-Freeze Matchday Engineering'}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {isAnnualFocused
                  ? 'Why UK Fans Choose a 12-Month English Premier League IPTV Plan'
                  : 'Built Specifically for Live Subscription EPL IPTV in the UK'}
              </h2>
              <p className="text-sm sm:text-base text-[#b0b0b0] leading-relaxed">
                {isAnnualFocused
                  ? 'Instead of paying separate monthly bills across Sky Sports, TNT Sports, and Prime Video, our IPTV subscription 12 months English Premier League package puts every UK televised match and Saturday 3pm fixture inside one organised EPG guide for just £60 a year.'
                  : 'Finding a reliable subscription epl iptv service comes down to server capacity at 3:00pm Saturday and 4:30pm Sunday. Royal British IPTV UK runs dedicated UK and European edge nodes with primary and backup 4K/60fps channels so big derbies never freeze.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { icon: Zap, title: 'Instant 60fps Motion', text: 'Zero ball blur on fast Premier League counter-attacks.' },
                  { icon: Wifi, title: 'UK ISP Friendly', text: 'Smooth on BT, Sky, Virgin Media, TalkTalk & Hyperoptic.' },
                  { icon: Tv, title: '7-Day EPG & Catch-Up', text: 'Replay Match of the Day and late kick-offs anytime.' },
                  { icon: ShieldCheck, title: '24/7 UK WhatsApp', text: `Live setup help on ${CONTACT_INFO.whatsappDisplay}.` },
                ].map((feat) => {
                  const Icon = feat.icon;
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
              {EPL_BROADCASTER_BOUQUETS.map((bouquet) => (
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
            <div className="space-y-1 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a]">
                Explore More United Kingdom IPTV &amp; British IPTV Subscription Plans
              </p>
              <p className="text-sm text-[#d4d4d4]">
                Compare our full EPL packages, browse all 2,484 live sports channels, or claim a free 6-hour trial before subscribing.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              {isAnnualFocused ? (
                <a
                  href={withBasePath('/subscription-epl-iptv')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/subscription-epl-iptv');
                  }}
                  className="px-4 py-2.5 rounded-full bg-[#242424] hover:bg-[#d30707] border border-white/15 text-xs font-bold text-white transition-colors"
                >
                  Subscription EPL IPTV Plans
                </a>
              ) : (
                <a
                  href={withBasePath('/iptv-subscription-12-months-english-premier-league')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath('/iptv-subscription-12-months-english-premier-league');
                  }}
                  className="px-4 py-2.5 rounded-full bg-[#242424] hover:bg-[#d30707] border border-white/15 text-xs font-bold text-white transition-colors"
                >
                  12 Months English Premier League IPTV
                </a>
              )}
              <button
                type="button"
                onClick={() => onNavigate('channels')}
                className="px-4 py-2.5 rounded-full bg-[#242424] hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-colors"
              >
                Browse 30,235 Channels
              </button>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-xs font-bold text-white"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Support</span>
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
              Premier League IPTV FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
              {isAnnualFocused
                ? 'IPTV Subscription 12 Months English Premier League — Common Questions'
                : 'Subscription EPL IPTV — Frequently Asked Questions'}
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
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4"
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
