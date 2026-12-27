import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  Play,
  ShieldCheck,
  Tv,
  Wifi,
} from 'lucide-react';
import { CATALOG_STATS } from '../data/catalogStats';
import { FREE_TRIAL_UK_FAQS } from '../data/trialFaqs';
import { NavView } from '../components/Navbar';
import { WhatsAppIcon } from '../components/BrandIcons';
import { ThemedSelect, ThemedSelectOption } from '../components/ThemedSelect';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';

interface FreeTrialViewProps {
  onNavigate: (view: NavView) => void;
}

const DEVICE_OPTIONS: ThemedSelectOption[] = [
  { value: 'Amazon Fire TV Stick / 4K Max', label: 'Amazon Fire TV Stick / 4K Max' },
  { value: 'Samsung Smart TV (Tizen)', label: 'Samsung Smart TV (Tizen)' },
  { value: 'LG Smart TV (webOS)', label: 'LG Smart TV (webOS)' },
  { value: 'Android TV / Nvidia Shield', label: 'Android TV / Nvidia Shield Box' },
  { value: 'Apple TV 4K / iPhone / iPad', label: 'Apple TV 4K / iPhone / iPad' },
  { value: 'Windows PC / Mac', label: 'Windows PC / Mac Computer' },
  { value: 'MAG / Formuler Box', label: 'MAG / Formuler Set-Top Box' },
];

const APP_OPTIONS: ThemedSelectOption[] = [
  { value: 'TiviMate IPTV Player', label: 'TiviMate IPTV Player' },
  { value: 'IPTV Smarters Pro', label: 'IPTV Smarters Pro' },
  { value: 'IBO Player Pro', label: 'IBO Player Pro' },
  { value: 'XCIPTV Player', label: 'XCIPTV Player' },
  { value: 'Need App Recommendation', label: 'Need App Recommendation' },
];

const SUPPORTED_TRIAL_DEVICES = [
  {
    device: 'Amazon Fire TV Stick / 4K Max',
    apps: 'TiviMate, IPTV Smarters Pro, Downloader',
    loginFormat: 'Xtream Codes API',
    setupTime: '2 min',
  },
  {
    device: 'Samsung Smart TV (Tizen)',
    apps: 'IBO Player Pro, Smarters Player Lite',
    loginFormat: 'M3U Playlist / Xtream',
    setupTime: '3 min',
  },
  {
    device: 'LG Smart TV (webOS)',
    apps: 'IBO Player Pro, DuplexPlay, Smarters',
    loginFormat: 'M3U Playlist / Xtream',
    setupTime: '3 min',
  },
  {
    device: 'Android TV / Nvidia Shield / Box',
    apps: 'TiviMate, XCIPTV, IPTV Smarters Pro',
    loginFormat: 'Xtream Codes API',
    setupTime: '2 min',
  },
  {
    device: 'Apple TV 4K / iPhone / iPad',
    apps: 'UHF, GSE Smart IPTV, IPTV Smarters',
    loginFormat: 'Xtream Codes API',
    setupTime: '2 min',
  },
  {
    device: 'Windows PC / Mac / MAG Box',
    apps: 'VLC Media Player, Smarters Web, Portal',
    loginFormat: 'M3U / Portal MAC',
    setupTime: '3 min',
  },
];

const UK_ISPS = [
  'BT Broadband',
  'Virgin Media',
  'Sky Broadband',
  'TalkTalk',
  'Vodafone Fibre',
  'Hyperoptic',
  'EE Broadband',
  'Plusnet',
];

