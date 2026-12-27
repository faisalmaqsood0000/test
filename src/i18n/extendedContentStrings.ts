import { LanguageCode } from './translations';

export interface LocalizedDeviceStep {
  title: string;
  description: string;
  tip?: string;
}

export interface LocalizedDeviceContent {
  name: string;
  category: string;
  popularBadge?: string;
  summary: string;
  setupTime: string;
  difficulty: string;
  appDescriptions: string[];
  steps: LocalizedDeviceStep[];
}

export interface ExtendedContentStrings {
  dateLocale: string;
  planFeatures: {
    '6-months': string[];
    '12-months': string[];
    '24-months': string[];
  };
  homeMarquee: {
    deviceNames: Record<string, string>;
    deviceTags: Record<string, string>;
    sportsSubtitles: Record<string, string>;
  };
  devicesUi: {
    popularTag: string;
    downloaderQuickCode: string;
    enterInDownloader: string;
    testedVerified: string;
    byId: Record<string, LocalizedDeviceContent>;
  };
  freeTrialExtra: {
    whatsappPlaceholder: string;
    whatsappHint: string;
    needAppRec: string;
    errInvalidWhatsapp: string;
    directWhatsappTitle: string;
    directWhatsappSub: string;
    supportedDevices: Array<{
      device: string;
      apps: string;
      loginFormat: string;
      setupTime: string;
    }>;
    faqs: Array<{ question: string; answer: string }>;
  };
  contactExtra: {
    topics: string[];
    whatsappDeskTitle: string;
    whatsappDeskDesc: string;
    namePlaceholder: string;
    whatsappPlaceholder: string;
    messagePlaceholder: string;
    readyTitle: string;
    readySubPrefix: string;
    readySubMid: string;
    readySubSuffix: string;
    openWhatsappBtn: string;
    submitAnotherBtn: string;
    whatsappOnlyNote: string;
  };
  reviewModalExtra: {
    namePlaceholder: string;
    cityPlaceholder: string;
    devicePlaceholder: string;
    commentPlaceholder: string;
    uploadTitle: string;
    uploadHint: string;
    optimisingPhoto: string;
    photoReady: string;
    changePhoto: string;
    errFileType: string;
    errFileSize: string;
    errName: string;
    errCity: string;
    errComment: string;
    errPhoto: string;
    errNetwork: string;
  };
  catalog: {
    regions: Record<string, string>;
    categories: Record<string, string>;
    networkPrefix: string;
    liveBroadcastFeed: string;
    onDemandMovie: string;
    onDemandSeries: string;
    moviesCatalogBtn: string;
    seriesCatalogBtn: string;
    channelHubBtn: string;
    browseCountriesHeading: string;
    browseCategoriesHeading: string;
    viewFullCountryPage: string;
    backToChannels: string;
    backToMovies: string;
    backToSeries: string;
    moviesHubTitle: string;
    moviesHubSub: string;
    seriesHubTitle: string;
    seriesHubSub: string;
    liveChannelsHeading: string;
    moviesHeading: string;
    seriesHeading: string;
    allGenres: string;
    filterPlaceholder: string;
    streamQuality: string;
    releaseYear: string;
    imdbRating: string;
    seasonsLabel: string;
    countryOrigin: string;
    genreLabel: string;
    watchViaWhatsapp: string;
    startFreeTrial: string;
    relatedTitles: string;
    moreCountries: string;
    viewTitleDetails: string;
    notFoundTitle: string;
    notFoundSub: string;
  };
  blogCategories: Record<string, string>;
  voiceWidget: {
    playingTooltip: string;
    replayTooltip: string;
    closeLabel: string;
  };
  checkoutPlaceholders: {
    name: string;
    whatsapp: string;
  };
}

const EN_DEVICES: Record<string, LocalizedDeviceContent> = {
  firestick: {
    name: 'Amazon Firestick / Fire TV',
    category: 'Streaming Sticks',
    popularBadge: 'Most Popular UK Device',
    summary:
      "The UK's favourite streaming stick. Smooth 4K HDR playback, seamless voice remote search, and lightning-fast installation in under 3 minutes.",
    setupTime: '3 Minutes',
    difficulty: 'Very Easy',
    appDescriptions: [
      'Clean interface with EPG guide, multi-screen, and parental control.',
      'Award-winning premium player with fluid channel navigation.',
      'Modern dashboard with built-in player and VOD trailers.',
    ],
    steps: [
      {
        title: 'Install the Downloader App',
        description:
          'From your Firestick home screen, navigate to Find > Search, type "Downloader", and click Download/Get to install.',
        tip: 'Ensure "Apps from Unknown Sources" is enabled in Fire TV Settings > My Fire TV > Developer Options.',
      },
      {
        title: 'Download IPTV Smarters Pro or TiviMate',
        description:
          'Open Downloader, enter the quick code (or download URL provided in your WhatsApp activation message), and click Go to download.',
      },
      {
        title: 'Enter Your Xtream Codes / M3U Login',
        description:
          'Launch the app, choose "Login with Xtream Codes API", and type in the Server URL, Username, and Password sent to your WhatsApp.',
        tip: 'Tap "Add User" and allow 10–15 seconds for your 30,235 UK & global channels and EPG guide to populate.',
      },
      {
        title: 'Enjoy Buffer-Free 4K UK Sports',
        description:
          'Browse the categorised Sky Sports, TNT Sports, Premier League, and Movie sections in 4K 60fps.',
      },
    ],
  },
  'smart-tv': {
    name: 'Samsung & LG Smart TVs',
    category: 'Smart TVs',
    popularBadge: 'Direct App Install',
    summary:
      'Stream directly on your Samsung (Tizen OS) or LG (webOS) Smart TV without needing any extra external HDMI sticks or cables.',
    setupTime: '4 Minutes',
    difficulty: 'Easy',
    appDescriptions: [
      'Available directly in Samsung Galaxy Store and LG Content Store.',
      'Classic lightweight Smart TV app with MAC address activation.',
      'Smooth 4K playback and fast EPG caching on modern TVs.',
    ],
    steps: [
      {
        title: 'Open Your TV App Store',
        description:
          'On your Samsung or LG TV remote, press the Home button and open the Samsung App Store or LG Content Store.',
      },
      {
        title: 'Search and Install IBO Player',
        description:
          'Type "IBO Player" in the search bar and click install. The app will generate a Device ID and Device Key on first launch.',
      },
      {
        title: 'Link Your Royal British IPTV UK Playlist',
        description:
          'Visit iboplayer.com/upload on your phone or PC, enter your TV Device ID/Key, and paste your M3U link or Xtream details from WhatsApp.',
      },
      {
        title: 'Restart App & Start Streaming',
        description:
          'Click reload on your TV. All UK sports channels, movies, and series are now accessible with your TV remote.',
      },
    ],
  },
  'android-box': {
    name: 'Android TV / Google TV / Nvidia Shield',
    category: 'TV Boxes',
    popularBadge: 'Maximum 4K Bitrate',
    summary:
      'Ultimate power for high-bitrate 4K sports streaming. Compatible with Google TV, Nvidia Shield Pro, Xiaomi Mi Box, and Formuler.',
    setupTime: '2 Minutes',
    difficulty: 'Very Easy',
    appDescriptions: [
      'The absolute gold standard for Android TV with split-screen multiview.',
      'Direct install from Google Play Store.',
    ],
    steps: [
      {
        title: 'Install App from Google Play Store',
        description:
          'Open the Google Play Store on your Android TV, search for "TiviMate" or "IPTV Smarters Pro", and install.',
      },
      {
        title: 'Add Playlist via Xtream Codes',
        description:
          'Choose "Add Playlist" > "Xtream Codes". Input the Server Portal URL, Username, and Password received on WhatsApp.',
      },
      {
        title: 'Configure Multiview & EPG',
        description:
          "Set your EPG update interval to daily. Use TiviMate's multiview to watch up to 4 live Premier League matches simultaneously.",
      },
    ],
  },
  'apple-devices': {
    name: 'Apple TV & iOS (iPhone / iPad)',
    category: 'Mobile & Tablet',
    summary:
      'Pristine AirPlay support, fluid gestures, and 4K HDR playback across iPhone, iPad, Mac, and Apple TV 4K.',
    setupTime: '3 Minutes',
    difficulty: 'Easy',
    appDescriptions: [
      'Available directly on the official Apple App Store.',
      'Advanced playlist and EPG support for iOS & tvOS.',
      'Modern SwiftUI design built natively for the Apple ecosystem.',
    ],
    steps: [
      {
        title: 'Download from Apple App Store',
        description:
          'Open the App Store on your iPhone, iPad, or Apple TV 4K and download "IPTV Smarters Player".',
      },
      {
        title: 'Log In with Xtream Credentials',
        description:
          'Select Xtream Codes API. Enter your Royal British IPTV UK WhatsApp login credentials and save.',
      },
      {
        title: 'Cast to TV via AirPlay',
        description:
          'Stream on the go on your phone or tap the AirPlay icon to cast seamlessly to any Apple TV or compatible smart display.',
      },
    ],
  },
  'pc-mac': {
    name: 'Windows PC & Mac',
    category: 'PC & Mac',
    summary:
      'Watch at your desk with high-performance desktop applications or directly through any standard web browser.',
    setupTime: '2 Minutes',
    difficulty: 'Very Easy',
    appDescriptions: [
      'Universal free player that reads M3U playlists directly.',
      'Dedicated desktop app with TV guide and on-demand search.',
      'Instant browser access without downloading software.',
    ],
    steps: [
      {
        title: 'Download Desktop App or Open VLC',
        description:
          'Download the official IPTV Smarters application for Windows/macOS or launch VLC Media Player.',
      },
      {
        title: 'Open Network Stream (VLC) or Log In',
        description:
          'In VLC, click Media > Open Network Stream and paste your M3U URL. In Smarters, log in using your Xtream Codes from WhatsApp.',
      },
    ],
  },
  'mag-stb': {
    name: 'MAG Box & Formuler Set-Top Box',
    category: 'Specialist',
    summary:
      'Hardware set-top box configuration with dedicated hardware decoder, MAC address portal binding, and fast channel switching.',
    setupTime: '3 Minutes',
    difficulty: 'Easy',
    appDescriptions: [
      'Native portal integration for MAG 254, 322, 420, 520, and Formuler Z series.',
    ],
    steps: [
      {
        title: 'Locate Your MAG MAC Address',
        description:
          'Find your MAC address (e.g., 00:1A:79:XX:XX:XX) on the bottom sticker of your MAG box.',
      },
      {
        title: 'Provide MAC during Trial/Order',
        description:
          'Send your MAC address to our WhatsApp team so our engineers can bind your subscription to our high-speed UK portal.',
      },
      {
        title: 'Enter Portal URL in Settings',
        description:
          'Go to Settings > System Settings > Servers > Portals. Enter our Portal URL as Portal 1 and reboot the MAG box.',
      },
    ],
  },
};

function buildLocalizedDevices(
  t: {
    cats: Record<string, string>;
    badges: Record<string, string>;
    summaries: Record<string, string>;
    times: Record<string, string>;
    diffs: Record<string, string>;
    stepOverrides?: Record<string, LocalizedDeviceStep[]>;
    appDescOverrides?: Record<string, string[]>;
  }
): Record<string, LocalizedDeviceContent> {
  const out: Record<string, LocalizedDeviceContent> = {};
  for (const [id, base] of Object.entries(EN_DEVICES)) {
    out[id] = {
      name: base.name,
      category: t.cats[id] || base.category,
      popularBadge: base.popularBadge ? t.badges[id] || base.popularBadge : undefined,
      summary: t.summaries[id] || base.summary,
      setupTime: t.times[id] || base.setupTime,
      difficulty: t.diffs[id] || base.difficulty,
      appDescriptions: t.appDescOverrides?.[id] || base.appDescriptions,
      steps: t.stepOverrides?.[id] || base.steps,
    };
  }
  return out;
}

