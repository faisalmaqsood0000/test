import React, { useEffect, useMemo, useState } from 'react';
import { Snowflake, Sparkles, X, ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { withBasePath } from '../utils/siteBase';

interface FestiveHolidayOverlayProps {
  allowAutoModal?: boolean;
  onExplorePlans: () => void;
  onClaimTrial: () => void;
}

interface SnowflakeSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  driftPx: number;
}

const SESSION_OVERLAY_DISMISSED_KEY = 'rbi_christmas_ny_overlay_dismissed_v1';

// Deterministic pseudo-random snow distribution so hydration & renders are stable
function buildSnowflakes(count: number): SnowflakeSpec[] {
  const flakes: SnowflakeSpec[] = [];
  for (let i = 0; i < count; i += 1) {
    const seed = (i + 1) * 9301 + 49297;
    const randA = ((seed * 17) % 1000) / 1000;
    const randB = ((seed * 31) % 1000) / 1000;
    const randC = ((seed * 47) % 1000) / 1000;
    flakes.push({
      id: i,
      leftPercent: Number(((i / count) * 100 + (randA - 0.5) * 3.5).toFixed(2)),
      sizePx: Math.round(4 + randB * 5),
      durationSec: Number((9 + randC * 9).toFixed(1)),
      delaySec: Number((-randA * 14).toFixed(2)),
      opacity: Number((0.28 + randB * 0.45).toFixed(2)),
      driftPx: Math.round((randC - 0.5) * 44),
    });
  }
  return flakes;
}

export const FestiveHolidayOverlay: React.FC<FestiveHolidayOverlayProps> = ({
  allowAutoModal = true,
  onExplorePlans,
  onClaimTrial,
}) => {
  const { g } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(() => {
    if (!allowAutoModal) return false;
    try {
      return sessionStorage.getItem(SESSION_OVERLAY_DISMISSED_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const snowflakes = useMemo(() => buildSnowflakes(24), []);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    try {
      sessionStorage.setItem(SESSION_OVERLAY_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {/* Gentle Full-Viewport Falling Snow Layer */}
      <div
        aria-hidden="true"
        data-testid="festive-snow-layer"
        className="festive-snow-container pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {snowflakes.map((flake) => (
          <span
            key={flake.id}
            className="festive-snowflake"
            style={
              {
                left: `${flake.leftPercent}%`,
                width: `${flake.sizePx}px`,
                height: `${flake.sizePx}px`,
                opacity: flake.opacity,
                '--snow-duration': `${flake.durationSec}s`,
                '--snow-delay': `${flake.delaySec}s`,
                '--snow-drift': `${flake.driftPx}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Slim Non-Sticky December, Christmas & New Year Banner Strip */}
      <div
        data-testid="festive-holiday-ribbon"
        className="relative z-20 bg-gradient-to-r from-[#5a0303] via-[#8f0606] to-[#5a0303] border-b border-amber-300/25 text-white"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-xs text-center">
          <Snowflake className="w-3.5 h-3.5 text-amber-300 shrink-0" />
          <p className="font-semibold text-white/95 truncate">
            <span className="text-amber-300 font-extrabold">{g.festive.ribbonPrefix}</span>{' '}
            {g.festive.ribbonBody}
          </p>
        </div>
      </div>

      {/* Santa Claus Christmas, December & New Year Greeting Overlay */}
      {isModalOpen && (
        <div
          data-testid="santa-holiday-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Santa Claus Christmas and New Year Greetings from Royal British IPTV UK"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/82 overflow-y-auto animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseModal();
          }}
        >
          <div className="relative w-full max-w-xl my-auto rounded-3xl overflow-hidden bg-[#1a1a1a] border border-amber-400/35 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
            {/* Close Cross Button */}
            <button
              type="button"
              onClick={handleCloseModal}
              data-testid="close-santa-overlay-btn"
              aria-label="Close festive Santa greeting"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/75 hover:bg-[#d30707] text-white border border-white/25 flex items-center justify-center transition-colors shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Bespoke Santa Claus & Snowy London Artwork */}
            <div className="relative aspect-[16/9] w-full bg-[#121212] overflow-hidden">
              <img
                src={withBasePath('/assets/holiday/santa-royal-christmas-uk.jpg')}
                alt="Santa Claus in a Royal Crimson velvet coat greeting British households in snowy London"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/30 to-black/25 pointer-events-none" />

              <div className="absolute top-3.5 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-amber-300/40 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{g.festive.badge}</span>
              </div>

              <div className="absolute bottom-3 left-5 right-5">
                <p className="text-amber-300 text-xs font-extrabold uppercase tracking-widest">
                  {g.festive.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight mt-0.5">
                  {g.festive.headline}
                </h2>
              </div>
            </div>

            {/* Santa's Festive Message & Offer Details */}
            <div className="p-6 space-y-5">
              <p className="text-sm text-[#d4d4d4] leading-relaxed">{g.festive.body}</p>

              {/* Festive Perks Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#242424] border border-amber-400/25 p-3.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    {g.festive.perk1Label}
                  </p>
                  <p className="text-sm font-bold text-white mt-1">{g.festive.perk1Title}</p>
                  <p className="text-xs text-[#a6a6a6] mt-0.5">{g.festive.perk1Desc}</p>
                </div>

                <div className="rounded-xl bg-[#242424] border border-[#d30707]/30 p-3.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#ff6b6b]">
                    {g.festive.perk2Label}
                  </p>
                  <p className="text-sm font-bold text-white mt-1">{g.festive.perk2Title}</p>
                  <p className="text-xs text-[#a6a6a6] mt-0.5">{g.festive.perk2Desc}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    handleCloseModal();
                    onExplorePlans();
                  }}
                  className="rb-pill-cta w-full sm:flex-1 py-3 px-5 rounded-full text-sm font-bold text-white inline-flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <span>{g.festive.ctaPlans}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleCloseModal();
                    onClaimTrial();
                  }}
                  className="w-full sm:w-auto py-3 px-5 rounded-full bg-[#242424] hover:bg-[#303030] border border-white/15 text-sm font-bold text-white inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 text-[#ff4a4a] fill-[#ff4a4a]" />
                  <span>{g.festive.ctaTrial}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
