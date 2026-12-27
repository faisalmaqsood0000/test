import React, { useMemo, useState } from 'react';
import {
  X,
  CheckCircle,
  Tv,
  ArrowRight,
  ShieldCheck,
  Clock,
  Copy,
  Check,
  Play,
} from 'lucide-react';
import { CATALOG_STATS } from '../data/catalogStats';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { WhatsAppIcon } from './BrandIcons';
import { ThemedSelect, ThemedSelectOption } from './ThemedSelect';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';

interface FreeTrialModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TRIAL_MODAL_DEVICES: ThemedSelectOption[] = [
  { value: 'Amazon Firestick / Fire TV', label: 'Amazon Firestick / Fire TV' },
  { value: 'Samsung Smart TV (Tizen)', label: 'Samsung Smart TV (Tizen)' },
  { value: 'LG Smart TV (webOS)', label: 'LG Smart TV (webOS)' },
  { value: 'Android TV / Nvidia Shield', label: 'Android TV / Nvidia Shield Box' },
  { value: 'Apple TV 4K / iOS', label: 'Apple TV 4K / iOS (iPhone/iPad)' },
  { value: 'Windows PC / Mac', label: 'Windows PC / Mac Computer' },
  { value: 'MAG Box / STB', label: 'MAG Box / Formuler STB' },
];

const TRIAL_MODAL_APPS: ThemedSelectOption[] = [
  { value: 'IPTV Smarters Pro', label: 'IPTV Smarters Pro' },
  { value: 'TiviMate IPTV Player', label: 'TiviMate IPTV Player' },
  { value: 'IBO Player', label: 'IBO Player Pro' },
  { value: 'XCIPTV Player', label: 'XCIPTV Player' },
  { value: 'Need Recommendation', label: 'Need App Recommendation' },
];

export const FreeTrialModal: React.FC<FreeTrialModalProps> = ({ isOpen, onClose }) => {
  const { g, ec } = useLanguage();
  const [device, setDevice] = useState('Amazon Firestick / Fire TV');
  const [app, setApp] = useState('IPTV Smarters Pro');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const trialCode = useMemo(
    () => `RBI-TRIAL-${Math.floor(100000 + Math.random() * 900000)}`,
    [isOpen]
  );

  const localizedApps = useMemo<ThemedSelectOption[]>(
    () =>
      TRIAL_MODAL_APPS.map((item) =>
        item.value === 'Need Recommendation'
          ? { value: item.value, label: ec.freeTrialExtra.needAppRec }
          : item
      ),
    [ec.freeTrialExtra.needAppRec]
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const directWhatsAppUrl = buildWhatsAppLink({
    source: 'Free 6h Trial Modal (WhatsApp Only)',
    message:
      'Hello Royal British IPTV UK! I would like to activate a Free 6-Hour IPTV Trial. Please send my M3U / Xtream Codes login details.',
    details: [
      `Device: ${device}`,
      `Player App: ${app}`,
      `WhatsApp Number: ${whatsappNumber.trim() || 'via this WhatsApp chat'}`,
      `Reference Code: ${trialCode}`,
    ],
  });

  const handleCopyCode = () => {
    navigator.clipboard.writeText(trialCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Free 6-Hour Royal British IPTV Trial"
    >
      <div className="relative w-full max-w-lg bg-[#1a1a1a] border border-[#d30707]/35 rounded-2xl shadow-2xl overflow-visible animate-fadeIn">
        {/* Modal Header */}
        <div className="relative px-6 py-5 bg-gradient-to-r from-[#7b0404]/50 via-[#1f1f1f] to-[#1a1a1a] border-b border-white/10 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={withBasePath('/assets/aistudio/FavIcon_11d6a9b1.png')}
              alt="Royal British IPTV crest"
              className="w-8 h-8 object-contain"
            />
            <div>
              <h3 className="text-base font-bold text-white">{g.trialModal.title}</h3>
              <p className="text-xs text-[#b0b0b0]">{g.trialModal.sub}</p>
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
        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#242424] border border-white/10 text-xs text-[#d4d4d4]">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{g.trialModal.instantSetup}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#ff6b6b]">
                  <Tv className="w-3.5 h-3.5 shrink-0" />
                  <span>{g.trialModal.channelsBadge}</span>
                </div>
                <div className="flex items-center gap-1.5 text-amber-400">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{g.trialModal.noCard}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="trial-modal-device"
                  className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                >
                  {g.trialModal.step1}
                </label>
                <ThemedSelect
                  id="trial-modal-device"
                  ariaLabel={g.trialModal.step1}
                  leadingIcon={<Tv className="w-4 h-4" />}
                  value={device}
                  onChange={setDevice}
                  options={TRIAL_MODAL_DEVICES}
                />
              </div>

              <div>
                <label
                  htmlFor="trial-modal-app"
                  className="block text-xs font-semibold text-[#e5e5e5] mb-1.5"
                >
                  {g.trialModal.step2}
                </label>
                <ThemedSelect
                  id="trial-modal-app"
                  ariaLabel={g.trialModal.step2}
                  leadingIcon={<Play className="w-3.5 h-3.5" />}
                  value={app}
                  onChange={setApp}
                  options={localizedApps}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="trial-modal-contact" className="text-xs font-semibold text-[#e5e5e5]">
                    {g.trialModal.step3}
                  </label>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400">
                    <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </span>
                </div>
                <input
                  id="trial-modal-contact"
                  type="tel"
                  placeholder={ec.freeTrialExtra.whatsappPlaceholder}
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#242424] border border-white/12 rounded-xl text-white placeholder-[#777777] focus:outline-none focus:border-[#d30707]"
                />
                <p className="mt-1 text-[11px] text-[#888888]">{ec.freeTrialExtra.whatsappHint}</p>
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-full text-center text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{g.trialModal.whatsappBtn}</span>
                </a>
                <button
                  type="submit"
                  className="rb-pill-cta w-full py-2.5 px-4 text-white font-bold rounded-full text-center text-xs"
                >
                  {g.trialModal.generateCodeBtn}
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">{g.trialModal.readyTitle}</h4>
                <p className="text-xs text-[#b0b0b0] max-w-xs mx-auto mt-1">
                  <strong>{device}</strong> · {app}
                </p>
              </div>

              <div className="p-3 bg-[#242424] rounded-xl border border-white/10 flex items-center justify-between text-start">
                <div>
                  <span className="text-[10px] text-[#888888] uppercase tracking-wider block">
                    {g.trialModal.refCodeLabel}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#ff5a5a]" dir="ltr">
                    {trialCode}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="px-2.5 py-1.5 text-xs bg-[#1a1a1a] hover:bg-[#303030] text-white rounded-lg flex items-center gap-1.5 border border-white/10"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? g.trialModal.copied : g.trialModal.copy}</span>
                </button>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold rounded-full text-center text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{g.trialModal.sendWhatsappBtn}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs text-[#b0b0b0] hover:text-white underline py-1"
                >
                  {g.trialModal.returnSite}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
