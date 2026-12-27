import React, { useState } from 'react';
import {
  Tv,
  Monitor,
  Cpu,
  Smartphone,
  Laptop,
  Layers,
  Clock,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';
import { DEVICES } from '../data/devices';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { withBasePath } from '../utils/siteBase';

interface DevicesViewProps {
  onOpenTrialModal: () => void;
}

export const DevicesView: React.FC<DevicesViewProps> = ({ onOpenTrialModal }) => {
  const { t, ec } = useLanguage();
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('firestick');

  const selectedDevice = DEVICES.find((d) => d.id === selectedDeviceId) || DEVICES[0];
  const loc = ec.devicesUi.byId[selectedDevice.id];

  const displayName = loc?.name || selectedDevice.name;
  const displayCategory = loc?.category || selectedDevice.category;
  const displaySummary = loc?.summary || selectedDevice.summary;
  const displaySetupTime = loc?.setupTime || selectedDevice.setupTime;
  const displayDifficulty = loc?.difficulty || selectedDevice.difficulty;

  const deviceHelpWhatsAppUrl = buildWhatsAppLink({
    source: `Devices Setup Page (${selectedDevice.name})`,
    message: `Hello Royal British IPTV UK! I need help setting up my ${selectedDevice.name}. Please send setup assistance or test credentials.`,
    details: [
      `Device: ${selectedDevice.name}`,
      `Category: ${selectedDevice.category}`,
      ...(selectedDevice.downloaderCode ? [`Downloader Code: ${selectedDevice.downloaderCode}`] : []),
    ],
  });

  const getDeviceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Tv':
        return <Tv className="w-5 h-5" />;
      case 'Monitor':
        return <Monitor className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      case 'Apple':
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Laptop':
        return <Laptop className="w-5 h-5" />;
      case 'HardDrive':
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold tracking-wider uppercase text-[#ff5a5a] bg-[#d30707]/15 border border-[#d30707]/35 px-3.5 py-1 rounded-full">
          {t.devices.kicker}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          {t.devices.title}
        </h1>
        <p className="text-sm sm:text-base text-[#c8c8c8]">
          {t.devices.sub}
        </p>
      </div>

      {/* Device Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {DEVICES.map((dev) => {
          const devLoc = ec.devicesUi.byId[dev.id];
          return (
            <button
              key={dev.id}
              type="button"
              onClick={() => setSelectedDeviceId(dev.id)}
              className={`p-3.5 rounded-xl border text-start transition-all duration-300 ease-out flex flex-col justify-between gap-3 ${
                selectedDeviceId === dev.id
                  ? 'rb-crimson-gradient text-white border-[#d30707] shadow-lg shadow-[#d30707]/25'
                  : 'bg-[#1a1a1a] text-[#d4d4d4] border-white/10 hover:border-[#d30707]/40 hover:bg-[#222222]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className={selectedDeviceId === dev.id ? 'text-white' : 'text-[#ff5a5a]'}>
                  {getDeviceIcon(dev.iconName)}
                </div>
                {dev.popularBadge && (
                  <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {ec.devicesUi.popularTag}
                  </span>
                )}
              </div>
              <div>
                <div className="text-xs font-bold line-clamp-1">{devLoc?.name || dev.name}</div>
                <div className="text-[10px] opacity-75">
                  {devLoc?.setupTime || dev.setupTime} {t.devices.setupLabel}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Device Deep Dive */}
      <div key={selectedDevice.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
        {/* Left Side: Overview & Recommended Apps */}
        <div className="lg:col-span-5 space-y-6">
          {/* Device Showcase Card */}
          <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#ff5a5a]">
                {displayCategory}
              </span>
              <div className="flex items-center gap-2 text-xs text-[#b0b0b0]">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span>{displaySetupTime}</span>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white">{displayName}</h2>
            <p className="text-xs text-[#c8c8c8] leading-relaxed">{displaySummary}</p>

            {selectedDevice.downloaderCode && (
              <div className="p-3 bg-[#242424] rounded-xl border border-white/10 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-[#888888] uppercase font-bold block">
                    {ec.devicesUi.downloaderQuickCode}
                  </span>
                  <span className="font-mono font-black text-amber-400 text-base" dir="ltr">
                    {selectedDevice.downloaderCode}
                  </span>
                </div>
                <span className="text-[11px] text-[#b0b0b0]">{ec.devicesUi.enterInDownloader}</span>
              </div>
            )}
          </div>

          {/* Device Image Showcase */}
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl aspect-video relative">
            <img
              src={withBasePath('/assets/images/devices_streaming_setup_1792306504547.jpg')}
              alt="4K Smart TV and Streaming Media Player Setup"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="font-semibold">{displayName}</span>
              <span className="text-emerald-400 font-bold">{ec.devicesUi.testedVerified}</span>
            </div>
          </div>

          {/* Recommended Apps */}
          <div className="p-6 rounded-2xl bg-[#1a1a1a] border border-white/10 space-y-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              {t.devices.recommendedApps}
            </h3>
            <div className="space-y-2.5">
              {selectedDevice.recommendedApps.map((app, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#242424] border border-white/10 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      {app.name}
                      {app.isPrimary && (
                        <span className="text-[9px] bg-[#d30707]/25 text-[#ffb3b3] px-1.5 py-0.5 rounded font-semibold border border-[#d30707]/40">
                          {t.devices.recommendedBadge}
                        </span>
                      )}
                    </span>
                    <span className="text-[11px] font-mono text-amber-400 font-bold">{app.rating}</span>
                  </div>
                  <p className="text-[11px] text-[#b0b0b0] leading-normal">
                    {loc?.appDescriptions?.[idx] || app.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Step-by-Step Installation Walkthrough */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#1a1a1a] border border-white/10 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-lg font-bold text-white">
                {t.devices.stepsTitle}
              </h3>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30">
                {t.devices.difficulty}: {displayDifficulty}
              </span>
            </div>

            <div className="space-y-6">
              {selectedDevice.steps.map((st, idx) => {
                const locStep = loc?.steps?.[idx];
                const stepTitle = locStep?.title || st.title;
                const stepDesc = locStep?.description || st.description;
                const stepTip = locStep?.tip ?? st.tip;
                return (
                  <div key={st.stepNumber} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full rb-crimson-gradient text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-md mt-0.5">
                      {st.stepNumber}
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <h4 className="text-sm sm:text-base font-bold text-white">{stepTitle}</h4>
                      <p className="text-xs sm:text-sm text-[#c8c8c8] leading-relaxed">{stepDesc}</p>
                      {stepTip && (
                        <div className="p-2.5 rounded-lg bg-[#242424] border border-[#d30707]/30 text-xs text-[#e5e5e5] flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 text-[#ff5a5a] shrink-0 mt-0.5" />
                          <span><strong>{t.devices.proTip}:</strong> {stepTip}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trial & WhatsApp Help CTA inside guide */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-start space-y-0.5">
                <span className="text-xs font-bold text-white">{t.devices.needCredsTitle}</span>
                <p className="text-[11px] text-[#b0b0b0]">
                  {t.devices.needCredsSub} {displayName}.
                </p>
              </div>
              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onOpenTrialModal}
                  className="rb-pill-cta w-full sm:w-auto px-4 py-2.5 rounded-full text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span>{t.devices.getCredsBtn}</span>
                </button>
                <a
                  href={deviceHelpWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{t.devices.whatsappHelpBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
