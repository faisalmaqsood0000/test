import { LanguageCode } from './translations';

export interface EplFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LocalizedEplPageStrings {
  homeCard1Tag: string;
  homeCard1Title: string;
  homeCard1Desc: string;
  homeCard2Tag: string;
  homeCard2Title: string;
  homeCard2Desc: string;
  footerLink12m: string;
  footerLinkSub: string;
  badge12m: string;
  badgeSub: string;
  h1Start12m: string;
  h1Highlight12m: string;
  h1StartSub: string;
  h1HighlightSub: string;
  desc12m: string;
  descSub: string;
  ctaOrder12mPrefix: string;
  ctaOrderSub: string;
  ctaTrial: string;
  stat1Label: string;
  stat2Label: string;
  stat3Label: string;
  pricingKicker: string;
  pricingTitle12m: string;
  pricingTitleSub: string;
  pricingSub: string;
  bundleKicker: string;
  bundleTitle: string;
  bundleDiscount: string;
  choiceBadge: string;
  orderBtnPrefix: string;
  archKicker12m: string;
  archKickerSub: string;
  archTitle12m: string;
  archTitleSub: string;
  archDesc12m: string;
  archDescSub: string;
  archFeatures: Array<{ title: string; text: string }>;
  bouquets: Array<{ name: string; detail: string }>;
  crossKicker: string;
  crossDesc: string;
  crossBtnSub: string;
  crossBtn12m: string;
  crossBtnChannels: string;
  crossBtnWhatsapp: string;
  faqKicker: string;
  faqTitle12m: string;
  faqTitleSub: string;
  faqs12m: EplFaqItem[];
  faqsSub: EplFaqItem[];
}

export interface LocalizedCommunityReviewsStrings {
  backHome: string;
  h1: string;
  subtitle: string;
  avgRating: string;
  verifiedReviews: string;
  loading: string;
  emptyTitle: string;
  emptyCta: string;
  verifiedBadge: string;
  repliesTitle: string;
}

export interface LocalizedSeoRouteCopy {
  homeTitle: string;
  homeDescription: string;
  homeKeywords: string[];
  homeHeroBadge: string;
  homeHeroH1: string;
  pricingTitle: string;
  pricingDescription: string;
  channelsTitle: string;
  channelsDescription: string;
  devicesTitle: string;
  devicesDescription: string;
  guideTitle: string;
  guideDescription: string;
  blogTitle: string;
  blogDescription: string;
  freeTrialTitle: string;
  freeTrialDescription: string;
  epl12mTitle: string;
  epl12mDescription: string;
  eplSubTitle: string;
  eplSubDescription: string;
  reviewsTitle: string;
  reviewsDescription: string;
  communityReviewsTitle: string;
  communityReviewsDescription: string;
  faqTitle: string;
  faqDescription: string;
  contactTitle: string;
  contactDescription: string;
  ssrCtaPrimary: string;
  ssrCtaSecondary: string;
  ssrStatChannels: string;
  ssrStatMovies: string;
  ssrStatUptime: string;
  ssrLangSwitcherTitle: string;
  footerLanguagesLabel: string;
}

export interface LocalizedPagesAndSeoPack {
  epl: LocalizedEplPageStrings;
  communityReviews: LocalizedCommunityReviewsStrings;
  seo: LocalizedSeoRouteCopy;
}

