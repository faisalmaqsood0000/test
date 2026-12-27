import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Globe,
  Play,
  Home,
  CreditCard,
  Tv,
  Star,
  MonitorSmartphone,
  BookOpen,
  Newspaper,
  HelpCircle,
  Headphones,
  Coins,
} from 'lucide-react';
import { CurrencyCode, CURRENCIES } from '../data/pricing';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES, LanguageCode } from '../i18n/translations';
import { ThemedSelect, ThemedSelectOption } from './ThemedSelect';
import { withBasePath } from '../utils/siteBase';

export type NavView =
  | 'home'
  | 'pricing'
  | 'channels'
  | 'reviews'
  | 'devices'
  | 'guide'
  | 'blog'
  | 'free-trial'
  | 'epl-12m'
  | 'epl-sub'
  | 'faq'
  | 'contact'
  | 'admin';

interface NavbarProps {
  currentView: NavView;
  onNavigate: (view: NavView) => void;
  onOpenTrialModal: () => void;
  currency: CurrencyCode;
  onCurrencyChange: (c: CurrencyCode) => void;
}

const CURRENCY_OPTIONS: ThemedSelectOption[] = Object.values(CURRENCIES).map((c) => ({
  value: c.code,
  label: `${c.symbol} ${c.code}`,
  sublabel: c.name,
}));

const LANGUAGE_OPTIONS: ThemedSelectOption[] = LANGUAGES.map((l) => ({
  value: l.code,
  label: `${l.flag} ${l.code.toUpperCase()}`,
  sublabel: l.nativeLabel,
}));

