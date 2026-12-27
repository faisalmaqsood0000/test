import React from 'react';
import { FadeSection } from '../components/MotionPrimitives';
import { ShieldCheck, Wifi, Zap, Globe, MessageCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsAppLink } from '../utils/whatsapp';

interface GuideViewProps {
  onOpenTrialModal: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({ onOpenTrialModal }) => {
  const { t, sp } = useLanguage();

  const guideWhatsAppUrl = buildWhatsAppLink({
    source: 'Setup Guide Page — Personal Assistance',
    message:
      'Hello Royal British IPTV UK! I was reading the Setup Guide and would like personal assistance configuring my device or EPG TV guide.',
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold tracking-wider uppercase text-[#ff5a5a] bg-[#d30707]/15 border border-[#d30707]/35 px-3.5 py-1 rounded-full">
          {t.guide.kicker}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          {t.guide.title}
        </h1>
        <p className="text-sm sm:text-base text-[#c8c8c8] max-w-2xl mx-auto">
          {t.guide.sub}
        </p>
      </div>

      {/* Guide Content Sections */}
      <div className="space-y-8">
        {/* Guide 1: Xtream Codes vs M3U */}
        <FadeSection className="p-6 sm:p-8 rounded-2xl bg-[#1a1a1a] border border-white/10 space-y-4">
          <div className="flex items-center gap-2.5 text-[#ff5a5a]">
            <Zap className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold text-white">{sp.guide.s1Title}</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#c8c8c8] leading-relaxed">{sp.guide.s1Body}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase">
                {sp.guide.s1Card1Badge}
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">{sp.guide.s1Card1Body}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-blue-400 uppercase">
                {sp.guide.s1Card2Badge}
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">{sp.guide.s1Card2Body}</p>
            </div>
          </div>
        </FadeSection>

        {/* Guide 2: Buffer-Free Tips */}
        <FadeSection className="p-6 sm:p-8 rounded-2xl bg-[#1a1a1a] border border-white/10 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-400">
            <Wifi className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold text-white">{sp.guide.s2Title}</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#c8c8c8] leading-relaxed">{sp.guide.s2Body}</p>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>{sp.guide.s2Tip1Title}</strong> {sp.guide.s2Tip1Body}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>{sp.guide.s2Tip2Title}</strong> {sp.guide.s2Tip2Body}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong>{sp.guide.s2Tip3Title}</strong> {sp.guide.s2Tip3Body}
              </span>
            </li>
          </ul>
        </FadeSection>

        {/* Guide 3: VPN Best Practices */}
        <FadeSection className="p-6 sm:p-8 rounded-2xl bg-[#1a1a1a] border border-white/10 space-y-4">
          <div className="flex items-center gap-2.5 text-amber-400">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold text-white">{sp.guide.s3Title}</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#c8c8c8] leading-relaxed">{sp.guide.s3Body}</p>
          <div className="p-4 rounded-xl bg-amber-950/25 border border-amber-500/30 text-xs text-amber-200 leading-relaxed flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <span>{sp.guide.s3Notice}</span>
          </div>
        </FadeSection>

        {/* Guide 4: EPG Setup */}
        <FadeSection className="p-6 sm:p-8 rounded-2xl bg-[#1a1a1a] border border-white/10 space-y-4">
          <div className="flex items-center gap-2.5 text-[#ff5a5a]">
            <Globe className="w-5 h-5 shrink-0" />
            <h2 className="text-lg sm:text-xl font-bold text-white">{sp.guide.s4Title}</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#c8c8c8] leading-relaxed">{sp.guide.s4Body}</p>
          <ol className="space-y-2 text-xs sm:text-sm text-[#c8c8c8] list-decimal ps-5">
            <li>{sp.guide.s4Step1}</li>
            <li>{sp.guide.s4Step2}</li>
            <li>{sp.guide.s4Step3}</li>
          </ol>
        </FadeSection>
      </div>

      {/* Support CTA */}
      <FadeSection className="p-8 rounded-2xl rb-crimson-gradient text-center space-y-4 shadow-xl">
        <h3 className="text-xl font-bold text-white">{t.guide.helpTitle}</h3>
        <p className="text-xs text-white/85 max-w-md mx-auto">
          {t.guide.helpSub}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={guideWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-full inline-flex items-center gap-2 shadow-lg"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{t.guide.whatsappBtn}</span>
          </a>
          <button
            type="button"
            onClick={onOpenTrialModal}
            className="px-6 py-3 bg-black/30 hover:bg-black/45 text-white font-semibold text-xs uppercase tracking-wider rounded-full border border-white/25"
          >
            {t.guide.trialBtn}
          </button>
        </div>
      </FadeSection>
    </div>
  );
};
