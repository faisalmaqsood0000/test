import React from 'react';
import { ShieldCheck, Globe, Play, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../data/pricing';
import { NavView } from './Navbar';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGES } from '../i18n/translations';
import { withBasePath, withLangBasePath } from '../utils/siteBase';
import {
  BankTransferIcon,
  BitcoinIcon,
  EthereumIcon,
  PayPalIcon,
  UsdtIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface FooterProps {
  onNavigate: (view: NavView) => void;
  onNavigatePath?: (internalPath: string) => void;
  onOpenTrialModal: () => void;
}

declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      toggle?: () => void;
    };
  }
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onNavigatePath,
  onOpenTrialModal,
}) => {
  const { language, setLanguage, g, ec, lp, langPath } = useLanguage();

  const footerWhatsAppUrl = buildWhatsAppLink({
    source: 'Website Footer — WhatsApp Support',
    message:
      'Hello Royal British IPTV UK! I would like help choosing a subscription plan or activating a free 6-hour trial.',
  });

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, view: NavView) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(view);
  };

  return (
    <footer className="bg-[#161616] border-t border-[#d30707]/25 pt-16 pb-24 sm:pb-12 text-[#b0b0b0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-3 space-y-5">
            <a
              href={langPath('/')}
              onClick={(e) => handleNav(e, 'home')}
              className="inline-flex items-center gap-3 focus:outline-none"
            >
              <img
                src={withBasePath('/assets/aistudio/Main_Logo_2_997422bf.png')}
                alt="Royal British IPTV UK"
                className="h-11 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-[#a6a6a6] leading-relaxed max-w-sm">{g.footer.desc}</p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={footerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-500/15 text-emerald-400 hover:bg-[#25D366] hover:text-white border border-emerald-500/30 transition-colors text-xs font-bold whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span dir="ltr">{CONTACT_INFO.whatsappDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => window.Tawk_API?.maximize?.()}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#d30707]/15 text-[#ff6b6b] hover:bg-[#d30707] hover:text-white border border-[#d30707]/35 transition-colors text-xs font-bold whitespace-nowrap"
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                <span>{g.footer.liveChatBtn}</span>
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              {g.footer.exploreTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={langPath('/pricing')}
                  onClick={(e) => handleNav(e, 'pricing')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkPlans}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/channel-list')}
                  onClick={(e) => handleNav(e, 'channels')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkChannels}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/movies')}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/movies');
                    }
                  }}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {ec.catalog.moviesCatalogBtn}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/series')}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    if (onNavigatePath) {
                      e.preventDefault();
                      onNavigatePath('/series');
                    }
                  }}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {ec.catalog.seriesCatalogBtn}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/reviews')}
                  onClick={(e) => handleNav(e, 'reviews')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkReviews}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/devices')}
                  onClick={(e) => handleNav(e, 'devices')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkDevices}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/iptv-guide')}
                  onClick={(e) => handleNav(e, 'guide')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkGuide}
                </a>
              </li>
            </ul>
          </div>

          {/* Support & Resources Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest">
              {g.footer.supportTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={langPath('/free-iptv-trial-uk')}
                  onClick={(e) => handleNav(e, 'free-trial')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkTrial}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/iptv-subscription-12-months-english-premier-league')}
                  onClick={(e) => handleNav(e, 'epl-12m')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {lp.epl.footerLink12m}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/subscription-epl-iptv')}
                  onClick={(e) => handleNav(e, 'epl-sub')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {lp.epl.footerLinkSub}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/blog')}
                  onClick={(e) => handleNav(e, 'blog')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkBlog}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/faq')}
                  onClick={(e) => handleNav(e, 'faq')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkFaq}
                </a>
              </li>
              <li>
                <a
                  href={langPath('/contact')}
                  onClick={(e) => handleNav(e, 'contact')}
                  className="hover:text-[#ff4a4a] transition-colors"
                >
                  {g.footer.linkContact}
                </a>
              </li>
              <li>
                <a
                  href={footerWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:text-white transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span dir="ltr">WhatsApp: {CONTACT_INFO.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Trial CTA Column */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl bg-[#1f1f1f] border border-[#d30707]/30 p-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={withBasePath('/assets/aistudio/FavIcon_11d6a9b1.png')}
                  alt="Royal British IPTV crest"
                  className="w-7 h-7 object-contain"
                />
                <span className="text-sm font-bold text-white">{g.footer.trialCardTitle}</span>
              </div>
              <p className="text-xs text-[#a6a6a6] leading-relaxed">{g.footer.trialCardSub}</p>
              <button
                type="button"
                onClick={onOpenTrialModal}
                className="rb-pill-cta w-full py-2.5 rounded-full text-xs font-bold text-white inline-flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>{g.footer.trialCardBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Accepted Payment Methods Bar (PayPal, UK Bank Transfer & Crypto) */}
        <div
          data-testid="footer-payment-methods"
          className="py-6 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-[#d4d4d4]">
            <ShieldCheck className="w-4 h-4 text-[#d30707] shrink-0" />
            <span>{g.footer.paymentTitle}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#202020] border border-white/10 text-xs font-bold text-white">
              <PayPalIcon className="w-5 h-5 shrink-0" />
              <span>PayPal</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#202020] border border-white/10 text-xs font-bold text-white">
              <BankTransferIcon className="w-5 h-5 shrink-0" />
              <span>{g.footer.bankTransfer}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#202020] border border-white/10 text-xs font-bold text-white">
              <BitcoinIcon className="w-5 h-5 shrink-0" />
              <span>Bitcoin (BTC)</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#202020] border border-white/10 text-xs font-bold text-white">
              <UsdtIcon className="w-5 h-5 shrink-0" />
              <span>USDT (Tether)</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#202020] border border-white/10 text-xs font-bold text-white">
              <EthereumIcon className="w-5 h-5 shrink-0" />
              <span>Ethereum (ETH)</span>
            </div>
          </div>
        </div>

        {/* Crawlable Multilingual Directories Bar */}
        <nav
          aria-label={lp.seo.footerLanguagesLabel}
          data-testid="footer-language-directories"
          className="py-5 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#b8b8b8] shrink-0">
            <Globe className="w-3.5 h-3.5 text-[#d30707]" />
            <span>{lp.seo.footerLanguagesLabel}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-1.5">
            {LANGUAGES.map((lang) => {
              const isActive = language === lang.code;
              return (
                <a
                  key={lang.code}
                  href={withLangBasePath('/', lang.code)}
                  hrefLang={lang.code === 'en' ? 'en-GB' : lang.code}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    setLanguage(lang.code);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#d30707]/25 text-white border border-[#d30707]/50'
                      : 'bg-[#1f1f1f] text-[#b0b0b0] hover:text-white border border-white/8 hover:border-white/20'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.nativeLabel}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Bottom Legal & Trust Strip */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#888888]">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.brandName} ({CONTACT_INFO.website.replace(/^https?:\/\/|\/$/g, '')}). {g.footer.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#a6a6a6]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d30707]" />
              <span>{g.footer.encrypted}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#a6a6a6]">
              <Globe className="w-3.5 h-3.5 text-[#d30707]" />
              <span>{g.footer.coverage}</span>
            </span>
            <a
              href={withBasePath('/reviews-feed.xml')}
              className="text-[#888888] hover:text-white transition-colors"
            >
              {g.footer.reviewsFeed}
            </a>
            <a
              href={withBasePath('/sitemap.xml')}
              className="text-[#888888] hover:text-white transition-colors"
            >
              Sitemap
            </a>
            <a
              href={withBasePath('/llms.txt')}
              className="text-[#888888] hover:text-white transition-colors"
            >
              LLMs.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