const MOBILE_LANGUAGE_OPTIONS: ThemedSelectOption[] = LANGUAGES.map((l) => ({
  value: l.code,
  label: `${l.flag} ${l.nativeLabel}`,
  badge: l.code.toUpperCase(),
}));

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenTrialModal,
  currency,
  onCurrencyChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, langPath, t, g } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const arDesktopLabels: Partial<Record<NavView, string>> = {
    pricing: 'الأسعار',
    channels: 'القنوات',
    reviews: 'التقييمات',
    devices: 'الأجهزة',
    guide: 'الدليل',
    faq: 'الأسئلة',
  };

  const navLinks: {
    id: NavView;
    label: string;
    desktopLabel: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: t.nav.home, desktopLabel: t.nav.home, href: langPath('/'), icon: Home },
    {
      id: 'pricing',
      label: t.nav.pricing,
      desktopLabel:
        language === 'en' ? 'Pricing' : language === 'ar' ? arDesktopLabels.pricing! : t.nav.pricing,
      href: langPath('/pricing'),
      icon: CreditCard,
    },
    {
      id: 'channels',
      label: t.nav.channels,
      desktopLabel:
        language === 'en' ? 'Channels' : language === 'ar' ? arDesktopLabels.channels! : t.nav.channels,
      href: langPath('/channel-list'),
      icon: Tv,
    },
    {
      id: 'reviews',
      label: g.nav.reviews,
      desktopLabel: language === 'ar' ? arDesktopLabels.reviews! : g.nav.reviews,
      href: langPath('/reviews'),
      icon: Star,
    },
    {
      id: 'devices',
      label: t.nav.devices,
      desktopLabel:
        language === 'en' ? 'Devices' : language === 'ar' ? arDesktopLabels.devices! : t.nav.devices,
      href: langPath('/devices'),
      icon: MonitorSmartphone,
    },
    {
      id: 'guide',
      label: t.nav.guide,
      desktopLabel:
        language === 'en' ? 'Guide' : language === 'ar' ? arDesktopLabels.guide! : t.nav.guide,
      href: langPath('/iptv-guide'),
      icon: BookOpen,
    },
    { id: 'blog', label: t.nav.blog, desktopLabel: t.nav.blog, href: langPath('/blog'), icon: Newspaper },
    {
      id: 'faq',
      label: t.nav.faq,
      desktopLabel: language === 'ar' ? arDesktopLabels.faq! : t.nav.faq,
      href: langPath('/faq'),
      icon: HelpCircle,
    },
    {
      id: 'contact',
      label: t.nav.contact,
      desktopLabel: t.nav.contact,
      href: langPath('/contact'),
      icon: Headphones,
    },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: NavView) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1a1a1a]/96 backdrop-blur-xl border-b border-[#d30707]/30 shadow-[0_8px_30px_rgba(0,0,0,0.5)]'
          : 'bg-[#1f1f1f]/90 backdrop-blur-md border-b border-white/8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-3">
          {/* Official Royal British IPTV Logo */}
          <a
            href={langPath('/')}
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 group focus:outline-none shrink-0"
            aria-label="Royal British IPTV UK Home"
          >
            <img
              src={withBasePath('/assets/aistudio/Main_Logo_2_997422bf.png')}
              alt="Royal British IPTV UK Logo"
              className="h-8 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </a>

          {/* Desktop Navigation with Crisp Icons */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5 2xl:gap-1 min-w-0 overflow-hidden"
          >
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentView === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`inline-flex items-center gap-1 2xl:gap-1.5 px-2 2xl:px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#d30707] text-white shadow-md shadow-[#d30707]/35'
                      : 'text-[#d4d4d4] hover:text-white hover:bg-white/8'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-white' : 'text-[#ff4a4a]'
                    }`}
                  />
                  <span>{link.desktopLabel}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Controls: Language Dropdown + Currency Dropdown + Trial CTA */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            <div className="shrink-0" data-testid="desktop-language-selector">
              <ThemedSelect
                id="desktop-language-select"
                ariaLabel="Select Website Language"
                size="sm"
                alignMenu="right"
                menuMinWidthClass="min-w-[185px]"
                buttonClassName="px-3 py-1.5 whitespace-nowrap"
                value={language}
                onChange={(val) => setLanguage(val as LanguageCode)}
                options={LANGUAGE_OPTIONS}
              />
            </div>

            <div className="shrink-0" data-testid="desktop-currency-selector">
              <ThemedSelect
                id="desktop-currency-select"
                ariaLabel="Select Display Currency"
                size="sm"
                alignMenu="right"
                menuMinWidthClass="min-w-[160px]"
                buttonClassName="px-3 py-1.5 whitespace-nowrap"
                value={currency}
                onChange={(val) => onCurrencyChange(val as CurrencyCode)}
                options={CURRENCY_OPTIONS}
              />
            </div>

            <button
              type="button"
              onClick={onOpenTrialModal}
              className="rb-pill-cta inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-white transition-transform active:scale-95 whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{t.nav.freeTrial}</span>
            </button>
          </div>

          {/* Tablet / Mobile Actions */}
          <div className="xl:hidden flex items-center gap-2">
            <div className="hidden sm:block shrink-0">
              <ThemedSelect
                ariaLabel="Select Website Language"
                size="sm"
                alignMenu="right"
                menuMinWidthClass="min-w-[175px]"
                buttonClassName="px-3 py-1.5 whitespace-nowrap"
                value={language}
                onChange={(val) => setLanguage(val as LanguageCode)}
                options={LANGUAGE_OPTIONS}
              />
            </div>

            <button
              type="button"
              onClick={onOpenTrialModal}
              className="rb-pill-cta px-3.5 py-2 rounded-full text-xs font-bold text-white whitespace-nowrap"
            >
              {t.nav.freeTrial}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl bg-[#2a2a2a] border border-white/10 text-white hover:border-[#d30707]/60 transition-colors"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer with Premium Tab Icons */}
      {mobileMenuOpen && (
        <div
          data-testid="mobile-nav-drawer"
          className="xl:hidden bg-[#161616] border-t border-[#d30707]/30 px-4 pt-4 pb-6 space-y-4 shadow-2xl animate-fadeIn max-h-[82vh] overflow-y-auto"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentView === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`group flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                    isActive
                      ? 'rb-crimson-gradient border-[#ff4a4a]/60 text-white shadow-md shadow-[#d30707]/30'
                      : 'bg-[#222222] border-white/8 text-[#e5e5e5] hover:border-[#d30707]/50 hover:text-white'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-white/18 text-white'
                        : 'bg-[#161616] border border-white/10 text-[#ff4a4a] group-hover:border-[#d30707]/50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="truncate">{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#999999] mb-1.5">
                {t.nav.language}
              </span>
              <ThemedSelect
                id="mobile-language-select"
                ariaLabel="Select Website Language"
                leadingIcon={<Globe className="w-4 h-4" />}
                value={language}
                onChange={(val) => setLanguage(val as LanguageCode)}
                options={MOBILE_LANGUAGE_OPTIONS}
              />
            </div>

            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#999999] mb-1.5">
                {t.nav.currency}
              </span>
              <ThemedSelect
                id="mobile-currency-select"
                ariaLabel="Select Display Currency"
                leadingIcon={<Coins className="w-4 h-4" />}
                value={currency}
                onChange={(val) => onCurrencyChange(val as CurrencyCode)}
                options={CURRENCY_OPTIONS}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('free-trial');
            }}
            className="w-full py-3 rounded-full rb-pill-cta text-white text-sm font-bold flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>{g.nav.claimFreeTrial}</span>
          </button>
        </div>
      )}
    </header>
  );
};
