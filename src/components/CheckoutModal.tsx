import React, { useEffect, useState } from 'react';
import { X, CheckCircle, ShieldCheck, Zap, ArrowRight, Tv, Minus, Plus, Layers } from 'lucide-react';
import { Plan, CurrencyCode, CURRENCIES, CONTACT_INFO } from '../data/pricing';
import { CATALOG_STATS } from '../data/catalogStats';
import { buildWhatsAppLink } from '../utils/whatsapp';
import {
  calculateMultiDevicePricing,
  clampDeviceCount,
  MAX_DEVICES,
  MIN_DEVICES,
  resolvePlanDurationKey,
} from '../utils/multiDevicePricing';
import { WhatsAppIcon } from './BrandIcons';
import { ThemedSelect, ThemedSelectOption } from './ThemedSelect';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';

interface CheckoutModalProps {
  plan: Plan | null;
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  initialDevices?: number;
}

const CHECKOUT_DEVICES: ThemedSelectOption[] = [
  { value: 'Amazon Firestick / Fire TV', label: 'Amazon Firestick / Fire TV' },
  { value: 'Samsung Smart TV', label: 'Samsung Smart TV (Tizen)' },
  { value: 'LG Smart TV', label: 'LG Smart TV (webOS)' },
  { value: 'Android TV / Nvidia Shield', label: 'Android TV / Nvidia Shield' },
  { value: 'Apple TV 4K / iOS', label: 'Apple TV 4K / iOS' },
  { value: 'Windows PC / Mac', label: 'Windows PC / Mac' },
  { value: 'MAG Box / STB', label: 'MAG Box / Formuler STB' },
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  plan,
  isOpen,
  onClose,
  currency,
  initialDevices = 1,
}) => {
  const { g, ec } = useLanguage();
  const [device, setDevice] = useState('Amazon Firestick / Fire TV');
  const [deviceCount, setDeviceCount] = useState<number>(clampDeviceCount(initialDevices));
  const [customerName, setCustomerName] = useState('');
  const [contactValue, setContactValue] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDeviceCount(clampDeviceCount(initialDevices));
    }
  }, [isOpen, plan?.id, initialDevices]);

  if (!isOpen || !plan) return null;

  const planLoc = g.home.planDurations[resolvePlanDurationKey(plan.id, plan.durationMonths)];
  const displayDuration = planLoc?.duration || plan.duration;
  const displayBadge = planLoc?.badge || plan.badge;
  const displayPeriod = planLoc?.periodLabel || plan.periodLabel;
  const currentCurrency = CURRENCIES[currency];
  const breakdown = calculateMultiDevicePricing(plan.priceGBP, deviceCount, plan.durationMonths);
  const formatAmount = (gbp: number) => `${currentCurrency.symbol}${(gbp * currentCurrency.rate).toFixed(2)}`;
  const convertedTotal = formatAmount(breakdown.finalTotalGBP);
  const convertedRegular = formatAmount(breakdown.regularTotalGBP);
  const convertedSavings = formatAmount(breakdown.savingsGBP);

  const whatsappOrderUrl = buildWhatsAppLink({
    source: `WhatsApp Order (${plan.duration} · ${breakdown.devices} ${
      breakdown.devices === 1 ? 'Device' : 'Devices'
    })`,
    message: `Hello Royal British IPTV UK! I want to order the ${plan.duration} subscription plan for ${
      breakdown.devices
    } ${breakdown.devices === 1 ? 'device' : 'devices'}${
      breakdown.extraDevices > 0 ? ' (with 20% OFF extra devices)' : ''
    }. Please send payment options (PayPal, UK Bank Transfer, or Crypto) and activation steps.`,
    details: [
      `Plan: ${plan.duration} — ${plan.name}`,
      `Number of Devices: ${breakdown.devices} ${
        breakdown.devices === 1 ? 'Device' : 'Devices'
      } (Max ${MAX_DEVICES})`,
      breakdown.extraDevices > 0
        ? `Multi-Device Discount: 20% OFF ${breakdown.extraDevices} extra ${
            breakdown.extraDevices === 1 ? 'device' : 'devices'
          } (Saved ${convertedSavings})`
        : 'Multi-Device Option: Standard 1-Device Plan',
      `Total Price: ${convertedTotal} (${currency})`,
      `Primary Streaming Device: ${device}`,
      `Customer Name: ${customerName || 'Not provided'}`,
      `WhatsApp / Phone: ${contactValue || 'via this WhatsApp chat'}`,
    ],
  });

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Order Royal British IPTV Plan on WhatsApp"
      data-testid="checkout-modal"
    >
      <div className="relative w-full max-w-lg bg-[#1a1a1a] border border-[#d30707]/35 rounded-2xl shadow-2xl overflow-visible animate-fadeIn my-auto">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#7b0404]/50 via-[#1f1f1f] to-[#1a1a1a] border-b border-white/10 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={withBasePath('/assets/aistudio/FavIcon_11d6a9b1.png')}
              alt="Royal British IPTV crest"
              className="w-8 h-8 object-contain"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {g.checkout.kicker}
                </span>
                {displayBadge && (
                  <span className="text-[10px] bg-[#d30707]/25 text-[#ffb3b3] border border-[#d30707]/40 px-2 py-0.5 rounded-full font-bold">
                    {displayBadge}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {displayDuration} — Royal British IPTV
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#b0b0b0] hover:text-white rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Interactive Device Count Selector (1–4 Max · 20% Off Extra Devices) */}
          <div className="p-4 rounded-xl bg-[#242424] border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#ff4a4a]" />
                <span>{g.checkout.devicesLabel}</span>
              </span>
              <span className="text-[11px] font-bold text-emerald-400">
                {g.checkout.extraOffTag}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setDeviceCount((prev) => clampDeviceCount(prev - 1))}
                disabled={deviceCount <= MIN_DEVICES}
                aria-label="Decrease checkout devices"
                data-testid="checkout-devices-minus"
                className="w-9 h-9 rounded-full bg-[#161616] hover:bg-[#d30707] disabled:opacity-35 disabled:hover:bg-[#161616] border border-white/12 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <Minus className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-4 gap-1.5 flex-1">
                {[1, 2, 3, 4].map((count) => {
                  const active = deviceCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setDeviceCount(count)}
                      aria-pressed={active}
                      data-testid={`checkout-devices-btn-${count}`}
                      className={`py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        active
                          ? 'rb-crimson-gradient border-[#ff4a4a] text-white shadow-md'
                          : 'bg-[#161616] border-white/10 text-[#c8c8c8] hover:text-white hover:border-white/25'
                      }`}
                    >
                      {count} {count === 1 ? g.home.devShortSingular : g.home.devShortPlural}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setDeviceCount((prev) => clampDeviceCount(prev + 1))}
                disabled={deviceCount >= MAX_DEVICES}
                aria-label="Increase checkout devices"
                data-testid="checkout-devices-plus"
                className="w-9 h-9 rounded-full bg-[#161616] hover:bg-[#d30707] disabled:opacity-35 disabled:hover:bg-[#161616] border border-white/12 text-white flex items-center justify-center transition-colors shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Price Summary Card */}
          <div className="p-4 rounded-xl bg-[#242424] border border-white/10 flex items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#999999]">{g.checkout.totalPrice}</span>
                {breakdown.savingsGBP > 0 && (
                  <span className="text-[11px] text-[#888888] line-through tabular-nums">
                    {convertedRegular}
                  </span>
                )}
              </div>
              <div
                data-testid="checkout-total-price"
                className="text-2xl font-black text-white tabular-nums"
                dir="ltr"
              >
                {convertedTotal}{' '}
                <span className="text-xs text-[#b0b0b0] font-normal ms-1">
                  {displayPeriod}
                </span>
              </div>
              {breakdown.savingsGBP > 0 && (
                <span
                  data-testid="checkout-savings-badge"
                  className="inline-block mt-1 text-[11px] font-bold text-emerald-400 tabular-nums"
                >
                  {g.checkout.youSavePrefix} {convertedSavings} {g.home.offExtraTag}
                </span>
              )}
            </div>
            <div className="text-end shrink-0">
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1 justify-end">
                <Zap className="w-3.5 h-3.5" />
                <span>{g.checkout.activationTime}</span>
              </span>
              <span className="text-[11px] text-[#b0b0b0] block mt-0.5">
                {breakdown.devices}{' '}
                {breakdown.devices === 1 ? g.checkout.activeDevice : g.checkout.activeDevices}
              </span>
            </div>
          </div>

          {/* Key Features Included */}
          <div className="grid grid-cols-2 gap-2 text-xs text-[#d4d4d4]">
            {[
              `${CATALOG_STATS.formatted.liveChannels} ${g.home.statLiveChannels}`,
              `${CATALOG_STATS.formatted.countries} ${g.home.statCountries}`,
              `${CATALOG_STATS.formatted.moviesAndSeries} ${g.home.statMoviesSeries}`,
              g.checkout.paymentFooter,
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-[#ff4a4a] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Device Selection (Themed Dropdown) */}
          <div>
            <label
              htmlFor="checkout-device"
              className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
            >
              {g.checkout.selectDeviceLabel}
            </label>
            <ThemedSelect
              id="checkout-device"
              ariaLabel={g.checkout.selectDeviceLabel}
              leadingIcon={<Tv className="w-4 h-4" />}
              value={device}
              onChange={setDevice}
              options={CHECKOUT_DEVICES}
            />
          </div>

          {/* Customer Details */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="checkout-name"
                className="block text-xs font-semibold text-[#e5e5e5] mb-1"
              >
                {g.checkout.yourNameLabel}
              </label>
              <input
                id="checkout-name"
                type="text"
                placeholder={ec.checkoutPlaceholders.name}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#242424] border border-white/12 rounded-lg text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707]"
              />
            </div>
            <div>
              <label
                htmlFor="checkout-contact"
                className="block text-xs font-semibold text-[#e5e5e5] mb-1"
              >
                {g.checkout.yourWhatsappLabel}
              </label>
              <input
                id="checkout-contact"
                type="tel"
                placeholder={ec.checkoutPlaceholders.whatsapp}
                value={contactValue}
                onChange={(e) => setContactValue(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#242424] border border-white/12 rounded-lg text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707]"
              />
            </div>
          </div>

          {/* WhatsApp-Only Order CTA */}
          <div className="space-y-2 pt-1">
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="checkout-whatsapp-order-btn"
              className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-extrabold rounded-full text-center text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>
                {g.checkout.orderViaWhatsappPrefix} · {breakdown.devices}{' '}
                {breakdown.devices === 1 ? g.home.deviceSingular : g.home.devicePlural} (
                {convertedTotal})
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
            <p className="text-[11px] text-[#999999] text-center">
              {g.checkout.whatsappOnlyNote.includes(CONTACT_INFO.whatsappDisplay)
                ? g.checkout.whatsappOnlyNote
                : `${g.checkout.whatsappOnlyNote} (${CONTACT_INFO.whatsappDisplay})`}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 text-[11px] text-[#888888]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d30707]" />
              <span>{g.checkout.supportFooter}</span>
            </span>
            <span>·</span>
            <span>{g.checkout.paymentFooter}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
