import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const WELCOME_VOICE_SCRIPT =
  'Welcome to Royal British IPTV UK. Stream thirty thousand two hundred thirty-five live UK and global channels in crystal-clear 4K Ultra HD with zero buffering. Claim your free six-hour trial today or chat with our twenty-four seven British support team on WhatsApp.';

const SESSION_PLAYED_KEY = 'rbi_welcome_voice_played_v1';
const SESSION_DISMISSED_KEY = 'rbi_welcome_voice_dismissed_v1';
const MUTED_PREF_KEY = 'rbi_welcome_voice_muted_v1';

function pickBritishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const preferred =
    voices.find(
      (v) =>
        /en[-_]GB/i.test(v.lang) &&
        /Google UK English|Daniel|Serena|Arthur|Martha|Libby|Ryan/i.test(v.name)
    ) ||
    voices.find((v) => /en[-_]GB/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang));
  return preferred || voices[0];
}

export const WelcomeVoicePlayer: React.FC = () => {
  const { ec } = useLanguage();
  const [isSupported, setIsSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isDismissed, setIsDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(MUTED_PREF_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const hasPlayedRef = useRef(false);

  const speakWelcome = useCallback((forceReplay = false) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
    if (!forceReplay && hasPlayedRef.current) return false;

    try {
      const synth = window.speechSynthesis;
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(WELCOME_VOICE_SCRIPT);
      utterance.lang = 'en-GB';
      utterance.rate = 0.96;
      utterance.pitch = 1.0;
      utterance.volume = 0.92;

      const voices = synth.getVoices();
      const britishVoice = pickBritishVoice(voices);
      if (britishVoice) {
        utterance.voice = britishVoice;
      }

      utterance.onstart = () => {
        hasPlayedRef.current = true;
        setIsSpeaking(true);
        try {
          sessionStorage.setItem(SESSION_PLAYED_KEY, '1');
        } catch {
          // Ignore storage restrictions
        }
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      synth.speak(utterance);
      return true;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    setIsSupported(true);

    if (isMuted || isDismissed) return;

    let alreadyPlayedThisSession = false;
    try {
      alreadyPlayedThisSession = sessionStorage.getItem(SESSION_PLAYED_KEY) === '1';
    } catch {
      alreadyPlayedThisSession = false;
    }

    if (alreadyPlayedThisSession) {
      hasPlayedRef.current = true;
      return;
    }

    const attemptAutoPlay = () => {
      if (hasPlayedRef.current) return;
      speakWelcome(false);
    };

    const timer = window.setTimeout(attemptAutoPlay, 650);

    const handleFirstGesture = () => {
      if (!hasPlayedRef.current) {
        speakWelcome(false);
      }
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    const synth = window.speechSynthesis;
    const handleVoicesChanged = () => {
      if (!hasPlayedRef.current && !isMuted && !isDismissed) {
        attemptAutoPlay();
      }
    };
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', handleVoicesChanged);
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
      if (typeof synth.removeEventListener === 'function') {
        synth.removeEventListener('voiceschanged', handleVoicesChanged);
      }
    };
  }, [isMuted, isDismissed, speakWelcome]);

  if (!isSupported || isDismissed) return null;

  const handleToggle = () => {
    if (isSpeaking) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
      setIsSpeaking(false);
      setIsMuted(true);
      try {
        localStorage.setItem(MUTED_PREF_KEY, 'true');
      } catch {
        // Ignore
      }
      return;
    }

    if (isMuted) {
      setIsMuted(false);
      try {
        localStorage.setItem(MUTED_PREF_KEY, 'false');
      } catch {
        // Ignore
      }
      speakWelcome(true);
    } else {
      speakWelcome(true);
    }
  };

  const handleCloseSpeaker = () => {
    hasPlayedRef.current = true;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
    setIsSpeaking(false);
    setIsDismissed(true);
    try {
      sessionStorage.setItem(SESSION_DISMISSED_KEY, '1');
      sessionStorage.setItem(SESSION_PLAYED_KEY, '1');
    } catch {
      // Ignore
    }
  };

  return (
    <div className="relative inline-flex items-center" data-testid="welcome-voice-widget">
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isSpeaking ? ec.voiceWidget.playingTooltip : ec.voiceWidget.replayTooltip}
        title={isSpeaking ? ec.voiceWidget.playingTooltip : ec.voiceWidget.replayTooltip}
        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border shadow-lg flex items-center justify-center transition-all duration-300 active:scale-95 group relative ${
          isSpeaking
            ? 'rb-crimson-gradient border-[#ff4a4a] text-white shadow-[#d30707]/40'
            : 'bg-[#181818]/95 hover:bg-[#242424] border-white/15 hover:border-[#d30707]/60 text-[#e5e5e5] hover:text-white'
        }`}
      >
        {isMuted && !isSpeaking ? (
          <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-[#999999]" />
        ) : (
          <Volume2
            className={`w-4 h-4 sm:w-5 sm:h-5 ${
              isSpeaking ? 'text-white animate-pulse' : 'text-[#ff4a4a]'
            }`}
          />
        )}
        <span className="absolute left-13 top-1/2 -translate-y-1/2 bg-[#161616] border border-white/15 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
          {isSpeaking ? ec.voiceWidget.playingTooltip : ec.voiceWidget.replayTooltip}
        </span>
      </button>

      {/* Cross Icon to Close Speaker Widget */}
      <button
        type="button"
        onClick={handleCloseSpeaker}
        data-testid="close-welcome-voice-btn"
        aria-label={ec.voiceWidget.closeLabel}
        title={ec.voiceWidget.closeLabel}
        className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#161616] hover:bg-[#d30707] text-[#e5e5e5] hover:text-white border border-white/30 hover:border-[#ff4a4a] shadow-md flex items-center justify-center transition-colors duration-200"
      >
        <X className="w-3 h-3 stroke-[2.5]" />
      </button>
    </div>
  );
};
