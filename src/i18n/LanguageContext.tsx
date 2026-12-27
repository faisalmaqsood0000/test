import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  LanguageCode,
  LANGUAGES,
  LanguageOption,
  TRANSLATIONS,
  TranslationDict,
} from './translations';
import { getGlobalStrings, GlobalSiteStrings } from './globalStrings';
import { getSubpageStrings, SubpageStrings } from './subpageStrings';
import {
  EXTENDED_CONTENT_STRINGS,
  ExtendedContentStrings,
} from './extendedContentStrings';
import {
  getLocalizedPagesAndSeo,
  LocalizedPagesAndSeoPack,
} from './localizedPagesAndSeo';
import {
  extractLangFromPath,
  switchPathLanguage,
  withLangBasePath,
} from '../utils/siteBase';

export const LANG_URL_CHANGE_EVENT = 'rb:lang-url-change';

interface LanguageContextValue {
  language: LanguageCode;
  languageMeta: LanguageOption;
  isRtl: boolean;
  setLanguage: (code: LanguageCode, options?: { syncUrl?: boolean }) => void;
  langPath: (internalPath: string) => string;
  t: TranslationDict;
  g: GlobalSiteStrings;
  sp: SubpageStrings;
  ec: ExtendedContentStrings;
  lp: LocalizedPagesAndSeoPack;
}

const STORAGE_KEY = 'bsiptv_lang';

const defaultMeta = LANGUAGES[0];

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  languageMeta: defaultMeta,
  isRtl: false,
  setLanguage: () => {},
  langPath: (p: string) => withLangBasePath(p, 'en'),
  t: TRANSLATIONS.en,
  g: getGlobalStrings('en'),
  sp: getSubpageStrings('en'),
  ec: EXTENDED_CONTENT_STRINGS.en,
  lp: getLocalizedPagesAndSeo('en'),
});

function readInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';
  const pathLang = extractLangFromPath(window.location.pathname) as LanguageCode;
  if (pathLang && pathLang in TRANSLATIONS) {
    return pathLang;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
    if (saved && saved in TRANSLATIONS) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

const HTML_LANG_MAP: Record<LanguageCode, string> = {
  en: 'en-GB',
  zh: 'zh-CN',
  pt: 'pt-PT',
  hu: 'hu-HU',
  pl: 'pl-PL',
  ar: 'ar',
  fr: 'fr-FR',
  es: 'es-ES',
  de: 'de-DE',
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(readInitialLanguage);

  const languageMeta = useMemo(
    () => LANGUAGES.find((l) => l.code === language) || defaultMeta,
    [language]
  );

  const isRtl = languageMeta.dir === 'rtl';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = HTML_LANG_MAP[language] || 'en-GB';
      document.documentElement.dir = languageMeta.dir;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language, languageMeta.dir]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      const pathLang = extractLangFromPath(window.location.pathname) as LanguageCode;
      if (pathLang in TRANSLATIONS) {
        setLanguageState(pathLang);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setLanguage = useCallback(
    (code: LanguageCode, options?: { syncUrl?: boolean }) => {
      if (!(code in TRANSLATIONS)) return;
      setLanguageState(code);
      const shouldSyncUrl = options?.syncUrl !== false;
      if (shouldSyncUrl && typeof window !== 'undefined') {
        const nextUrl =
          switchPathLanguage(window.location.pathname, code) +
          window.location.search +
          window.location.hash;
        if (window.location.pathname + window.location.search + window.location.hash !== nextUrl) {
          window.history.pushState({ lang: code }, '', nextUrl);
          window.dispatchEvent(
            new CustomEvent(LANG_URL_CHANGE_EVENT, {
              detail: { pathname: switchPathLanguage(window.location.pathname, code), lang: code },
            })
          );
        }
      }
    },
    []
  );

  const langPath = useCallback(
    (internalPath: string) => withLangBasePath(internalPath, language),
    [language]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      languageMeta,
      isRtl,
      setLanguage,
      langPath,
      t: TRANSLATIONS[language],
      g: getGlobalStrings(language),
      sp: getSubpageStrings(language),
      ec: EXTENDED_CONTENT_STRINGS[language] || EXTENDED_CONTENT_STRINGS.en,
      lp: getLocalizedPagesAndSeo(language),
    }),
    [language, languageMeta, isRtl, setLanguage, langPath]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