export const LOCALIZED_PAGES_AND_SEO: Record<LanguageCode, LocalizedPagesAndSeoPack> = {
  en: {
    epl: {
      homeCard1Tag: 'Full Season 4K Pass · £60/Year',
      homeCard1Title: 'IPTV Subscription 12 Months English Premier League',
      homeCard1Desc:
        'All 380 EPL fixtures, Saturday 3pm international English feeds, Sky Sports UHD & TNT Sports.',
      homeCard2Tag: '6, 12 & 24 Month EPL Plans',
      homeCard2Title: 'Subscription EPL IPTV UK — Live Matchday Hub',
      homeCard2Desc:
        'Compare flexible English Premier League IPTV plans with instant WhatsApp activation & 6h trial.',
      footerLink12m: '12 Months English Premier League IPTV',
      footerLinkSub: 'Subscription EPL IPTV UK',
      badge12m: 'United Kingdom IPTV & British IPTV Subscription Plans · 380 Live EPL Fixtures',
      badgeSub: 'United Kingdom IPTV & British IPTV Subscription Plans · 4K 60fps Premier League',
      h1Start12m: 'IPTV Subscription 12 Months',
      h1Highlight12m: 'English Premier League',
      h1StartSub: 'Subscription EPL IPTV —',
      h1HighlightSub: '4K English Premier League UK',
      desc12m:
        'Lock in our flagship 12-month English Premier League IPTV subscription (£60/year) as part of our United Kingdom IPTV & British IPTV Subscription Plans. Stream all 380 live EPL matches, Saturday 3pm English feeds, Sky Sports 4K UHD, TNT Sports Ultimate, 30,235 live channels, and 15,739 movies & series with instant WhatsApp activation.',
      descSub:
        'Get an anti-freeze Subscription EPL IPTV pass engineered for British football supporters. Compare our 6-month, 12-month, and 24-month United Kingdom IPTV & British IPTV Subscription Plans with true 4K 60fps Premier League feeds, Saturday 3pm coverage, multi-device 20% discounts, and 24/7 UK WhatsApp support.',
      ctaOrder12mPrefix: 'Order 12-Month EPL Plan',
      ctaOrderSub: 'Order Subscription EPL IPTV on WhatsApp',
      ctaTrial: 'Claim Free 6-Hour EPL Trial',
      stat1Label: 'Live EPL Fixtures + 3PMs',
      stat2Label: 'Global Sports Channels',
      stat3Label: 'Anti-Freeze UK Nodes',
      pricingKicker: 'United Kingdom IPTV & British IPTV Subscription Plans',
      pricingTitle12m: '12-Month English Premier League Plan & Multi-Year Savings',
      pricingTitleSub: 'Compare Subscription EPL IPTV Packages (6, 12 & 24 Months)',
      pricingSub:
        'Every plan delivers identical 4K Premier League channels, Saturday 3pm fixtures, 30,235 live channels across 232 countries, and 15,739 movies & series—ordered exclusively via WhatsApp.',
      bundleKicker: 'Multi-Room Football Bundle · Up to 4 Devices',
      bundleTitle: 'Select Devices',
      bundleDiscount: '(20% OFF Every Extra Screen)',
      choiceBadge: '#1 EPL 12-Month Choice',
      orderBtnPrefix: 'Order',
      archKicker12m: 'Full-Season EPL Broadcast Coverage',
      archKickerSub: 'Anti-Freeze Matchday Engineering',
      archTitle12m: 'Why UK Fans Choose a 12-Month English Premier League IPTV Plan',
      archTitleSub: 'Built Specifically for Live Subscription EPL IPTV in the UK',
      archDesc12m:
        'Instead of paying separate monthly bills across Sky Sports, TNT Sports, and Prime Video, our IPTV subscription 12 months English Premier League package puts every UK televised match and Saturday 3pm fixture inside one organised EPG guide for just £60 a year.',
      archDescSub:
        'Finding a reliable subscription epl iptv service comes down to server capacity at 3:00pm Saturday and 4:30pm Sunday. Royal British IPTV UK runs dedicated UK and European edge nodes with primary and backup 4K/60fps channels so big derbies never freeze.',
      archFeatures: [
        { title: 'Instant 60fps Motion', text: 'Zero ball blur on fast Premier League counter-attacks.' },
        { title: 'UK ISP Friendly', text: 'Smooth on BT, Sky, Virgin Media, TalkTalk & Hyperoptic.' },
        { title: '7-Day EPG & Catch-Up', text: 'Replay Match of the Day and late kick-offs anytime.' },
        { title: '24/7 UK WhatsApp', text: 'Live setup help directly via WhatsApp (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: '50fps / 60fps HDR Premier League Headline Matches' },
        { name: 'Sky Sports Premier League FHD', detail: 'Dedicated 24/7 EPL Live Games, Analysis & Highlights' },
        { name: 'TNT Sports Ultimate 4K', detail: 'Saturday 12:30pm Kick-Offs & Midweek EPL Rounds' },
        { name: 'International 3PM English Feeds', detail: 'Peacock, Optus Sport, Hub Premier & SuperSport EPL' },
        { name: 'Club TV & Matchday Channels', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal & Spurs Coverage' },
        { name: 'Cup & European Football 4K', detail: 'FA Cup, Carabao Cup, UEFA Champions League & Europa' },
      ],
      crossKicker: 'Explore More United Kingdom IPTV & British IPTV Subscription Plans',
      crossDesc:
        'Compare our full EPL packages, browse all 2,484 live sports channels, or claim a free 6-hour trial before subscribing.',
      crossBtnSub: 'Subscription EPL IPTV Plans',
      crossBtn12m: '12 Months English Premier League IPTV',
      crossBtnChannels: 'Browse 30,235 Channels',
      crossBtnWhatsapp: 'WhatsApp Support',
      faqKicker: 'Premier League IPTV FAQ',
      faqTitle12m: 'IPTV Subscription 12 Months English Premier League — Common Questions',
      faqTitleSub: 'Subscription EPL IPTV — Frequently Asked Questions',
      faqs12m: [
        {
          id: 'epl12-1',
          question: 'Does the 12-month English Premier League IPTV subscription include all 380 fixtures?',
          answer:
            'Yes. Our 12-month Royal Pass (£60/year) includes every televised Sky Sports UHD, TNT Sports Ultimate, and international English-commentary 3pm Saturday feed so you never miss a single Premier League fixture across the entire season.',
        },
        {
          id: 'epl12-2',
          question: 'Are Saturday 3pm Premier League kick-offs included in 4K and Full HD?',
          answer:
            'Yes. Alongside UK Sky Sports and TNT Sports channels, every subscription includes dedicated EPL matchday hubs (Peacock, Optus Sport, Hub Premier, SuperSport, and Vidio) carrying every 3pm kick-off in 1080p 60fps and 4K UHD with English commentary.',
        },
        {
          id: 'epl12-3',
          question: 'How fast is activation for the 12 months English Premier League IPTV plan?',
          answer:
            'Activation takes 3 minutes via WhatsApp (+44-7418-378240). Our UK team dispatches your Xtream Codes & M3U credentials and helps you configure Firestick, Samsung/LG Smart TV, Apple TV, or TiviMate immediately.',
        },
        {
          id: 'epl12-4',
          question: 'Can I add extra TVs or Firesticks to my 12-month EPL IPTV subscription?',
          answer:
            'Yes. You can connect up to 4 simultaneous devices on one plan and receive an automatic 20% discount on every additional device—ideal for watching live football in the living room while family watches movies elsewhere.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: 'What is included in a Subscription EPL IPTV UK package?',
          answer:
            'Every Subscription EPL IPTV plan includes 30,235 live UK & international channels across 232 countries, 2,484 dedicated sports channels (Sky Sports 4K, TNT Sports, UEFA Champions League, FA Cup, EFL, F1, UFC & Boxing PPV), plus 15,739 movies & series.',
        },
        {
          id: 'eplsub-2',
          question: 'Which subscription length is best for English Premier League IPTV?',
          answer:
            'Most UK supporters choose our 12-Month Royal Pass (£60/year — £5.00/mo equivalent) to cover the full August-to-May EPL campaign plus pre-season and summer tournaments. We also offer flexible 6-Month (£40) and 24-Month (£100) plans.',
        },
        {
          id: 'eplsub-3',
          question: 'Can I test Subscription EPL IPTV free before paying?',
          answer:
            'Yes. Request our Free 6-Hour UK IPTV Trial via WhatsApp (+44-7418-378240) with zero credit card required to test live 4K bitrate, EPG accuracy, and anti-freeze matchday stability on your own TV.',
        },
        {
          id: 'eplsub-4',
          question: 'Which devices and players work best for 4K 60fps EPL streams?',
          answer:
            'Our servers are optimised for Amazon Firestick 4K/4K Max, Nvidia Shield, Android TV (TiviMate & IPTV Smarters Pro), Samsung Tizen & LG webOS (IBO Player Pro), Apple TV 4K, iPhone, and Android smartphones.',
        },
      ],
    },
    communityReviews: {
      backHome: 'Back to Royal British IPTV UK',
      h1: 'Verified Community & Forum Reviews Archive',
      subtitle:
        'Security-verified UK customer feedback and public discussion board reviews for Royal British IPTV UK — United Kingdom IPTV & British IPTV Subscription Plans.',
      avgRating: 'Avg Rating',
      verifiedReviews: 'Verified Reviews',
      loading: 'Loading verified community reviews...',
      emptyTitle: 'No verified community reviews yet.',
      emptyCta: 'Start Free 6-Hour UK IPTV Trial',
      verifiedBadge: 'Verified',
      repliesTitle: 'Community Discussion Replies',
    },
    seo: {
      homeTitle:
        'British IPTV Subscription – Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans',
      homeDescription:
        'Get a British IPTV Subscription from the Best IPTV Provider in the UK. Explore UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans for British Viewers with 30,235 live channels across 232 countries and 15,739 movies & series.',
      homeKeywords: [
        'British IPTV Subscription',
        'Best IPTV Provider in the UK',
        'UK IPTV Subscription',
        'United Kingdom IPTV',
        'United Kingdom IPTV for British Viewers',
        'United Kingdom IPTV & British IPTV Subscription Plans',
      ],
      homeHeroBadge: 'Best IPTV Provider in the UK · United Kingdom IPTV & British IPTV Subscription Plans',
      homeHeroH1:
        'British IPTV Subscription – Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers',
      pricingTitle: 'United Kingdom IPTV & British IPTV Subscription Plans — 6M, 12M & 24M Pricing',
      pricingDescription:
        'Compare United Kingdom IPTV & British IPTV Subscription Plans (£40/6M, £60/12M, £100/24M) with 20% off extra devices up to 4 screens and instant WhatsApp activation.',
      channelsTitle: '30,235 Live UK & Global IPTV Channels Directory (232 Countries)',
      channelsDescription:
        'Browse 30,235 live channels across 232 countries including 617 UK live channels, Sky Sports 4K, TNT Sports, cinema, kids, and 15,739 movies & series.',
      devicesTitle: 'Compatible IPTV Devices & Apps — Firestick, Smart TV, TiviMate & Apple TV',
      devicesDescription:
        'Step-by-step UK IPTV setup guides for Amazon Firestick 4K, Samsung & LG Smart TVs, Apple TV, Android TV, TiviMate, IPTV Smarters Pro, and IBO Player.',
      guideTitle: '4K UK IPTV Setup & Anti-Freeze Streaming Guide — Royal British IPTV UK',
      guideDescription:
        'Configure Xtream Codes, 7-day UK EPG, and zero-buffer 4K sports playback on Firestick, Smart TV, and Android boxes.',
      blogTitle: 'Royal British IPTV UK Blog — Premier League 4K, Sports & Streaming Guides',
      blogDescription:
        'Read UK IPTV setup tutorials, Premier League 4K streaming guides, Firestick tips, and sports schedules from Royal British IPTV UK.',
      freeTrialTitle: 'Free 6-Hour UK IPTV Trial — Test 4K Premier League & 30,235 Channels',
      freeTrialDescription:
        'Claim your free 6-hour UK IPTV trial with zero credit card via WhatsApp (+44-7418-378240). Test 30,235 live channels across 232 countries and 15,739 movies & series.',
      epl12mTitle: 'IPTV Subscription 12 Months English Premier League (4K UHD UK) — £60/Year',
      epl12mDescription:
        'Watch all 380 English Premier League fixtures in 4K 60fps including Saturday 3pm feeds, Sky Sports UHD & TNT Sports for £60/year with instant WhatsApp setup.',
      eplSubTitle: 'Subscription EPL IPTV UK — Live 4K English Premier League Plans',
      eplSubDescription:
        'Compare 6, 12 & 24-month Subscription EPL IPTV plans with anti-freeze UK servers, Saturday 3pm coverage, 20% off extra devices, and free 6-hour trial.',
      reviewsTitle: 'Verified UK Customer Reviews & Real TV Setup Photos — Royal British IPTV UK',
      reviewsDescription:
        'Read verified UK customer reviews with real living-room TV photos running Royal British IPTV UK in 4K UHD across London, Manchester, Birmingham & Edinburgh.',
      communityReviewsTitle: 'Verified Community & Forum Reviews Archive — Royal British IPTV UK',
      communityReviewsDescription:
        'Security-verified community forum discussions, replies, and UK customer ratings for Royal British IPTV UK.',
      faqTitle: 'Royal British IPTV UK FAQ — Setup, Devices, Pricing & 4K Sports Answers',
      faqDescription:
        'Answers to common questions about British IPTV Subscription plans, multi-device discounts, Firestick setup, 4K sports, and WhatsApp activation.',
      contactTitle: '24/7 UK WhatsApp IPTV Support Desk — Royal British IPTV UK',
      contactDescription:
        'Contact Royal British IPTV UK 24/7 directly via WhatsApp (+44-7418-378240) for instant 3-minute activation, device setup help, and free 6-hour trials.',
      ssrCtaPrimary: 'Get Free 6-Hour Trial',
      ssrCtaSecondary: 'View UK Plans',
      ssrStatChannels: 'Live Channels',
      ssrStatMovies: 'Movies & Series',
      ssrStatUptime: 'Anti-Freeze Uptime',
      ssrLangSwitcherTitle: 'Available Languages & Regional Directories',
      footerLanguagesLabel: 'Languages',
    },
  },

  fr: {
    epl: {
      homeCard1Tag: 'Pass Saison Complète 4K · £60/An',
      homeCard1Title: 'Abonnement IPTV 12 Mois Premier League Anglaise',
      homeCard1Desc:
        'Les 380 matchs de Premier League, flux du samedi 15h en anglais, Sky Sports UHD et TNT Sports.',
      homeCard2Tag: 'Offres EPL 6, 12 & 24 Mois',
      homeCard2Title: 'Abonnement EPL IPTV UK — Hub Matchs en Direct',
      homeCard2Desc:
        'Comparez nos forfaits Premier League flexibles avec activation WhatsApp instantanée et essai 6h.',
      footerLink12m: 'IPTV 12 Mois Premier League Anglaise',
      footerLinkSub: 'Abonnement EPL IPTV Royaume-Uni',
      badge12m: 'Abonnement IPTV Royaume-Uni · 380 Matchs Premier League en Direct',
      badgeSub: 'Abonnement IPTV Britannique · Premier League 4K 60fps Anti-Gel',
      h1Start12m: 'Abonnement IPTV 12 Mois',
      h1Highlight12m: 'Premier League Anglaise',
      h1StartSub: 'Abonnement EPL IPTV —',
      h1HighlightSub: 'Premier League Anglaise 4K UK',
      desc12m:
        'Profitez de notre forfait phare 12 mois Premier League anglaise (£60/an). Regardez les 380 matchs en direct, les rencontres du samedi 15h, Sky Sports 4K UHD, TNT Sports Ultimate, 30 235 chaînes et 15 739 films & séries avec activation immédiate sur WhatsApp.',
      descSub:
        'Choisissez un abonnement EPL IPTV anti-coupure conçu pour les fans de football anglais. Comparez nos offres 6, 12 et 24 mois avec flux 4K 60fps, remise de 20% par appareil supplémentaire et support WhatsApp 24/7.',
      ctaOrder12mPrefix: 'Commander le Pass EPL 12 Mois',
      ctaOrderSub: 'Commander l’Abonnement EPL sur WhatsApp',
      ctaTrial: 'Demander l’Essai Gratuit EPL 6h',
      stat1Label: 'Matchs EPL + Samedi 15h',
      stat2Label: 'Chaînes Sport Mondiales',
      stat3Label: 'Serveurs UK Anti-Gel',
      pricingKicker: 'Offres IPTV Royaume-Uni & Premier League',
      pricingTitle12m: 'Forfait 12 Mois Premier League & Économies Multi-Années',
      pricingTitleSub: 'Comparer les Offres Abonnement EPL IPTV (6, 12 & 24 Mois)',
      pricingSub:
        'Chaque formule inclut toutes les chaînes Premier League 4K, les matchs du samedi 15h, 30 235 chaînes sur 232 pays et 15 739 films & séries — commande directe sur WhatsApp.',
      bundleKicker: 'Pack Multi-Écrans Football · Jusqu’à 4 Appareils',
      bundleTitle: 'Nombre d’Appareils',
      bundleDiscount: '(-20% par Écran Supplémentaire)',
      choiceBadge: 'Choix N°1 EPL 12 Mois',
      orderBtnPrefix: 'Commander',
      archKicker12m: 'Couverture Complète Saison EPL',
      archKickerSub: 'Ingénierie Matchday Anti-Coupure',
      archTitle12m: 'Pourquoi Choisir un Abonnement IPTV 12 Mois Premier League ?',
      archTitleSub: 'Conçu Spécialement pour le Direct EPL IPTV en 4K',
      archDesc12m:
        'Au lieu de cumuler plusieurs abonnements coûteux, notre forfait IPTV 12 mois Premier League regroupe tous les matchs télévisés UK et les matchs du samedi 15h dans un seul guide EPG pour seulement £60 par an.',
      archDescSub:
        'La fiabilité d’un abonnement EPL IPTV dépend de la puissance des serveurs lors des chocs du week-end. Nos serveurs dédiés UK et Europe assurent une fluidité 4K 60fps sans aucune mise en mémoire tampon.',
      archFeatures: [
        { title: 'Fluidité 60fps Native', text: 'Image ultra nette sur chaque action rapide de Premier League.' },
        { title: 'Compatible Tous FAI', text: 'Fluide sur fibres et box UK, Europe et international.' },
        { title: 'EPG 7 Jours & Replay', text: 'Rejouez les résumés et matchs tardifs à tout moment.' },
        { title: 'WhatsApp UK 24/7', text: 'Assistance installation en direct sur WhatsApp (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: 'Grands chocs Premier League en 50/60fps HDR' },
        { name: 'Sky Sports Premier League FHD', detail: 'Matchs EPL 24/7, analyses et temps forts' },
        { name: 'TNT Sports Ultimate 4K', detail: 'Affiches du samedi midi et journées en semaine' },
        { name: 'Flux Internationaux Samedi 15h', detail: 'Peacock, Optus Sport, Hub Premier et SuperSport' },
        { name: 'Chaînes Clubs & Matchday', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal et Spurs' },
        { name: 'Coupes & Europe 4K', detail: 'FA Cup, Carabao Cup, Ligue des Champions et Europa' },
      ],
      crossKicker: 'Découvrir Plus de Forfaits IPTV Royaume-Uni',
      crossDesc:
        'Comparez nos offres EPL, explorez 2 484 chaînes sportives ou profitez d’un essai gratuit de 6 heures.',
      crossBtnSub: 'Forfaits EPL IPTV',
      crossBtn12m: 'Pass 12 Mois Premier League',
      crossBtnChannels: 'Explorer 30 235 Chaînes',
      crossBtnWhatsapp: 'Support WhatsApp',
      faqKicker: 'FAQ IPTV Premier League',
      faqTitle12m: 'Abonnement IPTV 12 Mois Premier League — Questions Fréquentes',
      faqTitleSub: 'Abonnement EPL IPTV — Foire Aux Questions',
      faqs12m: [
        {
          id: 'epl12-1',
          question: 'L’abonnement IPTV 12 mois Premier League inclut-il les 380 matchs ?',
          answer:
            'Oui. Notre Pass Royal 12 mois (£60/an) inclut Sky Sports UHD, TNT Sports Ultimate et tous les flux internationaux du samedi 15h pour ne manquer aucun match de la saison.',
        },
        {
          id: 'epl12-2',
          question: 'Les matchs du samedi à 15h sont-ils inclus en 4K et Full HD ?',
          answer:
            'Oui. Chaque forfait comprend les bouquets internationaux (Peacock, Optus Sport, Hub Premier, SuperSport) diffusant tous les matchs de 15h en 1080p 60fps et 4K UHD.',
        },
        {
          id: 'epl12-3',
          question: 'En combien de temps l’abonnement est-il activé ?',
          answer:
            'L’activation prend 3 minutes via WhatsApp (+44-7418-378240). Nos techniciens vous envoient vos identifiants Xtream Codes et M3U avec guide d’installation.',
        },
        {
          id: 'epl12-4',
          question: 'Puis-je ajouter plusieurs écrans à mon abonnement EPL ?',
          answer:
            'Oui, jusqu’à 4 appareils simultanés avec 20% de réduction automatique sur chaque appareil supplémentaire.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: 'Que comprend un abonnement EPL IPTV ?',
          answer:
            '30 235 chaînes en direct sur 232 pays, 2 484 chaînes sportives (Sky Sports 4K, TNT Sports, Champions League, F1, UFC) et 15 739 films & séries VOD.',
        },
        {
          id: 'eplsub-2',
          question: 'Quelle durée choisir pour la Premier League ?',
          answer:
            'Le forfait 12 mois (£60/an) est le plus populaire pour couvrir toute la saison. Des offres 6 mois (£40) et 24 mois (£100) sont également disponibles.',
        },
        {
          id: 'eplsub-3',
          question: 'Puis-je tester gratuitement avant de m’abonner ?',
          answer:
            'Oui, demandez notre essai gratuit de 6 heures sur WhatsApp (+44-7418-378240), sans carte bancaire.',
        },
        {
          id: 'eplsub-4',
          question: 'Quels appareils sont recommandés pour le 4K 60fps ?',
          answer:
            'Amazon Firestick 4K, Smart TV Samsung/LG, Apple TV 4K, Android TV (TiviMate, IPTV Smarters Pro, IBO Player) et mobiles.',
        },
      ],
    },
    communityReviews: {
      backHome: 'Retour à Royal British IPTV UK',
      h1: 'Archive des Avis Communautaires & Forum Vérifiés',
      subtitle:
        'Avis clients vérifiés et discussions communautaires sécurisées pour Royal British IPTV UK.',
      avgRating: 'Note Moyenne',
      verifiedReviews: 'Avis Vérifiés',
      loading: 'Chargement des avis communautaires vérifiés...',
      emptyTitle: 'Aucun avis communautaire vérifié pour le moment.',
      emptyCta: 'Démarrer l’Essai Gratuit 6 Heures',
      verifiedBadge: 'Vérifié',
      repliesTitle: 'Réponses de la Communauté',
    },
    seo: {
      homeTitle: 'Abonnement IPTV Britannique 4K – Meilleur Fournisseur IPTV UK | Royal British IPTV',
      homeDescription:
        'Abonnement IPTV Royaume-Uni 4K Ultra HD avec 30 235 chaînes en direct dans 232 pays, Premier League 60fps et 15 739 films & séries. Activation WhatsApp en 3 minutes et essai gratuit 6h.',
      homeKeywords: ['Abonnement IPTV UK', 'Meilleur IPTV Royaume-Uni', 'IPTV 4K Premier League', 'Royal British IPTV France'],
      homeHeroBadge: 'Royal British IPTV UK · Meilleur Fournisseur IPTV 4K Royaume-Uni',
      homeHeroH1: 'Abonnement IPTV Britannique 4K – Meilleur Fournisseur IPTV au Royaume-Uni',
      pricingTitle: 'Tarifs Abonnement IPTV Royaume-Uni 4K — Offres 6, 12 & 24 Mois',
      pricingDescription:
        'Découvrez nos tarifs IPTV UK (£40/6M, £60/12M, £100/24M) avec -20% par appareil supplémentaire jusqu’à 4 écrans et activation immédiate sur WhatsApp.',
      channelsTitle: 'Liste des 30 235 Chaînes IPTV UK & Mondiales (232 Pays)',
      channelsDescription:
        'Explorez 30 235 chaînes TV en direct sur 232 pays dont 617 chaînes UK, Sky Sports 4K, TNT Sports, cinéma et 15 739 films & séries.',
      devicesTitle: 'Appareils & Applications IPTV Compatibles — Firestick, Smart TV, TiviMate',
      devicesDescription:
        'Guides d’installation complets pour Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate, IPTV Smarters Pro et IBO Player.',
      guideTitle: 'Guide Installation IPTV 4K & Anti-Coupure — Royal British IPTV UK',
      guideDescription:
        'Configurez Xtream Codes, le guide EPG 7 jours et le streaming 4K fluide sans coupure sur tous vos appareils.',
      blogTitle: 'Blog Royal British IPTV UK — Guides 4K, Premier League & Streaming',
      blogDescription:
        'Tutoriels IPTV 4K, guides Premier League, astuces Firestick et actualités streaming par Royal British IPTV UK.',
      freeTrialTitle: 'Essai IPTV Gratuit 6 Heures — Testez 30 235 Chaînes & Sports 4K',
      freeTrialDescription:
        'Obtenez votre essai gratuit de 6 heures sans carte bancaire via WhatsApp (+44-7418-378240). Testez 30 235 chaînes dans 232 pays en 4K.',
      epl12mTitle: 'Abonnement IPTV 12 Mois Premier League Anglaise (4K UHD) — £60/An',
      epl12mDescription:
        'Regardez les 380 matchs de Premier League en 4K 60fps avec Sky Sports UHD et TNT Sports pour £60/an.',
      eplSubTitle: 'Abonnement EPL IPTV UK — Forfaits Premier League 4K en Direct',
      eplSubDescription:
        'Comparez nos offres EPL IPTV 6, 12 et 24 mois avec serveurs anti-gel, remise multi-écrans et essai gratuit 6h.',
      reviewsTitle: 'Avis Clients Vérifiés & Photos TV Réelles — Royal British IPTV UK',
      reviewsDescription:
        'Consultez les avis vérifiés et photos TV réelles de nos clients utilisant Royal British IPTV UK en 4K.',
      communityReviewsTitle: 'Archive des Avis Forum & Communauté — Royal British IPTV UK',
      communityReviewsDescription:
        'Discussions vérifiées et retours d’expérience communautaires sur Royal British IPTV UK.',
      faqTitle: 'FAQ Royal British IPTV UK — Installation, Appareils, Tarifs & 4K',
      faqDescription:
        'Toutes les réponses sur nos abonnements IPTV 4K, l’installation Firestick/Smart TV et le support WhatsApp 24/7.',
      contactTitle: 'Support IPTV WhatsApp 24/7 — Royal British IPTV UK',
      contactDescription:
        'Contactez notre support 24/7 directement sur WhatsApp (+44-7418-378240) pour une activation en 3 minutes ou un essai gratuit 6h.',
      ssrCtaPrimary: 'Essai Gratuit 6 Heures',
      ssrCtaSecondary: 'Voir les Offres',
      ssrStatChannels: 'Chaînes Live',
      ssrStatMovies: 'Films & Séries',
      ssrStatUptime: 'Stabilité Anti-Gel',
      ssrLangSwitcherTitle: 'Langues & Répertoires Régionaux Disponibles',
      footerLanguagesLabel: 'Langues',
    },
  },

  es: {
    epl: {
      homeCard1Tag: 'Pase Temporada 4K · £60/Año',
      homeCard1Title: 'Suscripción IPTV 12 Meses Premier League Inglesa',
      homeCard1Desc:
        'Los 380 partidos de la EPL, transmisiones del sábado 15h en inglés, Sky Sports UHD y TNT Sports.',
      homeCard2Tag: 'Planes EPL 6, 12 y 24 Meses',
      homeCard2Title: 'Suscripción EPL IPTV UK — Hub de Partidos en Vivo',
      homeCard2Desc:
        'Compara planes flexibles de la Premier League con activación por WhatsApp y prueba gratis de 6h.',
      footerLink12m: 'IPTV 12 Meses Premier League Inglesa',
      footerLinkSub: 'Suscripción EPL IPTV Reino Unido',
      badge12m: 'Planes IPTV Reino Unido · 380 Partidos de Premier League en Vivo',
      badgeSub: 'IPTV Británico 4K 60fps · Especialista Premier League Sin Cortes',
      h1Start12m: 'Suscripción IPTV 12 Meses',
      h1Highlight12m: 'Premier League Inglesa',
      h1StartSub: 'Suscripción EPL IPTV —',
      h1HighlightSub: 'Premier League Inglesa 4K UK',
      desc12m:
        'Asegura nuestro plan anual de 12 meses de la Premier League (£60/año). Disfruta los 380 partidos en vivo, fútbol de sábado 15h, Sky Sports 4K UHD, TNT Sports Ultimate, 30.235 canales y 15.739 películas y series con activación inmediata en WhatsApp.',
      descSub:
        'Obtén una suscripción EPL IPTV anti-cortes creada para aficionados al fútbol inglés. Compara planes de 6, 12 y 24 meses en 4K 60fps con 20% de descuento en pantallas extra y soporte WhatsApp 24/7.',
      ctaOrder12mPrefix: 'Pedir Plan EPL 12 Meses',
      ctaOrderSub: 'Pedir Suscripción EPL IPTV por WhatsApp',
      ctaTrial: 'Solicitar Prueba Gratis EPL 6h',
      stat1Label: 'Partidos EPL + Sábados 15h',
      stat2Label: 'Canales Deportivos Globales',
      stat3Label: 'Servidores UK Sin Cortes',
      pricingKicker: 'Planes IPTV Reino Unido y Premier League',
      pricingTitle12m: 'Plan 12 Meses Premier League y Ahorro Multianual',
      pricingTitleSub: 'Comparar Paquetes Suscripción EPL IPTV (6, 12 y 24 Meses)',
      pricingSub:
        'Todos los planes incluyen canales 4K de la Premier League, 30.235 canales en 232 países y 15.739 películas y series mediante pedido directo por WhatsApp.',
      bundleKicker: 'Pack Multidispositivo Fútbol · Hasta 4 Pantallas',
      bundleTitle: 'Seleccionar Dispositivos',
      bundleDiscount: '(20% DTO. en Cada Pantalla Extra)',
      choiceBadge: 'Opción #1 EPL 12 Meses',
      orderBtnPrefix: 'Pedir',
      archKicker12m: 'Cobertura Total Temporada EPL',
      archKickerSub: 'Ingeniería Anti-Corte en Días de Partido',
      archTitle12m: 'Por Qué Elegir un Plan IPTV de 12 Meses para la Premier League',
      archTitleSub: 'Diseñado Especialmente para Suscripción EPL IPTV en Vivo',
      archDesc12m:
        'En lugar de pagar múltiples facturas mensuales, nuestro paquete anual de Premier League reúne todos los partidos en una sola guía EPG organizada por solo £60 al año.',
      archDescSub:
        'Un servicio EPL IPTV confiable necesita servidores potentes los fines de semana. Operamos nodos dedicados en Reino Unido y Europa en 4K 60fps sin interrupciones.',
      archFeatures: [
        { title: 'Fluidez 60fps Real', text: 'Imagen nítida en cada jugada rápida de la Premier League.' },
        { title: 'Compatible con Todo ISP', text: 'Funciona sin cortes en fibra óptica UK y mundial.' },
        { title: 'Guía EPG 7 Días', text: 'Repeticiones y horarios completos en todo momento.' },
        { title: 'WhatsApp UK 24/7', text: 'Asistencia de instalación en directo (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: 'Partidos estelares de Premier League en 50/60fps HDR' },
        { name: 'Sky Sports Premier League FHD', detail: 'Fútbol EPL 24/7, análisis y resúmenes' },
        { name: 'TNT Sports Ultimate 4K', detail: 'Partidos de sábado mediodía y jornadas entre semana' },
        { name: 'Señales Internacionales 15h', detail: 'Peacock, Optus Sport, Hub Premier y SuperSport' },
        { name: 'Canales de Clubes EPL', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal y Spurs' },
        { name: 'Copas y Europa 4K', detail: 'FA Cup, Carabao Cup, Champions League y Europa' },
      ],
      crossKicker: 'Explora Más Planes IPTV Reino Unido',
      crossDesc:
        'Compara nuestros paquetes EPL, explora 2.484 canales deportivos o solicita una prueba gratuita de 6 horas.',
      crossBtnSub: 'Planes EPL IPTV',
      crossBtn12m: 'IPTV 12 Meses Premier League',
      crossBtnChannels: 'Ver 30.235 Canales',
      crossBtnWhatsapp: 'Soporte WhatsApp',
      faqKicker: 'Preguntas Frecuentes EPL IPTV',
      faqTitle12m: 'Suscripción IPTV 12 Meses Premier League — Dudas Comunes',
      faqTitleSub: 'Suscripción EPL IPTV — Preguntas Frecuentes',
      faqs12m: [
        {
          id: 'epl12-1',
          question: '¿Incluye el plan de 12 meses los 380 partidos de la Premier League?',
          answer:
            'Sí. Nuestro Pase Anual (£60/año) incluye Sky Sports UHD, TNT Sports Ultimate y señales internacionales en inglés para cubrir los 380 partidos.',
        },
        {
          id: 'epl12-2',
          question: '¿Están incluidos los partidos del sábado a las 15:00 en 4K y Full HD?',
          answer:
            'Sí. Incluye canales dedicados internacionales como Peacock, Optus Sport, Hub Premier y SuperSport en 60fps y 4K UHD.',
        },
        {
          id: 'epl12-3',
          question: '¿Cuánto tarda la activación?',
          answer:
            'Solo 3 minutos a través de WhatsApp (+44-7418-378240) con credenciales Xtream Codes y M3U listas para usar.',
        },
        {
          id: 'epl12-4',
          question: '¿Puedo usar varios dispositivos en la misma suscripción?',
          answer:
            'Sí, hasta 4 dispositivos simultáneos con 20% de descuento automático en cada dispositivo adicional.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: '¿Qué incluye una Suscripción EPL IPTV?',
          answer:
            '30.235 canales en vivo de 232 países, 2.484 canales deportivos 4K (Premier League, Champions, F1, UFC) y 15.739 películas y series.',
        },
        {
          id: 'eplsub-2',
          question: '¿Qué duración conviene más para la Premier League?',
          answer:
            'El plan de 12 meses (£60/año) cubre toda la temporada. También ofrecemos planes de 6 meses (£40) y 24 meses (£100).',
        },
        {
          id: 'eplsub-3',
          question: '¿Puedo probar el servicio gratis antes de pagar?',
          answer:
            'Sí, pide nuestra prueba gratuita de 6 horas por WhatsApp (+44-7418-378240) sin tarjeta.',
        },
        {
          id: 'eplsub-4',
          question: '¿En qué dispositivos funciona mejor?',
          answer:
            'Firestick 4K, Smart TV Samsung y LG, Apple TV 4K, Android TV (TiviMate, IPTV Smarters Pro, IBO Player) y móviles.',
        },
      ],
    },
    communityReviews: {
      backHome: 'Volver a Royal British IPTV UK',
      h1: 'Archivo de Reseñas Verificadas de la Comunidad y Foro',
      subtitle:
        'Opiniones verificadas de clientes del Reino Unido y discusiones comunitarias sobre Royal British IPTV UK.',
      avgRating: 'Nota Media',
      verifiedReviews: 'Reseñas Verificadas',
      loading: 'Cargando reseñas verificadas...',
      emptyTitle: 'Aún no hay reseñas comunitarias verificadas.',
      emptyCta: 'Iniciar Prueba Gratis de 6 Horas',
      verifiedBadge: 'Verificado',
      repliesTitle: 'Respuestas de la Comunidad',
    },
    seo: {
      homeTitle: 'Suscripción IPTV Británica 4K – Mejor Proveedor IPTV Reino Unido | Royal British IPTV',
      homeDescription:
        'Suscripción IPTV Reino Unido 4K con 30.235 canales en vivo en 232 países, Premier League 60fps y 15.739 películas y series. Activación en 3 minutos por WhatsApp y prueba gratis 6h.',
      homeKeywords: ['Suscripción IPTV UK', 'Mejor IPTV Reino Unido', 'IPTV 4K Premier League', 'Royal British IPTV Español'],
      homeHeroBadge: 'Royal British IPTV UK · Mejor Proveedor IPTV 4K en el Reino Unido',
      homeHeroH1: 'Suscripción IPTV Británica 4K – Mejor Proveedor IPTV del Reino Unido',
      pricingTitle: 'Planes y Precios IPTV Reino Unido 4K — 6, 12 y 24 Meses',
      pricingDescription:
        'Compara precios de IPTV UK (£40/6M, £60/12M, £100/24M) con 20% de descuento en pantallas extra y activación por WhatsApp.',
      channelsTitle: 'Lista de 30.235 Canales IPTV UK y Mundiales (232 Países)',
      channelsDescription:
        'Explora 30.235 canales en vivo de 232 países, Sky Sports 4K, TNT Sports, cine, infantil y 15.739 películas y series.',
      devicesTitle: 'Dispositivos y Apps IPTV Compatibles — Firestick, Smart TV y TiviMate',
      devicesDescription:
        'Guías de instalación para Amazon Firestick 4K, Samsung y LG Smart TV, Apple TV, Android TV, TiviMate e IPTV Smarters Pro.',
      guideTitle: 'Guía de Configuración IPTV 4K Sin Cortes — Royal British IPTV UK',
      guideDescription:
        'Configura Xtream Codes, guía EPG de 7 días y streaming 4K fluido en Firestick y Smart TV.',
      blogTitle: 'Blog Royal British IPTV UK — Guías 4K, Premier League y Streaming',
      blogDescription:
        'Artículos y guías sobre IPTV 4K, Premier League, Firestick y deportes en vivo por Royal British IPTV UK.',
      freeTrialTitle: 'Prueba IPTV Gratis 6 Horas — 30.235 Canales y Deportes 4K',
      freeTrialDescription:
        'Solicita tu prueba gratuita de 6 horas sin tarjeta por WhatsApp (+44-7418-378240). Prueba 30.235 canales en 232 países.',
      epl12mTitle: 'Suscripción IPTV 12 Meses Premier League Inglesa (4K UHD) — £60/Año',
      epl12mDescription:
        'Mira los 380 partidos de la Premier League en 4K 60fps con Sky Sports UHD y TNT Sports por £60 al año.',
      eplSubTitle: 'Suscripción EPL IPTV UK — Planes Premier League 4K en Vivo',
      eplSubDescription:
        'Planes EPL IPTV de 6, 12 y 24 meses con servidores estables, 20% dto. en pantallas extra y prueba gratis 6h.',
      reviewsTitle: 'Reseñas Verificadas y Fotos Reales de TV — Royal British IPTV UK',
      reviewsDescription:
        'Lee opiniones reales con fotos de TV de clientes disfrutando Royal British IPTV UK en 4K.',
      communityReviewsTitle: 'Archivo de Reseñas de Foro y Comunidad — Royal British IPTV UK',
      communityReviewsDescription:
        'Opiniones verificadas de la comunidad y respuestas de usuarios de Royal British IPTV UK.',
      faqTitle: 'Preguntas Frecuentes IPTV UK — Precios, Dispositivos y 4K',
      faqDescription:
        'Resuelve tus dudas sobre planes IPTV Reino Unido, descuento multidispositivo, Firestick y soporte WhatsApp.',
      contactTitle: 'Soporte IPTV WhatsApp 24/7 — Royal British IPTV UK',
      contactDescription:
        'Escríbenos 24/7 por WhatsApp (+44-7418-378240) para activación en 3 minutos y ayuda de configuración.',
      ssrCtaPrimary: 'Prueba Gratis 6 Horas',
      ssrCtaSecondary: 'Ver Planes UK',
      ssrStatChannels: 'Canales en Vivo',
      ssrStatMovies: 'Películas y Series',
      ssrStatUptime: 'Estabilidad Anti-Corte',
      ssrLangSwitcherTitle: 'Idiomas y Directorios Regionales Disponibles',
      footerLanguagesLabel: 'Idiomas',
    },
  },

  de: {
    epl: {
      homeCard1Tag: 'Saisonpass 4K · £60/Jahr',
      homeCard1Title: 'IPTV-Abo 12 Monate Englische Premier League',
      homeCard1Desc:
        'Alle 380 EPL-Spiele, Samstag-15-Uhr-Feeds auf Englisch, Sky Sports UHD & TNT Sports.',
      homeCard2Tag: '6, 12 & 24 Monate EPL-Tarife',
      homeCard2Title: 'EPL IPTV Abo UK — Live-Spieltag-Hub',
      homeCard2Desc:
        'Vergleiche flexible Premier-League-IPTV-Tarife mit sofortiger WhatsApp-Aktivierung & 6h-Test.',
      footerLink12m: '12 Monate Premier League IPTV',
      footerLinkSub: 'EPL IPTV Abonnement UK',
      badge12m: 'UK IPTV-Abonnements · Alle 380 Live-Premier-League-Spiele',
      badgeSub: 'Britisches 4K 60fps IPTV · Anti-Freeze Premier League',
      h1Start12m: 'IPTV-Abo 12 Monate',
      h1Highlight12m: 'Englische Premier League',
      h1StartSub: 'EPL IPTV Abo —',
      h1HighlightSub: '4K Premier League UK Live',
      desc12m:
        'Sichere dir unser 12-Monats-Abo für die Englische Premier League (£60/Jahr). Streame alle 380 Live-Spiele, Samstag-15-Uhr-Übertragungen, Sky Sports 4K UHD, TNT Sports Ultimate, 30.235 Live-Sender und 15.739 Filme & Serien mit sofortiger WhatsApp-Aktivierung.',
      descSub:
        'Erhalte ein ruckelfreies EPL IPTV Abo für echte Fußballfans. Vergleiche unsere 6-, 12- und 24-Monats-Tarife mit echtem 4K 60fps, 20% Rabatt auf Zusatzgeräte und 24/7 UK WhatsApp-Support.',
      ctaOrder12mPrefix: '12-Monats-EPL-Tarif bestellen',
      ctaOrderSub: 'EPL IPTV Abo per WhatsApp bestellen',
      ctaTrial: 'Kostenlosen 6h-EPL-Test anfordern',
      stat1Label: 'Live-EPL-Spiele + 15-Uhr-Feeds',
      stat2Label: 'Globale Sportsender',
      stat3Label: 'Anti-Freeze UK-Server',
      pricingKicker: 'UK IPTV & Premier League Abonnements',
      pricingTitle12m: '12-Monats-Premier-League-Tarif & Mehrjahresrabatte',
      pricingTitleSub: 'EPL IPTV Pakete vergleichen (6, 12 & 24 Monate)',
      pricingSub:
        'Jeder Tarif bietet identische 4K Premier League Sender, 30.235 Live-Kanäle in 232 Ländern und 15.739 Filme & Serien — direkt per WhatsApp bestellbar.',
      bundleKicker: 'Multi-Device Fußball-Bundle · Bis zu 4 Geräte',
      bundleTitle: 'Geräteanzahl wählen',
      bundleDiscount: '(20% RABATT pro Zusatzgerät)',
      choiceBadge: '#1 EPL 12-Monats-Wahl',
      orderBtnPrefix: 'Bestellen',
      archKicker12m: 'Komplette EPL-Saisonabdeckung',
      archKickerSub: 'Anti-Freeze Spieltag-Architektur',
      archTitle12m: 'Warum Fans das 12-Monats-Premier-League-IPTV-Abo wählen',
      archTitleSub: 'Speziell entwickelt für Live EPL IPTV in 4K',
      archDesc12m:
        'Statt mehrere teure Pay-TV-Abos zu zahlen, bündelt unser 12-Monats-Paket alle UK-Spiele und Samstag-15-Uhr-Matches in einem übersichtlichen EPG für nur £60 pro Jahr.',
      archDescSub:
        'Zuverlässiges EPL-Streaming braucht stabile Server an Spitzenspieltagen. Unsere dedizierten UK- und Europa-Server liefern 4K 60fps ohne Ruckeln.',
      archFeatures: [
        { title: 'Flüssiges 60fps Bild', text: 'Keine Bewegungsunschärfe bei schnellen Spielzügen.' },
        { title: 'ISP-Freundlich', text: 'Stabil bei allen UK- und europäischen Internetanbietern.' },
        { title: '7-Tage-EPG & Replay', text: 'Späte Anstoßzeiten und Highlights jederzeit ansehen.' },
        { title: '24/7 UK WhatsApp', text: 'Persönliche Einrichtungshilfe (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: 'Top-Spiele der Premier League in 50/60fps HDR' },
        { name: 'Sky Sports Premier League FHD', detail: '24/7 EPL Live-Spiele, Analysen & Highlights' },
        { name: 'TNT Sports Ultimate 4K', detail: 'Samstags-Frühspiele & englische Wochen in UHD' },
        { name: 'Internationale 15-Uhr-Feeds', detail: 'Peacock, Optus Sport, Hub Premier & SuperSport' },
        { name: 'Vereins-TV & Spieltagskanäle', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal & Spurs' },
        { name: 'Pokal & Europapokal 4K', detail: 'FA Cup, Carabao Cup, Champions League & Europa' },
      ],
      crossKicker: 'Weitere UK IPTV-Tarife entdecken',
      crossDesc:
        'Vergleiche alle EPL-Pakete, durchsuche 2.484 Sportsender oder teste 6 Stunden kostenlos.',
      crossBtnSub: 'EPL IPTV Tarife',
      crossBtn12m: '12 Monate Premier League IPTV',
      crossBtnChannels: '30.235 Sender ansehen',
      crossBtnWhatsapp: 'WhatsApp-Support',
      faqKicker: 'Premier League IPTV FAQ',
      faqTitle12m: 'IPTV-Abo 12 Monate Premier League — Häufige Fragen',
      faqTitleSub: 'EPL IPTV Abo — Häufig gestellte Fragen',
      faqs12m: [
        {
          id: 'epl12-1',
          question: 'Sind alle 380 Premier-League-Spiele im 12-Monats-Abo enthalten?',
          answer:
            'Ja. Unser 12-Monats-Pass (£60/Jahr) umfasst Sky Sports UHD, TNT Sports Ultimate und alle internationalen 15-Uhr-Feeds.',
        },
        {
          id: 'epl12-2',
          question: 'Laufen Samstag-15-Uhr-Spiele in 4K und Full HD?',
          answer:
            'Ja, über internationale englische Sportkanäle wie Peacock, Optus Sport, Hub Premier und SuperSport in 60fps und 4K.',
        },
        {
          id: 'epl12-3',
          question: 'Wie schnell erfolgt die Aktivierung?',
          answer:
            'Innerhalb von 3 Minuten über WhatsApp (+44-7418-378240) inklusive Xtream Codes & M3U Zugangsdaten.',
        },
        {
          id: 'epl12-4',
          question: 'Kann ich mehrere Geräte gleichzeitig nutzen?',
          answer:
            'Ja, bis zu 4 Geräte gleichzeitig mit 20% Rabatt auf jedes weitere Gerät.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: 'Was ist im EPL IPTV Abonnement enthalten?',
          answer:
            '30.235 Live-Sender aus 232 Ländern, 2.484 Sportsender (Premier League, Champions League, F1, UFC) und 15.739 Filme & Serien.',
        },
        {
          id: 'eplsub-2',
          question: 'Welche Laufzeit lohnt sich am meisten?',
          answer:
            'Der 12-Monats-Tarif (£60/Jahr) deckt die gesamte Saison ab. Außerdem bieten wir 6 Monate (£40) und 24 Monate (£100).',
        },
        {
          id: 'eplsub-3',
          question: 'Gibt es einen kostenlosen Test vor dem Kauf?',
          answer:
            'Ja, fordere deinen kostenlosen 6-Stunden-Test ohne Kreditkarte über WhatsApp (+44-7418-378240) an.',
        },
        {
          id: 'eplsub-4',
          question: 'Welche Geräte werden unterstützt?',
          answer:
            'Firestick 4K, Samsung & LG Smart TV, Apple TV 4K, Android TV (TiviMate, IPTV Smarters Pro, IBO Player) und Smartphones.',
        },
      ],
    },
    communityReviews: {
      backHome: 'Zurück zu Royal British IPTV UK',
      h1: 'Verifiziertes Community- & Foren-Bewertungsarchiv',
      subtitle:
        'Sicherheitsgeprüftes Kundenfeedback und Community-Diskussionen zu Royal British IPTV UK.',
      avgRating: 'Ø Bewertung',
      verifiedReviews: 'Geprüfte Bewertungen',
      loading: 'Verifizierte Bewertungen werden geladen...',
      emptyTitle: 'Noch keine verifizierten Community-Bewertungen vorhanden.',
      emptyCta: 'Kostenlosen 6-Stunden-Test starten',
      verifiedBadge: 'Verifiziert',
      repliesTitle: 'Community-Antworten',
    },
    seo: {
      homeTitle: 'Britisches IPTV-Abo 4K – Bester UK IPTV-Anbieter | Royal British IPTV UK',
      homeDescription:
        'Britisches 4K IPTV-Abonnement mit 30.235 Live-Sendern aus 232 Ländern, Premier League 60fps und 15.739 Filmen & Serien. 3-Minuten-WhatsApp-Aktivierung & 6h Gratis-Test.',
      homeKeywords: ['UK IPTV Abo', 'Bester IPTV Anbieter UK', 'Premier League 4K IPTV', 'Royal British IPTV Deutsch'],
      homeHeroBadge: 'Royal British IPTV UK · Bester 4K IPTV-Anbieter im Vereinigten Königreich',
      homeHeroH1: 'Britisches IPTV-Abo 4K – Bester IPTV-Anbieter im Vereinigten Königreich',
      pricingTitle: 'UK IPTV Preise & Tarife 4K — 6, 12 & 24 Monate',
      pricingDescription:
        'Vergleiche unsere UK IPTV-Tarife (£40/6M, £60/12M, £100/24M) mit 20% Rabatt pro Zusatzgerät und sofortiger WhatsApp-Aktivierung.',
      channelsTitle: '30.235 Live UK & Globale IPTV-Senderliste (232 Länder)',
      channelsDescription:
        'Entdecke 30.235 Live-Kanäle aus 232 Ländern inklusive Sky Sports 4K, TNT Sports, Kino und 15.739 Filmen & Serien.',
      devicesTitle: 'Kompatible IPTV-Geräte & Apps — Firestick, Smart TV, TiviMate',
      devicesDescription:
        'Schritt-für-Schritt-Anleitungen für Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate und IBO Player.',
      guideTitle: '4K IPTV Einrichtungs- & Anti-Freeze-Anleitung — Royal British IPTV UK',
      guideDescription:
        'Optimiere Xtream Codes, 7-Tage-EPG und ruckelfreies 4K-Sportstreaming auf deinem Smart TV oder Firestick.',
      blogTitle: 'Royal British IPTV UK Blog — Premier League 4K & Streaming-Guides',
      blogDescription:
        'Anleitungen, Premier-League-4K-Tipps und Streaming-Ratgeber von Royal British IPTV UK.',
      freeTrialTitle: 'Kostenloser 6-Stunden-IPTV-Test — 30.235 Sender & 4K Sport',
      freeTrialDescription:
        'Fordere deinen kostenlosen 6h UK IPTV-Test ohne Kreditkarte per WhatsApp (+44-7418-378240) an.',
      epl12mTitle: 'IPTV-Abo 12 Monate Englische Premier League (4K UHD) — £60/Jahr',
      epl12mDescription:
        'Alle 380 Premier-League-Spiele in 4K 60fps mit Sky Sports UHD und TNT Sports für £60/Jahr.',
      eplSubTitle: 'EPL IPTV Abo UK — Live 4K Premier League Pakete',
      eplSubDescription:
        'Vergleiche 6-, 12- & 24-Monats-EPL-IPTV-Tarife mit Anti-Freeze-Servern, 20% Mehrgeräte-Rabatt und 6h-Test.',
      reviewsTitle: 'Verifizierte Kundenbewertungen & Echte TV-Fotos — Royal British IPTV UK',
      reviewsDescription:
        'Echte Kundenbewertungen mit Wohnzimmer-TV-Fotos zu Royal British IPTV UK in 4K UHD.',
      communityReviewsTitle: 'Community- & Foren-Bewertungsarchiv — Royal British IPTV UK',
      communityReviewsDescription:
        'Geprüfte Forendiskussionen und Kundenbewertungen für Royal British IPTV UK.',
      faqTitle: 'Royal British IPTV UK FAQ — Preise, Einrichtung & 4K-Sport',
      faqDescription:
        'Antworten auf alle Fragen zu UK IPTV-Tarifen, Firestick, Smart TV und WhatsApp-Aktivierung.',
      contactTitle: '24/7 UK WhatsApp IPTV-Support — Royal British IPTV UK',
      contactDescription:
        'Kontaktiere unseren 24/7-Support direkt über WhatsApp (+44-7418-378240) für schnelle Aktivierung und Hilfe.',
      ssrCtaPrimary: '6h Gratis-Test starten',
      ssrCtaSecondary: 'Tarife ansehen',
      ssrStatChannels: 'Live-Sender',
      ssrStatMovies: 'Filme & Serien',
      ssrStatUptime: 'Anti-Freeze Uptime',
      ssrLangSwitcherTitle: 'Verfügbare Sprachen & Regionale Verzeichnisse',
      footerLanguagesLabel: 'Sprachen',
    },
  },

  ar: {
    epl: {
      homeCard1Tag: 'اشتراك الموسم الكامل 4K · £60/سنوياً',
      homeCard1Title: 'اشتراك IPTV لمدة 12 شهراً للدوري الإنجليزي الممتاز',
      homeCard1Desc:
        'جميع مباريات البريميرليج الـ 380، بث السبت الساعة 3 مساءً، Sky Sports UHD و TNT Sports.',
      homeCard2Tag: 'باقات الدوري الإنجليزي 6 و12 و24 شهراً',
      homeCard2Title: 'اشتراك EPL IPTV بريطاني — مركز المباريات المباشرة',
      homeCard2Desc:
        'قارن باقات الدوري الإنجليزي المرنة مع تفعيل فوري عبر واتساب وتجربة مجانية 6 ساعات.',
      footerLink12m: 'اشتراك 12 شهراً الدوري الإنجليزي IPTV',
      footerLinkSub: 'اشتراك EPL IPTV بريطانيا',
      badge12m: 'باقات IPTV بريطانيا · جميع مباريات الدوري الإنجليزي 380 مباشرة',
      badgeSub: 'اشتراك IPTV بريطاني 4K 60fps · بث مباشر بدون تقطيع',
      h1Start12m: 'اشتراك IPTV لمدة 12 شهراً',
      h1Highlight12m: 'الدوري الإنجليزي الممتاز',
      h1StartSub: 'اشتراك EPL IPTV —',
      h1HighlightSub: 'الدوري الإنجليزي 4K مباشر',
      desc12m:
        'احصل على باقة العام الكامل للدوري الإنجليزي الممتاز (£60/سنوياً). شاهد جميع المباريات الـ 380 مباشرة بجودة 4K 60fps مع قنوات Sky Sports UHD و TNT Sports و30,235 قناة عالمية و15,739 فيلماً ومسلسلاً بتفعيل فوري عبر واتساب.',
      descSub:
        'اشترك في خدمة EPL IPTV مقاومة للتقطيع ومصممة لعشاق كرة القدم الإنجليزية. قارن باقات 6 و12 و24 شهراً مع خصم 20% لكل جهاز إضافي ودعم واتساب على مدار الساعة.',
      ctaOrder12mPrefix: 'اطلب باقة الدوري الإنجليزي 12 شهراً',
      ctaOrderSub: 'اطلب اشتراك EPL IPTV عبر واتساب',
      ctaTrial: 'احصل على تجربة مجانية 6 ساعات',
      stat1Label: 'مباراة دوري إنجليزي مباشرة',
      stat2Label: 'قناة رياضية عالمية',
      stat3Label: 'خوادم بريطانية ضد التقطيع',
      pricingKicker: 'باقات IPTV بريطانيا والدوري الإنجليزي',
      pricingTitle12m: 'باقة 12 شهراً للدوري الإنجليزي وعروض التوفير',
      pricingTitleSub: 'قارن باقات اشتراك EPL IPTV (6 و12 و24 شهراً)',
      pricingSub:
        'كل باقة تشمل جميع قنوات البريميرليج بدقة 4K و30,235 قناة في 232 دولة و15,739 فيلماً ومسلسلاً — الطلب المباشر عبر واتساب فقط.',
      bundleKicker: 'باقة الأجهزة المتعددة · حتى 4 شاشات',
      bundleTitle: 'اختر عدد الأجهزة',
      bundleDiscount: '(خصم 20% لكل جهاز إضافي)',
      choiceBadge: 'الأكثر طلباً للدوري الإنجليزي',
      orderBtnPrefix: 'اطلب',
      archKicker12m: 'تغطية كاملة لموسم الدوري الإنجليزي',
      archKickerSub: 'هندسة بث مستقرة أيام المباريات',
      archTitle12m: 'لماذا يختار المشجعون باقة 12 شهراً للدوري الإنجليزي؟',
      archTitleSub: 'مصممة خصيصاً لبث مباريات البريميرليج بجودة 4K',
      archDesc12m:
        'بدلاً من دفع اشتراكات شهرية متعددة ومكلفة، تجمع باقتنا السنوية كل مباريات الدوري الإنجليزي ومباريات السبت في دليل قنوات واحد منظم بسعر £60 فقط سنوياً.',
      archDescSub:
        'تعتمد جودة البث الرياضي على قوة السيرفرات وقت الذروة. نستخدم خوادم مخصصة في لندن وأوروبا لضمان بث 4K 60fps بدون أي تقطيع.',
      archFeatures: [
        { title: 'سلاسة 60 إطاراً في الثانية', text: 'وضوح رياضي فائق أثناء الهجمات السريعة.' },
        { title: 'متوافق مع جميع الشبكات', text: 'يعمل بسلاسة مع كل مزودي الإنترنت في بريطانيا والعالم.' },
        { title: 'دليل EPG لمدة 7 أيام', text: 'إعادة مشاهدة الملخصات والمباريات المتأخرة في أي وقت.' },
        { title: 'دعم واتساب 24/7', text: 'مساعدة فورية للإعداد عبر واتساب (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: 'قمم الدوري الإنجليزي بجودة HDR 50/60fps' },
        { name: 'Sky Sports Premier League FHD', detail: 'تغطية مباشرة على مدار الساعة وتحليلات' },
        { name: 'TNT Sports Ultimate 4K', detail: 'مباريات السبت المبكرة وجولات منتصف الأسبوع' },
        { name: 'قنوات السبت الساعة 3 مساءً', detail: 'Peacock و Optus Sport و Hub Premier و SuperSport' },
        { name: 'قنوات الأندية الإنجليزية', detail: 'LFCTV و MUTV و Chelsea TV و Arsenal و Spurs' },
        { name: 'الكؤوس ودوري الأبطال 4K', detail: 'كأس الاتحاد الإنجليزي وكأس الرابطة ودوري الأبطال' },
      ],
      crossKicker: 'اكتشف المزيد من باقات IPTV بريطانيا',
      crossDesc:
        'قارن باقات البريميرليج أو تصفح 2,484 قناة رياضية أو اطلب تجربة مجانية لمدة 6 ساعات.',
      crossBtnSub: 'باقات EPL IPTV',
      crossBtn12m: 'باقة 12 شهراً للدوري الإنجليزي',
      crossBtnChannels: 'تصفح 30,235 قناة',
      crossBtnWhatsapp: 'دعم واتساب',
      faqKicker: 'الأسئلة الشائعة للدوري الإنجليزي IPTV',
      faqTitle12m: 'اشتراك IPTV 12 شهراً للدوري الإنجليزي — الأسئلة الشائعة',
      faqTitleSub: 'اشتراك EPL IPTV — إجابات سريعة',
      faqs12m: [
        {
          id: 'epl12-1',
          question: 'هل تشمل باقة 12 شهراً جميع مباريات الدوري الإنجليزي الـ 380؟',
          answer:
            'نعم، تشمل الباقة السنوية (£60/سنة) جميع قنوات Sky Sports UHD و TNT Sports والقنوات الدولية الناقلة لكل مباريات الموسم.',
        },
        {
          id: 'epl12-2',
          question: 'هل مباريات السبت الساعة 3 مساءً متوفرة بجودة 4K؟',
          answer:
            'نعم، تتوفر عبر باقات Peacock و Optus Sport و Hub Premier و SuperSport بجودة 1080p 60fps و 4K UHD.',
        },
        {
          id: 'epl12-3',
          question: 'كم يستغرق التفعيل بعد الطلب؟',
          answer:
            'يستغرق التفعيل 3 دقائق فقط عبر واتساب (+44-7418-378240) مع إرسال بيانات Xtream Codes و M3U فوراً.',
        },
        {
          id: 'epl12-4',
          question: 'هل يمكنني إضافة أكثر من شاشة على نفس الاشتراك؟',
          answer:
            'نعم، حتى 4 أجهزة متزامنة مع خصم 20% تلقائي على كل جهاز إضافي.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: 'ماذا يشمل اشتراك EPL IPTV؟',
          answer:
            '30,235 قناة مباشرة من 232 دولة، و2,484 قناة رياضية بجودة 4K، بالإضافة إلى 15,739 فيلماً ومسلسلاً.',
        },
        {
          id: 'eplsub-2',
          question: 'ما هي أفضل مدة اشتراك لمتابعة الدوري الإنجليزي؟',
          answer:
            'باقة 12 شهراً (£60/سنة) هي الأفضل لتغطية الموسم الكامل، وتتوفر أيضاً باقة 6 أشهر (£40) و24 شهراً (£100).',
        },
        {
          id: 'eplsub-3',
          question: 'هل يمكنني التجربة مجاناً قبل الاشتراك؟',
          answer:
            'نعم، اطلب تجربة مجانية لمدة 6 ساعات بدون بطاقة بنكية عبر واتساب (+44-7418-378240).',
        },
        {
          id: 'eplsub-4',
          question: 'ما هي الأجهزة المتوافقة؟',
          answer:
            'Firestick 4K وشاشات Samsung و LG و Apple TV 4K و Android TV وتطبيقات TiviMate و IPTV Smarters Pro و IBO Player.',
        },
      ],
    },
    communityReviews: {
      backHome: 'العودة إلى Royal British IPTV UK',
      h1: 'أرشيف تقييمات المجتمع والمنتدى الموثقة',
      subtitle:
        'تقييمات العملاء الموثقة ومناقشات المنتدى الأمنية لخدمة Royal British IPTV UK.',
      avgRating: 'متوسط التقييم',
      verifiedReviews: 'تقييمات موثقة',
      loading: 'جاري تحميل التقييمات الموثقة...',
      emptyTitle: 'لا توجد تقييمات مجتمعية موثقة بعد.',
      emptyCta: 'ابدأ التجربة المجانية 6 ساعات',
      verifiedBadge: 'موثق',
      repliesTitle: 'ردود المجتمع',
    },
    seo: {
      homeTitle: 'اشتراك IPTV بريطاني 4K – أفضل مزود IPTV في المملكة المتحدة | Royal British IPTV',
      homeDescription:
        'احصل على اشتراك IPTV بريطاني 4K مع 30,235 قناة مباشرة من 232 دولة والدوري الإنجليزي 60fps و15,739 فيلماً ومسلسلاً. تفعيل فوري عبر واتساب وتجربة مجانية 6 ساعات.',
      homeKeywords: ['اشتراك IPTV بريطاني', 'أفضل IPTV في بريطانيا', 'الدوري الإنجليزي 4K IPTV', 'Royal British IPTV عربي'],
      homeHeroBadge: 'Royal British IPTV UK · أفضل مزود IPTV 4K في المملكة المتحدة',
      homeHeroH1: 'اشتراك IPTV بريطاني 4K – أفضل مزود IPTV في المملكة المتحدة',
      pricingTitle: 'أسعار وباقات IPTV بريطانيا 4K — 6 و12 و24 شهراً',
      pricingDescription:
        'قارن باقات IPTV بريطانيا (£40 لـ6 أشهر، £60 لـ12 شهراً، £100 لـ24 شهراً) مع خصم 20% لكل جهاز إضافي وتفعيل واتساب فوري.',
      channelsTitle: 'دليل 30,235 قناة IPTV بريطانية وعالمية (232 دولة)',
      channelsDescription:
        'تصفح 30,235 قناة مباشرة من 232 دولة بما في ذلك قنوات Sky Sports 4K و TNT Sports و15,739 فيلماً ومسلسلاً.',
      devicesTitle: 'الأجهزة والتطبيقات المتوافقة — Firestick و Smart TV و TiviMate',
      devicesDescription:
        'أدلة التثبيت لأجهزة Firestick 4K وشاشات Samsung و LG و Apple TV و Android TV وتطبيقات TiviMate و Smarters Pro.',
      guideTitle: 'دليل إعداد IPTV 4K ومنع التقطيع — Royal British IPTV UK',
      guideDescription:
        'تعلم كيفية ضبط Xtream Codes ودليل القنوات EPG لمدة 7 أيام للبث الرياضي بدقة 4K بدون تقطيع.',
      blogTitle: 'مدونة Royal British IPTV UK — أدلة الدوري الإنجليزي 4K والبث المباشر',
      blogDescription:
        'مقالات وأدلة تشغيل 4K IPTV وجداول المباريات وأفضل نصائح Firestick و Smart TV.',
      freeTrialTitle: 'تجربة IPTV مجانية لمدة 6 ساعات — 30,235 قناة ورياضة 4K',
      freeTrialDescription:
        'اطلب تجربتك المجانية لمدة 6 ساعات بدون بطاقة بنكية عبر واتساب (+44-7418-378240).',
      epl12mTitle: 'اشتراك IPTV 12 شهراً الدوري الإنجليزي الممتاز (4K UHD) — £60/سنوياً',
      epl12mDescription:
        'شاهد جميع مباريات الدوري الإنجليزي الـ 380 بدقة 4K 60fps مع Sky Sports UHD و TNT Sports بسعر £60 سنوياً.',
      eplSubTitle: 'اشتراك EPL IPTV بريطانيا — باقات الدوري الإنجليزي 4K المباشرة',
      eplSubDescription:
        'قارن باقات الدوري الإنجليزي 6 و12 و24 شهراً مع خوادم ضد التقطيع وخصم 20% للأجهزة الإضافية.',
      reviewsTitle: 'تقييمات العملاء الموثقة وصور الشاشات الحقيقية — Royal British IPTV UK',
      reviewsDescription:
        'شاهد تقييمات حقيقية مع صور تلفاز من مشتركين في بريطانيا يستخدمون Royal British IPTV UK.',
      communityReviewsTitle: 'أرشيف تقييمات المنتدى والمجتمع — Royal British IPTV UK',
      communityReviewsDescription:
        'آراء العملاء الموثقة ومناقشات المجتمع حول خدمة Royal British IPTV UK.',
      faqTitle: 'الأسئلة الشائعة Royal British IPTV UK — الأسعار والأجهزة و4K',
      faqDescription:
        'إجابات كاملة حول اشتراكات IPTV البريطانية والتفعيل عبر واتساب والأجهزة المتوافقة.',
      contactTitle: 'دعم IPTV عبر واتساب 24/7 — Royal British IPTV UK',
      contactDescription:
        'تواصل معنا مباشرة عبر واتساب (+44-7418-378240) للتفعيل خلال 3 دقائق والدعم الفني.',
      ssrCtaPrimary: 'تجربة مجانية 6 ساعات',
      ssrCtaSecondary: 'عرض الباقات',
      ssrStatChannels: 'قناة مباشرة',
      ssrStatMovies: 'فيلم ومسلسل',
      ssrStatUptime: 'استقرار ضد التقطيع',
      ssrLangSwitcherTitle: 'اللغات والأدلة الإقليمية المتوفرة',
      footerLanguagesLabel: 'اللغات',
    },
  },

  zh: {
    epl: {
      homeCard1Tag: '全赛季 4K 通行证 · £60/年',
      homeCard1Title: '英超联赛 12 个月 4K IPTV 订阅套餐',
      homeCard1Desc: '全部 380 场英超赛事、周六 15:00 英语直播源、Sky Sports UHD 与 TNT Sports。',
      homeCard2Tag: '6、12 及 24 个月英超套餐',
      homeCard2Title: '英国 EPL 英超 IPTV 订阅 — 比赛日直播中心',
      homeCard2Desc: '对比灵活英超 IPTV 套餐，支持 WhatsApp 3 分钟极速开通与 6 小时免费试用。',
      footerLink12m: '12个月英超联赛 IPTV 订阅',
      footerLinkSub: '英国英超 EPL IPTV 订阅',
      badge12m: '英国 IPTV 订阅计划 · 全部 380 场英超实时直播',
      badgeSub: '英国 4K 60fps IPTV · 零卡顿英超赛事专线',
      h1Start12m: '12个月英超联赛',
      h1Highlight12m: '4K IPTV 订阅套餐',
      h1StartSub: '英超 EPL IPTV 订阅 —',
      h1HighlightSub: '英国 4K 60fps 高清直播',
      desc12m:
        '选择我们的年度旗舰 12 个月英超 IPTV 订阅（£60/年）。流畅观看全部 380 场英超比赛、周六 15:00 赛事、Sky Sports 4K UHD、TNT Sports、30,235 个全球直播频道与 15,739 部电影剧集，WhatsApp 极速开通。',
      descSub:
        '专为英超球迷打造的防卡顿 EPL IPTV 订阅。自由对比 6、12 与 24 个月英国 IPTV 套餐，支持真 4K 60fps、额外设备立减 20% 与 24/7 英国 WhatsApp 客服支持。',
      ctaOrder12mPrefix: '订购 12 个月英超套餐',
      ctaOrderSub: '通过 WhatsApp 订购英超 IPTV',
      ctaTrial: '领取 6 小时免费英超试用',
      stat1Label: '全赛季英超 + 周六 15:00',
      stat2Label: '全球体育频道',
      stat3Label: '英国防卡顿节点',
      pricingKicker: '英国 IPTV 与英超订阅方案',
      pricingTitle12m: '12 个月英超年度方案及多年优惠',
      pricingTitleSub: '对比英超 EPL IPTV 套餐（6、12 与 24 个月）',
      pricingSub:
        '所有套餐均包含完整 4K 英超频道、232 个国家的 30,235 个直播频道与 15,739 部点播影视，仅通过 WhatsApp 直接下单开通。',
      bundleKicker: '多设备家庭足球套餐 · 最多 4 台设备',
      bundleTitle: '选择设备数量',
      bundleDiscount: '（每增加 1 台设备享 8 折）',
      choiceBadge: '英超年度人气首选',
      orderBtnPrefix: '订购',
      archKicker12m: '全赛季英超完整转播',
      archKickerSub: '比赛日防卡顿专线架构',
      archTitle12m: '为什么球迷选择 12 个月英超 IPTV 方案？',
      archTitleSub: '专为英国 4K 英超直播打造的稳定服务',
      archDesc12m:
        '无需同时为多家昂贵有线电视付费，每年仅需 £60 即可在一个清晰的 7 天 EPG 节目单中畅看所有英超转播与周六 15:00 焦点大战。',
      archDescSub:
        '稳定的英超直播关键在于周末高峰期的服务器承载能力。我们在伦敦与欧洲部署高带宽防卡顿节点，确保德比大战全程 4K 60fps 零缓冲。',
      archFeatures: [
        { title: '原生 60fps 流畅画面', text: '高速反击与传球画面清晰无拖影。' },
        { title: '全宽带运营商兼容', text: '兼容英国及全球主流光纤与家用宽带。' },
        { title: '7 天 EPG 与回看', text: '随时重温精彩集锦与深夜比赛。' },
        { title: '24/7 WhatsApp 客服', text: '专属真人技术指导（+44-7418-378240）。' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: '50/60fps HDR 英超焦点大战直播' },
        { name: 'Sky Sports Premier League FHD', detail: '全天候英超直播、赛后分析与集锦' },
        { name: 'TNT Sports Ultimate 4K', detail: '周六早场及周中英超超清转播' },
        { name: '国际周六 15:00 英语源', detail: 'Peacock、Optus Sport、Hub Premier 与 SuperSport' },
        { name: '英超俱乐部官方频道', detail: 'LFCTV、MUTV、Chelsea TV、阿森纳与热刺' },
        { name: '杯赛与欧战 4K', detail: '足总杯、联赛杯、欧冠与欧联杯全覆盖' },
      ],
      crossKicker: '探索更多英国 IPTV 订阅计划',
      crossDesc: '对比完整英超方案、浏览 2,484 个体育频道或先领取 6 小时免费试用。',
      crossBtnSub: '英超 EPL 套餐',
      crossBtn12m: '12 个月英超年卡',
      crossBtnChannels: '浏览 30,235 个频道',
      crossBtnWhatsapp: 'WhatsApp 客服',
      faqKicker: '英超 IPTV 常见问题',
      faqTitle12m: '12 个月英超 IPTV 订阅 — 常见问题',
      faqTitleSub: '英超 EPL IPTV 订阅 — 常见问题解答',
      faqs12m: [
        {
          id: 'epl12-1',
          question: '12 个月英超 IPTV 套餐包含全部 380 场比赛吗？',
          answer: '是的。£60/年的年度方案包含 Sky Sports UHD、TNT Sports Ultimate 及国际英语直播源，覆盖全赛季 380 场英超赛事。',
        },
        {
          id: 'epl12-2',
          question: '是否支持周六下午 3 点的英超比赛？',
          answer: '支持。内置 Peacock、Optus Sport、Hub Premier 等英语高清 60fps 与 4K 直播频道。',
        },
        {
          id: 'epl12-3',
          question: '下单后多久可以开通使用？',
          answer: '通过 WhatsApp（+44-7418-378240）仅需 3 分钟即可获取 Xtream Codes 与 M3U 账号。',
        },
        {
          id: 'epl12-4',
          question: '一个订阅可以添加多台电视或设备吗？',
          answer: '最多支持 4 台设备同时观看，且每增加 1 台设备自动立减 20%。',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: '英超 EPL IPTV 套餐包含哪些内容？',
          answer: '包含 232 个国家 30,235 个直播频道、2,484 个体育频道及 15,739 部点播电影与剧集。',
        },
        {
          id: 'eplsub-2',
          question: '哪种时长最划算？',
          answer: '12 个月年卡（£60/年）最受球迷欢迎，同时提供 6 个月（£40）与 24 个月（£100）套餐。',
        },
        {
          id: 'eplsub-3',
          question: '购买前可以免费试用吗？',
          answer: '可以，通过 WhatsApp（+44-7418-378240）即可免费领取 6 小时试用，无需信用卡。',
        },
        {
          id: 'eplsub-4',
          question: '支持哪些播放设备？',
          answer: '全面支持 Firestick 4K、三星/LG 智能电视、Apple TV、Android TV、TiviMate、IPTV Smarters Pro 与 IBO Player。',
        },
      ],
    },
    communityReviews: {
      backHome: '返回 Royal British IPTV UK',
      h1: '已验证社区与论坛真实评价档案',
      subtitle: 'Royal British IPTV UK 安全核验的用户反馈与公开社区讨论评价。',
      avgRating: '平均评分',
      verifiedReviews: '已验证评价',
      loading: '正在加载已验证社区评价...',
      emptyTitle: '暂无已验证社区评价。',
      emptyCta: '开启 6 小时免费试用',
      verifiedBadge: '已验证',
      repliesTitle: '社区讨论回复',
    },
    seo: {
      homeTitle: '英国 4K IPTV 订阅 – 英国首选稳定 IPTV 服务商 | Royal British IPTV UK',
      homeDescription:
        '选择 Royal British IPTV UK 英国 4K IPTV 订阅，畅看 232 个国家 30,235 个直播频道、英超 60fps 与 15,739 部电影剧集。WhatsApp 3 分钟开通并享 6 小时免费试用。',
      homeKeywords: ['英国 IPTV 订阅', '4K 英超直播 IPTV', '英国电视直播', 'Royal British IPTV 中文'],
      homeHeroBadge: 'Royal British IPTV UK · 英国高品质 4K IPTV 服务商',
      homeHeroH1: '英国 4K IPTV 订阅 – 专为英国与海外观众打造的稳定 IPTV 服务',
      pricingTitle: '英国 IPTV 订阅价格方案 — 6、12 与 24 个月 4K 套餐',
      pricingDescription: '透明价格（6个月 £40、12个月 £60、24个月 £100），多设备享 8 折，WhatsApp 即刻开通。',
      channelsTitle: '30,235 个英国及全球 IPTV 直播频道目录（232 个国家）',
      channelsDescription: '浏览 232 个国家 30,235 个直播频道，涵盖 Sky Sports 4K、TNT Sports、影院频道与 15,739 部影视点播。',
      devicesTitle: '兼容 IPTV 设备与播放器 — Firestick、智能电视与 TiviMate',
      devicesDescription: 'Firestick 4K、三星与 LG 电视、Apple TV、Android TV 及 TiviMate 详细安装教程。',
      guideTitle: '4K 英国 IPTV 安装与防卡顿设置指南 — Royal British IPTV UK',
      guideDescription: '快速配置 Xtream Codes、7 天 EPG 节目单与零缓冲 4K 体育直播。',
      blogTitle: 'Royal British IPTV UK 博客 — 英超 4K 与流媒体实用指南',
      blogDescription: '阅读英国 IPTV 设置攻略、英超 4K 观赛技巧与 Firestick 教程。',
      freeTrialTitle: '免费 6 小时英国 IPTV 试用 — 畅测 30,235 个频道与 4K 体育',
      freeTrialDescription: '无需信用卡，通过 WhatsApp（+44-7418-378240）免费领取 6 小时 4K 试用体验。',
      epl12mTitle: '英超联赛 12 个月 4K IPTV 订阅套餐 — £60/年',
      epl12mDescription: '全年畅看 380 场英超 4K 60fps 赛事、Sky Sports UHD 与 TNT Sports，仅需 £60/年。',
      eplSubTitle: '英国英超 EPL IPTV 订阅 — 4K 直播套餐对比',
      eplSubDescription: '对比 6、12 与 24 个月英超 IPTV 套餐，英国防卡顿节点与 6 小时免费试用。',
      reviewsTitle: '英国用户真实评价与电视实拍 — Royal British IPTV UK',
      reviewsDescription: '查看英国各地用户分享的 Royal British IPTV UK 4K 电视实拍与五星好评。',
      communityReviewsTitle: '社区与论坛已验证评价档案 — Royal British IPTV UK',
      communityReviewsDescription: '汇总安全核验的社区讨论评价与真实用户回复。',
      faqTitle: 'Royal British IPTV UK 常见问题 — 价格、设备与 4K 直播',
      faqDescription: '关于英国 IPTV 订阅、多设备优惠、Firestick 安装与 WhatsApp 开通的全部解答。',
      contactTitle: '24/7 英国 WhatsApp IPTV 客服支持 — Royal British IPTV UK',
      contactDescription: '全天候通过 WhatsApp（+44-7418-378240）获取 3 分钟极速开通与技术支持。',
      ssrCtaPrimary: '领取 6 小时免费试用',
      ssrCtaSecondary: '查看英国套餐',
      ssrStatChannels: '直播频道',
      ssrStatMovies: '电影与剧集',
      ssrStatUptime: '防卡顿稳定率',
      ssrLangSwitcherTitle: '支持的语言与地区目录',
      footerLanguagesLabel: '语言',
    },
  },

  pt: {
    epl: {
      homeCard1Tag: 'Passe Época Completa 4K · £60/Ano',
      homeCard1Title: 'Subscrição IPTV 12 Meses Premier League Inglesa',
      homeCard1Desc: 'Todos os 380 jogos da EPL, transmissões de sábado às 15h, Sky Sports UHD e TNT Sports.',
      homeCard2Tag: 'Planos EPL 6, 12 e 24 Meses',
      homeCard2Title: 'Subscrição EPL IPTV UK — Hub de Jogos em Direto',
      homeCard2Desc: 'Compare planos flexíveis da Premier League com ativação imediata via WhatsApp e teste grátis de 6h.',
      footerLink12m: 'IPTV 12 Meses Premier League Inglesa',
      footerLinkSub: 'Subscrição EPL IPTV Reino Unido',
      badge12m: 'Planos IPTV Reino Unido · 380 Jogos Premier League em Direto',
      badgeSub: 'IPTV Britânico 4K 60fps · Especialista Premier League Sem Cortes',
      h1Start12m: 'Subscrição IPTV 12 Meses',
      h1Highlight12m: 'Premier League Inglesa',
      h1StartSub: 'Subscrição EPL IPTV —',
      h1HighlightSub: 'Premier League 4K Reino Unido',
      desc12m:
        'Garanta o nosso plano anual de 12 meses da Premier League (£60/ano). Veja todos os 380 jogos em direto, jogos de sábado às 15h, Sky Sports 4K UHD, TNT Sports Ultimate, 30.235 canais e 15.739 filmes e séries com ativação imediata via WhatsApp.',
      descSub:
        'Escolha uma subscrição EPL IPTV anti-congelamento criada para adeptos do futebol inglês. Compare planos de 6, 12 e 24 meses em 4K 60fps com 20% de desconto em ecrãs extra e suporte WhatsApp 24/7.',
      ctaOrder12mPrefix: 'Pedir Plano EPL 12 Meses',
      ctaOrderSub: 'Pedir Subscrição EPL IPTV no WhatsApp',
      ctaTrial: 'Pedir Teste Grátis EPL 6h',
      stat1Label: 'Jogos EPL + Sábados 15h',
      stat2Label: 'Canais de Desporto Globais',
      stat3Label: 'Servidores UK Anti-Freeze',
      pricingKicker: 'Planos IPTV Reino Unido e Premier League',
      pricingTitle12m: 'Plano 12 Meses Premier League e Poupança Plurianual',
      pricingTitleSub: 'Comparar Pacotes Subscrição EPL IPTV (6, 12 e 24 Meses)',
      pricingSub:
        'Cada plano inclui canais 4K da Premier League, 30.235 canais em 232 países e 15.739 filmes e séries — encomenda exclusiva por WhatsApp.',
      bundleKicker: 'Pacote Multi-Ecrã Futebol · Até 4 Dispositivos',
      bundleTitle: 'Escolher Dispositivos',
      bundleDiscount: '(20% DESC. por Ecrã Extra)',
      choiceBadge: 'Escolha #1 EPL 12 Meses',
      orderBtnPrefix: 'Pedir',
      archKicker12m: 'Cobertura Completa da Época EPL',
      archKickerSub: 'Engenharia Anti-Freeze em Dia de Jogo',
      archTitle12m: 'Porque Escolher um Plano IPTV de 12 Meses para a Premier League',
      archTitleSub: 'Criado para Transmissão EPL IPTV em 4K sem Cortes',
      archDesc12m:
        'Em vez de pagar múltiplas mensalidades elevadas, o nosso plano anual reúne todos os jogos da Premier League num único guia EPG por apenas £60 por ano.',
      archDescSub:
        'A estabilidade no fim de semana depende de servidores robustos. Operamos nós dedicados no Reino Unido e Europa em 4K 60fps sem falhas.',
      archFeatures: [
        { title: 'Fluidez 60fps Real', text: 'Imagem cristalina em cada jogada rápida.' },
        { title: 'Compatível com Todos ISPs', text: 'Funciona perfeitamente em fibra UK e internacional.' },
        { title: 'EPG 7 Dias e Replay', text: 'Reveja resumos e jogos noturnos quando quiser.' },
        { title: 'WhatsApp UK 24/7', text: 'Ajuda de configuração em direto (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: 'Grandes jogos da Premier League em 50/60fps HDR' },
        { name: 'Sky Sports Premier League FHD', detail: 'Jogos EPL 24/7, análises e destaques' },
        { name: 'TNT Sports Ultimate 4K', detail: 'Jogos de sábado ao meio-dia e jornadas a meio da semana' },
        { name: 'Feeds Internacionais 15h', detail: 'Peacock, Optus Sport, Hub Premier e SuperSport' },
        { name: 'Canais de Clubes EPL', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal e Spurs' },
        { name: 'Taças e Europa 4K', detail: 'FA Cup, Carabao Cup, Champions League e Europa' },
      ],
      crossKicker: 'Explorar Mais Planos IPTV Reino Unido',
      crossDesc: 'Compare os pacotes EPL, explore 2.484 canais de desporto ou peça um teste grátis de 6 horas.',
      crossBtnSub: 'Planos EPL IPTV',
      crossBtn12m: 'IPTV 12 Meses Premier League',
      crossBtnChannels: 'Ver 30.235 Canais',
      crossBtnWhatsapp: 'Suporte WhatsApp',
      faqKicker: 'FAQ Premier League IPTV',
      faqTitle12m: 'Subscrição IPTV 12 Meses Premier League — Perguntas Frequentes',
      faqTitleSub: 'Subscrição EPL IPTV — Dúvidas Comuns',
      faqs12m: [
        {
          id: 'epl12-1',
          question: 'O plano de 12 meses inclui todos os 380 jogos da Premier League?',
          answer: 'Sim. O Passe Anual (£60/ano) inclui Sky Sports UHD, TNT Sports Ultimate e transmissões internacionais dos jogos das 15h.',
        },
        {
          id: 'epl12-2',
          question: 'Os jogos de sábado às 15h estão disponíveis em 4K e Full HD?',
          answer: 'Sim, através de canais dedicados como Peacock, Optus Sport, Hub Premier e SuperSport em 60fps e 4K.',
        },
        {
          id: 'epl12-3',
          question: 'Quanto tempo demora a ativação?',
          answer: 'Apenas 3 minutos via WhatsApp (+44-7418-378240) com dados Xtream Codes e M3U.',
        },
        {
          id: 'epl12-4',
          question: 'Posso adicionar mais dispositivos ao meu plano?',
          answer: 'Sim, até 4 dispositivos em simultâneo com 20% de desconto automático em cada ecrã adicional.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: 'O que inclui a Subscrição EPL IPTV?',
          answer: '30.235 canais em direto de 232 países, 2.484 canais desportivos 4K e 15.739 filmes e séries.',
        },
        {
          id: 'eplsub-2',
          question: 'Qual é o melhor plano para a Premier League?',
          answer: 'O plano de 12 meses (£60/ano) é o mais escolhido. Também temos planos de 6 meses (£40) e 24 meses (£100).',
        },
        {
          id: 'eplsub-3',
          question: 'Posso testar gratuitamente antes de subscrever?',
          answer: 'Sim, peça o teste grátis de 6 horas no WhatsApp (+44-7418-378240) sem cartão.',
        },
        {
          id: 'eplsub-4',
          question: 'Que dispositivos funcionam melhor?',
          answer: 'Firestick 4K, Smart TV Samsung/LG, Apple TV 4K, Android TV, TiviMate, IPTV Smarters Pro e IBO Player.',
        },
      ],
    },
    communityReviews: {
      backHome: 'Voltar para Royal British IPTV UK',
      h1: 'Arquivo de Avaliações Verificadas da Comunidade e Fórum',
      subtitle: 'Feedback verificado de clientes do Reino Unido e discussões da comunidade Royal British IPTV UK.',
      avgRating: 'Nota Média',
      verifiedReviews: 'Avaliações Verificadas',
      loading: 'A carregar avaliações verificadas...',
      emptyTitle: 'Ainda não existem avaliações verificadas da comunidade.',
      emptyCta: 'Iniciar Teste Grátis de 6 Horas',
      verifiedBadge: 'Verificado',
      repliesTitle: 'Respostas da Comunidade',
    },
    seo: {
      homeTitle: 'Subscrição IPTV Britânica 4K – Melhor Fornecedor IPTV UK | Royal British IPTV',
      homeDescription:
        'Subscrição IPTV Reino Unido 4K com 30.235 canais em direto em 232 países, Premier League 60fps e 15.739 filmes e séries. Ativação WhatsApp em 3 minutos e teste grátis 6h.',
      homeKeywords: ['Subscrição IPTV UK', 'Melhor IPTV Reino Unido', 'IPTV 4K Premier League', 'Royal British IPTV Português'],
      homeHeroBadge: 'Royal British IPTV UK · Melhor Fornecedor IPTV 4K no Reino Unido',
      homeHeroH1: 'Subscrição IPTV Britânica 4K – Melhor Fornecedor IPTV no Reino Unido',
      pricingTitle: 'Preços e Planos IPTV Reino Unido 4K — 6, 12 e 24 Meses',
      pricingDescription: 'Compare planos IPTV UK (£40/6M, £60/12M, £100/24M) com 20% de desconto em ecrãs extra e ativação WhatsApp.',
      channelsTitle: 'Lista de 30.235 Canais IPTV UK e Mundiais (232 Países)',
      channelsDescription: 'Explore 30.235 canais em direto de 232 países, Sky Sports 4K, TNT Sports, cinema e 15.739 filmes e séries.',
      devicesTitle: 'Dispositivos e Apps IPTV Compatíveis — Firestick, Smart TV e TiviMate',
      devicesDescription: 'Guias de configuração para Firestick 4K, Smart TV Samsung/LG, Apple TV, Android TV e TiviMate.',
      guideTitle: 'Guia de Instalação IPTV 4K Sem Cortes — Royal British IPTV UK',
      guideDescription: 'Configure Xtream Codes, EPG de 7 dias e streaming 4K fluido em qualquer dispositivo.',
      blogTitle: 'Blog Royal British IPTV UK — Guias 4K, Premier League e Streaming',
      blogDescription: 'Tutoriais IPTV 4K, guias da Premier League e dicas para Firestick e Smart TV.',
      freeTrialTitle: 'Teste IPTV Grátis 6 Horas — 30.235 Canais e Desporto 4K',
      freeTrialDescription: 'Peça o seu teste grátis de 6 horas sem cartão via WhatsApp (+44-7418-378240).',
      epl12mTitle: 'Subscrição IPTV 12 Meses Premier League Inglesa (4K UHD) — £60/Ano',
      epl12mDescription: 'Veja os 380 jogos da Premier League em 4K 60fps com Sky Sports UHD e TNT Sports por £60/ano.',
      eplSubTitle: 'Subscrição EPL IPTV UK — Planos Premier League 4K em Direto',
      eplSubDescription: 'Compare planos EPL IPTV de 6, 12 e 24 meses com servidores estáveis e teste grátis de 6h.',
      reviewsTitle: 'Avaliações Verificadas e Fotos Reais de TV — Royal British IPTV UK',
      reviewsDescription: 'Leia opiniões reais com fotos de TV de clientes Royal British IPTV UK em 4K.',
      communityReviewsTitle: 'Arquivo de Avaliações da Comunidade e Fórum — Royal British IPTV UK',
      communityReviewsDescription: 'Avaliações verificadas da comunidade e respostas sobre Royal British IPTV UK.',
      faqTitle: 'FAQ Royal British IPTV UK — Preços, Dispositivos e 4K',
      faqDescription: 'Respostas sobre planos IPTV Reino Unido, descontos multi-dispositivo e suporte WhatsApp.',
      contactTitle: 'Suporte IPTV WhatsApp 24/7 — Royal British IPTV UK',
      contactDescription: 'Contacte a nossa equipa 24/7 via WhatsApp (+44-7418-378240) para ativação em 3 minutos.',
      ssrCtaPrimary: 'Teste Grátis 6 Horas',
      ssrCtaSecondary: 'Ver Planos UK',
      ssrStatChannels: 'Canais em Direto',
      ssrStatMovies: 'Filmes e Séries',
      ssrStatUptime: 'Estabilidade Anti-Freeze',
      ssrLangSwitcherTitle: 'Idiomas e Diretórios Regionais Disponíveis',
      footerLanguagesLabel: 'Idiomas',
    },
  },

  hu: {
    epl: {
      homeCard1Tag: 'Teljes Szezon 4K Bérlet · £60/Év',
      homeCard1Title: '12 Hónapos Angol Premier League IPTV Előfizetés',
      homeCard1Desc: 'Mind a 380 EPL mérkőzés, szombati 15:00-s angol közvetítések, Sky Sports UHD és TNT Sports.',
      homeCard2Tag: '6, 12 és 24 Hónapos EPL Csomagok',
      homeCard2Title: 'EPL IPTV Előfizetés UK — Élő Meccsnapi Központ',
      homeCard2Desc: 'Hasonlítsd össze a rugalmas Premier League IPTV csomagokat azonnali WhatsApp aktiválással és 6 órás próbával.',
      footerLink12m: '12 Hónapos Premier League IPTV',
      footerLinkSub: 'EPL IPTV Előfizetés UK',
      badge12m: 'UK IPTV Előfizetések · Mind a 380 Élő Premier League Meccs',
      badgeSub: 'Brit 4K 60fps IPTV · Akadásmentes Premier League',
      h1Start12m: '12 Hónapos IPTV Előfizetés',
      h1Highlight12m: 'Angol Premier League',
      h1StartSub: 'EPL IPTV Előfizetés —',
      h1HighlightSub: '4K Premier League UK Élőben',
      desc12m:
        'Válaszd a 12 hónapos Angol Premier League IPTV csomagunkat (£60/év). Kövesd mind a 380 élő mérkőzést, a szombati 15:00-s meccseket, a Sky Sports 4K UHD és TNT Sports csatornákat, 30 235 élő adót és 15 739 filmet és sorozatot azonnali WhatsApp aktiválással.',
      descSub:
        'Akadásmentes EPL IPTV előfizetés futballrajongóknak. Hasonlítsd össze 6, 12 és 24 hónapos UK IPTV csomagjainkat 4K 60fps minőséggel, 20% extra eszköz kedvezménnyel és 24/7 WhatsApp támogatással.',
      ctaOrder12mPrefix: '12 Hónapos EPL Csomag Rendelése',
      ctaOrderSub: 'EPL IPTV Rendelés WhatsAppon',
      ctaTrial: 'Ingyenes 6 Órás EPL Próba',
      stat1Label: 'Élő EPL Meccs + 15:00-s Meccsek',
      stat2Label: 'Globális Sportcsatorna',
      stat3Label: 'Anti-Freeze UK Szerverek',
      pricingKicker: 'UK IPTV és Premier League Csomagok',
      pricingTitle12m: '12 Hónapos Premier League Csomag és Többéves Kedvezmények',
      pricingTitleSub: 'EPL IPTV Csomagok Összehasonlítása (6, 12 és 24 Hónap)',
      pricingSub:
        'Minden csomag tartalmazza a 4K Premier League csatornákat, 232 ország 30 235 csatornáját és 15 739 filmet — közvetlen WhatsApp rendeléssel.',
      bundleKicker: 'Többképernyős Foci Csomag · Akár 4 Eszköz',
      bundleTitle: 'Eszközök Száma',
      bundleDiscount: '(20% KEDVEZMÉNY Minden Extra Eszközre)',
      choiceBadge: '#1 EPL 12 Hónapos Választás',
      orderBtnPrefix: 'Rendelés',
      archKicker12m: 'Teljes EPL Szezon Lefedettség',
      archKickerSub: 'Anti-Freeze Meccsnapi Szerverek',
      archTitle12m: 'Miért Választják a Szurkolók a 12 Hónapos EPL IPTV Csomagot?',
      archTitleSub: 'Kifejezetten Élő 4K EPL IPTV Streamelésre Tervezve',
      archDesc12m:
        'Több drága tévéelőfizetés helyett éves csomagunk egyetlen átlátható EPG műsorújságban adja oda az összes Premier League mérkőzést évi mindössze £60-ért.',
      archDescSub:
        'A megbízható hétvégi közvetítés kulcsa a szerverkapacitás. Dedikált brit és európai szervereink 4K 60fps sebességgel futnak akadás nélkül.',
      archFeatures: [
        { title: 'Valódi 60fps Képfrissítés', text: 'Tiszta, folyamatos mozgás minden Premier League támadásnál.' },
        { title: 'Minden ISP-vel Stabil', text: 'Gond nélkül fut brit és európai internetszolgáltatóknál.' },
        { title: '7 Napos EPG és Visszanézés', text: 'Nézd vissza az összefoglalókat és késői meccseket.' },
        { title: '24/7 UK WhatsApp', text: 'Élő beállítási segítség WhatsAppon (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: 'Kiemelt Premier League rangadók 50/60fps HDR-ben' },
        { name: 'Sky Sports Premier League FHD', detail: '24/7 élő EPL mérkőzések és elemzések' },
        { name: 'TNT Sports Ultimate 4K', detail: 'Szombat déli és hétközi fordulók 4K-ban' },
        { name: 'Nemzetközi 15:00-s Angol Adók', detail: 'Peacock, Optus Sport, Hub Premier és SuperSport' },
        { name: 'Klub TV és Meccsnapi Adók', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal és Spurs' },
        { name: 'Kupa és Bajnokok Ligája 4K', detail: 'FA Kupa, Ligakupa, BL és Európa-liga' },
      ],
      crossKicker: 'Fedezd Fel További UK IPTV Csomagjainkat',
      crossDesc: 'Hasonlítsd össze az EPL csomagokat, böngéssz 2 484 sportcsatorna között vagy kérj 6 órás ingyenes próbát.',
      crossBtnSub: 'EPL IPTV Csomagok',
      crossBtn12m: '12 Hónapos Premier League IPTV',
      crossBtnChannels: '30 235 Csatorna Megtekintése',
      crossBtnWhatsapp: 'WhatsApp Ügyfélszolgálat',
      faqKicker: 'Premier League IPTV GYIK',
      faqTitle12m: '12 Hónapos Premier League IPTV — Gyakori Kérdések',
      faqTitleSub: 'EPL IPTV Előfizetés — Gyakran Ismételt Kérdések',
      faqs12m: [
        {
          id: 'epl12-1',
          question: 'Mind a 380 Premier League meccs benne van a 12 hónapos csomagban?',
          answer: 'Igen. Az éves bérlet (£60/év) tartalmazza a Sky Sports UHD, TNT Sports Ultimate és a nemzetközi 15:00-s angol közvetítéseket.',
        },
        {
          id: 'epl12-2',
          question: 'A szombat 15:00-s meccsek is mennek 4K és Full HD minőségben?',
          answer: 'Igen, olyan nemzetközi sportcsatornákon keresztül, mint a Peacock, Optus Sport, Hub Premier és SuperSport.',
        },
        {
          id: 'epl12-3',
          question: 'Mennyi idő az aktiválás?',
          answer: 'Mindössze 3 perc WhatsAppon (+44-7418-378240) Xtream Codes és M3U adatokkal.',
        },
        {
          id: 'epl12-4',
          question: 'Több tévén is használhatom ugyanazt az előfizetést?',
          answer: 'Igen, akár 4 egyidejű eszközön, minden további eszközre 20% kedvezménnyel.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: 'Mit tartalmaz az EPL IPTV előfizetés?',
          answer: '232 ország 30 235 élő csatornáját, 2 484 sportcsatornát és 15 739 filmet és sorozatot.',
        },
        {
          id: 'eplsub-2',
          question: 'Melyik időtartamot érdemes választani?',
          answer: 'A 12 hónapos csomag (£60/év) a legnépszerűbb. Elérhető 6 hónapos (£40) és 24 hónapos (£100) csomag is.',
        },
        {
          id: 'eplsub-3',
          question: 'Kipróbálhatom ingyen vásárlás előtt?',
          answer: 'Igen, kérj 6 órás ingyenes próbát bankkártya nélkül WhatsAppon (+44-7418-378240).',
        },
        {
          id: 'eplsub-4',
          question: 'Milyen eszközökön működik?',
          answer: 'Firestick 4K, Samsung és LG Smart TV, Apple TV 4K, Android TV, TiviMate, IPTV Smarters Pro és IBO Player.',
        },
      ],
    },
    communityReviews: {
      backHome: 'Vissza a Royal British IPTV UK oldalra',
      h1: 'Ellenőrzött Közösségi és Fórum Értékelések Archívuma',
      subtitle: 'Biztonságosan ellenőrzött brit vásárlói vélemények és közösségi fórumbejegyzések.',
      avgRating: 'Átlagos Értékelés',
      verifiedReviews: 'Ellenőrzött Vélemény',
      loading: 'Ellenőrzött vélemények betöltése...',
      emptyTitle: 'Még nincs ellenőrzött közösségi értékelés.',
      emptyCta: 'Ingyenes 6 Órás Próba Indítása',
      verifiedBadge: 'Ellenőrzött',
      repliesTitle: 'Közösségi Válaszok',
    },
    seo: {
      homeTitle: 'Brit 4K IPTV Előfizetés – Legjobb UK IPTV Szolgáltató | Royal British IPTV UK',
      homeDescription:
        'Brit 4K IPTV előfizetés 232 ország 30 235 élő csatornájával, Premier League 60fps közvetítéssel és 15 739 filmmel. 3 perces WhatsApp aktiválás és 6 órás ingyenes próba.',
      homeKeywords: ['Brit IPTV Előfizetés', 'UK IPTV 4K', 'Premier League IPTV', 'Royal British IPTV Magyar'],
      homeHeroBadge: 'Royal British IPTV UK · A Legjobb 4K IPTV Szolgáltató az Egyesült Királyságban',
      homeHeroH1: 'Brit 4K IPTV Előfizetés – Megbízható UK IPTV Szolgáltató',
      pricingTitle: 'UK IPTV Árak és Csomagok 4K — 6, 12 és 24 Hónap',
      pricingDescription: 'Átlátható UK IPTV árak (£40/6H, £60/12H, £100/24H) 20% extra eszköz kedvezménnyel és WhatsApp aktiválással.',
      channelsTitle: '30 235 Élő UK és Globális IPTV Csatornalista (232 Ország)',
      channelsDescription: 'Böngéssz 232 ország 30 235 élő csatornája, Sky Sports 4K, TNT Sports és 15 739 film között.',
      devicesTitle: 'Kompatibilis IPTV Eszközök és Appok — Firestick, Smart TV, TiviMate',
      devicesDescription: 'Beállítási útmutatók Firestick 4K, Samsung/LG Smart TV, Apple TV és Android TV eszközökhöz.',
      guideTitle: '4K IPTV Beállítási és Anti-Freeze Útmutató — Royal British IPTV UK',
      guideDescription: 'Xtream Codes, 7 napos EPG és akadásmentes 4K sportközvetítés beállítása.',
      blogTitle: 'Royal British IPTV UK Blog — Premier League 4K és Streaming Útmutatók',
      blogDescription: 'Hasznos IPTV beállítási tippek, Premier League 4K cikkek és Firestick útmutatók.',
      freeTrialTitle: 'Ingyenes 6 Órás UK IPTV Próba — 30 235 Csatorna és 4K Sport',
      freeTrialDescription: 'Igényelj 6 órás ingyenes IPTV próbát bankkártya nélkül WhatsAppon (+44-7418-378240).',
      epl12mTitle: '12 Hónapos Angol Premier League IPTV Előfizetés (4K UHD) — £60/Év',
      epl12mDescription: 'Mind a 380 Premier League meccs 4K 60fps minőségben évi £60-ért.',
      eplSubTitle: 'EPL IPTV Előfizetés UK — Élő 4K Premier League Csomagok',
      eplSubDescription: '6, 12 és 24 hónapos EPL IPTV csomagok akadásmentes szerverekkel és 6 órás próbával.',
      reviewsTitle: 'Ellenőrzött Vásárlói Vélemények és Valódi TV Fotók — Royal British IPTV UK',
      reviewsDescription: 'Valódi brit vásárlói vélemények és nappali TV fotók a Royal British IPTV UK 4K szolgáltatásáról.',
      communityReviewsTitle: 'Közösségi és Fórum Értékelések Archívuma — Royal British IPTV UK',
      communityReviewsDescription: 'Ellenőrzött fórumvélemények és vásárlói tapasztalatok.',
      faqTitle: 'Royal British IPTV UK GYIK — Árak, Eszközök és 4K Sport',
      faqDescription: 'Válaszok a brit IPTV előfizetésekkel, Firestick beállítással és WhatsApp rendeléssel kapcsolatban.',
      contactTitle: '24/7 UK WhatsApp IPTV Ügyfélszolgálat — Royal British IPTV UK',
      contactDescription: 'Írj nekünk 24/7 WhatsAppon (+44-7418-378240) azonnali 3 perces aktiválásért.',
      ssrCtaPrimary: '6 Órás Ingyenes Próba',
      ssrCtaSecondary: 'Csomagok Megtekintése',
      ssrStatChannels: 'Élő Csatorna',
      ssrStatMovies: 'Film és Sorozat',
      ssrStatUptime: 'Anti-Freeze Stabilitás',
      ssrLangSwitcherTitle: 'Elérhető Nyelvek és Regionális Könyvtárak',
      footerLanguagesLabel: 'Nyelvek',
    },
  },

  pl: {
    epl: {
      homeCard1Tag: 'Karnet Cały Sezon 4K · £60/Rok',
      homeCard1Title: 'Subskrypcja IPTV 12 Miesięcy Premier League',
      homeCard1Desc: 'Wszystkie 380 meczów EPL, sobotnie transmisje o 15:00, Sky Sports UHD i TNT Sports.',
      homeCard2Tag: 'Plany EPL 6, 12 i 24 Miesiące',
      homeCard2Title: 'Subskrypcja EPL IPTV UK — Centrum Meczów Na Żywo',
      homeCard2Desc: 'Porównaj elastyczne plany Premier League z aktywacją przez WhatsApp i darmowym testem 6h.',
      footerLink12m: 'IPTV 12 Miesięcy Premier League',
      footerLinkSub: 'Subskrypcja EPL IPTV UK',
      badge12m: 'Plany UK IPTV · Wszystkie 380 Meczów Premier League Na Żywo',
      badgeSub: 'Brytyjskie IPTV 4K 60fps · Premier League Bez Zacięć',
      h1Start12m: 'Subskrypcja IPTV 12 Miesięcy',
      h1Highlight12m: 'Angielska Premier League',
      h1StartSub: 'Subskrypcja EPL IPTV —',
      h1HighlightSub: '4K Premier League UK Na Żywo',
      desc12m:
        'Wybierz flagowy plan 12 miesięcy Premier League (£60/rok). Oglądaj wszystkie 380 meczów na żywo, sobotnie transmisje o 15:00, Sky Sports 4K UHD, TNT Sports Ultimate, 30 235 kanałów i 15 739 filmów oraz seriali z aktywacją przez WhatsApp.',
      descSub:
        'Niezawodna subskrypcja EPL IPTV bez buforowania stworzona dla kibiców piłki angielskiej. Porównaj pakiety 6, 12 i 24 miesiące w 4K 60fps z rabatem 20% na dodatkowe ekrany i wsparciem WhatsApp 24/7.',
      ctaOrder12mPrefix: 'Zamów Plan EPL 12 Miesięcy',
      ctaOrderSub: 'Zamów Subskrypcję EPL przez WhatsApp',
      ctaTrial: 'Odbierz Darmowy Test EPL 6h',
      stat1Label: 'Mecze EPL + Soboty 15:00',
      stat2Label: 'Globalne Kanały Sportowe',
      stat3Label: 'Serwery UK Anti-Freeze',
      pricingKicker: 'Plany UK IPTV i Premier League',
      pricingTitle12m: 'Plan 12 Miesięcy Premier League i Oszczędności Wieloletnie',
      pricingTitleSub: 'Porównaj Pakiety Subskrypcji EPL IPTV (6, 12 i 24 Miesiące)',
      pricingSub:
        'Każdy plan zawiera kanały 4K Premier League, 30 235 kanałów z 232 krajów i 15 739 filmów oraz seriali — zamówienia wyłącznie przez WhatsApp.',
      bundleKicker: 'Pakiet Multi-Device · Do 4 Urządzeń',
      bundleTitle: 'Wybierz Liczbę Urządzeń',
      bundleDiscount: '(20% TANIEJ za Każdy Kolejny Ekran)',
      choiceBadge: 'Wybór #1 EPL 12 Miesięcy',
      orderBtnPrefix: 'Zamów',
      archKicker12m: 'Pełna Transmisja Sezonu EPL',
      archKickerSub: 'Infrastruktura Meczowa Anti-Freeze',
      archTitle12m: 'Dlaczego Kibice Wybierają 12-Miesięczny Plan EPL IPTV?',
      archTitleSub: 'Stworzony Specjalnie Dla Transmisji EPL IPTV w 4K',
      archDesc12m:
        'Zamiast płacić kilka wysokich abonamentów, nasz roczny pakiet gromadzi wszystkie mecze Premier League w jednym czytelnym przewodniku EPG za jedyne £60 rocznie.',
      archDescSub:
        'Stabilność w sobotnie popołudnia wymaga mocnych serwerów. Korzystamy z dedykowanych węzłów w UK i Europie zapewniających płynne 4K 60fps bez przycięć.',
      archFeatures: [
        { title: 'Płynność 60fps', text: 'Wyraźny obraz podczas szybkich akcji Premier League.' },
        { title: 'Zgodność z ISP', text: 'Bezproblemowe działanie w brytyjskich i europejskich sieciach.' },
        { title: 'EPG 7 Dni i Powtórki', text: 'Oglądaj skróty i późne mecze w dowolnym momencie.' },
        { title: 'WhatsApp UK 24/7', text: 'Pomoc przy konfiguracji na żywo (+44-7418-378240).' },
      ],
      bouquets: [
        { name: 'Sky Sports Main Event 4K UHD', detail: 'Najważniejsze hity Premier League w 50/60fps HDR' },
        { name: 'Sky Sports Premier League FHD', detail: 'Mecze EPL 24/7, analizy i skróty' },
        { name: 'TNT Sports Ultimate 4K', detail: 'Sobotnie mecze o 12:30 i kolejki w tygodniu' },
        { name: 'Międzynarodowe Transmisje 15:00', detail: 'Peacock, Optus Sport, Hub Premier i SuperSport' },
        { name: 'Kanały Klubowe EPL', detail: 'LFCTV, MUTV, Chelsea TV, Arsenal i Spurs' },
        { name: 'Puchary i Liga Mistrzów 4K', detail: 'FA Cup, Carabao Cup, Liga Mistrzów i Liga Europy' },
      ],
      crossKicker: 'Odkryj Więcej Planów UK IPTV',
      crossDesc: 'Porównaj pakiety EPL, przeglądaj 2 484 kanały sportowe lub odbierz 6-godzinny test za darmo.',
      crossBtnSub: 'Plany EPL IPTV',
      crossBtn12m: 'IPTV 12 Miesięcy Premier League',
      crossBtnChannels: 'Zobacz 30 235 Kanałów',
      crossBtnWhatsapp: 'Wsparcie WhatsApp',
      faqKicker: 'FAQ Premier League IPTV',
      faqTitle12m: 'Subskrypcja IPTV 12 Miesięcy Premier League — Pytania',
      faqTitleSub: 'Subskrypcja EPL IPTV — Najczęstsze Pytania',
      faqs12m: [
        {
          id: 'epl12-1',
          question: 'Czy plan 12 miesięcy obejmuje wszystkie 380 meczów Premier League?',
          answer: 'Tak. Plan roczny (£60/rok) obejmuje Sky Sports UHD, TNT Sports Ultimate oraz międzynarodowe transmisje sobotnie o 15:00.',
        },
        {
          id: 'epl12-2',
          question: 'Czy mecze sobotnie o 15:00 działają w 4K i Full HD?',
          answer: 'Tak, poprzez międzynarodowe kanały angielskojęzyczne takie jak Peacock, Optus Sport, Hub Premier i SuperSport.',
        },
        {
          id: 'epl12-3',
          question: 'Jak szybko aktywujecie dostęp?',
          answer: 'W 3 minuty przez WhatsApp (+44-7418-378240) wraz z danymi Xtream Codes i M3U.',
        },
        {
          id: 'epl12-4',
          question: 'Czy mogę dodać dodatkowe urządzenia do konta?',
          answer: 'Tak, do 4 urządzeń jednocześnie z automatycznym rabatem 20% na każde kolejne urządzenie.',
        },
      ],
      faqsSub: [
        {
          id: 'eplsub-1',
          question: 'Co zawiera Subskrypcja EPL IPTV?',
          answer: '30 235 kanałów na żywo z 232 krajów, 2 484 kanały sportowe 4K oraz 15 739 filmów i seriali.',
        },
        {
          id: 'eplsub-2',
          question: 'Który okres subskrypcji jest najlepszy?',
          answer: 'Plan 12 miesięcy (£60/rok) pokrywa cały sezon. Dostępne są też plany 6 miesięcy (£40) i 24 miesiące (£100).',
        },
        {
          id: 'eplsub-3',
          question: 'Czy mogę przetestować usługę za darmo?',
          answer: 'Tak, poproś o darmowy 6-godzinny test bez karty przez WhatsApp (+44-7418-378240).',
        },
        {
          id: 'eplsub-4',
          question: 'Na jakich urządzeniach działa usługa?',
          answer: 'Firestick 4K, Smart TV Samsung i LG, Apple TV 4K, Android TV, TiviMate, IPTV Smarters Pro i IBO Player.',
        },
      ],
    },
    communityReviews: {
      backHome: 'Powrót do Royal British IPTV UK',
      h1: 'Archiwum Zweryfikowanych Opinii Społeczności i Forum',
      subtitle: 'Zweryfikowane opinie klientów z UK i dyskusje społeczności o Royal British IPTV UK.',
      avgRating: 'Średnia Ocena',
      verifiedReviews: 'Zweryfikowane Opinie',
      loading: 'Ładowanie zweryfikowanych opinii...',
      emptyTitle: 'Brak zweryfikowanych opinii społeczności.',
      emptyCta: 'Rozpocznij Darmowy Test 6h',
      verifiedBadge: 'Zweryfikowano',
      repliesTitle: 'Odpowiedzi Społeczności',
    },
    seo: {
      homeTitle: 'Brytyjska Subskrypcja IPTV 4K – Najlepszy Dostawca UK IPTV | Royal British IPTV',
      homeDescription:
        'Brytyjska subskrypcja IPTV 4K z 30 235 kanałami na żywo z 232 krajów, Premier League 60fps i 15 739 filmami oraz serialami. Aktywacja w 3 minuty przez WhatsApp i darmowy test 6h.',
      homeKeywords: ['Brytyjska Subskrypcja IPTV', 'UK IPTV 4K', 'Premier League IPTV', 'Royal British IPTV Polski'],
      homeHeroBadge: 'Royal British IPTV UK · Najlepszy Dostawca 4K IPTV w Wielkiej Brytanii',
      homeHeroH1: 'Brytyjska Subskrypcja IPTV 4K – Najlepszy Dostawca IPTV w Wielkiej Brytanii',
      pricingTitle: 'Cennik UK IPTV 4K — Plany 6, 12 i 24 Miesiące',
      pricingDescription: 'Porównaj ceny UK IPTV (£40/6M, £60/12M, £100/24M) z rabatem 20% na kolejne urządzenia i aktywacją WhatsApp.',
      channelsTitle: 'Lista 30 235 Kanałów IPTV UK i Światowych (232 Kraje)',
      channelsDescription: 'Przeglądaj 30 235 kanałów na żywo z 232 krajów, Sky Sports 4K, TNT Sports i 15 739 filmów oraz seriali.',
      devicesTitle: 'Kompatybilne Urządzenia i Aplikacje IPTV — Firestick, Smart TV, TiviMate',
      devicesDescription: 'Poradniki konfiguracji dla Firestick 4K, Samsung i LG Smart TV, Apple TV, Android TV i TiviMate.',
      guideTitle: 'Poradnik Konfiguracji 4K IPTV Anti-Freeze — Royal British IPTV UK',
      guideDescription: 'Skonfiguruj Xtream Codes, 7-dniowy przewodnik EPG i płynny sport w 4K bez zacięć.',
      blogTitle: 'Blog Royal British IPTV UK — Poradniki 4K, Premier League i Streaming',
      blogDescription: 'Poradniki IPTV 4K, transmisje Premier League i wskazówki dla Firestick oraz Smart TV.',
      freeTrialTitle: 'Darmowy 6-Godzinny Test UK IPTV — 30 235 Kanałów i Sport 4K',
      freeTrialDescription: 'Odbierz darmowy 6-godzinny test bez karty przez WhatsApp (+44-7418-378240).',
      epl12mTitle: 'Subskrypcja IPTV 12 Miesięcy Premier League (4K UHD) — £60/Rok',
      epl12mDescription: 'Wszystkie 380 meczów Premier League w 4K 60fps z Sky Sports UHD i TNT Sports za £60 rocznie.',
      eplSubTitle: 'Subskrypcja EPL IPTV UK — Plany Premier League 4K Na Żywo',
      eplSubDescription: 'Plany EPL IPTV 6, 12 i 24 miesiące z serwerami Anti-Freeze, rabatem 20% i darmowym testem 6h.',
      reviewsTitle: 'Zweryfikowane Opinie Klientów i Prawdziwe Zdjęcia TV — Royal British IPTV UK',
      reviewsDescription: 'Zobacz prawdziwe zdjęcia telewizorów i zweryfikowane opinie użytkowników Royal British IPTV UK.',
      communityReviewsTitle: 'Archiwum Opinii Społeczności i Forum — Royal British IPTV UK',
      communityReviewsDescription: 'Zweryfikowane dyskusje forumowe i oceny klientów Royal British IPTV UK.',
      faqTitle: 'FAQ Royal British IPTV UK — Ceny, Urządzenia i Sport 4K',
      faqDescription: 'Odpowiedzi na pytania o subskrypcje UK IPTV, Firestick, Smart TV i aktywację przez WhatsApp.',
      contactTitle: 'Wsparcie IPTV WhatsApp 24/7 — Royal British IPTV UK',
      contactDescription: 'Skontaktuj się z nami 24/7 przez WhatsApp (+44-7418-378240) dla szybkiej aktywacji w 3 minuty.',
      ssrCtaPrimary: 'Darmowy Test 6 Godzin',
      ssrCtaSecondary: 'Zobacz Plany UK',
      ssrStatChannels: 'Kanały Na Żywo',
      ssrStatMovies: 'Filmy i Seriale',
      ssrStatUptime: 'Stabilność Anti-Freeze',
      ssrLangSwitcherTitle: 'Dostępne Języki i Katalogi Regionalne',
      footerLanguagesLabel: 'Języki',
    },
  },
};

export function getLocalizedPagesAndSeo(code?: string | null): LocalizedPagesAndSeoPack {
  const key = (code || 'en').toLowerCase() as LanguageCode;
  return LOCALIZED_PAGES_AND_SEO[key] || LOCALIZED_PAGES_AND_SEO.en;
}