export const EXTENDED_CONTENT_STRINGS: Record<LanguageCode, ExtendedContentStrings> = {
  en: {
    dateLocale: 'en-GB',
    planFeatures: {
      '6-months': [
        'Up to 4 Devices Supported (20% OFF Every Extra Device)',
        '30,235 Live UK & Global Channels Across 232 Countries',
        'Full HD & 4K Ultra HD 60fps Streaming',
        '15,739 Movies & Series On-Demand Library',
        '7-Day EPG Guide & UK Catch-Up TV',
        'Anti-Freeze High-Bitrate UK & EU Servers',
        'Works on Firestick, Smart TV, Android, iOS & Apple TV',
        'Instant WhatsApp Ordering & 24/7 UK Support',
      ],
      '12-months': [
        'Up to 4 Devices Supported (20% OFF Every Extra Device)',
        'All 30,235 Live Channels (2,484 Sports + 617 UK Feeds)',
        'Crystal-Clear 4K Ultra HD & 60fps Matchday Streams',
        '15,739 Movies & Series On-Demand + 232 Countries',
        '7-Day EPG TV Guide & UK Catch-Up Playback',
        'Anti-Freeze 99.9% Uptime Dedicated UK Backbone',
        'Priority 24/7 WhatsApp Activation & Support',
        'Instant 3-Minute Setup on Any Smart Device',
      ],
      '24-months': [
        'Up to 4 Devices Supported (20% OFF Every Extra Device)',
        '24 Full Months of 30,235 Live Channels Across 232 Countries',
        'All 4K UHD Sports, Premier League, F1, UFC & Boxing PPV',
        'Complete 15,739 Movies & Series On-Demand Library',
        'Full EPG Electronic Programme Guide & Catch-Up',
        'VIP Anti-Freeze Load-Balanced UK/EU Servers',
        'Dedicated Priority WhatsApp Support 24/7',
        'Free Device Migration Assistance Anytime',
      ],
    },
    homeMarquee: {
      deviceNames: {
        'Android Smartphones': 'Android Smartphones',
        'Windows PC & Mac': 'Windows PC & Mac',
        'MAG & Formuler Boxes': 'MAG & Formuler Boxes',
      },
      deviceTags: {
        Recommended: 'Recommended',
        'Smart TV': 'Smart TV',
        'iOS App': 'iOS App',
        Mobile: 'Mobile',
        Desktop: 'Desktop',
      },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': '4K 60fps Live + 3PM Fixtures',
        'Every European Match Night': 'Every European Match Night',
        'Full UK Football Coverage': 'Full UK Football Coverage',
        'Live Onboard & UHD Feeds': 'Live Onboard & UHD Feeds',
        'Main Cards Included Free': 'Main Cards Included Free',
        'Home Nations & Premiership': 'Home Nations & Premiership',
        'Top European Football': 'Top European Football',
        'Full HD Multi-Audio': 'Full HD Multi-Audio',
        'Tests, ODIs & T20 World': 'Tests, ODIs & T20 World',
        'Live Golf Channels': 'Live Golf Channels',
        'Centre Court 4K Streams': 'Centre Court 4K Streams',
        'US Sports Pass Included': 'US Sports Pass Included',
      },
    },
    devicesUi: {
      popularTag: 'Popular',
      downloaderQuickCode: 'Downloader Quick Code',
      enterInDownloader: 'Enter in Downloader app',
      testedVerified: 'Tested & Verified 2026',
      byId: EN_DEVICES,
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 7xxx xxxxxx (WhatsApp number)',
      whatsappHint: 'All free 6-hour trial credentials are dispatched exclusively via WhatsApp.',
      needAppRec: 'Need App Recommendation',
      errInvalidWhatsapp: 'Please enter a valid WhatsApp phone number (or leave blank to chat directly on WhatsApp).',
      directWhatsappTitle: 'WhatsApp-Only Instant Dispatch',
      directWhatsappSub: 'Every free trial & subscription request is handled exclusively via our official UK WhatsApp desk (+44-7418-378240).',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes API / M3U', setupTime: 'Under 3 mins' },
        { device: 'Samsung & LG Smart TVs', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'M3U Playlist / Portal URL', setupTime: 'Under 4 mins' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: 'Under 2 mins' },
        { device: 'Apple TV 4K, iPhone & iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes API / M3U', setupTime: 'Under 3 mins' },
        { device: 'Windows PC & Mac', apps: 'VLC Media Player, IPTV Smarters Desktop', loginFormat: 'M3U URL / Xtream Codes', setupTime: 'Under 2 mins' },
        { device: 'MAG & Formuler Boxes', apps: 'Native Stalker Portal / MYTVOnline', loginFormat: 'MAC Portal Binding', setupTime: 'Under 3 mins' },
      ],
      faqs: [
        {
          question: 'Is the Royal British IPTV UK free trial really 100% free with no credit card?',
          answer:
            'Yes. Our 6-hour Free IPTV Trial UK costs £0 and requires no credit card, debit card, PayPal, or billing details. Choose your device and send your request on WhatsApp to test with zero obligation.',
        },
        {
          question: 'How long does the free UK IPTV trial last and when does it start?',
          answer:
            'The free test pass lasts for a full 6 consecutive hours from the moment our WhatsApp team activates your Xtream Codes or M3U credentials. You can activate right before a live Premier League, Champions League, F1, or boxing event.',
        },
        {
          question: 'Can I watch Premier League 4K and Saturday 3:00 PM games during the free trial?',
          answer:
            'Yes. Your 6-hour UK trial unlocks the exact same production servers as paid subscribers: 30,235 live channels across 232 countries (2,484 sports, 617 UK feeds), Sky Sports 4K, TNT Sports Ultimate, Saturday 3:00 PM fixtures, F1, UFC, and 15,739 movies & series.',
        },
        {
          question: 'Which devices are supported for the free IPTV trial in the UK?',
          answer:
            'Test our UK IPTV trial on Amazon Firestick 4K, Samsung Smart TV (Tizen), LG Smart TV (webOS), Android TV, Nvidia Shield, Apple TV 4K, iPhone, iPad, Android phones, Windows PC, Mac, and MAG/Formuler boxes using TiviMate, IPTV Smarters Pro, or IBO Player.',
        },
        {
          question: 'How fast will I receive my free IPTV trial login details?',
          answer:
            'Most free UK trial credentials (Xtream Codes Server URL, Username, Password, and M3U + EPG link) are delivered within 2 to 3 minutes exclusively via WhatsApp, 24/7 including matchday weekends.',
        },
        {
          question: 'What happens when my 6-hour free IPTV trial expires?',
          answer:
            'Your trial automatically expires after 6 hours with zero automatic charges or hidden renewals. Upgrade anytime via WhatsApp to 6 Months (£40), 12 Months (£60), or 24 Months (£100) with 20% off extra devices.',
        },
      ],
    },
    contactExtra: {
      topics: [
        'Free 6-Hour UK Trial',
        'Subscription Order (6M / 12M / 24M)',
        'Firestick / Smart TV Setup Help',
        'EPG or Buffering Troubleshooting',
        'Multi-Device Bundle Inquiry',
      ],
      whatsappDeskTitle: 'Official UK WhatsApp Desk',
      whatsappDeskDesc:
        'All trial requests, subscription orders, and setup queries are handled exclusively on WhatsApp (+44-7418-378240) for 2-minute activation.',
      namePlaceholder: 'e.g. James Thompson',
      whatsappPlaceholder: '+44 7xxx xxxxxx',
      messagePlaceholder:
        'Tell us your streaming device, app (TiviMate, IPTV Smarters, IBO Player), or which plan/trial you want...',
      readyTitle: 'WhatsApp Message Ready',
      readySubPrefix: 'Thank you,',
      readySubMid: '— your',
      readySubSuffix: 'inquiry is pre-filled for our 24/7 UK WhatsApp team. Tap below to send it directly on WhatsApp.',
      openWhatsappBtn: 'Send Inquiry on WhatsApp Now',
      submitAnotherBtn: 'Prepare another WhatsApp message',
      whatsappOnlyNote: '100% WhatsApp-only dispatch · Zero email delays · Instant 24/7 human reply',
    },
    reviewModalExtra: {
      namePlaceholder: 'e.g. Oliver Bennett',
      cityPlaceholder: 'e.g. London, Bristol, Leeds',
      devicePlaceholder: 'e.g. Samsung 65" 4K + Firestick',
      commentPlaceholder:
        'Tell other UK viewers about picture quality, Premier League 4K streams, or WhatsApp setup speed...',
      uploadTitle: 'Click to upload your TV photo',
      uploadHint: 'JPG, PNG or WebP · Shows your screen, Smart TV or Firestick setup',
      optimisingPhoto: 'Optimising your TV photo...',
      photoReady: 'TV setup photo ready',
      changePhoto: 'Change',
      errFileType: 'Please upload a JPG, PNG, or WebP photo of your TV setup.',
      errFileSize: 'Selected photo is too large. Please choose an image under 8 MB.',
      errName: 'Please enter your name (at least 2 characters).',
      errCity: 'Please enter your city (e.g. London, Manchester, Birmingham).',
      errComment: 'Please write a short review (at least 10 characters).',
      errPhoto: 'Please upload a photo of Royal British IPTV running on your TV.',
      errNetwork: 'Network error while submitting your review. Please try again.',
    },
    catalog: {
      regions: {
        'All Regions': 'All Regions',
        Europe: 'Europe',
        Americas: 'Americas',
        Asia: 'Asia',
        Africa: 'Africa',
        'Middle East': 'Middle East',
        Oceania: 'Oceania',
        Caribbean: 'Caribbean',
      },
      categories: {
        Sports: 'Sports',
        Movies: 'Movies',
        Entertainment: 'Entertainment',
        'Drama & Crime': 'Drama & Crime',
        'Action & Thriller': 'Action & Thriller',
        'News & Business': 'News & Business',
        'Kids & Family': 'Kids & Family',
        Documentary: 'Documentary',
        Comedy: 'Comedy',
        'Sci-Fi & Fantasy': 'Sci-Fi & Fantasy',
        'Horror & Mystery': 'Horror & Mystery',
        Music: 'Music',
        General: 'General',
        'Culture & Lifestyle': 'Culture & Lifestyle',
        Classic: 'Classic',
        Religious: 'Religious',
      },
      networkPrefix: 'Network',
      liveBroadcastFeed: 'Live Broadcast Feed',
      onDemandMovie: 'On-Demand Movie',
      onDemandSeries: 'On-Demand Series',
      moviesCatalogBtn: 'Movies Directory',
      seriesCatalogBtn: 'TV Series Directory',
      channelHubBtn: 'All Live Channels',
      browseCountriesHeading: 'Browse Live Channels by Country (232 Countries)',
      browseCategoriesHeading: 'Browse Channels by Category',
      viewFullCountryPage: 'Open Full Country Page',
      backToChannels: 'Back to Channel Directory',
      backToMovies: 'Back to Movies Catalog',
      backToSeries: 'Back to TV Series Catalog',
      moviesHubTitle: '4K & Full HD Movies On-Demand Catalog',
      moviesHubSub: 'Explore featured UK & international cinema titles included in our 15,739 on-demand movies & series library.',
      seriesHubTitle: 'Complete TV Series & Box-Sets Catalog',
      seriesHubSub: 'Stream full seasons of UK dramas, US thrillers, and global box sets in 4K UHD with 7-day catch-up.',
      liveChannelsHeading: 'Live Television Channels',
      moviesHeading: 'On-Demand Movies',
      seriesHeading: 'On-Demand TV Series',
      allGenres: 'All Genres',
      filterPlaceholder: 'Filter titles by name, genre, or network...',
      streamQuality: 'Stream Quality',
      releaseYear: 'Release Year',
      imdbRating: 'IMDb Rating',
      seasonsLabel: 'Seasons',
      countryOrigin: 'Country',
      genreLabel: 'Genre / Category',
      watchViaWhatsapp: 'Watch via WhatsApp Subscription',
      startFreeTrial: 'Test Free for 6 Hours',
      relatedTitles: 'More Titles You Can Stream',
      moreCountries: 'Explore Other Country Lineups',
      viewTitleDetails: 'View Details',
      notFoundTitle: 'Catalog Page Not Found',
      notFoundSub: 'Browse our complete UK & international channel list, movies catalog, or TV series directory below.',
    },
    blogCategories: {
      All: 'All',
      'UK Trending': 'UK Trending',
      'Premier League': 'Premier League',
      'Formula 1': 'Formula 1',
      'Champions League': 'Champions League',
      'Boxing & UFC': 'Boxing & UFC',
      Rugby: 'Rugby',
      'Cricket & Tennis': 'Cricket & Tennis',
      'UK Entertainment': 'UK Entertainment',
      'IPTV Guides': 'IPTV Guides',
    },
    voiceWidget: {
      playingTooltip: 'Playing Welcome Voice · Click to Stop',
      replayTooltip: 'Play Welcome Voice Greeting',
      closeLabel: 'Close speaker',
    },
    checkoutPlaceholders: {
      name: 'e.g. James T.',
      whatsapp: '+44 7xxx xxxxxx',
    },
  },

  fr: {
    dateLocale: 'fr-FR',
    planFeatures: {
      '6-months': [
        'Jusqu’à 4 appareils pris en charge (-20% par appareil supplémentaire)',
        '30 235 chaînes UK et mondiales en direct dans 232 pays',
        'Streaming Full HD et 4K Ultra HD 60fps',
        '15 739 films et séries à la demande',
        'Guide TV EPG 7 jours et Replay UK',
        'Serveurs UK & UE anti-gel haut débit',
        'Compatible Firestick, Smart TV, Android, iOS et Apple TV',
        'Commande WhatsApp instantanée et support UK 24h/24',
      ],
      '12-months': [
        'Jusqu’à 4 appareils pris en charge (-20% par appareil supplémentaire)',
        'Toutes les 30 235 chaînes en direct (2 484 Sports + 617 UK)',
        'Flux 4K Ultra HD et 60fps fluides les jours de match',
        '15 739 films et séries VOD + 232 pays',
        'Guide TV EPG 7 jours et rattrapage UK',
        'Infrastructure UK dédiée anti-gel 99,9% de disponibilité',
        'Activation et support prioritaire WhatsApp 24h/24',
        'Installation instantanée en 3 minutes sur tout appareil',
      ],
      '24-months': [
        'Jusqu’à 4 appareils pris en charge (-20% par appareil supplémentaire)',
        '24 mois complets de 30 235 chaînes en direct dans 232 pays',
        'Tous les sports 4K UHD : Premier League, F1, UFC et Boxe PPV',
        'Bibliothèque complète de 15 739 films et séries à la demande',
        'Guide électronique des programmes EPG complet et Replay',
        'Serveurs VIP UK/UE anti-gel à équilibrage de charge',
        'Support WhatsApp prioritaire dédié 24h/24 et 7j/7',
        'Aide gratuite au transfert d’appareil à tout moment',
      ],
    },
    homeMarquee: {
      deviceNames: {
        'Android Smartphones': 'Smartphones Android',
        'Windows PC & Mac': 'PC Windows et Mac',
        'MAG & Formuler Boxes': 'Boîtiers MAG et Formuler',
      },
      deviceTags: {
        Recommended: 'Recommandé',
        'Smart TV': 'Smart TV',
        'iOS App': 'App iOS',
        Mobile: 'Mobile',
        Desktop: 'Ordinateur',
      },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': 'Direct 4K 60fps + Matchs 15h UK',
        'Every European Match Night': 'Chaque soirée européenne en direct',
        'Full UK Football Coverage': 'Couverture complète du football UK',
        'Live Onboard & UHD Feeds': 'Caméras embarquées et flux UHD',
        'Main Cards Included Free': 'Cartes principales incluses',
        'Home Nations & Premiership': 'Tournoi des Six Nations et Premiership',
        'Top European Football': 'Meilleur du football européen',
        'Full HD Multi-Audio': 'Full HD multi-audio',
        'Tests, ODIs & T20 World': 'Tests, ODI et T20 mondial',
        'Live Golf Channels': 'Chaînes de golf en direct',
        'Centre Court 4K Streams': 'Flux 4K Court Central',
        'US Sports Pass Included': 'Pass sports américains inclus',
      },
    },
    devicesUi: {
      popularTag: 'Populaire',
      downloaderQuickCode: 'Code rapide Downloader',
      enterInDownloader: 'À saisir dans l’app Downloader',
      testedVerified: 'Testé et vérifié 2026',
      byId: buildLocalizedDevices({
        cats: {
          firestick: 'Clés Streaming',
          'smart-tv': 'Smart TVs',
          'android-box': 'Box TV Android',
          'apple-devices': 'Mobile et Tablette',
          'pc-mac': 'PC et Mac',
          'mag-stb': 'Décodeurs Spécialisés',
        },
        badges: {
          firestick: 'Appareil le plus populaire au UK',
          'smart-tv': 'Installation directe',
          'android-box': 'Débit 4K maximal',
        },
        summaries: {
          firestick: 'La clé streaming préférée au Royaume-Uni. Lecture 4K HDR fluide et installation en moins de 3 minutes.',
          'smart-tv': 'Regardez directement sur votre Samsung (Tizen) ou LG (webOS) Smart TV sans aucun boîtier externe.',
          'android-box': 'Puissance maximale pour le sport 4K haut débit sur Google TV, Nvidia Shield Pro, Xiaomi Mi Box et Formuler.',
          'apple-devices': 'Prise en charge AirPlay fluide et lecture 4K HDR sur iPhone, iPad, Mac et Apple TV 4K.',
          'pc-mac': 'Regardez sur ordinateur avec des applications fluides ou directement dans votre navigateur.',
          'mag-stb': 'Configuration décodeur matériel avec liaison portail par adresse MAC et zapping ultra-rapide.',
        },
        times: {
          firestick: '3 Minutes',
          'smart-tv': '4 Minutes',
          'android-box': '2 Minutes',
          'apple-devices': '3 Minutes',
          'pc-mac': '2 Minutes',
          'mag-stb': '3 Minutes',
        },
        diffs: {
          firestick: 'Très facile',
          'smart-tv': 'Facile',
          'android-box': 'Très facile',
          'apple-devices': 'Facile',
          'pc-mac': 'Très facile',
          'mag-stb': 'Facile',
        },
        appDescOverrides: {
          firestick: [
            'Interface claire avec guide EPG, multi-écran et contrôle parental.',
            'Lecteur premium primé avec navigation ultra-fluide.',
            'Tableau de bord moderne avec lecteur intégré et VOD.',
          ],
          'smart-tv': [
            'Disponible directement sur Samsung Galaxy Store et LG Content Store.',
            'Application Smart TV légère avec activation par adresse MAC.',
            'Lecture 4K fluide et mise en cache EPG rapide.',
          ],
          'android-box': [
            'La référence absolue pour Android TV avec affichage multi-matchs.',
            'Installation directe depuis Google Play Store.',
          ],
          'apple-devices': [
            'Disponible directement sur l’App Store officiel d’Apple.',
            'Support avancé des playlists et du guide EPG sur iOS et tvOS.',
            'Design moderne natif pour l’écosystème Apple.',
          ],
          'pc-mac': [
            'Lecteur universel gratuit compatible playlists M3U.',
            'Application dédiée Windows/Mac avec guide TV et recherche VOD.',
            'Accès navigateur instantané sans téléchargement.',
          ],
          'mag-stb': [
            'Intégration portail native pour MAG 254, 322, 420, 520 et Formuler Z.',
          ],
        },
        stepOverrides: {
          firestick: [
            { title: 'Installer l’application Downloader', description: 'Depuis l’accueil Firestick, allez dans Rechercher, tapez « Downloader » et installez-la.', tip: 'Activez « Applications de sources inconnues » dans Paramètres > Ma Fire TV > Options pour les développeurs.' },
            { title: 'Télécharger IPTV Smarters Pro ou TiviMate', description: 'Ouvrez Downloader, saisissez le code rapide (ou l’URL reçue sur WhatsApp) et cliquez sur Go.' },
            { title: 'Saisir vos identifiants Xtream Codes / M3U', description: 'Ouvrez l’application, choisissez « API Xtream Codes » et entrez l’URL serveur, l’utilisateur et le mot de passe envoyés sur WhatsApp.', tip: 'Patientez 10 à 15 secondes pour charger les 30 235 chaînes et le guide EPG.' },
            { title: 'Profitez du sport UK 4K sans coupure', description: 'Parcourez Sky Sports, TNT Sports, Premier League et Films en 4K 60fps.' },
          ],
          'smart-tv': [
            { title: 'Ouvrir le store de votre Smart TV', description: 'Appuyez sur Accueil sur votre télécommande Samsung ou LG et ouvrez le magasin d’applications.' },
            { title: 'Installer IBO Player', description: 'Recherchez « IBO Player » et installez-le. Un Device ID et une Device Key s’afficheront au premier lancement.' },
            { title: 'Associer votre playlist Royal British IPTV', description: 'Rendez-vous sur iboplayer.com/upload, entrez votre Device ID/Key et collez votre lien M3U ou Xtream reçu sur WhatsApp.' },
            { title: 'Redémarrer et regarder', description: 'Rechargez l’application sur votre TV pour accéder immédiatement à toutes les chaînes et films.' },
          ],
          'android-box': [
            { title: 'Installer depuis Google Play Store', description: 'Ouvrez Google Play Store sur votre Android TV, cherchez « TiviMate » ou « IPTV Smarters Pro » et installez.' },
            { title: 'Ajouter via Xtream Codes', description: 'Choisissez « Ajouter une playlist » > « Xtream Codes » et saisissez les identifiants reçus sur WhatsApp.' },
            { title: 'Configurer EPG et Multi-Vue', description: 'Activez la mise à jour quotidienne EPG et profitez du mode multi-écran TiviMate.' },
          ],
          'apple-devices': [
            { title: 'Télécharger sur l’App Store', description: 'Téléchargez « IPTV Smarters Player » sur votre iPhone, iPad ou Apple TV 4K.' },
            { title: 'Se connecter avec Xtream Codes', description: 'Choisissez API Xtream Codes et saisissez vos accès envoyés par WhatsApp.' },
            { title: 'Diffuser via AirPlay', description: 'Regardez partout ou diffusez sur votre grand écran via AirPlay.' },
          ],
          'pc-mac': [
            { title: 'Télécharger l’application ou ouvrir VLC', description: 'Installez IPTV Smarters pour Windows/macOS ou lancez VLC Media Player.' },
            { title: 'Ouvrir le flux réseau ou se connecter', description: 'Dans VLC : Média > Ouvrir un flux réseau avec votre URL M3U. Dans Smarters : connexion Xtream Codes WhatsApp.' },
          ],
          'mag-stb': [
            { title: 'Trouver votre adresse MAC', description: 'Repérez votre adresse MAC (ex: 00:1A:79:XX:XX:XX) sous votre boîtier MAG.' },
            { title: 'Envoyer la MAC sur WhatsApp', description: 'Transmettez votre adresse MAC à notre équipe WhatsApp pour lier votre abonnement.' },
            { title: 'Entrer l’URL du portail', description: 'Dans Paramètres > Serveurs > Portails, saisissez notre URL en Portail 1 puis redémarrez.' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +33 ... (Numéro WhatsApp)',
      whatsappHint: 'Tous les identifiants d’essai gratuit 6h sont envoyés exclusivement sur WhatsApp.',
      needAppRec: 'Besoin d’une recommandation d’app',
      errInvalidWhatsapp: 'Veuillez saisir un numéro WhatsApp valide (ou laissez vide pour discuter directement sur WhatsApp).',
      directWhatsappTitle: 'Envoi Instantané Uniquement sur WhatsApp',
      directWhatsappSub: 'Chaque demande d’essai gratuit et d’abonnement est traitée exclusivement sur notre WhatsApp officiel (+44-7418-378240).',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'API Xtream Codes / M3U', setupTime: 'Moins de 3 min' },
        { device: 'Samsung & LG Smart TVs', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'Playlist M3U / Portail', setupTime: 'Moins de 4 min' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'API Xtream Codes', setupTime: 'Moins de 2 min' },
        { device: 'Apple TV 4K, iPhone & iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'API Xtream Codes / M3U', setupTime: 'Moins de 3 min' },
        { device: 'PC Windows & Mac', apps: 'VLC Media Player, IPTV Smarters Desktop', loginFormat: 'URL M3U / Xtream Codes', setupTime: 'Moins de 2 min' },
        { device: 'Boîtiers MAG & Formuler', apps: 'Portail Stalker / MYTVOnline', loginFormat: 'Liaison Portail MAC', setupTime: 'Moins de 3 min' },
      ],
      faqs: [
        { question: 'L’essai gratuit de 6 heures est-il vraiment sans carte bancaire ?', answer: 'Oui. Notre essai de 6 heures coûte 0 £ et ne demande aucune carte bancaire ni coordonnée de paiement. Envoyez simplement votre demande sur WhatsApp.' },
        { question: 'Combien de temps dure l’essai gratuit et quand démarre-t-il ?', answer: 'L’essai dure 6 heures consécutives dès que notre équipe WhatsApp active vos identifiants Xtream Codes ou M3U.' },
        { question: 'Puis-je regarder la Premier League 4K pendant l’essai gratuit ?', answer: 'Oui, vous accédez aux mêmes serveurs 4K que les abonnés : 30 235 chaînes, 2 484 chaînes sport, Sky Sports 4K, TNT Sports et 15 739 films et séries.' },
        { question: 'Quels appareils sont compatibles avec l’essai gratuit ?', answer: 'Firestick 4K, Samsung & LG Smart TV, Android TV, Nvidia Shield, Apple TV 4K, iPhone, iPad, Android, Windows, Mac et boîtiers MAG/Formuler.' },
        { question: 'En combien de temps vais-je recevoir mes accès d’essai ?', answer: 'Vos identifiants (URL serveur, utilisateur, mot de passe et M3U) sont envoyés en 2 à 3 minutes exclusivement via WhatsApp, 24h/24.' },
        { question: 'Que se passe-t-il à la fin des 6 heures ?', answer: 'L’essai expire automatiquement sans aucun prélèvement. Vous pouvez ensuite passer sur un forfait 6, 12 ou 24 mois via WhatsApp.' },
      ],
    },
    contactExtra: {
      topics: [
        'Essai Gratuit 6 Heures',
        'Commande Abonnement (6M / 12M / 24M)',
        'Aide Installation Firestick / Smart TV',
        'Dépannage EPG ou Buffering',
        'Offre Multi-Appareils (-20%)',
      ],
      whatsappDeskTitle: 'Support Officiel WhatsApp 24/7',
      whatsappDeskDesc: 'Toutes les demandes d’essai, commandes et questions techniques passent exclusivement par WhatsApp (+44-7418-378240) pour une réponse en 2 minutes.',
      namePlaceholder: 'ex. Jean Dupont',
      whatsappPlaceholder: '+44 / +33 ...',
      messagePlaceholder: 'Indiquez votre appareil, votre application IPTV ou le forfait / essai souhaité...',
      readyTitle: 'Message WhatsApp Prêt',
      readySubPrefix: 'Merci,',
      readySubMid: '— votre demande',
      readySubSuffix: 'est pré-remplie pour notre équipe WhatsApp 24/7. Cliquez ci-dessous pour l’envoyer directement.',
      openWhatsappBtn: 'Envoyer sur WhatsApp Maintenant',
      submitAnotherBtn: 'Préparer un autre message WhatsApp',
      whatsappOnlyNote: 'Traitement 100% WhatsApp · Aucun délai e-mail · Réponse humaine 24h/24',
    },
    reviewModalExtra: {
      namePlaceholder: 'ex. Olivier Martin',
      cityPlaceholder: 'ex. Londres, Manchester, Paris',
      devicePlaceholder: 'ex. Samsung 65" 4K + Firestick',
      commentPlaceholder: 'Partagez votre avis sur la qualité 4K, les matchs en direct ou la rapidité du support WhatsApp...',
      uploadTitle: 'Cliquez pour téléverser votre photo TV',
      uploadHint: 'JPG, PNG ou WebP · Montre votre écran, Smart TV ou Firestick',
      optimisingPhoto: 'Optimisation de votre photo TV...',
      photoReady: 'Photo TV prête',
      changePhoto: 'Changer',
      errFileType: 'Veuillez téléverser une image JPG, PNG ou WebP.',
      errFileSize: 'Photo trop volumineuse (max 8 Mo).',
      errName: 'Veuillez saisir votre nom (au moins 2 caractères).',
      errCity: 'Veuillez saisir votre ville (au moins 2 caractères).',
      errComment: 'Veuillez rédiger un avis d’au moins 10 caractères.',
      errPhoto: 'Veuillez ajouter une photo de votre écran TV.',
      errNetwork: 'Erreur réseau lors de l’envoi. Veuillez réessayer.',
    },
    catalog: {
      regions: { 'All Regions': 'Toutes les régions', Europe: 'Europe', Americas: 'Amériques', Asia: 'Asie', Africa: 'Afrique', 'Middle East': 'Moyen-Orient', Oceania: 'Océanie', Caribbean: 'Caraïbes' },
      categories: { Sports: 'Sports', Movies: 'Films', Entertainment: 'Divertissement', 'Drama & Crime': 'Drame & Policier', 'Action & Thriller': 'Action & Thriller', 'News & Business': 'Actualités & Éco', 'Kids & Family': 'Enfants & Famille', Documentary: 'Documentaires', Comedy: 'Comédie', 'Sci-Fi & Fantasy': 'Sci-Fi & Fantastique', 'Horror & Mystery': 'Horreur & Mystère', Music: 'Musique', General: 'Généraliste', 'Culture & Lifestyle': 'Culture & Art de vivre', Classic: 'Classiques', Religious: 'Religieux' },
      networkPrefix: 'Réseau',
      liveBroadcastFeed: 'Flux TV en direct',
      onDemandMovie: 'Film à la demande',
      onDemandSeries: 'Série à la demande',
      moviesCatalogBtn: 'Catalogue Films',
      seriesCatalogBtn: 'Catalogue Séries TV',
      channelHubBtn: 'Toutes les chaînes',
      browseCountriesHeading: 'Explorer les chaînes par pays (232 pays)',
      browseCategoriesHeading: 'Explorer par catégorie',
      viewFullCountryPage: 'Ouvrir la page du pays',
      backToChannels: 'Retour au répertoire des chaînes',
      backToMovies: 'Retour au catalogue Films',
      backToSeries: 'Retour au catalogue Séries',
      moviesHubTitle: 'Catalogue Films 4K & Full HD à la demande',
      moviesHubSub: 'Découvrez les films britanniques et internationaux inclus dans nos 15 739 films et séries VOD.',
      seriesHubTitle: 'Catalogue complet des Séries TV & Coffrets',
      seriesHubSub: 'Regardez les saisons complètes de séries UK, américaines et mondiales en 4K UHD.',
      liveChannelsHeading: 'Chaînes TV en direct',
      moviesHeading: 'Films à la demande',
      seriesHeading: 'Séries TV à la demande',
      allGenres: 'Tous les genres',
      filterPlaceholder: 'Filtrer par titre, genre ou réseau...',
      streamQuality: 'Qualité vidéo',
      releaseYear: 'Année',
      imdbRating: 'Note IMDb',
      seasonsLabel: 'Saisons',
      countryOrigin: 'Pays',
      genreLabel: 'Genre / Catégorie',
      watchViaWhatsapp: 'Regarder via Abonnement WhatsApp',
      startFreeTrial: 'Essai Gratuit 6 Heures',
      relatedTitles: 'Autres titres disponibles',
      moreCountries: 'Explorer d’autres pays',
      viewTitleDetails: 'Voir les détails',
      notFoundTitle: 'Page introuvable',
      notFoundSub: 'Explorez notre répertoire complet de chaînes, films et séries ci-dessous.',
    },
    blogCategories: {
      All: 'Tous',
      'UK Trending': 'Tendances UK',
      'Premier League': 'Premier League',
      'Formula 1': 'Formule 1',
      'Champions League': 'Ligue des Champions',
      'Boxing & UFC': 'Boxe & UFC',
      Rugby: 'Rugby',
      'Cricket & Tennis': 'Cricket & Tennis',
      'UK Entertainment': 'Divertissement UK',
      'IPTV Guides': 'Guides IPTV',
    },
    voiceWidget: {
      playingTooltip: 'Message vocal en cours · Cliquer pour arrêter',
      replayTooltip: 'Écouter le message de bienvenue',
      closeLabel: 'Fermer le haut-parleur',
    },
    checkoutPlaceholders: { name: 'ex. Jean D.', whatsapp: '+44 / +33 ...' },
  },

  es: {
    dateLocale: 'es-ES',
    planFeatures: {
      '6-months': [
        'Hasta 4 dispositivos compatibles (20% DTO por dispositivo extra)',
        '30.235 canales UK y globales en vivo en 232 países',
        'Streaming Full HD y 4K Ultra HD 60fps',
        'Biblioteca de 15.739 películas y series bajo demanda',
        'Guía EPG de 7 días y TV a la carta UK',
        'Servidores UK y UE anti-congelamiento de alta velocidad',
        'Funciona en Firestick, Smart TV, Android, iOS y Apple TV',
        'Pedidos instantáneos por WhatsApp y soporte 24/7',
      ],
      '12-months': [
        'Hasta 4 dispositivos compatibles (20% DTO por dispositivo extra)',
        'Todos los 30.235 canales en vivo (2.484 deportes + 617 UK)',
        'Streams 4K Ultra HD y 60fps en días de partido',
        '15.739 películas y series VOD + 232 países',
        'Guía TV EPG de 7 días y Catch-Up UK',
        'Red dedicada UK anti-cortes con 99,9% de disponibilidad',
        'Activación y soporte prioritario por WhatsApp 24/7',
        'Configuración instantánea en 3 minutos en cualquier dispositivo',
      ],
      '24-months': [
        'Hasta 4 dispositivos compatibles (20% DTO por dispositivo extra)',
        '24 meses completos de 30.235 canales en 232 países',
        'Todos los deportes 4K UHD: Premier League, F1, UFC y Boxeo PPV',
        'Biblioteca completa de 15.739 películas y series VOD',
        'Guía electrónica EPG completa y Catch-Up',
        'Servidores VIP UK/UE anti-congelamiento balanceados',
        'Soporte dedicado prioritario por WhatsApp 24/7',
        'Asistencia gratuita de cambio de dispositivo cuando quieras',
      ],
    },
    homeMarquee: {
      deviceNames: { 'Android Smartphones': 'Móviles Android', 'Windows PC & Mac': 'PC Windows y Mac', 'MAG & Formuler Boxes': 'Decodificadores MAG y Formuler' },
      deviceTags: { Recommended: 'Recomendado', 'Smart TV': 'Smart TV', 'iOS App': 'App iOS', Mobile: 'Móvil', Desktop: 'Escritorio' },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': 'En vivo 4K 60fps + Partidos 15h UK',
        'Every European Match Night': 'Cada noche europea en directo',
        'Full UK Football Coverage': 'Cobertura total del fútbol UK',
        'Live Onboard & UHD Feeds': 'Cámaras onboard y señales UHD',
        'Main Cards Included Free': 'Carteleras principales incluidas',
        'Home Nations & Premiership': 'Seis Naciones y Premiership',
        'Top European Football': 'Mejor fútbol europeo',
        'Full HD Multi-Audio': 'Full HD multiaudio',
        'Tests, ODIs & T20 World': 'Tests, ODI y T20 Mundial',
        'Live Golf Channels': 'Canales de golf en directo',
        'Centre Court 4K Streams': 'Señales 4K Pista Central',
        'US Sports Pass Included': 'Pase deportes EE. UU. incluido',
      },
    },
    devicesUi: {
      popularTag: 'Popular',
      downloaderQuickCode: 'Código rápido Downloader',
      enterInDownloader: 'Introducir en la app Downloader',
      testedVerified: 'Probado y verificado 2026',
      byId: buildLocalizedDevices({
        cats: { firestick: 'Sticks Streaming', 'smart-tv': 'Smart TVs', 'android-box': 'TV Boxes', 'apple-devices': 'Móvil y Tablet', 'pc-mac': 'PC y Mac', 'mag-stb': 'Decodificadores' },
        badges: { firestick: 'Dispositivo más popular', 'smart-tv': 'Instalación directa', 'android-box': 'Máxima calidad 4K' },
        summaries: {
          firestick: 'El stick de streaming favorito. Reproducción 4K HDR fluida e instalación en menos de 3 minutos.',
          'smart-tv': 'Disfruta directamente en tu Samsung (Tizen) o LG (webOS) Smart TV sin dispositivos HDMI adicionales.',
          'android-box': 'Máxima potencia para deportes 4K en Google TV, Nvidia Shield Pro, Xiaomi Mi Box y Formuler.',
          'apple-devices': 'AirPlay impecable y reproducción 4K HDR en iPhone, iPad, Mac y Apple TV 4K.',
          'pc-mac': 'Mira en tu escritorio con apps rápidas o directamente desde tu navegador web.',
          'mag-stb': 'Configuración dedicada con decodificador de hardware y vinculación de portal por dirección MAC.',
        },
        times: { firestick: '3 Minutos', 'smart-tv': '4 Minutos', 'android-box': '2 Minutos', 'apple-devices': '3 Minutos', 'pc-mac': '2 Minutos', 'mag-stb': '3 Minutos' },
        diffs: { firestick: 'Muy fácil', 'smart-tv': 'Fácil', 'android-box': 'Muy fácil', 'apple-devices': 'Fácil', 'pc-mac': 'Muy fácil', 'mag-stb': 'Fácil' },
        stepOverrides: {
          firestick: [
            { title: 'Instala la app Downloader', description: 'Desde el inicio de tu Firestick, busca «Downloader» y descárgala.', tip: 'Activa «Apps de orígenes desconocidos» en Configuración > Mi Fire TV > Opciones para desarrolladores.' },
            { title: 'Descarga IPTV Smarters Pro o TiviMate', description: 'Abre Downloader, escribe el código rápido (o enlace recibido por WhatsApp) y pulsa Go.' },
            { title: 'Introduce tus datos Xtream Codes / M3U', description: 'Abre la app, selecciona «Xtream Codes API» e ingresa URL, Usuario y Contraseña enviados por WhatsApp.', tip: 'Espera 10-15 segundos para cargar los 30.235 canales y la guía EPG.' },
            { title: 'Disfruta del deporte 4K sin cortes', description: 'Explora Sky Sports, TNT Sports, Premier League y Películas en 4K 60fps.' },
          ],
          'smart-tv': [
            { title: 'Abre la tienda de apps de tu TV', description: 'Pulsa Home en tu mando Samsung o LG y abre la tienda de aplicaciones.' },
            { title: 'Instala IBO Player', description: 'Busca «IBO Player» e instálalo. Mostrará un Device ID y Device Key.' },
            { title: 'Vincula tu lista Royal British IPTV', description: 'Visita iboplayer.com/upload, introduce tu Device ID/Key y pega tu enlace M3U o Xtream de WhatsApp.' },
            { title: 'Reinicia y empieza a ver', description: 'Recarga la app en tu TV y disfruta de todos los canales y películas.' },
          ],
          'android-box': [
            { title: 'Instala desde Google Play Store', description: 'Busca «TiviMate» o «IPTV Smarters Pro» en Google Play Store e instálalo.' },
            { title: 'Añade la lista Xtream Codes', description: 'Elige «Añadir lista» > «Xtream Codes» e introduce los datos recibidos por WhatsApp.' },
            { title: 'Configura EPG y Multivista', description: 'Activa actualización diaria de EPG y mira hasta 4 partidos a la vez en TiviMate.' },
          ],
          'apple-devices': [
            { title: 'Descarga desde App Store', description: 'Descarga «IPTV Smarters Player» en iPhone, iPad o Apple TV 4K.' },
            { title: 'Inicia sesión con Xtream Codes', description: 'Introduce los datos enviados a tu WhatsApp y guarda.' },
            { title: 'Transmite por AirPlay', description: 'Mira en tu móvil o envía la imagen a tu TV mediante AirPlay.' },
          ],
          'pc-mac': [
            { title: 'Descarga la app o abre VLC', description: 'Instala IPTV Smarters para Windows/Mac o abre VLC Media Player.' },
            { title: 'Abre flujo de red o inicia sesión', description: 'En VLC: Medio > Abrir ubicación de red con tu M3U. En Smarters: acceso Xtream de WhatsApp.' },
          ],
          'mag-stb': [
            { title: 'Encuentra tu dirección MAC', description: 'Revisa la etiqueta inferior de tu decodificador MAG (ej. 00:1A:79:XX:XX:XX).' },
            { title: 'Envía la MAC por WhatsApp', description: 'Compártela con nuestro equipo de WhatsApp para vincular tu suscripción.' },
            { title: 'Introduce la URL del portal', description: 'En Ajustes > Servidores > Portales, guarda nuestra URL como Portal 1 y reinicia.' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +34 ... (Número de WhatsApp)',
      whatsappHint: 'Todos los accesos de prueba gratuita de 6 horas se envían exclusivamente por WhatsApp.',
      needAppRec: 'Necesito recomendación de app',
      errInvalidWhatsapp: 'Introduce un número de WhatsApp válido (o déjalo vacío para abrir WhatsApp directamente).',
      directWhatsappTitle: 'Envío Instantáneo Solo por WhatsApp',
      directWhatsappSub: 'Todas las solicitudes de prueba gratuita y suscripción se gestionan exclusivamente por nuestro WhatsApp oficial (+44-7418-378240).',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes API / M3U', setupTime: 'Menos de 3 min' },
        { device: 'Samsung & LG Smart TVs', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'Lista M3U / Portal', setupTime: 'Menos de 4 min' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: 'Menos de 2 min' },
        { device: 'Apple TV 4K, iPhone & iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes API / M3U', setupTime: 'Menos de 3 min' },
        { device: 'PC Windows & Mac', apps: 'VLC Media Player, IPTV Smarters Desktop', loginFormat: 'URL M3U / Xtream', setupTime: 'Menos de 2 min' },
        { device: 'MAG & Formuler', apps: 'Portal Stalker / MYTVOnline', loginFormat: 'Vinculación MAC', setupTime: 'Menos de 3 min' },
      ],
      faqs: [
        { question: '¿La prueba gratuita de 6 horas es realmente 100% gratis y sin tarjeta?', answer: 'Sí. Cuesta £0 y no pide tarjeta ni datos bancarios. Solicítala directamente por WhatsApp sin compromiso.' },
        { question: '¿Cuánto dura la prueba y cuándo comienza?', answer: 'Dura 6 horas seguidas desde que nuestro equipo de WhatsApp activa tus credenciales Xtream Codes o M3U.' },
        { question: '¿Puedo ver Premier League 4K durante la prueba gratis?', answer: 'Sí, desbloqueas los mismos servidores 4K de producción: 30.235 canales, 2.484 canales deportivos y 15.739 películas y series.' },
        { question: '¿Qué dispositivos son compatibles?', answer: 'Firestick 4K, Samsung/LG Smart TV, Android TV, Nvidia Shield, Apple TV 4K, iPhone, iPad, Android, PC, Mac y MAG/Formuler.' },
        { question: '¿Qué tan rápido recibo los accesos de prueba?', answer: 'Se entregan en 2 a 3 minutos exclusivamente por WhatsApp las 24 horas del día.' },
        { question: '¿Qué ocurre al terminar las 6 horas?', answer: 'Expira automáticamente sin cargos ocultos. Puedes suscribirte cuando quieras por WhatsApp.' },
      ],
    },
    contactExtra: {
      topics: ['Prueba Gratuita 6 Horas', 'Pedido de Suscripción (6M / 12M / 24M)', 'Ayuda Firestick / Smart TV', 'Soporte EPG o Buffering', 'Paquete Multi-Dispositivo (-20%)'],
      whatsappDeskTitle: 'Soporte Oficial WhatsApp 24/7',
      whatsappDeskDesc: 'Todas las pruebas, pedidos de suscripción y consultas técnicas se atienden exclusivamente por WhatsApp (+44-7418-378240).',
      namePlaceholder: 'ej. Carlos Ruiz',
      whatsappPlaceholder: '+44 / +34 ...',
      messagePlaceholder: 'Indícanos tu dispositivo, app IPTV o el plan/prueba que deseas...',
      readyTitle: 'Mensaje de WhatsApp Listo',
      readySubPrefix: 'Gracias,',
      readySubMid: '— tu consulta de',
      readySubSuffix: 'está lista para nuestro equipo de WhatsApp 24/7. Pulsa abajo para enviarla ahora.',
      openWhatsappBtn: 'Enviar Consulta por WhatsApp Ahora',
      submitAnotherBtn: 'Preparar otro mensaje de WhatsApp',
      whatsappOnlyNote: 'Atención 100% por WhatsApp · Sin esperas de correo · Respuesta humana 24/7',
    },
    reviewModalExtra: {
      namePlaceholder: 'ej. Oliver Bennett',
      cityPlaceholder: 'ej. Londres, Madrid, Manchester',
      devicePlaceholder: 'ej. Samsung 65" 4K + Firestick',
      commentPlaceholder: 'Cuéntanos tu experiencia con la calidad 4K, deportes en vivo y soporte por WhatsApp...',
      uploadTitle: 'Haz clic para subir tu foto de TV',
      uploadHint: 'JPG, PNG o WebP · Muestra tu pantalla, Smart TV o Firestick',
      optimisingPhoto: 'Optimizando tu foto de TV...',
      photoReady: 'Foto de TV lista',
      changePhoto: 'Cambiar',
      errFileType: 'Sube una imagen JPG, PNG o WebP válida.',
      errFileSize: 'La foto supera el límite de 8 MB.',
      errName: 'Introduce tu nombre (mínimo 2 caracteres).',
      errCity: 'Introduce tu ciudad (mínimo 2 caracteres).',
      errComment: 'Escribe una reseña de al menos 10 caracteres.',
      errPhoto: 'Sube una foto de tu TV con Royal British IPTV.',
      errNetwork: 'Error de red al enviar tu reseña. Inténtalo de nuevo.',
    },
    catalog: {
      regions: { 'All Regions': 'Todas las regiones', Europe: 'Europa', Americas: 'América', Asia: 'Asia', Africa: 'África', 'Middle East': 'Oriente Medio', Oceania: 'Oceanía', Caribbean: 'Caribe' },
      categories: { Sports: 'Deportes', Movies: 'Películas', Entertainment: 'Entretenimiento', 'Drama & Crime': 'Drama y Crimen', 'Action & Thriller': 'Acción y Suspense', 'News & Business': 'Noticias y Negocios', 'Kids & Family': 'Infantil y Familia', Documentary: 'Documentales', Comedy: 'Comedia', 'Sci-Fi & Fantasy': 'Ciencia Ficción', 'Horror & Mystery': 'Terror y Misterio', Music: 'Música', General: 'General', 'Culture & Lifestyle': 'Cultura y Estilo', Classic: 'Clásicos', Religious: 'Religioso' },
      networkPrefix: 'Cadena',
      liveBroadcastFeed: 'Señal TV en vivo',
      onDemandMovie: 'Película a la carta',
      onDemandSeries: 'Serie a la carta',
      moviesCatalogBtn: 'Catálogo de Películas',
      seriesCatalogBtn: 'Catálogo de Series',
      channelHubBtn: 'Todos los Canales',
      browseCountriesHeading: 'Explorar canales por país (232 países)',
      browseCategoriesHeading: 'Explorar por categoría',
      viewFullCountryPage: 'Ver página del país',
      backToChannels: 'Volver al directorio de canales',
      backToMovies: 'Volver al catálogo de películas',
      backToSeries: 'Volver al catálogo de series',
      moviesHubTitle: 'Catálogo de Películas 4K y Full HD',
      moviesHubSub: 'Explora películas británicas e internacionales incluidas en nuestra biblioteca de 15.739 películas y series.',
      seriesHubTitle: 'Catálogo Completo de Series TV',
      seriesHubSub: 'Disfruta temporadas completas de dramas UK, thrillers y éxitos globales en 4K UHD.',
      liveChannelsHeading: 'Canales de TV en Directo',
      moviesHeading: 'Películas Bajo Demanda',
      seriesHeading: 'Series TV Bajo Demanda',
      allGenres: 'Todos los géneros',
      filterPlaceholder: 'Filtrar por título, género o cadena...',
      streamQuality: 'Calidad',
      releaseYear: 'Año',
      imdbRating: 'Nota IMDb',
      seasonsLabel: 'Temporadas',
      countryOrigin: 'País',
      genreLabel: 'Género / Categoría',
      watchViaWhatsapp: 'Ver con Suscripción por WhatsApp',
      startFreeTrial: 'Prueba Gratis 6 Horas',
      relatedTitles: 'Más títulos disponibles',
      moreCountries: 'Explorar otros países',
      viewTitleDetails: 'Ver detalles',
      notFoundTitle: 'Página no encontrada',
      notFoundSub: 'Explora nuestra lista completa de canales, películas o series a continuación.',
    },
    blogCategories: { All: 'Todos', 'UK Trending': 'Tendencias UK', 'Premier League': 'Premier League', 'Formula 1': 'Fórmula 1', 'Champions League': 'Champions League', 'Boxing & UFC': 'Boxeo y UFC', Rugby: 'Rugby', 'Cricket & Tennis': 'Críquet y Tenis', 'UK Entertainment': 'Entretenimiento UK', 'IPTV Guides': 'Guías IPTV' },
    voiceWidget: { playingTooltip: 'Reproduciendo bienvenida · Clic para detener', replayTooltip: 'Reproducir saludo de bienvenida', closeLabel: 'Cerrar altavoz' },
    checkoutPlaceholders: { name: 'ej. Carlos R.', whatsapp: '+44 / +34 ...' },
  },

  de: {
    dateLocale: 'de-DE',
    planFeatures: {
      '6-months': [
        'Bis zu 4 Geräte unterstützt (20% Rabatt pro Zusatzgerät)',
        '30.235 Live-UK- & globale Sender aus 232 Ländern',
        'Full HD & 4K Ultra HD 60fps Streaming',
        '15.739 Filme & Serien auf Abruf',
        '7-Tage-EPG-Guide & UK Catch-Up TV',
        'Anti-Freeze High-Bitrate UK- & EU-Server',
        'Für Firestick, Smart TV, Android, iOS & Apple TV',
        'Sofortige WhatsApp-Bestellung & 24/7 Support',
      ],
      '12-months': [
        'Bis zu 4 Geräte unterstützt (20% Rabatt pro Zusatzgerät)',
        'Alle 30.235 Live-Sender (2.484 Sport + 617 UK-Feeds)',
        'Kristallklare 4K Ultra HD & 60fps Spieltags-Streams',
        '15.739 Filme & Serien VOD + 232 Länder',
        '7-Tage-EPG-TV-Guide & UK Catch-Up',
        'Anti-Freeze 99,9% Uptime dediziertes UK-Netz',
        'Prioritäts-Aktivierung & Support 24/7 per WhatsApp',
        'Sofortige 3-Minuten-Einrichtung auf jedem Gerät',
      ],
      '24-months': [
        'Bis zu 4 Geräte unterstützt (20% Rabatt pro Zusatzgerät)',
        '24 volle Monate mit 30.235 Live-Sendern aus 232 Ländern',
        'Alle 4K UHD Sportsender, Premier League, F1, UFC & Boxen PPV',
        'Komplette 15.739 Filme & Serien Mediathek',
        'Vollständiger EPG-Programmführer & Catch-Up',
        'VIP Anti-Freeze Load-Balanced UK/EU-Server',
        'Dedizierter 24/7 WhatsApp-Support',
        'Kostenlose Gerätewechsel-Hilfe jederzeit',
      ],
    },
    homeMarquee: {
      deviceNames: { 'Android Smartphones': 'Android-Smartphones', 'Windows PC & Mac': 'Windows PC & Mac', 'MAG & Formuler Boxes': 'MAG & Formuler Boxen' },
      deviceTags: { Recommended: 'Empfohlen', 'Smart TV': 'Smart TV', 'iOS App': 'iOS App', Mobile: 'Mobil', Desktop: 'Desktop' },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': 'Live 4K 60fps + 15-Uhr-Spiele',
        'Every European Match Night': 'Jeder Europapokal-Abend live',
        'Full UK Football Coverage': 'Kompletter UK-Fußball live',
        'Live Onboard & UHD Feeds': 'Live-Onboard & UHD-Feeds',
        'Main Cards Included Free': 'Hauptkämpfe inklusive',
        'Home Nations & Premiership': 'Six Nations & Premiership',
        'Top European Football': 'Top-Fußball aus Europa',
        'Full HD Multi-Audio': 'Full HD Multi-Audio',
        'Tests, ODIs & T20 World': 'Tests, ODIs & T20 World',
        'Live Golf Channels': 'Live-Golf-Sender',
        'Centre Court 4K Streams': 'Centre Court 4K-Streams',
        'US Sports Pass Included': 'US-Sportpaket inklusive',
      },
    },
    devicesUi: {
      popularTag: 'Beliebt',
      downloaderQuickCode: 'Downloader-Schnellcode',
      enterInDownloader: 'In der Downloader-App eingeben',
      testedVerified: 'Getestet & verifiziert 2026',
      byId: buildLocalizedDevices({
        cats: { firestick: 'Streaming-Sticks', 'smart-tv': 'Smart TVs', 'android-box': 'TV-Boxen', 'apple-devices': 'Mobil & Tablet', 'pc-mac': 'PC & Mac', 'mag-stb': 'Set-Top-Boxen' },
        badges: { firestick: 'Beliebtestes Gerät', 'smart-tv': 'Direkte App-Installation', 'android-box': 'Maximale 4K-Bitrate' },
        summaries: {
          firestick: 'Flüssige 4K-HDR-Wiedergabe und blitzschnelle Einrichtung in unter 3 Minuten.',
          'smart-tv': 'Direkt auf Ihrem Samsung (Tizen) oder LG (webOS) Smart TV ohne Zusatzgeräte streamen.',
          'android-box': 'Maximale Leistung für 4K-Sport auf Google TV, Nvidia Shield Pro, Xiaomi Mi Box und Formuler.',
          'apple-devices': 'AirPlay-Unterstützung und 4K HDR auf iPhone, iPad, Mac und Apple TV 4K.',
          'pc-mac': 'Am Schreibtisch mit Desktop-Apps oder direkt im Browser streamen.',
          'mag-stb': 'Dedizierte Set-Top-Box-Einrichtung mit MAC-Portalbindung und schnellem Umschalten.',
        },
        times: { firestick: '3 Minuten', 'smart-tv': '4 Minuten', 'android-box': '2 Minuten', 'apple-devices': '3 Minuten', 'pc-mac': '2 Minuten', 'mag-stb': '3 Minuten' },
        diffs: { firestick: 'Sehr einfach', 'smart-tv': 'Einfach', 'android-box': 'Sehr einfach', 'apple-devices': 'Einfach', 'pc-mac': 'Sehr einfach', 'mag-stb': 'Einfach' },
        stepOverrides: {
          firestick: [
            { title: 'Downloader-App installieren', description: 'Suchen Sie auf dem Firestick nach „Downloader“ und installieren Sie die App.', tip: 'Aktivieren Sie „Apps unbekannter Herkunft“ unter Einstellungen > Mein Fire TV > Entwickleroptionen.' },
            { title: 'IPTV Smarters Pro oder TiviMate laden', description: 'Öffnen Sie Downloader, geben Sie den Schnellcode (oder WhatsApp-Link) ein und klicken Sie auf Go.' },
            { title: 'Xtream Codes / M3U eingeben', description: 'Wählen Sie „Xtream Codes API“ und geben Sie Server-URL, Benutzername und Passwort aus WhatsApp ein.', tip: 'Warten Sie 10–15 Sekunden, bis alle 30.235 Sender und der EPG geladen sind.' },
            { title: 'Pufferfreien 4K-Sport genießen', description: 'Durchsuchen Sie Sky Sports, TNT Sports, Premier League und Filme in 4K 60fps.' },
          ],
          'smart-tv': [
            { title: 'TV App Store öffnen', description: 'Öffnen Sie den Samsung App Store oder LG Content Store.' },
            { title: 'IBO Player installieren', description: 'Installieren Sie „IBO Player“. Beim Start erscheinen Device ID und Device Key.' },
            { title: 'Playlist verknüpfen', description: 'Gehen Sie auf iboplayer.com/upload, geben Sie ID/Key ein und fügen Sie Ihren WhatsApp-M3U/Xtream-Link ein.' },
            { title: 'Neu starten & streamen', description: 'Laden Sie die App auf dem TV neu – alle Sender und Filme sind sofort verfügbar.' },
          ],
          'android-box': [
            { title: 'Aus dem Google Play Store installieren', description: 'Installieren Sie „TiviMate“ oder „IPTV Smarters Pro“ auf Ihrem Android TV.' },
            { title: 'Playlist über Xtream Codes hinzufügen', description: 'Geben Sie Portal-URL, Benutzername und Passwort aus Ihrer WhatsApp-Nachricht ein.' },
            { title: 'EPG & Multiview aktivieren', description: 'Stellen Sie tägliche EPG-Updates ein und nutzen Sie Multiview für bis zu 4 Spiele gleichzeitig.' },
          ],
          'apple-devices': [
            { title: 'Aus dem App Store laden', description: 'Laden Sie „IPTV Smarters Player“ auf iPhone, iPad oder Apple TV 4K.' },
            { title: 'Mit Xtream Codes anmelden', description: 'Geben Sie Ihre per WhatsApp erhaltenen Zugangsdaten ein.' },
            { title: 'Per AirPlay übertragen', description: 'Unterwegs schauen oder per AirPlay auf Apple TV streamen.' },
          ],
          'pc-mac': [
            { title: 'Desktop-App oder VLC öffnen', description: 'Starten Sie IPTV Smarters für Windows/Mac oder VLC Media Player.' },
            { title: 'Netzwerkstream öffnen oder anmelden', description: 'In VLC: Medien > Netzwerkstream öffnen mit M3U-URL. In Smarters: Xtream-Login aus WhatsApp.' },
          ],
          'mag-stb': [
            { title: 'MAC-Adresse ablesen', description: 'Notieren Sie die MAC-Adresse auf der Unterseite Ihrer MAG-Box.' },
            { title: 'MAC per WhatsApp senden', description: 'Senden Sie die MAC an unser WhatsApp-Team zur Portal-Bindung.' },
            { title: 'Portal-URL eintragen', description: 'Tragen Sie unsere Portal-URL unter Einstellungen > Server > Portale als Portal 1 ein.' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +49 ... (WhatsApp-Nummer)',
      whatsappHint: 'Alle 6-Stunden-Testzugänge werden ausschließlich über WhatsApp versendet.',
      needAppRec: 'App-Empfehlung benötigt',
      errInvalidWhatsapp: 'Bitte geben Sie eine gültige WhatsApp-Nummer ein (oder lassen Sie das Feld leer für den direkten Chat).',
      directWhatsappTitle: 'Sofortversand ausschließlich über WhatsApp',
      directWhatsappSub: 'Alle Test- und Abo-Anfragen werden direkt über unseren offiziellen WhatsApp-Service (+44-7418-378240) bearbeitet.',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes API / M3U', setupTime: 'Unter 3 Min.' },
        { device: 'Samsung & LG Smart TVs', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'M3U Playlist / Portal', setupTime: 'Unter 4 Min.' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: 'Unter 2 Min.' },
        { device: 'Apple TV 4K, iPhone & iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes API / M3U', setupTime: 'Unter 3 Min.' },
        { device: 'Windows PC & Mac', apps: 'VLC Media Player, IPTV Smarters Desktop', loginFormat: 'M3U URL / Xtream', setupTime: 'Unter 2 Min.' },
        { device: 'MAG & Formuler Boxen', apps: 'Stalker Portal / MYTVOnline', loginFormat: 'MAC-Bindung', setupTime: 'Unter 3 Min.' },
      ],
      faqs: [
        { question: 'Ist der 6-Stunden-Test wirklich 100% kostenlos ohne Kreditkarte?', answer: 'Ja, der Test kostet £0 und benötigt keinerlei Zahlungsdaten. Einfach per WhatsApp anfragen.' },
        { question: 'Wie lange dauert der kostenlose Test?', answer: 'Volle 6 Stunden ab dem Moment, in dem unser WhatsApp-Team Ihre Zugangsdaten aktiviert.' },
        { question: 'Kann ich Premier League 4K im Test sehen?', answer: 'Ja, Sie testen exakt dieselben 4K-Server wie zahlende Kunden: 30.235 Sender und 15.739 Filme & Serien.' },
        { question: 'Welche Geräte werden unterstützt?', answer: 'Firestick 4K, Samsung/LG Smart TV, Android TV, Nvidia Shield, Apple TV 4K, iOS, Android, PC, Mac und MAG.' },
        { question: 'Wie schnell erhalte ich die Zugangsdaten?', answer: 'In der Regel innerhalb von 2 bis 3 Minuten direkt über WhatsApp – rund um die Uhr.' },
        { question: 'Was passiert nach 6 Stunden?', answer: 'Der Test endet automatisch ohne Abofalle. Ein Upgrade ist jederzeit per WhatsApp möglich.' },
      ],
    },
    contactExtra: {
      topics: ['Kostenloser 6h-Test', 'Abo-Bestellung (6M / 12M / 24M)', 'Firestick / Smart TV Hilfe', 'EPG oder Buffering Support', 'Multi-Geräte-Paket (-20%)'],
      whatsappDeskTitle: 'Offizieller 24/7 WhatsApp-Support',
      whatsappDeskDesc: 'Alle Testanfragen, Bestellungen und technischen Fragen laufen ausschließlich über WhatsApp (+44-7418-378240).',
      namePlaceholder: 'z. B. Lukas Weber',
      whatsappPlaceholder: '+44 / +49 ...',
      messagePlaceholder: 'Nennen Sie uns Ihr Gerät, Ihre IPTV-App oder Ihren gewünschten Tarif/Test...',
      readyTitle: 'WhatsApp-Nachricht bereit',
      readySubPrefix: 'Vielen Dank,',
      readySubMid: '— Ihre Anfrage zu',
      readySubSuffix: 'ist für unser 24/7 WhatsApp-Team vorbereitet. Tippen Sie unten zum Senden.',
      openWhatsappBtn: 'Anfrage jetzt per WhatsApp senden',
      submitAnotherBtn: 'Weitere WhatsApp-Nachricht erstellen',
      whatsappOnlyNote: '100% WhatsApp-Direktservice · Keine E-Mail-Wartezeit · 24/7 Live-Antwort',
    },
    reviewModalExtra: {
      namePlaceholder: 'z. B. Oliver Bennett',
      cityPlaceholder: 'z. B. London, Berlin, Manchester',
      devicePlaceholder: 'z. B. Samsung 65" 4K + Firestick',
      commentPlaceholder: 'Berichten Sie über Bildqualität, 4K-Sportstreams oder den schnellen WhatsApp-Support...',
      uploadTitle: 'Klicken Sie, um Ihr TV-Foto hochzuladen',
      uploadHint: 'JPG, PNG oder WebP · Zeigt Ihren Bildschirm, Smart TV oder Firestick',
      optimisingPhoto: 'TV-Foto wird optimiert...',
      photoReady: 'TV-Foto bereit',
      changePhoto: 'Ändern',
      errFileType: 'Bitte wählen Sie ein JPG-, PNG- oder WebP-Bild.',
      errFileSize: 'Bild zu groß (max. 8 MB).',
      errName: 'Bitte geben Sie Ihren Namen ein (mind. 2 Zeichen).',
      errCity: 'Bitte geben Sie Ihre Stadt ein (mind. 2 Zeichen).',
      errComment: 'Bitte schreiben Sie mindestens 10 Zeichen.',
      errPhoto: 'Bitte laden Sie ein Foto Ihres TV-Setups hoch.',
      errNetwork: 'Netzwerkfehler beim Senden. Bitte erneut versuchen.',
    },
    catalog: {
      regions: { 'All Regions': 'Alle Regionen', Europe: 'Europa', Americas: 'Amerika', Asia: 'Asien', Africa: 'Afrika', 'Middle East': 'Naher Osten', Oceania: 'Ozeanien', Caribbean: 'Karibik' },
      categories: { Sports: 'Sport', Movies: 'Filme', Entertainment: 'Unterhaltung', 'Drama & Crime': 'Drama & Krimi', 'Action & Thriller': 'Action & Thriller', 'News & Business': 'Nachrichten', 'Kids & Family': 'Kinder & Familie', Documentary: 'Dokumentation', Comedy: 'Komödie', 'Sci-Fi & Fantasy': 'Sci-Fi & Fantasy', 'Horror & Mystery': 'Horror & Mystery', Music: 'Musik', General: 'Allgemein', 'Culture & Lifestyle': 'Kultur & Lifestyle', Classic: 'Klassiker', Religious: 'Religion' },
      networkPrefix: 'Sender',
      liveBroadcastFeed: 'Live-TV-Sender',
      onDemandMovie: 'Film auf Abruf',
      onDemandSeries: 'Serie auf Abruf',
      moviesCatalogBtn: 'Filmkatalog',
      seriesCatalogBtn: 'Serienkatalog',
      channelHubBtn: 'Alle Live-Sender',
      browseCountriesHeading: 'Live-Sender nach Land durchsuchen (232 Länder)',
      browseCategoriesHeading: 'Nach Kategorie durchsuchen',
      viewFullCountryPage: 'Länderseite öffnen',
      backToChannels: 'Zurück zur Senderliste',
      backToMovies: 'Zurück zum Filmkatalog',
      backToSeries: 'Zurück zum Serienkatalog',
      moviesHubTitle: '4K & Full HD Filme auf Abruf',
      moviesHubSub: 'Entdecken Sie britische und internationale Film-Highlights aus 15.739 Filmen & Serien.',
      seriesHubTitle: 'Kompletter TV-Serien- & Boxset-Katalog',
      seriesHubSub: 'Streamen Sie komplette Staffeln britischer und internationaler Serien in 4K UHD.',
      liveChannelsHeading: 'Live-Fernsehsender',
      moviesHeading: 'Filme auf Abruf',
      seriesHeading: 'TV-Serien auf Abruf',
      allGenres: 'Alle Genres',
      filterPlaceholder: 'Nach Titel, Genre oder Sender filtern...',
      streamQuality: 'Qualität',
      releaseYear: 'Erscheinungsjahr',
      imdbRating: 'IMDb-Wertung',
      seasonsLabel: 'Staffeln',
      countryOrigin: 'Land',
      genreLabel: 'Genre / Kategorie',
      watchViaWhatsapp: 'Per WhatsApp-Abo ansehen',
      startFreeTrial: '6 Stunden kostenlos testen',
      relatedTitles: 'Weitere verfügbare Titel',
      moreCountries: 'Weitere Länder entdecken',
      viewTitleDetails: 'Details ansehen',
      notFoundTitle: 'Katalogseite nicht gefunden',
      notFoundSub: 'Entdecken Sie unsere vollständige Sender-, Film- und Serienübersicht.',
    },
    blogCategories: { All: 'Alle', 'UK Trending': 'UK Trends', 'Premier League': 'Premier League', 'Formula 1': 'Formel 1', 'Champions League': 'Champions League', 'Boxing & UFC': 'Boxen & UFC', Rugby: 'Rugby', 'Cricket & Tennis': 'Cricket & Tennis', 'UK Entertainment': 'UK Unterhaltung', 'IPTV Guides': 'IPTV Anleitungen' },
    voiceWidget: { playingTooltip: 'Begrüßung läuft · Klicken zum Stoppen', replayTooltip: 'Willkommensnachricht abspielen', closeLabel: 'Lautsprecher schließen' },
    checkoutPlaceholders: { name: 'z. B. Lukas W.', whatsapp: '+44 / +49 ...' },
  },

  ar: {
    dateLocale: 'ar-GB',
    planFeatures: {
      '6-months': [
        'يدعم حتى 4 أجهزة (خصم 20% على كل جهاز إضافي)',
        '30,235 قناة بريطانية وعالمية مباشرة من 232 دولة',
        'بث فائق الوضوح Full HD و 4K Ultra HD 60fps',
        'مكتبة 15,739 فيلم ومسلسل حسب الطلب',
        'دليل برامج EPG لمدة 7 أيام وإعادة المشاهدة',
        'خوادم بريطانية وأوروبية مقاومة للتجميد',
        'يعمل على Firestick و Smart TV و Android و iOS و Apple TV',
        'طلب فوري عبر واتساب ودعم بريطاني 24/7',
      ],
      '12-months': [
        'يدعم حتى 4 أجهزة (خصم 20% على كل جهاز إضافي)',
        'جميع القنوات المباشرة 30,235 (2,484 رياضية + 617 بريطانية)',
        'بث 4K Ultra HD و 60fps للمباريات الكبرى',
        '15,739 فيلم ومسلسل + 232 دولة',
        'دليل EPG لمدة 7 أيام وميزة Catch-Up',
        'ثبات 99.9% مع خوادم بريطانية مخصصة مانعة للتقطيع',
        'تفعيل ودعم ذو أولوية عبر واتساب 24/7',
        'إعداد فوري خلال 3 دقائق على أي جهاز ذكي',
      ],
      '24-months': [
        'يدعم حتى 4 أجهزة (خصم 20% على كل جهاز إضافي)',
        '24 شهراً كاملاً مع 30,235 قناة مباشرة من 232 دولة',
        'جميع رياضات 4K: البريميرليغ، الفورمولا 1، UFC والملاكمة PPV',
        'المكتبة الكاملة لـ 15,739 فيلم ومسلسل حسب الطلب',
        'دليل البرامج الإلكتروني EPG الكامل و Catch-Up',
        'خوادم VIP بريطانية وأوروبية عالية الثبات',
        'دعم واتساب مخصص ذو أولوية على مدار الساعة',
        'مساعدة مجانية لنقل الاشتراك بين الأجهزة في أي وقت',
      ],
    },
    homeMarquee: {
      deviceNames: { 'Android Smartphones': 'هواتف أندرويد', 'Windows PC & Mac': 'كمبيوتر ويندوز وماك', 'MAG & Formuler Boxes': 'أجهزة MAG و Formuler' },
      deviceTags: { Recommended: 'موصى به', 'Smart TV': 'تلفاز ذكي', 'iOS App': 'تطبيق iOS', Mobile: 'جوال', Desktop: 'كمبيوتر' },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': 'بث 4K 60fps مباشر + مباريات السبت',
        'Every European Match Night': 'كل ليالي البطولات الأوروبية',
        'Full UK Football Coverage': 'تغطية كاملة لكرة القدم البريطانية',
        'Live Onboard & UHD Feeds': 'كاميرات مباشرة وبث UHD',
        'Main Cards Included Free': 'النزالات الرئيسية مشمولة مجاناً',
        'Home Nations & Premiership': 'بطولة الأمم الست والدوري',
        'Top European Football': 'أقوى الدوريات الأوروبية',
        'Full HD Multi-Audio': 'جودة عالية وصوت متعدد',
        'Tests, ODIs & T20 World': 'بطولات الكريكيت العالمية',
        'Live Golf Channels': 'قنوات الغولف المباشرة',
        'Centre Court 4K Streams': 'بث الملعب الرئيسي 4K',
        'US Sports Pass Included': 'باقة الرياضة الأمريكية مشمولة',
      },
    },
    devicesUi: {
      popularTag: 'الأكثر طلباً',
      downloaderQuickCode: 'رمز التحميل السريع',
      enterInDownloader: 'أدخله في تطبيق Downloader',
      testedVerified: 'مختبر ومعتمد 2026',
      byId: buildLocalizedDevices({
        cats: { firestick: 'أجهزة البث', 'smart-tv': 'شاشات ذكية', 'android-box': 'أجهزة أندرويد TV', 'apple-devices': 'الجوال والتابلت', 'pc-mac': 'الكمبيوتر وماك', 'mag-stb': 'أجهزة الاستقبال' },
        badges: { firestick: 'الجهاز الأكثر شهرة', 'smart-tv': 'تثبيت مباشر', 'android-box': 'أعلى جودة 4K' },
        summaries: {
          firestick: 'تشغيل سلس بدقة 4K HDR وتثبيت سريع في أقل من 3 دقائق.',
          'smart-tv': 'شاهد مباشرة على شاشات سامسونج (Tizen) وإل جي (webOS) بدون أي أجهزة إضافية.',
          'android-box': 'أقوى أداء للرياضة بدقة 4K على Google TV و Nvidia Shield Pro و Formuler.',
          'apple-devices': 'دعم AirPlay وتشغيل 4K HDR على iPhone و iPad و Mac و Apple TV 4K.',
          'pc-mac': 'شاهد على الكمبيوتر عبر تطبيقات سطح المكتب أو المتصفح مباشرة.',
          'mag-stb': 'إعداد مخصص لأجهزة MAG و Formuler عبر ربط عنوان MAC.',
        },
        times: { firestick: '3 دقائق', 'smart-tv': '4 دقائق', 'android-box': 'دقيقتان', 'apple-devices': '3 دقائق', 'pc-mac': 'دقيقتان', 'mag-stb': '3 دقائق' },
        diffs: { firestick: 'سهل جداً', 'smart-tv': 'سهل', 'android-box': 'سهل جداً', 'apple-devices': 'سهل', 'pc-mac': 'سهل جداً', 'mag-stb': 'سهل' },
        stepOverrides: {
          firestick: [
            { title: 'ثبّت تطبيق Downloader', description: 'من الشاشة الرئيسية لجهاز Firestick ابحث عن Downloader وقم بتثبيته.', tip: 'فعّل خيار التطبيقات من مصادر غير معروفة في إعدادات المطورين.' },
            { title: 'حمّل IPTV Smarters Pro أو TiviMate', description: 'افتح Downloader وأدخل الرمز السريع أو الرابط المرسل عبر واتساب.' },
            { title: 'أدخل بيانات Xtream Codes / M3U', description: 'اختر Xtream Codes API وأدخل رابط الخادم واسم المستخدم وكلمة المرور المرسلة على واتساب.', tip: 'انتظر 10-15 ثانية لتحميل جميع القنوات ودليل EPG.' },
            { title: 'استمتع بالرياضة بجودة 4K بدون تقطيع', description: 'تصفح قنوات الرياضة والأفلام والمسلسلات مباشرة.' },
          ],
          'smart-tv': [
            { title: 'افتح متجر تطبيقات الشاشة', description: 'افتح متجر سامسونج أو LG Content Store من الريموت.' },
            { title: 'ثبّت تطبيق IBO Player', description: 'ابحث عن IBO Player وثبته ليظهر لك Device ID و Device Key.' },
            { title: 'اربط قائمة التشغيل الخاصة بك', description: 'افتح iboplayer.com/upload وأدخل بياناتك ورابط M3U أو Xtream المرسل على واتساب.' },
            { title: 'أعد التشغيل وابدأ المشاهدة', description: 'أعد تحميل التطبيق لتظهر جميع القنوات والأفلام.' },
          ],
          'android-box': [
            { title: 'التثبيت من متجر Google Play', description: 'ثبّت TiviMate أو IPTV Smarters Pro على جهاز Android TV.' },
            { title: 'إضافة الاشتراك عبر Xtream Codes', description: 'أدخل بيانات الخادم المستلمة عبر واتساب.' },
            { title: 'تفعيل دليل EPG والمشاهدة المتعددة', description: 'شاهد حتى 4 مباريات في وقت واحد عبر TiviMate.' },
          ],
          'apple-devices': [
            { title: 'التحميل من App Store', description: 'حمّل IPTV Smarters Player على iPhone أو iPad أو Apple TV 4K.' },
            { title: 'تسجيل الدخول ببيانات Xtream', description: 'أدخل البيانات المرسلة على واتساب واحفظها.' },
            { title: 'البث عبر AirPlay', description: 'شاهد على هاتفك أو اعرض الصورة على الشاشة عبر AirPlay.' },
          ],
          'pc-mac': [
            { title: 'فتح تطبيق الكمبيوتر أو VLC', description: 'استخدم IPTV Smarters أو برنامج VLC Media Player.' },
            { title: 'تشغيل البث أو تسجيل الدخول', description: 'الصق رابط M3U في VLC أو سجل الدخول عبر Xtream Codes المرسل عبر واتساب.' },
          ],
          'mag-stb': [
            { title: 'اعثر على عنوان MAC', description: 'تجد عنوان MAC أسفل جهاز MAG.' },
            { title: 'أرسل MAC عبر واتساب', description: 'أرسل العنوان لفريقنا على واتساب لربط اشتراكك.' },
            { title: 'أدخل رابط البوابة', description: 'أضف رابط البوابة في إعدادات الخادم وأعد تشغيل الجهاز.' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +966 ... (رقم الواتساب)',
      whatsappHint: 'يتم إرسال جميع بيانات التجربة المجانية لمدة 6 ساعات حصرياً عبر واتساب.',
      needAppRec: 'أحتاج ترشيح تطبيق مناسب',
      errInvalidWhatsapp: 'يرجى إدخال رقم واتساب صحيح (أو تركه فارغاً للمراسلة مباشرة عبر واتساب).',
      directWhatsappTitle: 'تفعيل فوري عبر واتساب فقط',
      directWhatsappSub: 'جميع طلبات التجربة المجانية والاشتراكات تُنفّذ حصرياً عبر رقم واتساب الرسمي (+44-7418-378240).',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes / M3U', setupTime: 'أقل من 3 دقائق' },
        { device: 'شاشات Samsung & LG الذكية', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'M3U / Portal URL', setupTime: 'أقل من 4 دقائق' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: 'أقل من دقيقتين' },
        { device: 'Apple TV 4K و iPhone و iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes / M3U', setupTime: 'أقل من 3 دقائق' },
        { device: 'كمبيوتر Windows و Mac', apps: 'VLC Media Player, IPTV Smarters', loginFormat: 'M3U / Xtream', setupTime: 'أقل من دقيقتين' },
        { device: 'أجهزة MAG & Formuler', apps: 'Stalker Portal / MYTVOnline', loginFormat: 'ربط MAC', setupTime: 'أقل من 3 دقائق' },
      ],
      faqs: [
        { question: 'هل التجربة المجانية لمدة 6 ساعات مجانية بالكامل وبدون بطاقة؟', answer: 'نعم، تكلفتها £0 ولا تتطلب بطاقة بنكية. اطلبها مباشرة عبر واتساب بدون أي التزام.' },
        { question: 'كم مدة التجربة المجانية ومتى تبدأ؟', answer: 'تستمر 6 ساعات متواصلة فور تفعيل بياناتك من فريقنا على واتساب.' },
        { question: 'هل يمكن مشاهدة الدوري الإنجليزي 4K خلال التجربة؟', answer: 'نعم، تحصل على كامل الخوادم المدفوعة مع 30,235 قناة و 15,739 فيلم ومسلسل.' },
        { question: 'ما هي الأجهزة المدعومة؟', answer: 'Firestick 4K و Samsung و LG Smart TV و Android TV و Apple TV 4K والجوال والكمبيوتر و MAG.' },
        { question: 'كم يستغرق استلام بيانات التجربة؟', answer: 'خلال 2 إلى 3 دقائق حصرياً عبر واتساب على مدار الساعة.' },
        { question: 'ماذا يحدث بعد انتهاء 6 ساعات؟', answer: 'تنتهي التجربة تلقائياً بدون أي رسوم تلقائية ويمكنك الاشتراك وقتما تشاء عبر واتساب.' },
      ],
    },
    contactExtra: {
      topics: ['تجربة مجانية 6 ساعات', 'طلب اشتراك (6 / 12 / 24 شهراً)', 'مساعدة تثبيت Firestick / Smart TV', 'حل مشاكل EPG أو التقطيع', 'استفسار باقة الأجهزة المتعددة (-20%)'],
      whatsappDeskTitle: 'دعم واتساب البريطاني الرسمي 24/7',
      whatsappDeskDesc: 'جميع طلبات التجربة والاشتراكات والدعم الفني تتم حصرياً عبر واتساب (+44-7418-378240) لتفعيل فوري خلال دقيقتين.',
      namePlaceholder: 'مثال: أحمد علي',
      whatsappPlaceholder: '+44 / +966 ...',
      messagePlaceholder: 'اكتب نوع جهازك وتطبيق IPTV والباقة أو التجربة المطلوبة...',
      readyTitle: 'رسالة واتساب جاهزة للإرسال',
      readySubPrefix: 'شكراً لك،',
      readySubMid: '— تم تجهيز طلب',
      readySubSuffix: 'لفريق الدعم على واتساب 24/7. اضغط أدناه لإرسالها مباشرة.',
      openWhatsappBtn: 'إرسال الطلب عبر واتساب الآن',
      submitAnotherBtn: 'تجهيز رسالة واتساب أخرى',
      whatsappOnlyNote: 'دعم 100% عبر واتساب فقط · بدون انتظار بريد إلكتروني · رد بشري فوري 24/7',
    },
    reviewModalExtra: {
      namePlaceholder: 'مثال: عمر المنصور',
      cityPlaceholder: 'مثال: لندن، مانشستر، برمنغهام',
      devicePlaceholder: 'مثال: Samsung 65" 4K + Firestick',
      commentPlaceholder: 'شارك الآخرين تجربتك مع جودة 4K والمباريات المباشرة وسرعة الدعم عبر واتساب...',
      uploadTitle: 'اضغط لرفع صورة شاشة التلفاز',
      uploadHint: 'JPG أو PNG أو WebP · صورة للتلفاز أو Firestick',
      optimisingPhoto: 'جاري تحسين صورة التلفاز...',
      photoReady: 'صورة التلفاز جاهزة',
      changePhoto: 'تغيير',
      errFileType: 'يرجى رفع صورة بصيغة JPG أو PNG أو WebP.',
      errFileSize: 'حجم الصورة كبير جداً (الحد الأقصى 8 ميجابايت).',
      errName: 'يرجى إدخال الاسم (حرفان على الأقل).',
      errCity: 'يرجى إدخال المدينة.',
      errComment: 'يرجى كتابة تقييم لا يقل عن 10 أحرف.',
      errPhoto: 'يرجى إرفاق صورة لشاشة التلفاز.',
      errNetwork: 'حدث خطأ في الشبكة، يرجى المحاولة مرة أخرى.',
    },
    catalog: {
      regions: { 'All Regions': 'كل المناطق', Europe: 'أوروبا', Americas: 'الأمريكتان', Asia: 'آسيا', Africa: 'أفريقيا', 'Middle East': 'الشرق الأوسط', Oceania: 'أوقيانوسيا', Caribbean: 'الكاريبي' },
      categories: { Sports: 'رياضة', Movies: 'أفلام', Entertainment: 'ترفيه', 'Drama & Crime': 'دراما وجريمة', 'Action & Thriller': 'أكشن وإثارة', 'News & Business': 'أخبار وأعمال', 'Kids & Family': 'أطفال وعائلة', Documentary: 'وثائقيات', Comedy: 'كوميديا', 'Sci-Fi & Fantasy': 'خيال علمي', 'Horror & Mystery': 'رعب وغموض', Music: 'موسيقى', General: 'عام', 'Culture & Lifestyle': 'ثقافة ونمط حياة', Classic: 'كلاسيكي', Religious: 'ديني' },
      networkPrefix: 'الشبكة',
      liveBroadcastFeed: 'بث تلفزيوني مباشر',
      onDemandMovie: 'فيلم حسب الطلب',
      onDemandSeries: 'مسلسل حسب الطلب',
      moviesCatalogBtn: 'دليل الأفلام',
      seriesCatalogBtn: 'دليل المسلسلات',
      channelHubBtn: 'جميع القنوات المباشرة',
      browseCountriesHeading: 'تصفح القنوات حسب الدولة (232 دولة)',
      browseCategoriesHeading: 'تصفح حسب التصنيف',
      viewFullCountryPage: 'فتح صفحة الدولة كاملة',
      backToChannels: 'العودة لدليل القنوات',
      backToMovies: 'العودة لدليل الأفلام',
      backToSeries: 'العودة لدليل المسلسلات',
      moviesHubTitle: 'دليل الأفلام بجودة 4K و Full HD',
      moviesHubSub: 'استكشف أحدث الأفلام البريطانية والعالمية ضمن مكتبة 15,739 فيلم ومسلسل.',
      seriesHubTitle: 'دليل المسلسلات التلفزيونية الكاملة',
      seriesHubSub: 'شاهد جميع مواسم المسلسلات البريطانية والعالمية بدقة 4K UHD.',
      liveChannelsHeading: 'القنوات التلفزيونية المباشرة',
      moviesHeading: 'الأفلام حسب الطلب',
      seriesHeading: 'المسلسلات حسب الطلب',
      allGenres: 'جميع التصنيفات',
      filterPlaceholder: 'ابحث بالاسم أو التصنيف أو الشبكة...',
      streamQuality: 'جودة البث',
      releaseYear: 'سنة الإصدار',
      imdbRating: 'تقييم IMDb',
      seasonsLabel: 'المواسم',
      countryOrigin: 'الدولة',
      genreLabel: 'التصنيف',
      watchViaWhatsapp: 'شاهد عبر اشتراك واتساب',
      startFreeTrial: 'تجربة مجانية 6 ساعات',
      relatedTitles: 'عناوين أخرى متاحة للمشاهدة',
      moreCountries: 'تصفح دولاً أخرى',
      viewTitleDetails: 'عرض التفاصيل',
      notFoundTitle: 'الصفحة غير موجودة',
      notFoundSub: 'تصفح دليل القنوات والأفلام والمسلسلات الكامل أدناه.',
    },
    blogCategories: { All: 'الكل', 'UK Trending': 'الأكثر تداولاً في UK', 'Premier League': 'الدوري الإنجليزي', 'Formula 1': 'فورمولا 1', 'Champions League': 'دوري أبطال أوروبا', 'Boxing & UFC': 'الملاكمة و UFC', Rugby: 'الرجبي', 'Cricket & Tennis': 'الكريكيت والتنس', 'UK Entertainment': 'الترفيه البريطاني', 'IPTV Guides': 'أدلة IPTV' },
    voiceWidget: { playingTooltip: 'جاري تشغيل الترحيب · اضغط للإيقاف', replayTooltip: 'تشغيل رسالة الترحيب الصوتية', closeLabel: 'إغلاق مكبر الصوت' },
    checkoutPlaceholders: { name: 'مثال: أحمد ع.', whatsapp: '+44 / +966 ...' },
  },

  zh: {
    dateLocale: 'zh-CN',
    planFeatures: {
      '6-months': [
        '最多支持 4 台设备（每增加一台设备享 8 折优惠）',
        '覆盖 232 个国家 30,235 个英国及全球直播频道',
        'Full HD 与 4K Ultra HD 60fps 超清流畅播放',
        '15,739 部电影和电视剧点播片库',
        '7 天 EPG 电子节目单与英国回看功能',
        '英国与欧洲高速防卡顿专用服务器',
        '兼容 Firestick、智能电视、Android、iOS 与 Apple TV',
        'WhatsApp 即时下单与 24/7 专属客服支持',
      ],
      '12-months': [
        '最多支持 4 台设备（每增加一台设备享 8 折优惠）',
        '全部 30,235 个直播频道（2,484 体育 + 617 英国频道）',
        '比赛日 4K 超高清 60fps 零缓冲直播',
        '15,739 部点播影视 + 232 个国家频道',
        '完整 7 天 EPG 电视指南与英国节目回看',
        '99.9% 在线率英国防卡顿骨干网络',
        '24/7 WhatsApp 优先开通与技术指导',
        '任意智能设备 3 分钟快速完成安装',
      ],
      '24-months': [
        '最多支持 4 台设备（每增加一台设备享 8 折优惠）',
        '整整 24 个月畅享 232 国 30,235 个直播频道',
        '含英超、F1、UFC、拳击 PPV 等全套 4K 体育赛事',
        '完整 15,739 部电影与剧集点播片库',
        '完整 EPG 节目预告与节目回看',
        'VIP 负载均衡英国/欧洲防卡顿服务器',
        '全天候 24/7 WhatsApp 优先一对一支持',
        '随时免费协助更换或迁移播放设备',
      ],
    },
    homeMarquee: {
      deviceNames: { 'Android Smartphones': '安卓智能手机', 'Windows PC & Mac': 'Windows 电脑与 Mac', 'MAG & Formuler Boxes': 'MAG 与 Formuler 机顶盒' },
      deviceTags: { Recommended: '推荐', 'Smart TV': '智能电视', 'iOS App': 'iOS 应用', Mobile: '手机', Desktop: '电脑端' },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': '4K 60fps 直播 + 周六 15 点场次',
        'Every European Match Night': '每场欧洲赛事之夜直播',
        'Full UK Football Coverage': '完整英国足球赛事转播',
        'Live Onboard & UHD Feeds': '实时车载镜头与超高清信号',
        'Main Cards Included Free': '主赛直播免费包含',
        'Home Nations & Premiership': '六国锦标赛与英超橄榄球',
        'Top European Football': '欧洲顶级联赛',
        'Full HD Multi-Audio': '全高清多音轨直播',
        'Tests, ODIs & T20 World': '板球世界大赛直播',
        'Live Golf Channels': '高尔夫直播频道',
        'Centre Court 4K Streams': '中央球场 4K 直播',
        'US Sports Pass Included': '含北美体育通行证',
      },
    },
    devicesUi: {
      popularTag: '热门',
      downloaderQuickCode: 'Downloader 快捷码',
      enterInDownloader: '在 Downloader 应用中输入',
      testedVerified: '2026 实测认证',
      byId: buildLocalizedDevices({
        cats: { firestick: '电视棒', 'smart-tv': '智能电视', 'android-box': '电视盒子', 'apple-devices': '手机与平板', 'pc-mac': '电脑端', 'mag-stb': '专用机顶盒' },
        badges: { firestick: '英国最受欢迎设备', 'smart-tv': '电视直接安装', 'android-box': '最高 4K 码率' },
        summaries: {
          firestick: '英国热门流媒体电视棒，流畅播放 4K HDR，不到 3 分钟即可完成安装。',
          'smart-tv': '直接在三星 (Tizen) 或 LG (webOS) 智能电视上观看，无需外接盒子。',
          'android-box': '强劲 4K 体育解码性能，兼容 Google TV、Nvidia Shield Pro、小米盒子和 Formuler。',
          'apple-devices': '支持 AirPlay 投屏与 4K HDR，适配 iPhone、iPad、Mac 及 Apple TV 4K。',
          'pc-mac': '在桌面客户端或任意浏览器中即开即看。',
          'mag-stb': '专业机顶盒硬件解码，支持 MAC 地址门户绑定与极速换台。',
        },
        times: { firestick: '3 分钟', 'smart-tv': '4 分钟', 'android-box': '2 分钟', 'apple-devices': '3 分钟', 'pc-mac': '2 分钟', 'mag-stb': '3 分钟' },
        diffs: { firestick: '非常简单', 'smart-tv': '简单', 'android-box': '非常简单', 'apple-devices': '简单', 'pc-mac': '非常简单', 'mag-stb': '简单' },
        stepOverrides: {
          firestick: [
            { title: '安装 Downloader 应用', description: '在 Firestick 首页搜索“Downloader”并下载安装。', tip: '请在设置 > 我的 Fire TV > 开发者选项中允许未知来源应用。' },
            { title: '下载 IPTV Smarters Pro 或 TiviMate', description: '打开 Downloader，输入快捷码或 WhatsApp 提供的链接点击下载。' },
            { title: '输入 Xtream Codes / M3U 账号', description: '选择 Xtream Codes API 登录，输入通过 WhatsApp 收到的服务器地址、用户名和密码。', tip: '等待 10-15 秒即可加载全部 30,235 个频道与 EPG 指南。' },
            { title: '畅享 4K 零卡顿英国体育', description: '随时观看 Sky Sports、TNT Sports、英超与 4K 电影。' },
          ],
          'smart-tv': [
            { title: '打开电视应用商店', description: '打开三星应用商店或 LG Content Store。' },
            { title: '安装 IBO Player', description: '搜索安装 IBO Player，首次启动会显示 Device ID 和 Device Key。' },
            { title: '绑定您的播放列表', description: '在手机或电脑访问 iboplayer.com/upload，输入 ID/Key 并粘贴 WhatsApp 发送的 M3U/Xtream 信息。' },
            { title: '重启应用即可观看', description: '重新加载应用后即可使用电视遥控器畅享全部频道。' },
          ],
          'android-box': [
            { title: '从 Google Play 安装', description: '在 Android TV 上安装 TiviMate 或 IPTV Smarters Pro。' },
            { title: '添加 Xtream Codes 列表', description: '输入 WhatsApp 收到的服务器地址、用户名与密码。' },
            { title: '开启 EPG 与多画面', description: '设置 EPG 每日更新，支持同时观看 4 场英超比赛。' },
          ],
          'apple-devices': [
            { title: '从 App Store 下载', description: '在 iPhone、iPad 或 Apple TV 4K 下载 IPTV Smarters Player。' },
            { title: '输入 Xtream 登录信息', description: '填写通过 WhatsApp 收到的账号密码并保存。' },
            { title: '支持 AirPlay 投屏', description: '随时在手机观看或通过 AirPlay 投屏到电视。' },
          ],
          'pc-mac': [
            { title: '打开桌面客户端或 VLC', description: '安装 Windows/Mac 版 IPTV Smarters 或打开 VLC 播放器。' },
            { title: '导入链接或登录', description: '在 VLC 中打开网络串流粘贴 M3U，或在 Smarters 中使用 WhatsApp 的 Xtream 账号登录。' },
          ],
          'mag-stb': [
            { title: '查看设备 MAC 地址', description: '在 MAG 盒子底部标签找到 MAC 地址。' },
            { title: '通过 WhatsApp 发送 MAC', description: '将 MAC 发送给我们的 WhatsApp 团队进行绑定。' },
            { title: '输入门户 URL 并重启', description: '在设置 > 服务器 > 门户中填写 Portal 1 地址并重启。' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +86 ... (WhatsApp 号码)',
      whatsappHint: '所有 6 小时免费试用账号仅通过 WhatsApp 发放。',
      needAppRec: '需要应用推荐',
      errInvalidWhatsapp: '请输入有效的 WhatsApp 号码（或留空直接点击 WhatsApp 咨询）。',
      directWhatsappTitle: '仅限 WhatsApp 极速发放',
      directWhatsappSub: '所有免费试用和套餐订阅均仅通过官方英国 WhatsApp (+44-7418-378240) 实时处理。',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes / M3U', setupTime: '3 分钟内' },
        { device: '三星 & LG 智能电视', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'M3U / 门户 URL', setupTime: '4 分钟内' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: '2 分钟内' },
        { device: 'Apple TV 4K / iPhone / iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes / M3U', setupTime: '3 分钟内' },
        { device: 'Windows PC & Mac', apps: 'VLC Media Player, IPTV Smarters', loginFormat: 'M3U / Xtream', setupTime: '2 分钟内' },
        { device: 'MAG & Formuler 机顶盒', apps: 'Stalker Portal / MYTVOnline', loginFormat: 'MAC 绑定', setupTime: '3 分钟内' },
      ],
      faqs: [
        { question: '6 小时免费试用真的完全免费且无需信用卡吗？', answer: '是的，费用为 £0，无需任何银行卡或付款信息，直接通过 WhatsApp 即可申请。' },
        { question: '免费试用时长多久？何时开始计算？', answer: '从我们的 WhatsApp 团队为您激活账号起连续计时 6 小时。' },
        { question: '试用期间可以看 4K 英超直播吗？', answer: '可以，试用账号与正式会员使用完全相同的 4K 服务器，含 30,235 直播频道和 15,739 部电影剧集。' },
        { question: '支持哪些设备测试？', answer: '支持 Firestick 4K、三星/LG 智能电视、Android TV、Apple TV 4K、手机、电脑及 MAG 机顶盒。' },
        { question: '多久能收到试用登录信息？', answer: '通常 2-3 分钟内通过 WhatsApp 24 小时全天候发送。' },
        { question: '6 小时试用结束后会自动扣费吗？', answer: '不会，试用结束自动过期，零隐藏费用，满意后可随时通过 WhatsApp 升级正式套餐。' },
      ],
    },
    contactExtra: {
      topics: ['6 小时免费试用', '套餐订阅下单 (6/12/24个月)', 'Firestick / 智能电视安装协助', 'EPG 或缓冲排查', '多设备 8 折套餐咨询'],
      whatsappDeskTitle: '官方 24/7 WhatsApp 客服专线',
      whatsappDeskDesc: '所有免费试用、套餐下单与安装咨询均仅通过 WhatsApp (+44-7418-378240) 实时处理，2 分钟快速响应。',
      namePlaceholder: '例如：张伟',
      whatsappPlaceholder: '+44 / +86 ...',
      messagePlaceholder: '请告诉我们您的设备型号、IPTV 播放器以及想要的试用或订阅套餐...',
      readyTitle: 'WhatsApp 咨询消息已准备就绪',
      readySubPrefix: '感谢您，',
      readySubMid: '— 您的',
      readySubSuffix: '咨询内容已自动填充，点击下方按钮即可直接发送到我们的 24/7 WhatsApp 客服。',
      openWhatsappBtn: '立即通过 WhatsApp 发送咨询',
      submitAnotherBtn: '重新填写 WhatsApp 咨询',
      whatsappOnlyNote: '100% 仅限 WhatsApp 极速服务 · 无需等待邮件 · 24/7 人工回复',
    },
    reviewModalExtra: {
      namePlaceholder: '例如：李明',
      cityPlaceholder: '例如：伦敦、曼彻斯特',
      devicePlaceholder: '例如：Samsung 65" 4K + Firestick',
      commentPlaceholder: '分享您对 4K 画质、英超直播或 WhatsApp 快速安装体验的真实评价...',
      uploadTitle: '点击上传您的电视实拍图',
      uploadHint: '支持 JPG、PNG、WebP · 展示您的智能电视或 Firestick 画面',
      optimisingPhoto: '正在优化电视图片...',
      photoReady: '电视图片已就绪',
      changePhoto: '更换',
      errFileType: '请上传 JPG、PNG 或 WebP 格式的图片。',
      errFileSize: '图片过大，请选择 8 MB 以内的照片。',
      errName: '请输入姓名（至少 2 个字符）。',
      errCity: '请输入所在城市。',
      errComment: '请至少填写 10 个字的评价内容。',
      errPhoto: '请上传一张您的电视实拍照片。',
      errNetwork: '提交时发生网络错误，请重试。',
    },
    catalog: {
      regions: { 'All Regions': '全部地区', Europe: '欧洲', Americas: '美洲', Asia: '亚洲', Africa: '非洲', 'Middle East': '中东', Oceania: '大洋洲', Caribbean: '加勒比' },
      categories: { Sports: '体育', Movies: '电影', Entertainment: '娱乐', 'Drama & Crime': '剧情与犯罪', 'Action & Thriller': '动作与惊悚', 'News & Business': '新闻与财经', 'Kids & Family': '少儿与家庭', Documentary: '纪录片', Comedy: '喜剧', 'Sci-Fi & Fantasy': '科幻与奇幻', 'Horror & Mystery': '恐怖与悬疑', Music: '音乐', General: '综合', 'Culture & Lifestyle': '文化与生活', Classic: '经典', Religious: '宗教' },
      networkPrefix: '频道网络',
      liveBroadcastFeed: '直播电视频道',
      onDemandMovie: '点播电影',
      onDemandSeries: '点播剧集',
      moviesCatalogBtn: '电影片库目录',
      seriesCatalogBtn: '电视剧目录',
      channelHubBtn: '全部直播频道',
      browseCountriesHeading: '按国家浏览直播频道（232 个国家）',
      browseCategoriesHeading: '按分类浏览频道',
      viewFullCountryPage: '查看该国完整频道页',
      backToChannels: '返回频道总目录',
      backToMovies: '返回电影片库',
      backToSeries: '返回电视剧目录',
      moviesHubTitle: '4K & 全高清点播电影目录',
      moviesHubSub: '浏览包含在 15,739 部电影与剧集片库中的英国及全球精选影片。',
      seriesHubTitle: '完整热门电视剧与全季合集',
      seriesHubSub: '畅享 4K 超高清英剧、美剧及全球热门全季剧集。',
      liveChannelsHeading: '直播电视频道',
      moviesHeading: '点播电影',
      seriesHeading: '点播电视剧',
      allGenres: '全部分类',
      filterPlaceholder: '按片名、类型或频道筛选...',
      streamQuality: '画质规格',
      releaseYear: '上映年份',
      imdbRating: 'IMDb 评分',
      seasonsLabel: '季数',
      countryOrigin: '国家/地区',
      genreLabel: '类型 / 分类',
      watchViaWhatsapp: '通过 WhatsApp 订阅观看',
      startFreeTrial: '领取 6 小时免费试用',
      relatedTitles: '更多精选内容',
      moreCountries: '探索其他国家频道列表',
      viewTitleDetails: '查看详情',
      notFoundTitle: '未找到该目录页面',
      notFoundSub: '请浏览下方完整的直播频道、电影或电视剧目录。',
    },
    blogCategories: { All: '全部', 'UK Trending': '英国热点', 'Premier League': '英超', 'Formula 1': 'F1 赛车', 'Champions League': '欧冠', 'Boxing & UFC': '拳击与 UFC', Rugby: '橄榄球', 'Cricket & Tennis': '板球与网球', 'UK Entertainment': '英国娱乐', 'IPTV Guides': 'IPTV 教程' },
    voiceWidget: { playingTooltip: '正在播放欢迎语音 · 点击停止', replayTooltip: '播放欢迎语音', closeLabel: '关闭语音图标' },
    checkoutPlaceholders: { name: '例如：张先生', whatsapp: '+44 / +86 ...' },
  },

  pt: {
    dateLocale: 'pt-PT',
    planFeatures: {
      '6-months': [
        'Até 4 dispositivos suportados (20% OFF por dispositivo extra)',
        '30.235 canais UK e globais ao vivo em 232 países',
        'Streaming Full HD e 4K Ultra HD 60fps',
        'Biblioteca com 15.739 filmes e séries sob demanda',
        'Guia EPG de 7 dias e Replay UK',
        'Servidores UK & UE anti-travamento de alta velocidade',
        'Funciona em Firestick, Smart TV, Android, iOS e Apple TV',
        'Pedidos instantâneos no WhatsApp e suporte 24/7',
      ],
      '12-months': [
        'Até 4 dispositivos suportados (20% OFF por dispositivo extra)',
        'Todos os 30.235 canais ao vivo (2.484 esportes + 617 UK)',
        'Transmissões 4K Ultra HD e 60fps nos dias de jogo',
        '15.739 filmes e séries VOD + 232 países',
        'Guia TV EPG de 7 dias e Catch-Up UK',
        'Rede dedicada UK anti-travamento com 99,9% de estabilidade',
        'Ativação e suporte prioritário 24/7 no WhatsApp',
        'Configuração rápida em 3 minutos em qualquer aparelho',
      ],
      '24-months': [
        'Até 4 dispositivos suportados (20% OFF por dispositivo extra)',
        '24 meses completos de 30.235 canais em 232 países',
        'Todos os esportes 4K UHD: Premier League, F1, UFC e Boxe PPV',
        'Biblioteca completa de 15.739 filmes e séries sob demanda',
        'Guia eletrônico EPG completo e Catch-Up',
        'Servidores VIP UK/UE balanceados anti-travamento',
        'Suporte prioritário exclusivo no WhatsApp 24/7',
        'Ajuda gratuita para troca de dispositivo quando precisar',
      ],
    },
    homeMarquee: {
      deviceNames: { 'Android Smartphones': 'Smartphones Android', 'Windows PC & Mac': 'PC Windows e Mac', 'MAG & Formuler Boxes': 'Boxes MAG e Formuler' },
      deviceTags: { Recommended: 'Recomendado', 'Smart TV': 'Smart TV', 'iOS App': 'App iOS', Mobile: 'Telemóvel', Desktop: 'Computador' },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': 'Ao vivo 4K 60fps + Jogos 15h UK',
        'Every European Match Night': 'Todas as noites europeias',
        'Full UK Football Coverage': 'Cobertura total do futebol UK',
        'Live Onboard & UHD Feeds': 'Câmeras onboard e UHD',
        'Main Cards Included Free': 'Cards principais incluídos',
        'Home Nations & Premiership': 'Six Nations e Premiership',
        'Top European Football': 'Melhor futebol europeu',
        'Full HD Multi-Audio': 'Full HD multiáudio',
        'Tests, ODIs & T20 World': 'Críquete mundial ao vivo',
        'Live Golf Channels': 'Canais de golfe ao vivo',
        'Centre Court 4K Streams': 'Streams 4K Quadra Central',
        'US Sports Pass Included': 'Esportes americanos incluídos',
      },
    },
    devicesUi: {
      popularTag: 'Popular',
      downloaderQuickCode: 'Código rápido Downloader',
      enterInDownloader: 'Digite no app Downloader',
      testedVerified: 'Testado e verificado 2026',
      byId: buildLocalizedDevices({
        cats: { firestick: 'Sticks Streaming', 'smart-tv': 'Smart TVs', 'android-box': 'TV Boxes', 'apple-devices': 'Celular e Tablet', 'pc-mac': 'PC e Mac', 'mag-stb': 'Set-Top Boxes' },
        badges: { firestick: 'Mais popular no UK', 'smart-tv': 'Instalação direta', 'android-box': 'Máxima qualidade 4K' },
        summaries: {
          firestick: 'Reprodução 4K HDR fluida e instalação rápida em menos de 3 minutos.',
          'smart-tv': 'Assista diretamente na sua Samsung (Tizen) ou LG (webOS) Smart TV sem aparelhos extras.',
          'android-box': 'Desempenho máximo em 4K no Google TV, Nvidia Shield Pro, Xiaomi Mi Box e Formuler.',
          'apple-devices': 'Suporte AirPlay e 4K HDR no iPhone, iPad, Mac e Apple TV 4K.',
          'pc-mac': 'Assista no computador com apps dedicados ou diretamente no navegador.',
          'mag-stb': 'Configuração dedicada com vinculação de portal por endereço MAC.',
        },
        times: { firestick: '3 Minutos', 'smart-tv': '4 Minutos', 'android-box': '2 Minutos', 'apple-devices': '3 Minutos', 'pc-mac': '2 Minutos', 'mag-stb': '3 Minutos' },
        diffs: { firestick: 'Muito fácil', 'smart-tv': 'Fácil', 'android-box': 'Muito fácil', 'apple-devices': 'Fácil', 'pc-mac': 'Muito fácil', 'mag-stb': 'Fácil' },
        stepOverrides: {
          firestick: [
            { title: 'Instale o app Downloader', description: 'Pesquise por "Downloader" no seu Firestick e instale.', tip: 'Ative "Apps de fontes desconhecidas" em Opções para Desenvolvedores.' },
            { title: 'Baixe IPTV Smarters Pro ou TiviMate', description: 'Abra o Downloader, insira o código rápido ou link do WhatsApp e clique em Go.' },
            { title: 'Insira seu login Xtream Codes / M3U', description: 'Escolha Xtream Codes API e digite os dados enviados pelo WhatsApp.', tip: 'Aguarde 10–15 segundos para carregar os 30.235 canais e EPG.' },
            { title: 'Aproveite esportes 4K sem travar', description: 'Explore Sky Sports, TNT Sports, Premier League e filmes em 4K 60fps.' },
          ],
          'smart-tv': [
            { title: 'Abra a loja da sua TV', description: 'Abra a Samsung App Store ou LG Content Store.' },
            { title: 'Instale o IBO Player', description: 'Instale o IBO Player para gerar seu Device ID e Device Key.' },
            { title: 'Vincule sua lista IPTV', description: 'Acesse iboplayer.com/upload, informe ID/Key e cole seu link do WhatsApp.' },
            { title: 'Reinicie e assista', description: 'Recarregue o app na TV e curta todos os canais e filmes.' },
          ],
          'android-box': [
            { title: 'Instale pela Google Play', description: 'Instale TiviMate ou IPTV Smarters Pro na sua Android TV.' },
            { title: 'Adicione via Xtream Codes', description: 'Informe os dados recebidos no WhatsApp.' },
            { title: 'Configure EPG e Multitela', description: 'Ative EPG diário e assista vários jogos simultaneamente.' },
          ],
          'apple-devices': [
            { title: 'Baixe na App Store', description: 'Baixe IPTV Smarters Player no iPhone, iPad ou Apple TV 4K.' },
            { title: 'Faça login com Xtream', description: 'Insira seus dados enviados no WhatsApp.' },
            { title: 'Transmita por AirPlay', description: 'Assista no celular ou envie para a TV via AirPlay.' },
          ],
          'pc-mac': [
            { title: 'Abra o app Desktop ou VLC', description: 'Use IPTV Smarters Windows/Mac ou VLC Media Player.' },
            { title: 'Carregue sua lista', description: 'Cole seu link M3U no VLC ou faça login Xtream no Smarters.' },
          ],
          'mag-stb': [
            { title: 'Localize o endereço MAC', description: 'Encontre o MAC na etiqueta inferior da sua box MAG.' },
            { title: 'Envie o MAC no WhatsApp', description: 'Envie para nossa equipe no WhatsApp para vincular sua conta.' },
            { title: 'Insira a URL do Portal', description: 'Adicione nossa URL em Portal 1 nas configurações e reinicie.' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +351 ... (Número WhatsApp)',
      whatsappHint: 'Todos os acessos de teste grátis de 6 horas são enviados exclusivamente pelo WhatsApp.',
      needAppRec: 'Preciso de recomendação de app',
      errInvalidWhatsapp: 'Digite um número de WhatsApp válido (ou deixe em branco para abrir o WhatsApp direto).',
      directWhatsappTitle: 'Envio Instantâneo Somente via WhatsApp',
      directWhatsappSub: 'Todos os testes grátis e pedidos de assinatura são atendidos exclusivamente pelo WhatsApp oficial (+44-7418-378240).',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes / M3U', setupTime: 'Menos de 3 min' },
        { device: 'Samsung & LG Smart TVs', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'M3U / Portal', setupTime: 'Menos de 4 min' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: 'Menos de 2 min' },
        { device: 'Apple TV 4K, iPhone & iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes / M3U', setupTime: 'Menos de 3 min' },
        { device: 'Windows PC & Mac', apps: 'VLC Media Player, IPTV Smarters', loginFormat: 'M3U / Xtream', setupTime: 'Menos de 2 min' },
        { device: 'MAG & Formuler', apps: 'Stalker Portal / MYTVOnline', loginFormat: 'Vinculação MAC', setupTime: 'Menos de 3 min' },
      ],
      faqs: [
        { question: 'O teste grátis de 6 horas é 100% gratuito sem cartão?', answer: 'Sim. Custa £0 e não pede cartão ou pagamento. Solicite direto pelo WhatsApp.' },
        { question: 'Quanto tempo dura o teste gratuito?', answer: 'Dura 6 horas seguidas a partir da ativação pela nossa equipe no WhatsApp.' },
        { question: 'Posso assistir Premier League 4K no teste?', answer: 'Sim, você testa os mesmos servidores 4K dos assinantes com 30.235 canais e 15.739 filmes e séries.' },
        { question: 'Quais dispositivos funcionam?', answer: 'Firestick 4K, Samsung/LG Smart TV, Android TV, Apple TV 4K, celulares, PC, Mac e MAG.' },
        { question: 'Em quanto tempo recebo o acesso?', answer: 'Em 2 a 3 minutos exclusivamente via WhatsApp, 24h por dia.' },
        { question: 'O que acontece após as 6 horas?', answer: 'Expira automaticamente sem cobranças. Você pode assinar quando quiser pelo WhatsApp.' },
      ],
    },
    contactExtra: {
      topics: ['Teste Grátis 6 Horas', 'Pedido de Assinatura (6M / 12M / 24M)', 'Ajuda Firestick / Smart TV', 'Suporte EPG ou Travamento', 'Pacote Multi-Dispositivo (-20%)'],
      whatsappDeskTitle: 'Atendimento Oficial WhatsApp 24/7',
      whatsappDeskDesc: 'Todos os testes grátis, assinaturas e suporte técnico são feitos exclusivamente pelo WhatsApp (+44-7418-378240).',
      namePlaceholder: 'ex. João Silva',
      whatsappPlaceholder: '+44 / +351 ...',
      messagePlaceholder: 'Informe seu dispositivo, app IPTV ou o plano/teste desejado...',
      readyTitle: 'Mensagem do WhatsApp Pronta',
      readySubPrefix: 'Obrigado,',
      readySubMid: '— sua solicitação de',
      readySubSuffix: 'está pronta para nossa equipe WhatsApp 24/7. Clique abaixo para enviar agora.',
      openWhatsappBtn: 'Enviar Consulta no WhatsApp Agora',
      submitAnotherBtn: 'Preparar outra mensagem no WhatsApp',
      whatsappOnlyNote: 'Atendimento 100% via WhatsApp · Sem espera de e-mail · Resposta humana 24/7',
    },
    reviewModalExtra: {
      namePlaceholder: 'ex. Miguel Santos',
      cityPlaceholder: 'ex. Londres, Lisboa, Porto',
      devicePlaceholder: 'ex. Samsung 65" 4K + Firestick',
      commentPlaceholder: 'Conte como foi a qualidade 4K, os jogos ao vivo e o suporte pelo WhatsApp...',
      uploadTitle: 'Clique para enviar foto da sua TV',
      uploadHint: 'JPG, PNG ou WebP · Mostra sua tela, Smart TV ou Firestick',
      optimisingPhoto: 'Otimizando sua foto...',
      photoReady: 'Foto pronta',
      changePhoto: 'Alterar',
      errFileType: 'Envie uma foto JPG, PNG ou WebP.',
      errFileSize: 'Foto muito grande (máximo 8 MB).',
      errName: 'Informe seu nome (mínimo 2 caracteres).',
      errCity: 'Informe sua cidade.',
      errComment: 'Escreva uma avaliação com pelo menos 10 caracteres.',
      errPhoto: 'Envie uma foto da sua TV rodando o serviço.',
      errNetwork: 'Erro de rede ao enviar. Tente novamente.',
    },
    catalog: {
      regions: { 'All Regions': 'Todas as regiões', Europe: 'Europa', Americas: 'Américas', Asia: 'Ásia', Africa: 'África', 'Middle East': 'Oriente Médio', Oceania: 'Oceania', Caribbean: 'Caribe' },
      categories: { Sports: 'Esportes', Movies: 'Filmes', Entertainment: 'Entretenimento', 'Drama & Crime': 'Drama e Crime', 'Action & Thriller': 'Ação e Suspense', 'News & Business': 'Notícias', 'Kids & Family': 'Infantil e Família', Documentary: 'Documentários', Comedy: 'Comédia', 'Sci-Fi & Fantasy': 'Ficção Científica', 'Horror & Mystery': 'Terror e Mistério', Music: 'Música', General: 'Geral', 'Culture & Lifestyle': 'Cultura e Estilo', Classic: 'Clássicos', Religious: 'Religioso' },
      networkPrefix: 'Rede',
      liveBroadcastFeed: 'Canal ao vivo',
      onDemandMovie: 'Filme sob demanda',
      onDemandSeries: 'Série sob demanda',
      moviesCatalogBtn: 'Catálogo de Filmes',
      seriesCatalogBtn: 'Catálogo de Séries',
      channelHubBtn: 'Todos os Canais',
      browseCountriesHeading: 'Explorar canais por país (232 países)',
      browseCategoriesHeading: 'Explorar por categoria',
      viewFullCountryPage: 'Abrir página do país',
      backToChannels: 'Voltar para lista de canais',
      backToMovies: 'Voltar para catálogo de filmes',
      backToSeries: 'Voltar para catálogo de séries',
      moviesHubTitle: 'Catálogo de Filmes 4K e Full HD',
      moviesHubSub: 'Explore filmes britânicos e internacionais incluídos nos nossos 15.739 filmes e séries.',
      seriesHubTitle: 'Catálogo Completo de Séries de TV',
      seriesHubSub: 'Assista temporadas completas de séries britânicas e mundiais em 4K UHD.',
      liveChannelsHeading: 'Canais de TV ao Vivo',
      moviesHeading: 'Filmes sob Demanda',
      seriesHeading: 'Séries de TV sob Demanda',
      allGenres: 'Todos os gêneros',
      filterPlaceholder: 'Filtrar por título, gênero ou rede...',
      streamQuality: 'Qualidade',
      releaseYear: 'Ano',
      imdbRating: 'Nota IMDb',
      seasonsLabel: 'Temporadas',
      countryOrigin: 'País',
      genreLabel: 'Gênero / Categoria',
      watchViaWhatsapp: 'Assistir com Assinatura WhatsApp',
      startFreeTrial: 'Teste Grátis 6 Horas',
      relatedTitles: 'Mais títulos disponíveis',
      moreCountries: 'Explorar outros países',
      viewTitleDetails: 'Ver detalhes',
      notFoundTitle: 'Página não encontrada',
      notFoundSub: 'Explore nossa lista completa de canais, filmes e séries abaixo.',
    },
    blogCategories: { All: 'Todos', 'UK Trending': 'Tendências UK', 'Premier League': 'Premier League', 'Formula 1': 'Fórmula 1', 'Champions League': 'Champions League', 'Boxing & UFC': 'Boxe & UFC', Rugby: 'Rugby', 'Cricket & Tennis': 'Críquete & Tênis', 'UK Entertainment': 'Entretenimento UK', 'IPTV Guides': 'Guias IPTV' },
    voiceWidget: { playingTooltip: 'Tocando boas-vindas · Clique para parar', replayTooltip: 'Ouvir mensagem de boas-vindas', closeLabel: 'Fechar alto-falante' },
    checkoutPlaceholders: { name: 'ex. João S.', whatsapp: '+44 / +351 ...' },
  },

  hu: {
    dateLocale: 'hu-HU',
    planFeatures: {
      '6-months': [
        'Akár 4 eszköz támogatott (20% kedvezmény minden extra eszközre)',
        '30 235 élő brit és globális csatorna 232 országból',
        'Full HD és 4K Ultra HD 60fps közvetítés',
        '15 739 film és sorozat videotár',
        '7 napos EPG műsorújság és brit visszanéző',
        'Akadásmentes brit és EU szerverek',
        'Firestick, Smart TV, Android, iOS és Apple TV kompatibilis',
        'Azonnali WhatsApp rendelés és 0–24 ügyfélszolgálat',
      ],
      '12-months': [
        'Akár 4 eszköz támogatott (20% kedvezmény minden extra eszközre)',
        'Mind a 30 235 élő csatorna (2 484 sport + 617 brit)',
        'Kristálytiszta 4K Ultra HD 60fps meccsközvetítések',
        '15 739 film és sorozat VOD + 232 ország',
        '7 napos EPG TV-újság és visszanéző',
        '99,9% üzemidejű dedikált brit hálózat',
        'Prioritásos 0–24 WhatsApp aktiválás és segítség',
        'Gyors, 3 perces telepítés bármely okoseszközre',
      ],
      '24-months': [
        'Akár 4 eszköz támogatott (20% kedvezmény minden extra eszközre)',
        '24 teljes hónap 30 235 élő csatornával 232 országból',
        'Összes 4K UHD sport: Premier League, F1, UFC és Box PPV',
        'Teljes 15 739 film és sorozat gyűjtemény',
        'Teljes EPG elektronikus műsorújság és visszanéző',
        'VIP akadásmentes brit/EU szerverek',
        'Kiemelt 0–24 WhatsApp ügyfélszolgálat',
        'Ingyenes eszközváltási segítség bármikor',
      ],
    },
    homeMarquee: {
      deviceNames: { 'Android Smartphones': 'Android okostelefonok', 'Windows PC & Mac': 'Windows PC és Mac', 'MAG & Formuler Boxes': 'MAG és Formuler boxok' },
      deviceTags: { Recommended: 'Ajánlott', 'Smart TV': 'Smart TV', 'iOS App': 'iOS App', Mobile: 'Mobil', Desktop: 'Asztali' },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': 'Élő 4K 60fps + 15:00 meccsek',
        'Every European Match Night': 'Minden európai meccsnap élőben',
        'Full UK Football Coverage': 'Teljes brit fociközvetítés',
        'Live Onboard & UHD Feeds': 'Élő fedélzeti és UHD adások',
        'Main Cards Included Free': 'Főmeccsek ingyen benne',
        'Home Nations & Premiership': 'Six Nations és Premiership',
        'Top European Football': 'Európai top futball',
        'Full HD Multi-Audio': 'Full HD több hangsávval',
        'Tests, ODIs & T20 World': 'Világ krikett élőben',
        'Live Golf Channels': 'Élő golf csatornák',
        'Centre Court 4K Streams': 'Centerpálya 4K közvetítés',
        'US Sports Pass Included': 'Amerikai sportcsomag benne',
      },
    },
    devicesUi: {
      popularTag: 'Népszerű',
      downloaderQuickCode: 'Downloader gyors kód',
      enterInDownloader: 'Írja be a Downloader appba',
      testedVerified: 'Tesztelve és ellenőrizve 2026',
      byId: buildLocalizedDevices({
        cats: { firestick: 'Streaming stickek', 'smart-tv': 'Okostévék', 'android-box': 'TV boxok', 'apple-devices': 'Mobil és Tablet', 'pc-mac': 'PC és Mac', 'mag-stb': 'Set-Top Boxok' },
        badges: { firestick: 'Legnépszerűbb eszköz', 'smart-tv': 'Közvetlen telepítés', 'android-box': 'Maximális 4K bitráta' },
        summaries: {
          firestick: 'Sima 4K HDR lejátszás és gyors telepítés 3 perc alatt.',
          'smart-tv': 'Nézze közvetlenül Samsung (Tizen) vagy LG (webOS) okostévéjén külső eszköz nélkül.',
          'android-box': 'Maximális teljesítmény 4K sporthoz Google TV, Nvidia Shield Pro és Formuler eszközökön.',
          'apple-devices': 'AirPlay támogatás és 4K HDR iPhone, iPad, Mac és Apple TV 4K készülékeken.',
          'pc-mac': 'Nézze számítógépen alkalmazással vagy közvetlenül böngészőben.',
          'mag-stb': 'Dedikált MAG és Formuler beállítás MAC-cím alapú portálkötéssel.',
        },
        times: { firestick: '3 perc', 'smart-tv': '4 perc', 'android-box': '2 perc', 'apple-devices': '3 perc', 'pc-mac': '2 perc', 'mag-stb': '3 perc' },
        diffs: { firestick: 'Nagyon egyszerű', 'smart-tv': 'Egyszerű', 'android-box': 'Nagyon egyszerű', 'apple-devices': 'Egyszerű', 'pc-mac': 'Nagyon egyszerű', 'mag-stb': 'Egyszerű' },
        stepOverrides: {
          firestick: [
            { title: 'Downloader app telepítése', description: 'Keressen rá a „Downloader” appra a Firestick áruházban és telepítse.', tip: 'Engedélyezze az ismeretlen forrásokat a Fejlesztői beállításokban.' },
            { title: 'IPTV Smarters Pro vagy TiviMate letöltése', description: 'Nyissa meg a Downloadert és írja be a gyors kódot vagy WhatsApp linket.' },
            { title: 'Xtream Codes / M3U belépés', description: 'Adja meg a WhatsAppon kapott szerver URL-t, felhasználónevet és jelszót.', tip: 'Várjon 10–15 másodpercet a csatornák és az EPG betöltésére.' },
            { title: 'Élvezze a 4K sportot akadás nélkül', description: 'Böngésszen a Sky Sports, TNT Sports és filmek között 4K 60fps-ben.' },
          ],
          'smart-tv': [
            { title: 'TV App Store megnyitása', description: 'Nyissa meg a Samsung vagy LG alkalmazásboltot.' },
            { title: 'IBO Player telepítése', description: 'Telepítse az IBO Playert a Device ID és Device Key megjelenítéséhez.' },
            { title: 'Lejátszási lista hozzáadása', description: 'Az iboplayer.com/upload oldalon adja meg a WhatsAppon kapott adatokat.' },
            { title: 'Újraindítás és indítás', description: 'Töltse újra az alkalmazást a TV-n.' },
          ],
          'android-box': [
            { title: 'Telepítés Google Play-ről', description: 'Telepítse a TiviMate vagy IPTV Smarters Pro appot.' },
            { title: 'Xtream Codes hozzáadása', description: 'Írja be a WhatsAppon kapott adatokat.' },
            { title: 'EPG és osztott képernyő', description: 'Nézzen akár 4 meccset egyszerre TiviMate-tel.' },
          ],
          'apple-devices': [
            { title: 'Letöltés App Store-ból', description: 'Töltse le az IPTV Smarters Player alkalmazást.' },
            { title: 'Bejelentkezés Xtream adatokkal', description: 'Adja meg a WhatsApp-on kapott belépési adatokat.' },
            { title: 'AirPlay tükrözés', description: 'Nézze mobilon vagy küldje ki Apple TV-re AirPlay-jel.' },
          ],
          'pc-mac': [
            { title: 'Asztali app vagy VLC', description: 'Nyissa meg a VLC Media Playert vagy az IPTV Smarters alkalmazást.' },
            { title: 'Lista betöltése', description: 'Illessze be az M3U linket vagy jelentkezzen be Xtream adatokkal.' },
          ],
          'mag-stb': [
            { title: 'MAC-cím megkeresése', description: 'Keresse meg a MAC-címet a MAG készülék alján.' },
            { title: 'MAC küldése WhatsAppon', description: 'Küldje el WhatsApp csapatunknak a portál bekötéséhez.' },
            { title: 'Portál URL beírása', description: 'Állítsa be a Portal 1 címet és indítsa újra a boxot.' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +36 ... (WhatsApp szám)',
      whatsappHint: 'Minden 6 órás ingyenes próbahozzáférés kizárólag WhatsAppon érkezik.',
      needAppRec: 'App ajánlást kérek',
      errInvalidWhatsapp: 'Adjon meg érvényes WhatsApp számot (vagy hagyja üresen a közvetlen chathez).',
      directWhatsappTitle: 'Azonnali aktiválás kizárólag WhatsAppon',
      directWhatsappSub: 'Minden próbaigénylést és előfizetési rendelést kizárólag hivatalos WhatsApp számunkon (+44-7418-378240) kezelünk.',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes / M3U', setupTime: '3 perc alatt' },
        { device: 'Samsung & LG Smart TV', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'M3U / Portál', setupTime: '4 perc alatt' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: '2 perc alatt' },
        { device: 'Apple TV 4K, iPhone & iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes / M3U', setupTime: '3 perc alatt' },
        { device: 'Windows PC & Mac', apps: 'VLC Media Player, IPTV Smarters', loginFormat: 'M3U / Xtream', setupTime: '2 perc alatt' },
        { device: 'MAG & Formuler', apps: 'Stalker Portal / MYTVOnline', loginFormat: 'MAC kötés', setupTime: '3 perc alatt' },
      ],
      faqs: [
        { question: 'Valóban 100%-ban ingyenes a 6 órás próba bankkártya nélkül?', answer: 'Igen, £0-ba kerül és nem kérünk bankkártyát. Igényelje közvetlenül WhatsAppon.' },
        { question: 'Meddig tart a próbaidőszak?', answer: '6 teljes órán át a WhatsApp csapatunk aktiválásától számítva.' },
        { question: 'Nézhetek 4K Premier League meccseket a próba alatt?', answer: 'Igen, ugyanazokat a 4K szervereket teszteli 30 235 csatornával és 15 739 filmmel/sorozattal.' },
        { question: 'Mely eszközök támogatottak?', answer: 'Firestick 4K, Samsung/LG Smart TV, Android TV, Apple TV 4K, mobilok, PC, Mac és MAG.' },
        { question: 'Mennyi idő alatt kapom meg a belépési adatokat?', answer: 'Általában 2–3 percen belül kizárólag WhatsAppon, a nap 24 órájában.' },
        { question: 'Mi történik 6 óra után?', answer: 'Automatikusan lejár rejtett díjak nélkül. Bármikor előfizethet WhatsAppon.' },
      ],
    },
    contactExtra: {
      topics: ['Ingyenes 6 órás próba', 'Előfizetés rendelés (6/12/24 hó)', 'Firestick / Smart TV segítség', 'EPG vagy akadás támogatás', 'Több eszközös csomag (-20%)'],
      whatsappDeskTitle: 'Hivatalos 0–24 WhatsApp Ügyfélszolgálat',
      whatsappDeskDesc: 'Minden próba, rendelés és technikai kérdés kizárólag WhatsAppon (+44-7418-378240) zajlik.',
      namePlaceholder: 'pl. Kovács Péter',
      whatsappPlaceholder: '+44 / +36 ...',
      messagePlaceholder: 'Írja meg eszközét, IPTV alkalmazását és a kívánt csomagot vagy próbát...',
      readyTitle: 'WhatsApp üzenet elkészült',
      readySubPrefix: 'Köszönjük,',
      readySubMid: '— a(z)',
      readySubSuffix: 'kérése készen áll a 0–24 WhatsApp csapatunk számára. Kattintson alább a küldéshez.',
      openWhatsappBtn: 'Küldés WhatsAppon Most',
      submitAnotherBtn: 'Új WhatsApp üzenet készítése',
      whatsappOnlyNote: '100% WhatsApp ügyintézés · Nincs e-mail várakozás · 0–24 élő válasz',
    },
    reviewModalExtra: {
      namePlaceholder: 'pl. Szabó Gábor',
      cityPlaceholder: 'pl. London, Budapest, Manchester',
      devicePlaceholder: 'pl. Samsung 65" 4K + Firestick',
      commentPlaceholder: 'Írja le tapasztalatát a 4K minőségről és a gyors WhatsApp aktiválásról...',
      uploadTitle: 'Kattintson TV fotó feltöltéséhez',
      uploadHint: 'JPG, PNG vagy WebP · Mutassa meg a TV-jét vagy Firestickjét',
      optimisingPhoto: 'Fotó optimalizálása...',
      photoReady: 'Fotó készen áll',
      changePhoto: 'Csere',
      errFileType: 'JPG, PNG vagy WebP képet válasszon.',
      errFileSize: 'A fájl túl nagy (max. 8 MB).',
      errName: 'Adja meg a nevét (min. 2 karakter).',
      errCity: 'Adja meg a városát.',
      errComment: 'Írjon legalább 10 karakteres véleményt.',
      errPhoto: 'Töltsön fel egy fotót a tévéjéről.',
      errNetwork: 'Hálózati hiba történt. Próbálja újra.',
    },
    catalog: {
      regions: { 'All Regions': 'Összes régió', Europe: 'Európa', Americas: 'Amerika', Asia: 'Ázsia', Africa: 'Afrika', 'Middle East': 'Közel-Kelet', Oceania: 'Óceánia', Caribbean: 'Karib-térség' },
      categories: { Sports: 'Sport', Movies: 'Filmek', Entertainment: 'Szórakozás', 'Drama & Crime': 'Dráma és Krimi', 'Action & Thriller': 'Akció és Thriller', 'News & Business': 'Hírek', 'Kids & Family': 'Gyerek és Család', Documentary: 'Dokumentum', Comedy: 'Vígjáték', 'Sci-Fi & Fantasy': 'Sci-Fi', 'Horror & Mystery': 'Horror és Rejtély', Music: 'Zene', General: 'Általános', 'Culture & Lifestyle': 'Kultúra', Classic: 'Klasszikus', Religious: 'Vallási' },
      networkPrefix: 'Hálózat',
      liveBroadcastFeed: 'Élő TV adás',
      onDemandMovie: 'Film videotár',
      onDemandSeries: 'Sorozat videotár',
      moviesCatalogBtn: 'Filmkatalógus',
      seriesCatalogBtn: 'Sorozatkatalógus',
      channelHubBtn: 'Összes élő csatorna',
      browseCountriesHeading: 'Csatornák ország szerint (232 ország)',
      browseCategoriesHeading: 'Böngészés kategória szerint',
      viewFullCountryPage: 'Ország oldal megnyitása',
      backToChannels: 'Vissza a csatornalistához',
      backToMovies: 'Vissza a filmekhez',
      backToSeries: 'Vissza a sorozatokhoz',
      moviesHubTitle: '4K & Full HD Filmek Videotár',
      moviesHubSub: 'Fedezze fel brit és nemzetközi filmjeinket a 15 739 film és sorozat kínálatból.',
      seriesHubTitle: 'Teljes TV Sorozatok Katalógusa',
      seriesHubSub: 'Teljes évadok brit és nemzetközi sorozatokból 4K UHD minőségben.',
      liveChannelsHeading: 'Élő TV Csatornák',
      moviesHeading: 'Filmek (VOD)',
      seriesHeading: 'Sorozatok (VOD)',
      allGenres: 'Minden műfaj',
      filterPlaceholder: 'Szűrés cím, műfaj vagy hálózat alapján...',
      streamQuality: 'Minőség',
      releaseYear: 'Év',
      imdbRating: 'IMDb értékelés',
      seasonsLabel: 'Évadok',
      countryOrigin: 'Ország',
      genreLabel: 'Műfaj / Kategória',
      watchViaWhatsapp: 'Előfizetés WhatsAppon',
      startFreeTrial: '6 órás ingyenes próba',
      relatedTitles: 'További elérhető címek',
      moreCountries: 'Más országok csatornái',
      viewTitleDetails: 'Részletek',
      notFoundTitle: 'Az oldal nem található',
      notFoundSub: 'Böngésszen teljes csatorna-, film- és sorozatkínálatunkban.',
    },
    blogCategories: { All: 'Összes', 'UK Trending': 'UK Trendek', 'Premier League': 'Premier League', 'Formula 1': 'Forma 1', 'Champions League': 'Bajnokok Ligája', 'Boxing & UFC': 'Box & UFC', Rugby: 'Rögbi', 'Cricket & Tennis': 'Krikett & Tenisz', 'UK Entertainment': 'Brit Szórakozás', 'IPTV Guides': 'IPTV Útmutatók' },
    voiceWidget: { playingTooltip: 'Üdvözlő hang szól · Kattintson a leállításhoz', replayTooltip: 'Üdvözlő hang lejátszása', closeLabel: 'Hangszóró bezárása' },
    checkoutPlaceholders: { name: 'pl. Kovács P.', whatsapp: '+44 / +36 ...' },
  },

  pl: {
    dateLocale: 'pl-PL',
    planFeatures: {
      '6-months': [
        'Obsługa do 4 urządzeń (20% zniżki na każde dodatkowe urządzenie)',
        '30 235 kanałów na żywo UK i ze świata z 232 krajów',
        'Streaming Full HD i 4K Ultra HD 60fps',
        'Biblioteka 15 739 filmów i seriali na żądanie',
        '7-dniowy przewodnik EPG i Catch-Up UK',
        'Serwery UK i UE bez zacięć o wysokiej przepustowości',
        'Działa na Firestick, Smart TV, Android, iOS i Apple TV',
        'Natychmiastowe zamówienia WhatsApp i wsparcie 24/7',
      ],
      '12-months': [
        'Obsługa do 4 urządzeń (20% zniżki na każde dodatkowe urządzenie)',
        'Wszystkie 30 235 kanałów na żywo (2 484 sportowe + 617 UK)',
        'Krystalicznie czysty obraz 4K Ultra HD 60fps w dni meczowe',
        '15 739 filmów i seriali VOD + 232 kraje',
        '7-dniowy program TV EPG i UK Catch-Up',
        'Dedykowana sieć UK Anti-Freeze 99,9% dostępności',
        'Priorytetowa aktywacja i pomoc 24/7 na WhatsApp',
        'Błyskawiczna konfiguracja w 3 minuty na każdym urządzeniu',
      ],
      '24-months': [
        'Obsługa do 4 urządzeń (20% zniżki na każde dodatkowe urządzenie)',
        '24 pełne miesiące z 30 235 kanałami z 232 krajów',
        'Wszystkie sporty 4K UHD: Premier League, F1, UFC i Boks PPV',
        'Pełna biblioteka 15 739 filmów i seriali VOD',
        'Pełny przewodnik EPG i funkcja Catch-Up',
        'Serwery VIP UK/UE z równoważeniem obciążenia',
        'Dedykowane wsparcie priorytetowe WhatsApp 24/7',
        'Bezpłatna pomoc przy zmianie urządzenia w dowolnym momencie',
      ],
    },
    homeMarquee: {
      deviceNames: { 'Android Smartphones': 'Smartfony Android', 'Windows PC & Mac': 'Komputery Windows i Mac', 'MAG & Formuler Boxes': 'Dekodery MAG i Formuler' },
      deviceTags: { Recommended: 'Polecane', 'Smart TV': 'Smart TV', 'iOS App': 'Aplikacja iOS', Mobile: 'Telefon', Desktop: 'Komputer' },
      sportsSubtitles: {
        '4K 60fps Live + 3PM Fixtures': 'Na żywo 4K 60fps + Mecze 15:00 UK',
        'Every European Match Night': 'Każdy europejski wieczór meczowy',
        'Full UK Football Coverage': 'Pełna relacja z futbolu UK',
        'Live Onboard & UHD Feeds': 'Kamery pokładowe i transmisje UHD',
        'Main Cards Included Free': 'Walki wieczoru w cenie',
        'Home Nations & Premiership': 'Six Nations i Premiership',
        'Top European Football': 'Najlepsza piłka w Europie',
        'Full HD Multi-Audio': 'Full HD wiele ścieżek audio',
        'Tests, ODIs & T20 World': 'Światowy krykiet na żywo',
        'Live Golf Channels': 'Kanały golfowe na żywo',
        'Centre Court 4K Streams': 'Kort Centralny w 4K',
        'US Sports Pass Included': 'Sporty amerykańskie w pakiecie',
      },
    },
    devicesUi: {
      popularTag: 'Popularne',
      downloaderQuickCode: 'Szybki kod Downloader',
      enterInDownloader: 'Wpisz w aplikacji Downloader',
      testedVerified: 'Przetestowane 2026',
      byId: buildLocalizedDevices({
        cats: { firestick: 'Przystawki TV', 'smart-tv': 'Telewizory Smart TV', 'android-box': 'TV Boxy', 'apple-devices': 'Telefon i Tablet', 'pc-mac': 'PC i Mac', 'mag-stb': 'Dekodery STB' },
        badges: { firestick: 'Najpopularniejsze w UK', 'smart-tv': 'Bezpośrednia instalacja', 'android-box': 'Maksymalny bitrate 4K' },
        summaries: {
          firestick: 'Płynne odtwarzanie 4K HDR i błyskawiczna konfiguracja w mniej niż 3 minuty.',
          'smart-tv': 'Oglądaj bezpośrednio na Samsung (Tizen) lub LG (webOS) Smart TV bez dodatkowych kabli.',
          'android-box': 'Najwyższa wydajność dla sportu 4K na Google TV, Nvidia Shield Pro i Formuler.',
          'apple-devices': 'Wsparcie AirPlay i 4K HDR na iPhone, iPad, Mac oraz Apple TV 4K.',
          'pc-mac': 'Oglądaj na komputerze w aplikacji lub bezpośrednio w przeglądarce.',
          'mag-stb': 'Dedykowana konfiguracja dekodera z powiązaniem portalu po adresie MAC.',
        },
        times: { firestick: '3 minuty', 'smart-tv': '4 minuty', 'android-box': '2 minuty', 'apple-devices': '3 minuty', 'pc-mac': '2 minuty', 'mag-stb': '3 minuty' },
        diffs: { firestick: 'Bardzo łatwe', 'smart-tv': 'Łatwe', 'android-box': 'Bardzo łatwe', 'apple-devices': 'Łatwe', 'pc-mac': 'Bardzo łatwe', 'mag-stb': 'Łatwe' },
        stepOverrides: {
          firestick: [
            { title: 'Zainstaluj aplikację Downloader', description: 'Wyszukaj „Downloader” na Firestick i zainstaluj.', tip: 'Włącz „Aplikacje z nieznanych źródeł” w Opcjach programisty.' },
            { title: 'Pobierz IPTV Smarters Pro lub TiviMate', description: 'Wpisz szybki kod lub link otrzymany na WhatsApp w Downloaderze.' },
            { title: 'Wpisz dane Xtream Codes / M3U', description: 'Wybierz Xtream Codes API i podaj dane otrzymane na WhatsApp.', tip: 'Poczekaj 10–15 sekund na załadowanie 30 235 kanałów i EPG.' },
            { title: 'Oglądaj sport 4K bez zacięć', description: 'Ciesz się Sky Sports, TNT Sports, Premier League i filmami w 4K 60fps.' },
          ],
          'smart-tv': [
            { title: 'Otwórz sklep z aplikacjami TV', description: 'Otwórz Samsung App Store lub LG Content Store.' },
            { title: 'Zainstaluj IBO Player', description: 'Zainstaluj IBO Player, aby uzyskać Device ID i Device Key.' },
            { title: 'Dodaj listę Royal British IPTV', description: 'Wejdź na iboplayer.com/upload i wklej link z WhatsApp.' },
            { title: 'Uruchom ponownie i oglądaj', description: 'Przeładuj aplikację na telewizorze.' },
          ],
          'android-box': [
            { title: 'Zainstaluj z Google Play', description: 'Pobierz TiviMate lub IPTV Smarters Pro.' },
            { title: 'Dodaj listę Xtream Codes', description: 'Wpisz dane serwera otrzymane przez WhatsApp.' },
            { title: 'Skonfiguruj EPG i Multiview', description: 'Oglądaj do 4 meczów naraz w TiviMate.' },
          ],
          'apple-devices': [
            { title: 'Pobierz z App Store', description: 'Zainstaluj IPTV Smarters Player na iPhone, iPad lub Apple TV 4K.' },
            { title: 'Zaloguj się przez Xtream', description: 'Wpisz dane wysłane przez nasz zespół na WhatsApp.' },
            { title: 'Przesyłaj przez AirPlay', description: 'Oglądaj w podróży lub prześlij obraz na TV przez AirPlay.' },
          ],
          'pc-mac': [
            { title: 'Otwórz aplikację lub VLC', description: 'Uruchom IPTV Smarters lub VLC Media Player.' },
            { title: 'Wklej M3U lub zaloguj się', description: 'Otwórz strumień sieciowy M3U w VLC lub zaloguj się przez Xtream.' },
          ],
          'mag-stb': [
            { title: 'Sprawdź adres MAC', description: 'Znajdź adres MAC na naklejce pod dekoderem MAG.' },
            { title: 'Wyślij MAC na WhatsApp', description: 'Prześlij MAC naszemu zespołowi WhatsApp do aktywacji portalu.' },
            { title: 'Wpisz URL portalu', description: 'Dodaj URL jako Portal 1 w ustawieniach i zrestartuj dekoder.' },
          ],
        },
      }),
    },
    freeTrialExtra: {
      whatsappPlaceholder: '+44 / +48 ... (Numer WhatsApp)',
      whatsappHint: 'Wszystkie dane do darmowego testu 6h wysyłamy wyłącznie na WhatsApp.',
      needAppRec: 'Potrzebuję rekomendacji aplikacji',
      errInvalidWhatsapp: 'Podaj prawidłowy numer WhatsApp (lub pozostaw puste, aby otworzyć czat WhatsApp).',
      directWhatsappTitle: 'Natychmiastowa wysyłka wyłącznie przez WhatsApp',
      directWhatsappSub: 'Wszystkie prośby o testy i subskrypcje realizujemy wyłącznie przez oficjalny WhatsApp (+44-7418-378240).',
      supportedDevices: [
        { device: 'Amazon Firestick & Fire TV', apps: 'TiviMate, IPTV Smarters Pro, XCIPTV', loginFormat: 'Xtream Codes / M3U', setupTime: 'Poniżej 3 min' },
        { device: 'Samsung & LG Smart TV', apps: 'IBO Player Pro, Smart IPTV, Bob Player', loginFormat: 'M3U / Portal', setupTime: 'Poniżej 4 min' },
        { device: 'Android TV & Nvidia Shield', apps: 'TiviMate, IPTV Smarters, OTT Navigator', loginFormat: 'Xtream Codes API', setupTime: 'Poniżej 2 min' },
        { device: 'Apple TV 4K, iPhone & iPad', apps: 'IPTV Smarters Player, UHF, GSE Smart', loginFormat: 'Xtream Codes / M3U', setupTime: 'Poniżej 3 min' },
        { device: 'Windows PC & Mac', apps: 'VLC Media Player, IPTV Smarters', loginFormat: 'M3U / Xtream', setupTime: 'Poniżej 2 min' },
        { device: 'MAG & Formuler', apps: 'Stalker Portal / MYTVOnline', loginFormat: 'Powiązanie MAC', setupTime: 'Poniżej 3 min' },
      ],
      faqs: [
        { question: 'Czy 6-godzinny test jest w 100% darmowy i bez karty?', answer: 'Tak. Kosztuje £0 i nie wymaga karty ani płatności. Zamów go bezpośrednio na WhatsApp.' },
        { question: 'Jak długo trwa test i kiedy się zaczyna?', answer: 'Trwa pełne 6 godzin od momentu aktywacji danych przez nasz zespół WhatsApp.' },
        { question: 'Czy mogę oglądać Premier League 4K podczas testu?', answer: 'Tak, testujesz te same serwery 4K co płatni klienci: 30 235 kanałów i 15 739 filmów i seriali.' },
        { question: 'Jakie urządzenia są obsługiwane?', answer: 'Firestick 4K, Samsung/LG Smart TV, Android TV, Apple TV 4K, telefony, PC, Mac i MAG.' },
        { question: 'Jak szybko otrzymam dane testowe?', answer: 'Zazwyczaj w 2–3 minuty wyłącznie przez WhatsApp, 24/7.' },
        { question: 'Co dzieje się po 6 godzinach?', answer: 'Test wygasa automatycznie bez ukrytych opłat. Możesz wykupić pakiet w dowolnej chwili na WhatsApp.' },
      ],
    },
    contactExtra: {
      topics: ['Darmowy test 6 godzin', 'Zamówienie pakietu (6/12/24 mies.)', 'Pomoc Firestick / Smart TV', 'Pomoc EPG lub buforowanie', 'Pakiet wielourządzeniowy (-20%)'],
      whatsappDeskTitle: 'Oficjalne Wsparcie WhatsApp 24/7',
      whatsappDeskDesc: 'Wszystkie testy, zamówienia i pytania techniczne obsługujemy wyłącznie na WhatsApp (+44-7418-378240).',
      namePlaceholder: 'np. Jan Kowalski',
      whatsappPlaceholder: '+44 / +48 ...',
      messagePlaceholder: 'Podaj urządzenie, aplikację IPTV oraz wybrany pakiet lub test...',
      readyTitle: 'Wiadomość WhatsApp gotowa',
      readySubPrefix: 'Dziękujemy,',
      readySubMid: '— Twoje zapytanie:',
      readySubSuffix: 'jest gotowe dla naszego zespołu WhatsApp 24/7. Kliknij poniżej, aby wysłać.',
      openWhatsappBtn: 'Wyślij zapytanie na WhatsApp teraz',
      submitAnotherBtn: 'Przygotuj kolejną wiadomość WhatsApp',
      whatsappOnlyNote: '100% obsługa przez WhatsApp · Bez czekania na e-mail · Odpowiedź 24/7',
    },
    reviewModalExtra: {
      namePlaceholder: 'np. Marek Nowak',
      cityPlaceholder: 'np. Londyn, Manchester, Warszawa',
      devicePlaceholder: 'np. Samsung 65" 4K + Firestick',
      commentPlaceholder: 'Podziel się opinią o jakości 4K, transmisjach sportowych i szybkiej aktywacji na WhatsApp...',
      uploadTitle: 'Kliknij, aby dodać zdjęcie telewizora',
      uploadHint: 'JPG, PNG lub WebP · Pokaż swój ekran, Smart TV lub Firestick',
      optimisingPhoto: 'Optymalizacja zdjęcia...',
      photoReady: 'Zdjęcie gotowe',
      changePhoto: 'Zmień',
      errFileType: 'Wybierz plik JPG, PNG lub WebP.',
      errFileSize: 'Plik jest za duży (maks. 8 MB).',
      errName: 'Podaj swoje imię (min. 2 znaki).',
      errCity: 'Podaj swoje miasto.',
      errComment: 'Napisz opinię o długości co najmniej 10 znaków.',
      errPhoto: 'Dodaj zdjęcie telewizora.',
      errNetwork: 'Błąd sieci podczas wysyłania. Spróbuj ponownie.',
    },
    catalog: {
      regions: { 'All Regions': 'Wszystkie regiony', Europe: 'Europa', Americas: 'Ameryki', Asia: 'Azja', Africa: 'Afryka', 'Middle East': 'Bliski Wschód', Oceania: 'Oceania', Caribbean: 'Karaiby' },
      categories: { Sports: 'Sport', Movies: 'Filmy', Entertainment: 'Rozrywka', 'Drama & Crime': 'Dramat i Kryminał', 'Action & Thriller': 'Akcja i Thriller', 'News & Business': 'Wiadomości', 'Kids & Family': 'Dla dzieci i rodziny', Documentary: 'Dokumentalne', Comedy: 'Komedia', 'Sci-Fi & Fantasy': 'Sci-Fi i Fantasy', 'Horror & Mystery': 'Horror i Tajemnica', Music: 'Muzyka', General: 'Ogólne', 'Culture & Lifestyle': 'Kultura i Styl', Classic: 'Klasyka', Religious: 'Religijne' },
      networkPrefix: 'Sieć',
      liveBroadcastFeed: 'Kanał na żywo',
      onDemandMovie: 'Film na żądanie',
      onDemandSeries: 'Serial na żądanie',
      moviesCatalogBtn: 'Katalog Filmów',
      seriesCatalogBtn: 'Katalog Seriali',
      channelHubBtn: 'Wszystkie Kanały',
      browseCountriesHeading: 'Przeglądaj kanały według kraju (232 kraje)',
      browseCategoriesHeading: 'Przeglądaj według kategorii',
      viewFullCountryPage: 'Otwórz stronę kraju',
      backToChannels: 'Powrót do listy kanałów',
      backToMovies: 'Powrót do katalogu filmów',
      backToSeries: 'Powrót do katalogu seriali',
      moviesHubTitle: 'Katalog Filmów 4K i Full HD na żądanie',
      moviesHubSub: 'Odkryj brytyjskie i światowe hity filmowe z naszej biblioteki 15 739 filmów i seriali.',
      seriesHubTitle: 'Pełny Katalog Seriali TV',
      seriesHubSub: 'Oglądaj pełne sezony seriali brytyjskich i międzynarodowych w 4K UHD.',
      liveChannelsHeading: 'Kanały TV na Żywo',
      moviesHeading: 'Filmy na Żądanie',
      seriesHeading: 'Seriale TV na Żądanie',
      allGenres: 'Wszystkie gatunki',
      filterPlaceholder: 'Filtruj po tytule, gatunku lub sieci...',
      streamQuality: 'Jakość',
      releaseYear: 'Rok wydania',
      imdbRating: 'Ocena IMDb',
      seasonsLabel: 'Sezony',
      countryOrigin: 'Kraj',
      genreLabel: 'Gatunek / Kategoria',
      watchViaWhatsapp: 'Oglądaj przez Subskrypcję WhatsApp',
      startFreeTrial: 'Darmowy Test 6 Godzin',
      relatedTitles: 'Więcej dostępnych tytułów',
      moreCountries: 'Odkryj inne kraje',
      viewTitleDetails: 'Zobacz szczegóły',
      notFoundTitle: 'Nie znaleziono strony',
      notFoundSub: 'Przeglądaj pełną listę kanałów, filmów i seriali poniżej.',
    },
    blogCategories: { All: 'Wszystkie', 'UK Trending': 'Trendy UK', 'Premier League': 'Premier League', 'Formula 1': 'Formuła 1', 'Champions League': 'Liga Mistrzów', 'Boxing & UFC': 'Boks i UFC', Rugby: 'Rugby', 'Cricket & Tennis': 'Krykiet i Tenis', 'UK Entertainment': 'Rozrywka UK', 'IPTV Guides': 'Poradniki IPTV' },
    voiceWidget: { playingTooltip: 'Odtwarzanie powitania · Kliknij, aby zatrzymać', replayTooltip: 'Odtwórz wiadomość powitalną', closeLabel: 'Zamknij głośnik' },
    checkoutPlaceholders: { name: 'np. Jan K.', whatsapp: '+44 / +48 ...' },
  },
};
