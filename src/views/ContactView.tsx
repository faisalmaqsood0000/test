import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Headphones,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Tv,
  Zap,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/pricing';
import { CATALOG_STATS } from '../data/catalogStats';
import {
  BankTransferIcon,
  BitcoinIcon,
  EthereumIcon,
  PayPalIcon,
  UsdtIcon,
  WhatsAppIcon,
} from '../components/BrandIcons';
import { ThemedSelect, ThemedSelectOption } from '../components/ThemedSelect';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { useLanguage } from '../i18n/LanguageContext';

const TOPIC_VALUES = [
  'Free 6-Hour UK Trial',
  'New Subscription Order',
  'Firestick / Smart TV Setup',
  'Buffering / EPG Technical Support',
  'Multi-Device / Renewal',
];

const DEVICE_OPTIONS: ThemedSelectOption[] = [
  { value: 'Amazon Fire TV Stick / 4K Max', label: 'Amazon Fire TV Stick / 4K Max' },
  { value: 'Samsung Smart TV (Tizen)', label: 'Samsung Smart TV (Tizen)' },
  { value: 'LG Smart TV (webOS)', label: 'LG Smart TV (webOS)' },
  { value: 'Android TV / Nvidia Shield', label: 'Android TV / Nvidia Shield' },
  { value: 'Apple TV 4K / iPhone / iPad', label: 'Apple TV 4K / iPhone / iPad' },
  { value: 'Windows PC / Mac / MAG Box', label: 'Windows PC / Mac / MAG Box' },
];