export const FreeTrialView: React.FC<FreeTrialViewProps> = ({ onNavigate }) => {
  const { t, g, sp, ec } = useLanguage();
  const [device, setDevice] = useState('Amazon Fire TV Stick / 4K Max');
  const [playerApp, setPlayerApp] = useState('TiviMate IPTV Player');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [setupImgFailed, setSetupImgFailed] = useState(false);

  const referenceCode = useMemo(
    () => `RBI-UK-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  const localizedApps = useMemo<ThemedSelectOption[]>(
    () =>
      APP_OPTIONS.map((item) =>
        item.value === 'Need App Recommendation'
          ? { value: item.value, label: ec.freeTrialExtra.needAppRec }
          : item
      ),
    [ec.freeTrialExtra.needAppRec]
  );

  const localizedDeviceTable =
    ec.freeTrialExtra.supportedDevices.length > 0
      ? ec.freeTrialExtra.supportedDevices
      : SUPPORTED_TRIAL_DEVICES;

  const localizedTrialFaqs =
    ec.freeTrialExtra.faqs.length > 0 ? ec.freeTrialExtra.faqs : FREE_TRIAL_UK_FAQS;

  const trialWhatsAppUrl = buildWhatsAppLink({
    source: 'Free IPTV Trial UK Page (WhatsApp Only)',
    message:
      'Hello Royal British IPTV UK! I am on the Free IPTV Trial UK page and would like to activate my Free 6-Hour 4K UK IPTV Trial (Xtream Codes / M3U).',
    details: [
      `Device: ${device}`,
      `Player App: ${playerApp}`,
      `WhatsApp Number: ${whatsappNumber.trim() || 'Via this WhatsApp chat'}`,
      `Trial Reference: ${referenceCode}`,
    ],
  });

  const handleGeneratePass = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = whatsappNumber.trim();
    if (trimmed && !/^[+\d\s()-]{7,20}$/.test(trimmed)) {
      setFormError(ec.freeTrialExtra.errInvalidWhatsapp);
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const handleCopyRef = () => {
    navigator.clipboard.writeText(referenceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#242424] text-white">
      {/* =====================================================================
          SECTION 1: WIDE HERO & INSTANT FREE TRIAL ACTIVATION FORM
      ====================================================================== */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-50"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 20% 0%, rgba(211, 7, 7, 0.28), transparent 70%), radial-gradient(ellipse 50% 45% at 85% 15%, rgba(123, 4, 4, 0.22), transparent 65%)',
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#999999]">
            <a
              href={withBasePath('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-white transition-colors"
            >
              {t.nav.home}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">{g.freeTrialPage.breadcrumbTrial}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-stretch">
            {/* Left Column: Value Proposition */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff4d4d]">
                  {g.freeTrialPage.kicker}
                </p>

                <h1 className="text-3xl sm:text-5xl xl:text-[52px] font-extrabold text-white tracking-tight leading-[1.1] [text-wrap:balance]">
                  {g.freeTrialPage.h1}
                </h1>

                <p className="text-base sm:text-lg text-[#d4d4d4] leading-relaxed max-w-3xl">
                  {g.freeTrialPage.sub}
                </p>

                {/* Primary & Secondary Actions */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href={trialWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold transition-colors shadow-lg shadow-emerald-950/50 whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{g.freeTrialPage.waBtn}</span>
                  </a>
                  <a
                    href={withBasePath('/channel-list')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('channels');
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1a1a1a] hover:bg-white/10 border border-white/15 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>{g.freeTrialPage.channelsBtn}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>

              {/* Clean Quantitative Proof Strip (Verified Catalog Counts) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/10">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">£0.00</p>
                  <p className="text-xs text-[#b0b0b0] mt-1">{sp.freeTrial.proofNoCard}</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    {sp.freeTrial.proofHoursValue}
                  </p>
                  <p className="text-xs text-[#b0b0b0] mt-1">{sp.freeTrial.proofHoursLabel}</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    {CATALOG_STATS.formatted.liveChannels}
                  </p>
                  <p className="text-xs text-[#b0b0b0] mt-1">
                    {sp.freeTrial.proofLiveChannels} ({CATALOG_STATS.formatted.countries})
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                    {CATALOG_STATS.formatted.moviesAndSeries}
                  </p>
                  <p className="text-xs text-[#b0b0b0] mt-1">{sp.freeTrial.proofMoviesSeries}</p>
                </div>
              </div>
            </div>

            {/* Right Column: Instant Free UK Trial Request Form */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="h-full rounded-2xl bg-[#1a1a1a] border border-[#d30707]/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
                {!submitted ? (
                  <form onSubmit={handleGeneratePass} className="space-y-4">
                    <div className="space-y-1 pb-3 border-b border-white/10">
                      <h2 className="text-xl font-extrabold text-white">
                        {g.freeTrialPage.formTitle}
                      </h2>
                      <p className="text-xs text-[#b0b0b0]">{g.freeTrialPage.formSub}</p>
                    </div>

                    <div>
                      <label
                        htmlFor="trial-page-device"
                        className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                      >
                        {g.trialModal.step1}
                      </label>
                      <ThemedSelect
                        id="trial-page-device"
                        ariaLabel={g.trialModal.step1}
                        leadingIcon={<Tv className="w-4 h-4" />}
                        value={device}
                        onChange={setDevice}
                        options={DEVICE_OPTIONS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="trial-page-app"
                        className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                      >
                        {g.trialModal.step2}
                      </label>
                      <ThemedSelect
                        id="trial-page-app"
                        ariaLabel={g.trialModal.step2}
                        leadingIcon={<Play className="w-3.5 h-3.5" />}
                        value={playerApp}
                        onChange={setPlayerApp}
                        options={localizedApps}
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label
                          htmlFor="trial-contact"
                          className="text-xs font-semibold text-[#e5e5e5]"
                        >
                          {g.trialModal.step3}
                        </label>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                          <span>WhatsApp</span>
                        </span>
                      </div>
                      <input
                        id="trial-contact"
                        type="tel"
                        value={whatsappNumber}
                        onChange={(e) => {
                          setWhatsappNumber(e.target.value);
                          if (formError) setFormError(null);
                        }}
                        placeholder={ec.freeTrialExtra.whatsappPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#141414] border border-white/15 rounded-xl text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707]"
                      />
                      <p className="mt-1 text-[11px] text-[#888888]">
                        {ec.freeTrialExtra.whatsappHint}
                      </p>
                      {formError && (
                        <p className="mt-1.5 text-xs text-[#ff6b6b] font-medium">{formError}</p>
                      )}
                    </div>

                    <div className="pt-2 space-y-2.5">
                      <a
                        href={trialWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-lg"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>{g.trialModal.whatsappBtn}</span>
                      </a>
                      <button
                        type="submit"
                        className="w-full py-3 px-4 rounded-full rb-pill-cta text-white text-xs font-bold transition-transform active:scale-95"
                      >
                        {g.freeTrialPage.generateBtn}
                      </button>
                    </div>

                    <p className="text-[11px] text-[#888888] text-center pt-1">
                      {sp.freeTrial.formFootnote}
                    </p>
                  </form>
                ) : (
                  <div className="py-4 space-y-5 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-xl font-bold text-white">{sp.freeTrial.readyTitle}</h2>
                      <p className="text-xs text-[#b0b0b0]">
                        {sp.freeTrial.readySubPrefix}{' '}
                        <strong className="text-white">{device}</strong>{' '}
                        {sp.freeTrial.readySubUsing}{' '}
                        <strong className="text-white">{playerApp}</strong>
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-between text-start">
                      <div>
                        <span className="text-[11px] text-[#999999] block">
                          {sp.freeTrial.refLabel}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#ff5a5a] tabular-nums">
                          {referenceCode}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyRef}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#242424] hover:bg-[#303030] border border-white/10 text-xs font-semibold text-white transition-colors"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copied ? g.trialModal.copied : g.trialModal.copy}</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      <a
                        href={trialWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>{sp.freeTrial.sendWaDispatch}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="text-xs text-[#999999] hover:text-white underline pt-1"
                      >
                        {sp.freeTrial.changeSelection}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: WHAT YOU CAN TEST DURING YOUR 6-HOUR UK FREE TRIAL (WIDE BENTO)
      ====================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 space-y-10">
        <div className="max-w-3xl space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {sp.freeTrial.unlockedTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#b0b0b0] leading-relaxed">
            {sp.freeTrial.unlockedSub}
          </p>
        </div>

        {/* Asymmetric 3-Column Wide Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Marquee Card (2 cols) */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden bg-[#1a1a1a] border border-white/10 flex flex-col justify-between">
            <div className="relative h-56 sm:h-72 w-full bg-[#161616] overflow-hidden">
              {!heroImgFailed ? (
                <img
                  src={withBasePath('/assets/images/hero_premier_league_1792306503169.jpg')}
                  alt="4K Premier League and UK live sports broadcast during Royal British IPTV UK free trial"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#7b0404]/40 via-[#1a1a1a] to-[#161616] flex items-center justify-center">
                  <Tv className="w-10 h-10 text-[#ff4d4d]" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/45 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#ff6b6b]">
                  {CATALOG_STATS.formatted.sports} {sp.freeTrial.sportsMeta}
                </p>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                  {sp.freeTrial.sportsTitle}
                </h3>
              </div>
            </div>
            <div className="p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#d4d4d4]">
              {sp.freeTrial.sportsBullets.map((bullet) => (
                <div key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column Stacked Value Card */}
          <div className="rounded-2xl bg-[#1a1a1a] border border-white/10 p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {sp.freeTrial.vodKicker}
              </p>
              <h3 className="text-xl font-extrabold text-white">
                {CATALOG_STATS.formatted.ukLiveChannels} UK &amp;{' '}
                {CATALOG_STATS.formatted.moviesAndSeries} {sp.freeTrial.vodTitleSuffix}
              </h3>
              <p className="text-sm text-[#b0b0b0] leading-relaxed">{sp.freeTrial.vodBody}</p>
            </div>
            <ul className="space-y-3 text-sm text-[#d4d4d4] pt-4 border-t border-white/10">
              {sp.freeTrial.vodBullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#ff4d4d] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: HOW TO ACTIVATE IN 3 STEPS (MATCHES HOWTO JSON-LD)
      ====================================================================== */}
      <section className="border-y border-white/10 bg-[#1a1a1a]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-stretch">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#141414] border border-white/10">
              {!setupImgFailed ? (
                <img
                  src={withBasePath('/assets/images/devices_streaming_setup_1792306504547.jpg')}
                  alt="Setting up Free IPTV Trial UK on Firestick, Samsung Smart TV, and Apple TV"
                  referrerPolicy="no-referrer"
                  onError={() => setSetupImgFailed(true)}
                  className="w-full h-full min-h-[280px] object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-[#2a1515] to-[#141414] flex items-center justify-center">
                  <Clock className="w-10 h-10 text-[#ff4a4a]" />
                </div>
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {sp.freeTrial.howToTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#b0b0b0]">{sp.freeTrial.howToSub}</p>
              </div>

              <ol className="space-y-5">
                {sp.freeTrial.steps.map((step, idx) => (
                  <li
                    key={step.title}
                    className={idx < sp.freeTrial.steps.length - 1 ? 'pb-5 border-b border-white/10' : ''}
                  >
                    <h3 className="text-base font-bold text-white">{step.title}</h3>
                    <p className="text-sm text-[#b0b0b0] mt-1 leading-relaxed">{step.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: SUPPORTED DEVICES TABLE & UK ISP COMPATIBILITY
      ====================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {sp.freeTrial.compatTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#b0b0b0]">{sp.freeTrial.compatSub}</p>
          </div>
          <a
            href={withBasePath('/devices')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('devices');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#ff4a4a] hover:text-white transition-colors whitespace-nowrap"
          >
            <span>{sp.freeTrial.viewDevicesLink}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white/10 text-xs font-bold uppercase tracking-wider text-[#999999]">
                <th className="py-4 px-6">{sp.freeTrial.tablePlatform}</th>
                <th className="py-4 px-6">{sp.freeTrial.tableApps}</th>
                <th className="py-4 px-6">{sp.freeTrial.tableLogin}</th>
                <th className="py-4 px-6 text-right">{sp.freeTrial.tableSetup}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 text-sm">
              {localizedDeviceTable.map((row) => (
                <tr key={row.device} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">{row.device}</td>
                  <td className="py-4 px-6 text-[#d4d4d4]">{row.apps}</td>
                  <td className="py-4 px-6 text-[#a6a6a6]">{row.loginFormat}</td>
                  <td className="py-4 px-6 text-right font-mono font-bold text-emerald-400 tabular-nums">
                    {row.setupTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* UK ISP & Speed Note */}
        <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Wifi className="w-4 h-4 text-[#ff4a4a] shrink-0" />
              <span>{sp.freeTrial.ispTitle}</span>
            </div>
            <p className="text-sm text-[#b0b0b0] leading-relaxed">
              {sp.freeTrial.ispSpeedNote} ({UK_ISPS.join(', ')}).
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#d4d4d4] shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{sp.freeTrial.ispEncrypted}</span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: WIDE 2-COLUMN FREE IPTV TRIAL UK FAQ (MATCHES FAQPAGE JSON-LD)
      ====================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-14 space-y-8">
        <div className="space-y-2 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {sp.freeTrial.faqTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#b0b0b0]">{sp.freeTrial.faqSub}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {localizedTrialFaqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#1a1a1a] border-[#d30707]/50'
                    : 'bg-[#1a1a1a]/80 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-bold text-white">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#ff4a4a] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#999999] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 pt-2 border-t border-white/8 text-sm text-[#c8c8c8] leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: POST-TRIAL UPGRADE COMPARISON & FINAL CTA
      ====================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 pb-20 pt-6">
        <div className="rounded-3xl border border-[#d30707]/40 rb-crimson-gradient p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-white/85">
              {sp.freeTrial.upgradeKicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {sp.freeTrial.upgradeTitle}
            </h2>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {sp.freeTrial.upgradeSub}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={trialWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold transition-colors whitespace-nowrap shadow-lg"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{sp.freeTrial.upgradeClaimBtn}</span>
            </a>
            <a
              href={withBasePath('/pricing')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('pricing');
              }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-black/30 hover:bg-black/45 border border-white/25 text-white text-sm font-bold transition-colors whitespace-nowrap"
            >
              <span>{sp.freeTrial.upgradePlansBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