export const ContactView: React.FC = () => {
  const { g, ec } = useLanguage();
  const [name, setName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [topic, setTopic] = useState(TOPIC_VALUES[0]);
  const [device, setDevice] = useState('Amazon Fire TV Stick / 4K Max');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const topicOptions = useMemo<ThemedSelectOption[]>(
    () =>
      TOPIC_VALUES.map((value, idx) => ({
        value,
        label: ec.contactExtra.topics[idx] || value,
      })),
    [ec.contactExtra.topics]
  );

  const activeTopicLabel =
    topicOptions.find((tOpt) => tOpt.value === topic)?.label || topic;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const directWhatsAppUrl = buildWhatsAppLink({
    source: 'Contact Desk — WhatsApp Instant Line',
    message:
      'Hello Royal British IPTV UK! I am on your Contact Support Desk and would like quick help with activation or a free 6-hour trial.',
  });

  const ticketWhatsAppUrl = buildWhatsAppLink({
    source: 'Contact Desk — WhatsApp Inquiry',
    message: `Hello Royal British IPTV UK! I have an inquiry about "${topic}".`,
    details: [
      `Name: ${name || 'Not provided'}`,
      `WhatsApp Number: ${whatsappNumber || 'Via this WhatsApp chat'}`,
      `Topic: ${topic}`,
      `Device: ${device}`,
      `Message: ${message || 'Please assist with my inquiry.'}`,
    ],
  });

  const handleOpenLiveChat = () => {
    if (typeof window !== 'undefined' && window.Tawk_API?.maximize) {
      window.Tawk_API.maximize();
    }
  };

  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white py-12 sm:py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        {/* UK Concierge Hero Banner */}
        <section className="rounded-3xl bg-[#161616] border border-white/10 overflow-hidden relative">
          <div
            className="absolute inset-0 pointer-events-none opacity-60"
            style={{
              background:
                'radial-gradient(ellipse 60% 70% at 90% 10%, rgba(211,7,7,0.28), transparent 70%)',
            }}
          />
          <div className="relative p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4a4a]">
                <Headphones className="w-4 h-4 text-[#d30707]" />
                <span>{g.contact.kicker}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                {g.contact.h1Start}{' '}
                <span className="text-[#ff3b3b]">{g.contact.h1Highlight}</span>
              </h1>
              <p className="text-sm sm:text-base text-[#b8b8b8] leading-relaxed max-w-2xl">
                {g.contact.sub}
              </p>
            </div>

            {/* Live SLA Metrics */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {[
                { value: '2–3 Min', label: g.contact.sla1 },
                { value: '24 / 7', label: g.contact.sla2 },
                { value: CATALOG_STATS.formatted.moviesAndSeries, label: g.contact.sla3 },
                { value: 'UK & EU', label: g.contact.sla4 },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#202020]/90 border border-white/10 p-4"
                >
                  <p className="text-xl sm:text-2xl font-extrabold text-white tabular-nums">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[#999999] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Asymmetric Split: Left Direct Channels Stack (5 cols) + Right WhatsApp Inquiry Form (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5 space-y-4">
            {/* Channel 1: WhatsApp Instant Desk */}
            <div className="rounded-2xl bg-[#161616] border border-emerald-500/30 p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      {g.contact.waBadge}
                    </p>
                    <h2 className="text-lg font-extrabold text-white">{g.contact.waTitle}</h2>
                    <p className="text-xs font-mono text-[#d4d4d4] mt-0.5" dir="ltr">
                      {CONTACT_INFO.whatsappDisplay}
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#a6a6a6] leading-relaxed">
                {g.contact.waDesc}
              </p>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-950/40"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{g.contact.waBtn}</span>
              </a>
            </div>

            {/* Channel 2: Live Tawk.to Chat */}
            <div className="rounded-2xl bg-[#161616] border border-[#d30707]/35 p-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl rb-crimson-gradient text-white flex items-center justify-center shrink-0 shadow-lg shadow-[#d30707]/30">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#ff5a5a]">
                    {g.contact.chatBadge}
                  </p>
                  <h2 className="text-lg font-extrabold text-white">{g.contact.chatTitle}</h2>
                  <p className="text-xs text-[#b0b0b0] mt-0.5">{g.contact.chatSub}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#a6a6a6] leading-relaxed">
                {g.contact.chatDesc}
              </p>
              <button
                type="button"
                onClick={handleOpenLiveChat}
                className="w-full py-3 px-5 rounded-full rb-pill-cta text-white text-sm font-bold flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{g.contact.chatBtn}</span>
              </button>
            </div>

            {/* Channel 3: Official UK WhatsApp Operations & Payment Info (Zero Email) */}
            <div className="rounded-2xl bg-[#161616] border border-white/10 p-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-[#25D366] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-white">
                    {ec.contactExtra.whatsappDeskTitle}
                  </h2>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="text-xs sm:text-sm text-emerald-400 hover:text-white font-semibold transition-colors"
                  >
                    {CONTACT_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>
              <p className="text-xs text-[#a6a6a6] leading-relaxed">
                {ec.contactExtra.whatsappDeskDesc}
              </p>
              <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3 text-xs text-[#a6a6a6]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#d30707] shrink-0" />
                  <span>{g.contact.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#d30707] shrink-0" />
                  <span>{g.contact.hours}</span>
                </div>
              </div>
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#888888] mr-1">
                  {g.contact.paymentsLabel}
                </span>
                <PayPalIcon className="w-4 h-4" />
                <BankTransferIcon className="w-4 h-4" />
                <BitcoinIcon className="w-4 h-4" />
                <UsdtIcon className="w-4 h-4" />
                <EthereumIcon className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* WhatsApp Inquiry Builder Column */}
          <div className="lg:col-span-7 rounded-3xl bg-[#161616] border border-white/10 p-6 sm:p-9 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-white/10 mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white">{g.contact.formTitle}</h2>
                <p className="text-xs sm:text-sm text-[#a6a6a6] mt-1">{g.contact.formSub}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>{g.contact.privateBadge}</span>
              </span>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Quick Topic Selector Chips */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#b0b0b0] mb-2">
                    {g.contact.quickTopic}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {topicOptions.slice(0, 4).map((item) => {
                      const active = topic === item.value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          onClick={() => setTopic(item.value)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                            active
                              ? 'rb-crimson-gradient border-[#ff4a4a]/60 text-white'
                              : 'bg-[#202020] border-white/10 text-[#c8c8c8] hover:border-white/25 hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                    >
                      {g.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={ec.contactExtra.namePlaceholder}
                      className="w-full px-4 py-3 text-sm bg-[#202020] border border-white/12 rounded-xl text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-whatsapp"
                      className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                    >
                      {g.contact.emailLabel}
                    </label>
                    <input
                      id="contact-whatsapp"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder={ec.contactExtra.whatsappPlaceholder}
                      className="w-full px-4 py-3 text-sm bg-[#202020] border border-white/12 rounded-xl text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-topic-select"
                      className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                    >
                      {g.contact.quickTopic}
                    </label>
                    <ThemedSelect
                      id="contact-topic-select"
                      ariaLabel={g.contact.quickTopic}
                      leadingIcon={<Zap className="w-4 h-4" />}
                      value={topic}
                      onChange={setTopic}
                      options={topicOptions}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-device-select"
                      className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                    >
                      {g.contact.deviceLabel}
                    </label>
                    <ThemedSelect
                      id="contact-device-select"
                      ariaLabel={g.contact.deviceLabel}
                      leadingIcon={<Tv className="w-4 h-4" />}
                      value={device}
                      onChange={setDevice}
                      options={DEVICE_OPTIONS}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                  >
                    {g.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={ec.contactExtra.messagePlaceholder}
                    className="w-full px-4 py-3 text-sm bg-[#202020] border border-white/12 rounded-xl text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707] resize-none"
                  />
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <a
                      href={ticketWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:flex-1 py-3.5 px-6 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-950/40"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{ec.contactExtra.openWhatsappBtn}</span>
                    </a>
                    <button
                      type="submit"
                      className="w-full sm:w-auto py-3.5 px-6 rounded-full rb-pill-cta text-white font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 whitespace-nowrap"
                    >
                      <span>{g.contact.submitBtn}</span>
                    </button>
                  </div>
                  <p className="text-[11px] text-[#888888] text-center">
                    {ec.contactExtra.whatsappOnlyNote}
                  </p>
                </div>
              </form>
            ) : (
              <div className="py-10 text-center space-y-5 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-2xl font-extrabold text-white">
                    {ec.contactExtra.readyTitle}
                  </h3>
                  <p className="text-sm text-[#b0b0b0] max-w-md mx-auto">
                    {ec.contactExtra.readySubPrefix}{' '}
                    <strong className="text-white">{name}</strong>.{' '}
                    {ec.contactExtra.readySubMid}{' '}
                    <strong className="text-[#ff5a5a]">{activeTopicLabel}</strong> ({device}){' '}
                    {ec.contactExtra.readySubSuffix}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={ticketWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-bold inline-flex items-center gap-2 shadow-lg"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{ec.contactExtra.openWhatsappBtn}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="text-xs text-[#999999] hover:text-white underline"
                >
                  {ec.contactExtra.submitAnotherBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
