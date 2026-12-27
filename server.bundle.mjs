// server.ts
import "dotenv/config";
import express from "express";
import fs6 from "fs";
import http from "http";
import path6 from "path";
import { fileURLToPath } from "url";

// server/blogEngine.ts
import fs from "fs";
import path from "path";

// src/data/initialBlogs.ts
var INITIAL_BLOG_POSTS = [
  {
    id: "blog-google-trends-sports-pdc-world-darts-ally-pally",
    slug: "pdc-world-darts-championship-ally-pally-luke-littler-uk-4k-iptv-guide",
    title: "PDC World Darts Championship at Ally Pally: Luke Littler, Humphries & MVG Live 4K UK IPTV Guide",
    subtitle: "Every afternoon and evening session from Alexandra Palace in 4K UHD 60fps \u2014 follow Luke Littler, Luke Humphries, and Michael van Gerwen across Sky Sports Darts with zero buffering.",
    category: "UK Trending",
    excerpt: "Google Trends UK searches for PDC World Darts Championship, Luke Littler, and Ally Pally schedules have surged nationwide. Here is the complete UK broadcast timetable, Sky Sports Darts UHD channel lineup, and how to watch every 180 and nine-darter live.",
    metaDescription: "Watch the PDC World Darts Championship live from Alexandra Palace in 4K UHD. Complete UK TV schedule for Luke Littler, Luke Humphries & MVG on Sky Sports Darts via British IPTV Subscription.",
    targetKeyword: "PDC World Darts Championship Ally Pally live stream 4K UK IPTV",
    secondaryKeywords: [
      "Luke Littler World Darts Championship live UK",
      "Sky Sports Darts UHD stream 60fps",
      "Ally Pally darts TV schedule United Kingdom IPTV",
      "British IPTV Subscription Sky Sports Darts"
    ],
    tags: ["Google Trends UK", "PDC World Darts", "Luke Littler", "Sky Sports Darts", "UK Trending"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-27T11:30:00.000Z",
    readingTimeMinutes: 6,
    imageUrl: "/assets/images/friends_sports_viewing_1792306503581.jpg",
    imageAlt: "UK sports fans watching the PDC World Darts Championship live from Alexandra Palace in 4K UHD",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Why Ally Pally Is Dominating Google Trends Across the United Kingdom",
        paragraphs: [
          "Every festive season, the PDC World Darts Championship at London\u2019s iconic Alexandra Palace dominates UK search trends. With generational phenomenon Luke Littler headlining alongside defending contenders Luke Humphries and three-time world champion Michael van Gerwen, afternoon and evening sessions consistently rank among the most searched live sports events in Britain.",
          "Because every single leg from the opening rounds through the quarter-finals, semi-finals, and Sid Waddell Trophy final airs exclusively on Sky Sports Darts in the UK, thousands of British households look for reliable 4K 60fps access without juggling expensive multi-tier cable contracts."
        ],
        bullets: [
          "Dedicated Sky Sports Darts UHD, Sky Sports Main Event 4K, and backup European English feeds",
          "Crystal-clear 50/60fps motion handling so fast trebles, checkouts, and board cameras stay razor-sharp",
          "Full 7-day UK EPG & Catch-Up to replay late-night thrillers and nine-dart finishes on demand"
        ]
      },
      {
        heading: "Session Schedule & Multi-Screen Household Viewing",
        paragraphs: [
          "Alexandra Palace runs back-to-back afternoon sessions (starting around 12:30 PM GMT) and electric evening sessions (from 7:00 PM GMT). On busy festive weekends when Premier League football overlaps with afternoon darts, households can run up to 4 simultaneous devices under our United Kingdom IPTV & British IPTV Subscription Plans \u2014 with an automatic 20% discount on every extra device.",
          "Simply open TiviMate or IPTV Smarters Pro on your Amazon Firestick 4K Max, Samsung Smart TV, or LG OLED, pin Sky Sports Darts to your Favourites bar, and zap between Ally Pally and football kick-offs in under a second."
        ],
        bullets: [
          "Instant sub-second channel switching between Sky Sports Darts and Sky Sports Premier League",
          "Multi-view support in TiviMate lets you watch darts and live football side by side on one 4K TV",
          "Test Sky Sports Darts UHD before subscribing with our free 6-hour UK IPTV trial on WhatsApp"
        ]
      },
      {
        heading: "Best 60fps Setup Tips for Live Darts Streaming in the UK",
        paragraphs: [
          "For uninterrupted festive streaming during peak evening walk-ons when UK broadband networks see heavy traffic, connect your Firestick or Smart TV via Ethernet or 5GHz Wi-Fi and select Hardware Decoding inside your player settings. Our UK-optimised anti-freeze servers maintain 99.9% uptime even during the final-night peak."
        ]
      }
    ],
    keyTakeaways: [
      "PDC World Darts Championship (Luke Littler, Luke Humphries, MVG) is one of the #1 trending UK sports searches this week.",
      "All Ally Pally sessions broadcast live on Sky Sports Darts UHD and Sky Sports Main Event in 4K 60fps.",
      "United Kingdom IPTV & British IPTV Subscription Plans include all Sky Sports channels plus 7-day Catch-Up and multi-device savings."
    ],
    faqs: [
      {
        question: "Which channel shows the PDC World Darts Championship live in the UK?",
        answer: "Every session from Alexandra Palace is broadcast live on Sky Sports Darts and Sky Sports Main Event \u2014 both included in 4K UHD and Full HD across all Royal British IPTV UK subscriptions."
      },
      {
        question: "Can I watch Luke Littler\u2019s matches on Firestick 4K or Smart TV?",
        answer: "Yes \u2014 setup takes under 3 minutes on Amazon Firestick 4K Max, Samsung & LG Smart TVs, Apple TV 4K, and Android TV using TiviMate or IPTV Smarters Pro."
      },
      {
        question: "How can I test Sky Sports Darts quality before buying a plan?",
        answer: "Request a free 6-hour UK IPTV trial via WhatsApp (+44 7418 378240) with no credit card required to test live 4K darts streams directly on your TV."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-google-trends-sports-pl-festive-new-year-fixtures",
    slug: "premier-league-festive-new-year-fixtures-uk-4k-iptv-live-streaming-guide",
    title: "Premier League Festive & New Year Fixtures: Watch Every Title-Race Clash Live in 4K 60fps",
    subtitle: "Boxing Day to New Year\u2019s Day fixture congestion \u2014 complete UK broadcast guide covering Sky Sports UHD, TNT Sports Ultimate, and Saturday 3:00 PM kick-offs.",
    category: "Premier League",
    excerpt: "Premier League matchday searches lead Google Trends UK every week as Arsenal, Liverpool, Manchester City, Chelsea, and Manchester United battle through the brutal winter fixture run. Discover how to stream all 380 EPL fixtures in 4K without blackouts.",
    metaDescription: "Watch every Premier League festive & New Year fixture live in 4K 60fps. Complete UK IPTV guide for Sky Sports UHD, TNT Sports Ultimate, and Saturday 3pm EPL games.",
    targetKeyword: "Premier League festive fixtures live stream UK IPTV 4K",
    secondaryKeywords: [
      "watch Premier League Boxing Day New Year 4K UK",
      "Saturday 3pm Premier League IPTV UK",
      "Sky Sports Premier League UHD TNT Sports Ultimate",
      "United Kingdom IPTV & British IPTV Subscription Plans"
    ],
    tags: ["Google Trends UK", "Premier League", "EPL 4K", "Sky Sports UHD", "TNT Sports"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-27T10:15:00.000Z",
    readingTimeMinutes: 6,
    imageUrl: "/assets/images/hero_premier_league_1792306503169.jpg",
    imageAlt: "Floodlit Premier League football stadium packed for a winter festive UK fixture",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Festive Fixture Congestion: Why Search Traffic Spikes Every Matchweek",
        paragraphs: [
          "Nothing moves UK Google Trends faster than Premier League matchday schedules. Across the packed Christmas and New Year run, top-six showdowns involving Arsenal, Liverpool, Manchester City, Chelsea, Tottenham, and Manchester United unfold every 72 hours across staggered kick-off windows.",
          "Traditional UK television splits these matches between Sky Sports, TNT Sports, and midweek streaming slots\u2014while leaving traditional Saturday 3:00 PM fixtures blacked out domestically. A unified British IPTV Subscription brings every single fixture into one clean Electronic Programme Guide."
        ],
        bullets: [
          "All 380 Premier League matches covered live \u2014 including Saturday 3:00 PM kick-offs in English commentary",
          "True 4K UHD & 1080p 60fps feeds across Sky Sports Premier League UHD and TNT Sports Ultimate",
          "Dedicated backup matchday channels automatically provisioned for high-demand derbies"
        ]
      },
      {
        heading: "Why 12-Month EPL Viewers Switch to United Kingdom IPTV Plans",
        paragraphs: [
          "Paying for separate Sky Sports, TNT Sports, and streaming add-ons easily exceeds \xA385+ per month in the UK. By contrast, our 12-Month Royal Pass (\xA360/year \u2014 \xA35/month) and 24-Month VIP Pass (\xA3100) deliver 30,235 live channels, 617 UK channels, and 2,484 global sports feeds under one transparent subscription with zero rolling contracts.",
          "Want to track multiple matches at once during simultaneous Boxing Day or New Year\u2019s Day 3:00 PM kick-offs? Pair our multi-device option (20% off every extra connection) with TiviMate multi-view to watch four live Premier League matches on a single screen."
        ]
      },
      {
        heading: "Anti-Freeze Routing for UK Broadband Providers (BT, Sky, Virgin & TalkTalk)",
        paragraphs: [
          "Peak kick-off minutes are when ordinary streams buffer. Royal British IPTV UK routes live football across redundant European and UK CDN edge clusters engineered for BT, Sky Broadband, Virgin Media, and TalkTalk Fibre so your 60fps feed stays locked from pre-match build-up to the final whistle."
        ]
      }
    ],
    keyTakeaways: [
      "Premier League festive and New Year fixtures generate the highest daily sports search volume in the UK.",
      "Watch Sky Sports UHD, TNT Sports Ultimate, and all Saturday 3:00 PM EPL games in one 7-day EPG.",
      "Save over 85% annually with our 12-Month Royal Pass (\xA360) and optional 20%-off extra devices."
    ],
    faqs: [
      {
        question: "Are Saturday 3:00 PM Premier League kick-offs included?",
        answer: "Yes \u2014 every Premier League matchweek, including Saturday 3:00 PM fixtures, is available live in 1080p 60fps and 4K UHD with English commentary."
      },
      {
        question: "Which devices give the smoothest 60fps Premier League playback?",
        answer: "Amazon Firestick 4K Max, Nvidia Shield TV, Apple TV 4K, and Samsung/LG Smart TVs running TiviMate or IPTV Smarters Pro deliver rock-solid 60fps motion."
      },
      {
        question: "Is there a dedicated 12-month Premier League IPTV plan?",
        answer: "Yes \u2014 our 12-Month Royal Pass (\xA360 GBP) covers the full 380-match Premier League season plus FA Cup, Carabao Cup, and UEFA Champions League."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-google-trends-sports-fa-cup-third-round-tv-guide",
    slug: "fa-cup-third-round-live-tv-schedule-uk-tnt-sports-bbc-4k-iptv-guide",
    title: "FA Cup Third Round Live TV Schedule: How to Watch Every Cup Tie & Giant-Killing in 4K UK",
    subtitle: "Premier League and Championship clubs enter the world\u2019s oldest cup competition \u2014 complete BBC Sport, ITV & TNT Sports broadcast lineup.",
    category: "Premier League",
    excerpt: "FA Cup Third Round weekend is one of the fastest-rising UK Google Trends searches every January. Get the full UK TV channel guide across TNT Sports, BBC One, BBC iPlayer, and dedicated matchday IPTV feeds so you never miss an upset.",
    metaDescription: "FA Cup Third Round UK live streaming & TV guide: watch every Premier League and lower-league cup tie in 4K UHD across TNT Sports, BBC Sport, and UK IPTV channels.",
    targetKeyword: "FA Cup Third Round live stream UK IPTV TNT Sports BBC",
    secondaryKeywords: [
      "FA Cup 3rd round TV schedule UK",
      "watch FA Cup live 4K TNT Sports BBC",
      "English domestic cup football IPTV UK",
      "UK IPTV Subscription football channels"
    ],
    tags: ["Google Trends UK", "FA Cup", "TNT Sports", "BBC Sport", "English Football"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-27T09:00:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/images/hero_premier_league_1792306503169.jpg",
    imageAlt: "Packed English football stadium preparing for FA Cup Third Round knockout action",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "FA Cup Third Round Weekend: 32 Ties & Pure Cup Magic",
        paragraphs: [
          "Third Round weekend marks the moment all 20 Premier League clubs and 24 Championship sides join League One, League Two, and non-league survivors in the FA Cup. UK search queries for match times, TV selections, and giant-killing previews surge as supporters check where their club\u2019s tie is being broadcast.",
          "With UK television rights split between TNT Sports (handling the bulk of live knockout picks) and free-to-air BBC Sport selections, having every UK sports and terrestrial broadcaster unified inside one playlist means zero app switching between kick-offs."
        ],
        bullets: [
          "TNT Sports 1, 2, 3, 4 & TNT Sports Ultimate 4K plus BBC One HD, BBC Two HD & ITV1 HD included",
          "Dedicated FA Cup matchday red-button & international English feeds for untelevised ties",
          "7-day Catch-Up lets you revisit extended highlights, replays, and Match of the Day FA Cup specials"
        ]
      },
      {
        heading: "How to Find Your Club\u2019s FA Cup Tie Instantly in the EPG",
        paragraphs: [
          'Inside the Royal British IPTV UK bouquet, open the "UK Sports" or "FA Cup / Matchday Live" category 30 minutes before kick-off. Every match channel displays the exact team pairing and kick-off time in GMT, making it effortless for families across England, Wales, Scotland, and Northern Ireland to tune straight in.'
        ]
      },
      {
        heading: "Instant Setup & 24/7 UK WhatsApp Assistance Before Kick-Off",
        paragraphs: [
          "Need help setting up your Firestick or Smart TV before Saturday\u2019s 12:15 PM early kick-off? Our UK-based WhatsApp support team (+44 7418 378240) provides step-by-step installation guidance and instant 6-hour free trial credentials so you can verify stream quality ahead of the match."
        ]
      }
    ],
    keyTakeaways: [
      "FA Cup Third Round weekend triggers a sharp UK search surge as Premier League giants face lower-league underdogs.",
      "All TNT Sports, BBC, ITV, and dedicated FA Cup matchday streams are grouped together in one UK IPTV TV guide.",
      "Every plan includes 7-day EPG, Catch-Up, and fast 24/7 WhatsApp onboarding."
    ],
    faqs: [
      {
        question: "Which UK channels broadcast the FA Cup Third Round?",
        answer: "FA Cup Third Round matches air across TNT Sports (1\u20134 and Ultimate 4K) and selected BBC Sport channels \u2014 all included in Royal British IPTV UK subscriptions."
      },
      {
        question: "Can I watch simultaneous 3:00 PM FA Cup ties?",
        answer: "Yes \u2014 our matchday sports section carries dedicated feeds for simultaneous 3:00 PM FA Cup fixtures alongside full TNT Sports coverage."
      },
      {
        question: "Does the subscription also include Carabao Cup and EFL Championship matches?",
        answer: "Yes \u2014 Sky Sports+, Sky Sports Football, EFL Championship, League One, League Two, and Carabao Cup matches are all included at no extra cost."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-google-trends-sports-uk-boxing-ppv-ufc-fight-night",
    slug: "uk-boxing-ppv-ufc-fight-night-tyson-fury-anthony-joshua-4k-iptv-guide",
    title: "UK Boxing PPV & UFC Fight Nights: Watch Heavyweight Title Fights & Main Cards Live in 4K",
    subtitle: "From Tyson Fury and Anthony Joshua heavyweight showdowns to late-night UFC championship PPVs \u2014 every UK & US combat sports channel included with zero extra PPV fees.",
    category: "Boxing & UFC",
    excerpt: "Major UK boxing fight nights and UFC Pay-Per-View cards consistently top British Google Trends every weekend. Learn how Royal British IPTV UK delivers Sky Sports Box Office, TNT Sports Box Office, DAZN PPV, and UFC main cards in crisp 60fps.",
    metaDescription: "Watch UK Boxing PPV & UFC Fight Nights live in 4K 60fps with zero extra PPV fees. Sky Sports Box Office, TNT Sports Box Office & DAZN events via British IPTV Subscription.",
    targetKeyword: "watch UK boxing PPV and UFC live stream 4K IPTV",
    secondaryKeywords: [
      "Tyson Fury Anthony Joshua fight night IPTV UK",
      "UFC PPV live stream TNT Sports UK 4K",
      "Sky Sports Box Office DAZN PPV IPTV",
      "British IPTV Subscription combat sports"
    ],
    tags: ["Google Trends UK", "Boxing PPV", "UFC", "Tyson Fury", "Anthony Joshua"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-27T07:45:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/images/devices_streaming_setup_1792306504547.jpg",
    imageAlt: "Smart TV and Firestick 4K setup ready for a late-night UK boxing PPV and UFC main event",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Why Heavyweight Boxing & UFC Main Events Spike UK Google Trends",
        paragraphs: [
          "Whether it is a British heavyweight showdown featuring Tyson Fury, Anthony Joshua, Daniel Dubois, or Fabio Wardley, or a stacked UFC numbered Pay-Per-View card featuring British contenders like Tom Aspinall, Leon Edwards, and Paddy Pimblett, combat sports consistently trigger massive weekend search spikes across the UK.",
          "Traditional UK PPV pricing now charges \xA324.95 to \xA329.99 per individual fight night on top of monthly sports subscriptions. Royal British IPTV UK includes a dedicated PPV & Fight Night Events category inside every plan\u2014at zero extra pay-per-view cost."
        ],
        bullets: [
          "Sky Sports Box Office, TNT Sports Box Office, DAZN PPV & ESPN+ UFC main-card feeds included",
          "Multiple redundant 1080p 60fps and 4K UHD streams for ring walks and main events",
          "Full prelims, co-main events, and next-morning replays available for late-night Las Vegas cards"
        ]
      },
      {
        heading: "Smooth 60fps Motion for Fast Combinations & Knockouts",
        paragraphs: [
          "Boxing and MMA demand high frame rates\u201430fps streams blur fast jabs and head kicks. Our sports CDN feeds broadcast in native 50/60fps so every punch, submission transition, and slow-motion ringside replay looks crisp on modern 4K OLED and QLED televisions."
        ]
      },
      {
        heading: "Multi-Device Fight Night Hosting Across the UK",
        paragraphs: [
          "Hosting friends in London, Manchester, Birmingham, or Glasgow for a headline bout? Connect your main living room TV via Ethernet and keep a secondary tablet or bedroom Firestick logged in simultaneously using our 20%-off multi-device add-on."
        ]
      }
    ],
    keyTakeaways: [
      "UK Boxing PPVs (Fury, Joshua, British title fights) and UFC cards rank among Britain\u2019s highest weekend search spikes.",
      "All Sky Sports Box Office, TNT Sports Box Office, DAZN PPV, and UFC Fight Night feeds are included with zero extra PPV fees.",
      "Dedicated backup fight-night streams guarantee zero buffering during main-event ring walks."
    ],
    faqs: [
      {
        question: "Do I have to pay extra for Boxing or UFC PPV fight nights?",
        answer: "No \u2014 every Sky Sports Box Office, TNT Sports Box Office, DAZN PPV, and UFC main event is included automatically inside our standard 6, 12, and 24-month plans."
      },
      {
        question: "Are UFC prelims and late-night US cards covered?",
        answer: "Yes \u2014 full early prelims, prelims, and main cards air live on TNT Sports and dedicated US/UK UFC PPV channels."
      },
      {
        question: "Can I watch a replay on Sunday morning if I miss a 4:00 AM UK main event?",
        answer: "Yes \u2014 our 7-day UK Catch-Up and on-demand sports replays let you watch Sunday morning without spoilers."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-google-trends-sports-champions-league-uk-clubs",
    slug: "champions-league-british-clubs-knockout-fixtures-tnt-sports-4k-iptv-uk",
    title: "UEFA Champions League British Clubs Guide: Watch Every European Night Live in 4K UHD",
    subtitle: "Tuesday and Wednesday European floodlight clashes \u2014 stream TNT Sports Ultimate 4K, Amazon Prime Video fixtures, and European backup feeds on one UK IPTV guide.",
    category: "Champions League",
    excerpt: "UEFA Champions League fixtures involving Premier League and Scottish clubs generate massive midweek UK search surges. See how to watch every Tuesday and Wednesday match live in 4K HDR without paying for multiple UK subscriptions.",
    metaDescription: "Watch every UEFA Champions League match live in 4K UHD across TNT Sports Ultimate & UK sports channels. Complete British IPTV Subscription midweek European football guide.",
    targetKeyword: "Champions League live stream UK IPTV TNT Sports Ultimate 4K",
    secondaryKeywords: [
      "watch Champions League 4K UK IPTV",
      "TNT Sports Ultimate 4K HDR Champions League",
      "Europa League Conference League UK TV guide",
      "British IPTV Subscription European football"
    ],
    tags: ["Google Trends UK", "Champions League", "TNT Sports", "European Football", "4K UHD"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-27T06:30:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/images/hero_premier_league_1792306503169.jpg",
    imageAlt: "European night under the stadium lights for UEFA Champions League knockout football",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Expanded League Phase & Knockout Drama Under the Midweek Lights",
        paragraphs: [
          "The revamped UEFA Champions League format delivers blockbuster European clashes every Tuesday and Wednesday night, driving huge midweek search traffic across Britain whenever English and Scottish clubs take the pitch against Real Madrid, Bayern Munich, Barcelona, Inter Milan, or PSG.",
          "With Tuesday\u2019s top-pick fixture moving to a separate streaming platform while TNT Sports carries the remaining slate\u2014plus Thursday\u2019s Europa League and Conference League ties\u2014British supporters increasingly prefer a single United Kingdom IPTV & British IPTV Subscription Plan that brings every European match into one remote."
        ],
        bullets: [
          "TNT Sports 1\u20134, TNT Sports Ultimate 4K UHD, and dedicated Tuesday Prime-slot European feeds",
          "Full UEFA Europa League and UEFA Conference League coverage every Thursday night",
          "Multi-match Goal Show and simultaneous match channels across all 8:00 PM GMT kick-offs"
        ]
      },
      {
        heading: "Zero-Buffering 4K HDR Playback for Midweek 8:00 PM Kick-Offs",
        paragraphs: [
          "Midweek 8:00 PM GMT kick-offs coincide with peak UK residential broadband hours. Our dedicated European sports relays use high-bitrate H.265/HEVC streams with instant failover routes so you enjoy crisp HDR stadium visuals without mid-match freezing."
        ]
      },
      {
        heading: "Watch Live Across 232 Country Bouquets Including Ireland, France, Spain & Germany",
        paragraphs: [
          "Alongside our 617 UK live channels, every subscription unlocks 30,235 live channels across 232 countries\u2014including Ireland IPTV, France IPTV, Spain IPTV, Germany IPTV, and Italy IPTV\u2014giving football fans access to official European studio coverage and alternative commentary feeds."
        ]
      }
    ],
    keyTakeaways: [
      "Every UEFA Champions League, Europa League, and Conference League fixture is covered in one unified UK IPTV guide.",
      "Includes TNT Sports Ultimate 4K, TNT Sports 1\u20134, and dedicated Tuesday top-pick match channels.",
      "Enjoy 30,235 live channels across 232 countries plus instant 6-hour free WhatsApp testing."
    ],
    faqs: [
      {
        question: "Does Royal British IPTV UK include both Tuesday and Wednesday Champions League games?",
        answer: "Yes \u2014 all Tuesday and Wednesday UEFA Champions League ties (including top-pick streaming matches and all TNT Sports fixtures) are included live in 4K UHD and 1080p 60fps."
      },
      {
        question: "Are UEFA Europa League and Conference League matches also included?",
        answer: "Yes \u2014 every Thursday night European fixture involving British and continental clubs is included across TNT Sports and dedicated matchday channels."
      },
      {
        question: "How fast is activation before an 8:00 PM kick-off?",
        answer: "Activation is typically completed in under 5 minutes via WhatsApp (+44 7418 378240) with Xtream Codes and M3U login details sent straight to your phone."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-google-trends-sports-six-nations-rugby-england-cricket",
    slug: "six-nations-rugby-england-cricket-winter-tour-uk-live-iptv-4k-guide",
    title: "Six Nations Rugby & England Cricket Winter Tour: Complete UK Live 4K IPTV Viewing Guide",
    subtitle: "Every Twickenham, Murrayfield, Principality Stadium & Aviva Stadium Six Nations clash plus England Test & white-ball cricket live across BBC, ITV, TNT Sports & Sky Sports Cricket.",
    category: "Rugby",
    excerpt: "Rugby union and England cricket searches surge across Britain ahead of Six Nations fixtures and winter overseas cricket tours. Here is how to stream every try, scrum, and Test match session live in 4K UHD on any device.",
    metaDescription: "Stream Six Nations Rugby (BBC & ITV), Premiership Rugby (TNT Sports), and England Cricket live on Sky Sports Cricket in 4K UHD with United Kingdom IPTV.",
    targetKeyword: "Six Nations Rugby and England Cricket live stream UK IPTV",
    secondaryKeywords: [
      "watch Six Nations Rugby live 4K UK IPTV",
      "Sky Sports Cricket live stream England tour",
      "Premiership Rugby TNT Sports IPTV UK",
      "United Kingdom IPTV rugby and cricket channels"
    ],
    tags: ["Google Trends UK", "Six Nations Rugby", "England Cricket", "Sky Sports Cricket", "Rugby"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-27T05:15:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/images/friends_sports_viewing_1792306503581.jpg",
    imageAlt: "British sports fans enjoying live Six Nations Rugby and England cricket on a 4K living room screen",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Six Nations Rugby & Gallagher Premiership: All UK & Ireland Feeds in One Place",
        paragraphs: [
          "From England at Allianz Stadium Twickenham and Scotland at Murrayfield to Wales in Cardiff and Ireland at Dublin\u2019s Aviva Stadium, Six Nations Rugby unites viewers across the British Isles and drives huge search demand for live schedules and UHD coverage.",
          "Royal British IPTV UK brings together BBC One HD, ITV1 HD, S4C, RT\xC92, Virgin Media One (via our Ireland IPTV bouquet), TNT Sports Rugby for Gallagher Premiership action, and Premier Sports for the United Rugby Championship\u2014all inside one 7-day TV guide."
        ],
        bullets: [
          "All Six Nations Rugby matches live across UK & Irish broadcasters in crisp Full HD & 4K",
          "Gallagher Premiership Rugby & Investec Champions Cup live on TNT Sports & Premier Sports",
          "Full 7-day Catch-Up so you never miss a weekend match even while travelling abroad"
        ]
      },
      {
        heading: "England Cricket Overseas Tours & Sky Sports Cricket 24/7",
        paragraphs: [
          "Cricket fans following England\u2019s winter Test matches, ODIs, and T20Is\u2014plus Big Bash League, SA20, and Indian Premier League fixtures\u2014get uninterrupted 24/7 access to Sky Sports Cricket UHD, TNT Sports Cricket, Willow Cricket HD, and Fox Cricket Australia.",
          "Early-morning overseas Test sessions are effortless to follow thanks to full EPG scheduling and multi-device support on mobile, iPad, laptop, and living room Smart TVs."
        ]
      },
      {
        heading: "One Simple Subscription for Every British Sport Year-Round",
        paragraphs: [
          "With United Kingdom IPTV & British IPTV Subscription Plans starting from \xA340 for 6 months (\xA360 for 12 months / \xA3100 for 24 months), British sports fans cover football, rugby, cricket, Formula 1, darts, snooker, tennis, golf, and boxing under one reliable service backed by 24/7 UK WhatsApp support."
        ]
      }
    ],
    keyTakeaways: [
      "Covers Six Nations Rugby, Gallagher Premiership, URC, and Investec Champions Cup in one UK & Ireland EPG.",
      "Includes Sky Sports Cricket UHD, TNT Sports, Willow Cricket, and Fox Cricket for year-round England tours.",
      "Stream seamlessly at home or abroad on up to 4 simultaneous devices with 20% off extra connections."
    ],
    faqs: [
      {
        question: "Can I watch both UK and Irish rugby channels (BBC, ITV, RT\xC9, Virgin Media)?",
        answer: "Yes \u2014 our UK and Ireland IPTV channel bouquets include BBC One, ITV1, S4C, TNT Sports, Premier Sports, RT\xC92, and Virgin Media One."
      },
      {
        question: "Is Sky Sports Cricket included for England overseas Test tours?",
        answer: "Yes \u2014 Sky Sports Cricket HD/UHD, TNT Sports Cricket, and international cricket channels are included in every Royal British IPTV UK plan."
      },
      {
        question: "Can British expats abroad watch Six Nations and England cricket on this service?",
        answer: "Yes \u2014 our global high-speed servers work reliably in the UK, Spain, Ireland, Europe, UAE, USA, and worldwide on Firestick, Smart TVs, and mobile apps."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-sports-pl-injury-womens-fa-cup-dec-2026",
    slug: "premier-league-injury-watch-womens-fa-cup-third-round-uk-tv-guide",
    title: "Premier League Injury Watch & Women\u2019s FA Cup Third Round: UK Weekend Football TV Guide",
    subtitle: "Fulham juggle the division\u2019s joint-worst injury list before meeting Brentford, Arteta and Amorim hunt winter momentum, and Mancunian Unity host WSL 2 leaders Newcastle United.",
    category: "Premier League",
    excerpt: "From West London derby fitness headaches and title-race pressure on Arsenal and Manchester United to giant-killing drama in the Women\u2019s FA Cup Third Round Proper, here is every UK matchday storyline and 4K broadcast channel.",
    metaDescription: "UK weekend football guide: Premier League injury watch (Fulham v Brentford, Arsenal, Man Utd) and Women\u2019s FA Cup Third Round Proper live 4K streaming channels.",
    targetKeyword: "Premier League weekend UK sports news 4K guide",
    secondaryKeywords: [
      "Fulham vs Brentford Premier League injuries",
      "Womens FA Cup Third Round Proper TV UK",
      "Arsenal Mikel Arteta Man Utd Ruben Amorim",
      "watch UK live football 4K 60fps"
    ],
    tags: ["UK Sports News", "Premier League", "Womens FA Cup", "Arsenal", "Man Utd"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-12T08:30:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/images/hero_premier_league_1792306503169.jpg",
    imageAlt: "Premier League floodlit stadium pitch ready for a packed UK winter weekend matchday",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Premier League Winter Fitness Crisis & Consistency Chase",
        paragraphs: [
          "December squad depth is already deciding points across England\u2019s top flight. Fulham head into their West London meeting with Brentford nursing the joint-highest injury toll in the Premier League, forcing tactical reshuffles right as the festive fixture congestion ramps up.",
          "At the sharp end of the table, Mikel Arteta is demanding ruthless consistency from Arsenal to protect their momentum, while Ruben Amorim\u2019s Manchester United face another stern test of squad resilience under the winter floodlights."
        ],
        bullets: [
          "Sky Sports Premier League UHD and TNT Sports Ultimate 4K carry the headline UK weekend fixtures",
          "Saturday 3:00 PM kick-offs available in crisp 50/60fps across international English-commentary feeds",
          "Full 7-day EPG and Catch-Up so you can review post-match analysis and Match of the Day highlights"
        ]
      },
      {
        heading: "Women\u2019s FA Cup Third Round Proper: Cup Magic Across England",
        paragraphs: [
          "Away from Premier League drama, the Women\u2019s FA Cup Third Round Proper takes centre stage this weekend. Fifth-tier underdogs Mancunian Unity welcome WSL 2 leaders Newcastle United in one of the tie-of-the-round storylines, while Nottingham Forest host Sunderland in an all-second-tier showdown.",
          "British football fans using Royal British IPTV UK can switch seamlessly between BBC Sport, Sky Sports, TNT Sports, and dedicated cup match channels from a single remote."
        ],
        bullets: [
          "Dedicated UK & European sports bouquets with instant sub-second channel zapping",
          "Stream on up to 4 household devices simultaneously (20% off every extra device added)",
          "Try live matchday streams risk-free with our 6-hour free UK test pass via WhatsApp"
        ]
      }
    ],
    keyTakeaways: [
      "Fulham\u2019s injury list shapes a pivotal West London clash against Brentford this weekend.",
      "Arsenal and Manchester United headline winter consistency talking points across UK sports media.",
      "Women\u2019s FA Cup Third Round Proper spotlights Mancunian Unity v Newcastle United and Forest v Sunderland."
    ],
    faqs: [
      {
        question: "Can I watch both Premier League and Women\u2019s FA Cup coverage on one plan?",
        answer: "Yes \u2014 every Royal British IPTV UK subscription includes Sky Sports, TNT Sports, BBC Sport, ITV, and 2,484 global sports channels on one unified TV guide."
      },
      {
        question: "How do I add a second TV or Firestick for simultaneous weekend matches?",
        answer: "You can select up to 4 devices directly on our Pricing page and automatically receive 20% off every additional device added."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-sports-news-rugby-mancity-cricket-dec-2026",
    slug: "uk-sports-headlines-rugby-concussion-ruling-man-city-audit-probe-england-cricket",
    title: "UK Sports News Round-Up: London Rugby Concussion Ruling, Man City Audit Probe & England Cricket Reset",
    subtitle: "A landmark High Court decision in rugby, fresh UK financial regulator scrutiny around Manchester City, and Joe Root scrapping England cricket curfews dominate British headlines.",
    category: "UK Trending",
    excerpt: "From a major London court ruling dismissing rugby concussion claims and regulators probing Manchester City\u2019s audits to Joe Root\u2019s England cricket reset and Rocky Flintoff\u2019s maiden century \u2014 catch up on today\u2019s top UK sports stories.",
    metaDescription: "Today\u2019s top UK sports news: London court throws out rugby concussion lawsuits, Man City audit probe, Coventry City dossier, Joe Root England cricket curfew reset, and 24/7 UK sports channels.",
    targetKeyword: "UK sports news today rugby Man City cricket",
    secondaryKeywords: [
      "London court rugby concussion lawsuit ruling",
      "Manchester City UK audit regulator probe",
      "Joe Root England cricket curfews Rocky Flintoff",
      "Sky Sports News live stream UK IPTV"
    ],
    tags: ["UK Trending", "UK Sports News", "Rugby", "Cricket", "Football Governance"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T19:45:00.000Z",
    readingTimeMinutes: 6,
    imageUrl: "/assets/images/friends_sports_viewing_1792306503581.jpg",
    imageAlt: "British sports fans watching breaking UK sports news and live match coverage on a 4K living room TV",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "London High Court Dismisses Rugby Concussion Group Claims",
        paragraphs: [
          "British rugby has been gripped by a landmark London High Court ruling that threw out concussion lawsuits brought by more than 500 former rugby union and rugby league players against World Rugby and four British governing bodies after repeated failures to disclose medical records.",
          "Debate across UK sports broadcast panels\u2014including Sky Sports News, BBC Radio 5 Live, and TNT Sports Rugby\u2014continues to examine player welfare standards, head-injury protocols, and the long-term future of British rugby governance."
        ]
      },
      {
        heading: "Football Governance & Club Headlines: Man City Probe, Coventry & Norwich",
        paragraphs: [
          "In English football news, UK financial reporting regulators have opened a fresh probe examining audits linked to Manchester City\u2019s accounts, while Championship club Coventry City are preparing a dossier over a match delay involving Manchester United.",
          "Elsewhere across the English Football League, warm messages of support have poured in from across British football for Norwich City manager Philippe Clement after he revealed a pancreatic cancer diagnosis and returned home to Belgium for treatment."
        ]
      },
      {
        heading: "England Cricket: Curfews Scrapped & Rocky Flintoff\u2019s Milestone Century",
        paragraphs: [
          "On the cricket front, Joe Root has sparked lively discussion across British sports media by scrapping formal England team curfews and challenging players to \u201Cbe adults\u201D on tour. Meanwhile, young batter Rocky Flintoff\u2014son of England legend Andrew Flintoff\u2014captured headlines after hitting his first career century, and West Indies great Courtney Walsh was appointed Zimbabwe men\u2019s head coach."
        ],
        bullets: [
          "Follow breaking UK sports news 24/7 on Sky Sports News HD, BBC News, and TNT Sports channels",
          "Watch live Gallagher Premiership Rugby, Champions Cup, and England Cricket on Sky Sports & TNT Sports",
          "All 617 UK live channels included alongside 30,235 global channels in Full HD & 4K"
        ]
      }
    ],
    keyTakeaways: [
      "A London court dismissed concussion lawsuits from 500+ former rugby players over medical disclosure failures.",
      "UK financial regulators opened an audit probe linked to Manchester City while football rallied behind Philippe Clement.",
      "Joe Root ended formal England cricket curfews as Rocky Flintoff celebrated his maiden career century."
    ],
    faqs: [
      {
        question: "Is Sky Sports News included for 24/7 UK breaking sports updates?",
        answer: "Yes \u2014 Sky Sports News, BBC Sport streams, Sky Sports Cricket, Sky Sports Action, and TNT Sports are all included in our UK live channel lineup."
      },
      {
        question: "Can I watch UK sports news and live matches on my phone while commuting?",
        answer: "Absolutely. Royal British IPTV UK works on iOS, Android, Firestick, Apple TV, Samsung/LG Smart TVs, and laptops."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-google-year-in-search-2026-streaming",
    slug: "google-uk-year-in-search-world-cup-jude-bellingham-celebrity-traitors-tv-guide",
    title: "Google\u2019s UK Year in Search: World Cup Fever, Jude Bellingham & Celebrity Traitors Dominate Britain\u2019s Screens",
    subtitle: "From football\u2019s biggest global searches to BBC\u2019s hit reality phenomenon and winter boxsets \u2014 see what the United Kingdom searched most and how to stream it all in 4K.",
    category: "UK Entertainment",
    excerpt: "Google\u2019s UK Year in Search reveals Britain\u2019s top cultural obsessions: FIFA World Cup topped overall searches, Jude Bellingham led UK athletes, and Celebrity Traitors pushed James Blunt to the top of trending music searches.",
    metaDescription: "Google UK Year in Search highlights: FIFA World Cup, Jude Bellingham, Celebrity Traitors & James Blunt\u2014plus how UK households watch live TV and 15,739 movies & series in 4K.",
    targetKeyword: "Google UK Year in Search 2026 trending TV sports",
    secondaryKeywords: [
      "Jude Bellingham top searched UK athlete",
      "Celebrity Traitors UK BBC streaming",
      "FIFA World Cup UK search trends",
      "watch UK entertainment boxsets 4K IPTV"
    ],
    tags: ["UK Trending", "Google Trends UK", "Jude Bellingham", "Celebrity Traitors", "UK TV"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T15:10:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/images/family_movie_night_1792306504453.jpg",
    imageAlt: "British family enjoying trending UK entertainment shows and cinema in 4K on a living room OLED television",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Football Still Rules Britain\u2019s Search Charts",
        paragraphs: [
          "Google\u2019s annual UK Year in Search list confirms once again that live football sits at the heart of British screen culture. FIFA World Cup topped overall UK search queries, while England midfielder Jude Bellingham ranked as the United Kingdom\u2019s number-one trending athlete across the year.",
          "Whether supporters are tracking Bellingham in La Liga and UEFA Champions League nights or tuning in for England internationals and Premier League derbies, fans increasingly want every European and domestic football channel organised in one place."
        ],
        bullets: [
          "Stream England internationals, Premier League, La Liga, and UEFA Champions League in 4K 60fps",
          "Includes Sky Sports, TNT Sports, BBC One, ITV1, and international sports networks",
          "Zero extra pay-per-view fees for major boxing and global tournament nights"
        ]
      },
      {
        heading: "Celebrity Traitors & British Reality TV Take Over Primetime",
        paragraphs: [
          "In UK entertainment searches, BBC\u2019s blockbuster format Celebrity Traitors dominated water-cooler conversation\u2014even vaulting contestant James Blunt to the top of Britain\u2019s trending music artists chart.",
          "With Royal British IPTV UK, British households pair live BBC, ITV, Channel 4, Sky Atlantic, and 7-day UK Catch-Up with an on-demand library of 15,739 movies & series so nobody misses a twist or festive finale."
        ],
        bullets: [
          "617 UK live channels with full 7-day EPG and catch-up for primetime reality & drama",
          "15,739 movies & series on demand, updated weekly in Full HD and 4K UHD",
          "Instant WhatsApp ordering and 24/7 UK customer support for 3-minute Smart TV or Firestick setup"
        ]
      }
    ],
    keyTakeaways: [
      "FIFA World Cup topped Google\u2019s overall UK Year in Search while Jude Bellingham led trending UK athletes.",
      "Celebrity Traitors drove massive primetime buzz and sent James Blunt to #1 in UK trending music searches.",
      "One Royal British IPTV UK plan unifies UK terrestrial TV, 4K sports, and 15,739 on-demand movies & series."
    ],
    faqs: [
      {
        question: "Can I watch BBC, ITV, Channel 4, and Sky Entertainment catch-up shows?",
        answer: "Yes \u2014 our UK bouquet includes 617 British live channels with 7-day EPG and catch-up alongside 15,739 on-demand movies and series."
      },
      {
        question: "Can I test the channels before buying a 6, 12, or 24-month plan?",
        answer: "Yes! Message our UK team on WhatsApp (+44-7418-378240) to activate a free 6-hour 4K trial with no card required."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-trend-darts-ally-pally-2026",
    slug: "world-darts-championship-2026-ally-pally-luke-littler-4k-uk-guide",
    title: "PDC World Darts Championship 2026/27 at Ally Pally: Luke Littler\u2019s Treble Bid & UK 4K TV Guide",
    subtitle: "The tournament opens Friday 11 December in Alexandra Palace\u2019s bigger Great Hall \u2014 here is how UK fans watch every afternoon and evening session live in crisp 4K UHD.",
    category: "UK Trending",
    excerpt: "Alexandra Palace roars back to life this week as defending champion Luke Littler chases a historic treble of world titles against Luke Humphries and Michael van Gerwen on Sky Sports Darts.",
    metaDescription: "Watch the 2026/27 PDC World Darts Championship at Alexandra Palace live in 4K UK. Session schedule, Sky Sports Darts channels, and Firestick setup guide.",
    targetKeyword: "World Darts Championship 2026 live stream UK",
    secondaryKeywords: [
      "Ally Pally darts 2026 TV schedule",
      "Luke Littler World Darts Championship",
      "Sky Sports Darts 4K IPTV UK",
      "watch PDC darts Firestick"
    ],
    tags: ["UK Trending", "World Darts", "Ally Pally", "Luke Littler", "Sky Sports Darts"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-10T11:30:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/blog/uk-world-darts-ally-pally-2026.jpg",
    imageAlt: "Packed Alexandra Palace darts arena under championship spotlights in London",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/blog",
    sections: [
      {
        heading: "A Historic Move to Alexandra Palace\u2019s Great Hall",
        paragraphs: [
          "The 2026/27 PDC World Darts Championship launches on Friday, 11 December in London with its biggest atmosphere yet, stepping up into Alexandra Palace\u2019s larger Great Hall to meet soaring British demand.",
          "All eyes are on Luke Littler as he bids for an unprecedented treble of back-to-back world crowns, while Luke Humphries, Michael van Gerwen, and a packed field of UK and European contenders look to spoil the party before the New Year final."
        ],
        bullets: [
          "Live UK coverage across Sky Sports Darts, Sky Sports Main Event, and Sky Sports Ultra HDR",
          "Afternoon (12:30 PM GMT) and Evening (7:00 PM GMT) sessions throughout December",
          "7-day EPG & UK Catch-Up so you can replay nine-darters and late-night thrillers anytime"
        ]
      },
      {
        heading: "Best 4K Settings for Watching Darts on Smart TV & Firestick",
        paragraphs: [
          "Because darts broadcasts cut rapidly from the oche to razor-tight treble-20 board zooms, low-bitrate streams quickly blur the dart flights and wire beds. Selecting a 50fps UK FHD or 4K UHD Sky Sports Darts channel on TiviMate or IPTV Smarters keeps every treble bed sharp on 55-inch and 65-inch living room screens."
        ],
        bullets: [
          "Use 5GHz Wi-Fi or Ethernet on Firestick 4K Max and Samsung/LG Smart TVs",
          "Bookmark Sky Sports Darts & Sky Sports Main Event UHD in your Favourites list before Friday night",
          "Test the stream quality on your own television with our free 6-hour UK trial before opening night"
        ]
      }
    ],
    keyTakeaways: [
      "The 2026/27 PDC World Darts Championship starts Friday 11 December at Ally Pally\u2019s Great Hall.",
      "Sky Sports Darts and Sky Sports Main Event UHD carry every session live across the UK.",
      "True 50/60fps streaming preserves razor-sharp clarity on treble-20 close-ups and 170 checkouts."
    ],
    faqs: [
      {
        question: "Which UK channel shows the World Darts Championship 2026/27?",
        answer: "Every session is broadcast live on Sky Sports Darts and Sky Sports Main Event, both included in our 30,235-channel Royal British IPTV UK lineup."
      },
      {
        question: "Can I catch up on afternoon sessions after work?",
        answer: "Yes. Our UK Catch-Up and 7-day EPG guide make it simple to jump straight into missed afternoon matches when you get home."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-trend-festive-pl-boxing-day-2026",
    slug: "premier-league-festive-boxing-day-2026-tv-schedule-uk-guide",
    title: "Premier League Festive Fixtures & Boxing Day 2026: Man City vs Chelsea, Man Utd & Full UK TV Guide",
    subtitle: "Arsenal sit top heading into a blockbuster December slate featuring Man City v Chelsea, Crystal Palace v Man Utd, and a restored seven-match Boxing Day programme.",
    category: "Premier League",
    excerpt: "December is peak British football season. From this weekend\u2019s Sky Sports and TNT Sports clashes to the return of a packed seven-match Boxing Day 2026 fixture list, plan every kick-off in 4K 60fps.",
    metaDescription: "Complete December & Boxing Day 2026 Premier League UK TV guide: Man City v Chelsea, Crystal Palace v Man Utd, Arsenal title race, and 4K 60fps streaming tips.",
    targetKeyword: "Premier League Boxing Day 2026 TV schedule UK",
    secondaryKeywords: [
      "Man City vs Chelsea live stream UK",
      "Crystal Palace vs Man Utd TNT Sports",
      "Premier League festive fixtures 2026",
      "watch Boxing Day football 4K UK"
    ],
    tags: ["UK Trending", "Premier League", "Boxing Day", "Sky Sports", "TNT Sports"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-10T09:15:00.000Z",
    readingTimeMinutes: 6,
    imageUrl: "/assets/blog/uk-premier-league-boxing-day-2026.jpg",
    imageAlt: "Packed English Premier League stadium under winter floodlights in December",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/blog",
    sections: [
      {
        heading: "Headline Mid-December Clashes Across Sky Sports & TNT Sports",
        paragraphs: [
          "With Arsenal leading the Premier League table into mid-December, every dropped point over the next three weeks carries title-race weight. This weekend\u2019s television schedule alone spans both major UK broadcasters: Saturday night\u2019s showdown between Manchester City and Chelsea on Sky Sports, followed by Sunday\u2019s packed slate culminating in Crystal Palace vs Manchester United on TNT Sports.",
          "Rather than bouncing between multiple expensive monthly passes, British supporters using Royal British IPTV UK have Sky Sports Premier League UHD, TNT Sports Ultimate 4K, and dedicated English-commentary international backup channels side by side on one EPG."
        ],
        bullets: [
          "Man City vs Chelsea (Saturday evening on Sky Sports UHD & Main Event)",
          "Sunday Super Slate featuring Arsenal, Brighton & Crystal Palace vs Man Utd (TNT Sports)",
          "Full 7-match traditional Boxing Day 2026 programme restored, opening with Aston Villa vs Leeds"
        ]
      },
      {
        heading: "How to Stream Multiple Boxing Day Kick-Offs Without Buffering",
        paragraphs: [
          "Boxing Day afternoon sees the highest simultaneous UK football streaming traffic of the entire year. Pairing TiviMate\u2019s Multi-View feature on an Amazon Firestick 4K Max with our anti-freeze UK/EU server nodes lets you keep two or four simultaneous matches open on one Smart TV screen without frame drops."
        ]
      }
    ],
    keyTakeaways: [
      "Mid-December brings heavyweight fixtures split across Sky Sports and TNT Sports.",
      "Boxing Day 2026 restores a full seven-match Premier League slate on December 26.",
      "Using 60fps UK UHD feeds and Multi-View keeps every festive fixture under one subscription."
    ],
    faqs: [
      {
        question: "Are both Sky Sports and TNT Sports festive fixtures included?",
        answer: "Yes \u2014 every Royal British IPTV UK plan includes Sky Sports, TNT Sports, plus 2,484 global sports channels with full 7-day EPG."
      },
      {
        question: "Will streams hold up during peak Boxing Day traffic?",
        answer: "Our load-balanced UK and European anti-freeze infrastructure is specifically scaled for Saturday 3PM and Boxing Day matchday peaks."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-trend-tv-costs-firestick-4k-2026",
    slug: "uk-tv-streaming-costs-split-subscriptions-firestick-4k-guide-2026",
    title: "UK Streaming Costs in December 2026: Why Households Are Rethinking Split Sports Bundles",
    subtitle: "With live football, cinema, and entertainment split across Sky, TNT, Prime, and NOW, here is what British viewers are searching for when upgrading their Firestick & Smart TV setup.",
    category: "IPTV Guides",
    excerpt: "Google Trends across the UK shows record search interest around rising multi-provider TV bills, Saturday 3PM blackouts, and reliable 4K Firestick streaming setups. We break down the numbers and best practices.",
    metaDescription: "Compare rising UK TV subscription bundles in December 2026 and learn how to configure Firestick 4K Max, Samsung Tizen, and LG OLED for smooth, private 4K streaming.",
    targetKeyword: "UK TV streaming costs 2026 Firestick guide",
    secondaryKeywords: [
      "Sky Sports TNT Sports bundle cost UK",
      "Saturday 3pm blackout UK football",
      "best Firestick 4K streaming setup UK",
      "Smart TV 4K IPTV guide UK"
    ],
    tags: ["UK Trending", "Firestick 4K", "Smart TV", "UK Broadband", "Setup Guide"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-09T17:00:00.000Z",
    readingTimeMinutes: 6,
    imageUrl: "/assets/blog/uk-tv-streaming-firestick-4k-2026.jpg",
    imageAlt: "Modern British townhouse living room with 65-inch 4K OLED TV streaming live football",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/blog",
    sections: [
      {
        heading: "The Real Cost of Split UK Sports & Cinema Packages",
        paragraphs: [
          "Across Britain this winter, households trying to watch Premier League football, Champions League nights, PDC World Darts, and new cinema releases find themselves paying for four separate subscriptions simultaneously\u2014often crossing \xA3110 to \xA3135 per month before broadband is even counted.",
          "That sharp cost-of-living squeeze\u2014paired with ongoing frustration over the traditional Saturday 3:00 PM football blackout\u2014explains why UK search interest in streamlined Smart TV and Firestick streaming setups has surged across England, Scotland, Wales, and Northern Ireland."
        ],
        bullets: [
          "Transparent all-in-one UK plans from \xA340 (6 months), \xA360 (12 months), or \xA3100 (24 months)",
          "Verified catalog of 30,235 live channels across 232 countries plus 15,739 movies & series",
          "Works seamlessly across Firestick 4K Max, Samsung Tizen, LG webOS, Apple TV, and mobile"
        ]
      },
      {
        heading: "Smart Privacy, Stability & Hardware Checklist for UK Homes",
        paragraphs: [
          "Whenever UK streaming traffic spikes on weekends, choosing reliable hardware and clean network configuration makes the difference between frustrating buffering and cinema-grade 4K clarity."
        ],
        bullets: [
          "Always test a provider with a no-card Free 6-Hour Trial on your own broadband first",
          "Use reputable players like TiviMate, IPTV Smarters Pro, or IBO Player Pro on official app stores",
          "Keep an optional UK/EU VPN handy if your broadband ISP throttles evening sports streams"
        ]
      }
    ],
    keyTakeaways: [
      "Split UK sports and entertainment bundles frequently exceed \xA31,200 per year per household.",
      "Testing stream stability on your own TV via a 6-hour free trial eliminates guesswork.",
      "5GHz Wi-Fi or Ethernet on Firestick 4K Max and modern Smart TVs delivers sub-second channel zapping."
    ],
    faqs: [
      {
        question: "Do I need a satellite dish or engineer visit?",
        answer: "No. Everything runs over your existing UK home broadband on your Smart TV, Firestick, Apple TV, Android box, or phone in under 3 minutes."
      },
      {
        question: "Which payment options are supported?",
        answer: "We support PayPal, UK Bank Transfer, and crypto payments (Bitcoin, USDT, and Ethereum) with 24/7 WhatsApp and Live Chat assistance."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-trend-christmas-winter-tv-boxing-2026",
    slug: "christmas-new-year-2026-uk-tv-movies-winter-boxing-streaming-guide",
    title: "Christmas & New Year 2026 UK TV, Cinema & Winter Boxing Guide: One Screen for the Whole Family",
    subtitle: "From festive BBC and ITV specials and 1,743 movie channels to winter heavyweight boxing talk and holiday sports marathons \u2014 your December living room playbook.",
    category: "UK Entertainment",
    excerpt: "Whether the family wants classic Christmas films in 4K or you are staying up for winter heavyweight boxing cards and festive football, here is how to organise favourites and catch-up across UK households.",
    metaDescription: "Christmas & New Year 2026 UK TV guide: BBC, ITV, Sky Cinema festive films, winter boxing cards, and 7-day UK catch-up on Smart TV and Firestick.",
    targetKeyword: "Christmas TV guide 2026 UK streaming",
    secondaryKeywords: [
      "UK festive movies 4K streaming",
      "winter heavyweight boxing UK TV",
      "BBC ITV Christmas specials catch up",
      "family Smart TV IPTV UK"
    ],
    tags: ["UK Trending", "Christmas TV", "Movies & Cinema", "Boxing", "UK Catch-Up"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-08T14:20:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/blog/uk-christmas-new-year-tv-2026.jpg",
    imageAlt: "Cozy British living room home cinema in December winter with 4K movie on screen",
    imageCredit: "Royal British IPTV UK Editorial Studio",
    imageSourceUrl: "https://royalbritishiptv.com/blog",
    sections: [
      {
        heading: "Festive British Television & 1,743 Dedicated Movie Channels",
        paragraphs: [
          "December television in Britain is a national ritual: BBC One and ITV Christmas specials, Sky Cinema festive marathons, and cosy winter drama boxsets. With 617 dedicated UK live broadcasts, 1,743 movie channels, and 15,739 on-demand movies & series, every member of the household finds something to watch without arguing over remotes."
        ],
        bullets: [
          "Full BBC, ITV, Channel 4, Channel 5, Sky Atlantic, and Sky Cinema UK bouquets in Full HD & 4K",
          "1,160 dedicated Kids & Family channels to keep younger viewers entertained over school holidays",
          "Add up to 4 devices on one plan with 20% OFF every extra device inclusion for the whole house"
        ]
      },
      {
        heading: "Winter Boxing Debate & Late-Night Combat Sports",
        paragraphs: [
          "Winter fight cards and heavyweight title talk dominate UK sports podcasts every December. Having Sky Sports Box Office, TNT Sports Box Office, and international combat sports channels pre-loaded in your EPG means you are always ready for ring-walk time without last-minute PPV surcharges."
        ]
      }
    ],
    keyTakeaways: [
      "Organise Kids, Cinema, UK Entertainment, and Sports into Favourites folders before Christmas week.",
      "7-day UK Catch-Up lets you replay holiday specials whenever guests have gone home.",
      "24/7 Live Chat and WhatsApp support stay open throughout the festive holidays for quick setup help."
    ],
    faqs: [
      {
        question: "Is customer support open over Christmas and Boxing Day?",
        answer: "Yes \u2014 our UK support team stays active 24/7 via WhatsApp (+44-7418-378240) and Live Chat throughout December and New Year."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-pl-4k-2026",
    slug: "watch-premier-league-2026-4k-60fps-streaming-guide",
    title: "How to Watch Every Premier League 2026 Fixture in 4K 60fps \u2014 Including 3:00 PM Kick-Offs",
    subtitle: "A complete UK supporter guide to crystal-clear Ultra HD football streams on Firestick, Smart TV, and mobile with zero matchday buffering.",
    category: "Premier League",
    excerpt: "From Old Trafford and Anfield to the Emirates, discover how British football fans stream every Premier League matchday in true 4K 60fps without paying \xA3100+ a month across multiple cable subscriptions.",
    metaDescription: "Watch every Premier League 2026 match in 4K 60fps including 3pm fixtures on Firestick, Samsung Smart TV, and mobile with Royal British IPTV UK.",
    targetKeyword: "Premier League 4K IPTV UK",
    secondaryKeywords: [
      "watch 3pm Premier League UK",
      "Sky Sports 4K streaming",
      "Firestick football IPTV",
      "anti-freeze sports streams"
    ],
    tags: ["Premier League", "4K 60fps", "Sky Sports", "TNT Sports", "Firestick"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-06T10:00:00.000Z",
    readingTimeMinutes: 6,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Free_kick_to_Peterborough_at_Old_Trafford_football_stadium_-_geograph.org.uk_-_2433402.jpg/1280px-Free_kick_to_Peterborough_at_Old_Trafford_football_stadium_-_geograph.org.uk_-_2433402.jpg",
    imageAlt: "Live football match action at Old Trafford stadium in Manchester",
    imageCredit: "Richard Humphrey \xB7 Wikimedia Commons (CC BY-SA 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Free_kick_to_Peterborough_at_Old_Trafford_football_stadium_-_geograph.org.uk_-_2433402.jpg",
    sections: [
      {
        heading: "Why Traditional UK Football Subscriptions Cost Over \xA31,200 Per Year",
        paragraphs: [
          "Following your Premier League club legally across a full 38-match campaign in the United Kingdom now requires juggling multiple broadcast packages. Between Sky Sports, TNT Sports, and Amazon Prime matchweeks, households routinely pay \xA385 to \xA3120 every month\u2014and still miss Saturday 3:00 PM fixtures.",
          "Modern 4K sports IPTV consolidates UK broadcast channels alongside international English-commentary feeds such as NBC Peacock, Optus Sport, and Astro SuperSport into a single high-bitrate directory."
        ],
        bullets: [
          "Every Premier League fixture covered, including Saturday 3:00 PM kick-offs",
          "Dedicated 50fps and 60fps sports channels built for fast-moving football action",
          "Full 7-day EPG TV Guide so you can see kick-off times and pre-match build-up instantly"
        ]
      },
      {
        heading: "Best Hardware & Player Apps for Smooth 60fps Matchday Playback",
        paragraphs: [
          "Not all streaming setups handle high-bitrate 4K HEVC sports streams equally. For the sharpest picture and lowest stream delay, pair an Amazon Fire TV Stick 4K Max, Nvidia Shield, or modern Samsung/LG Smart TV with TiviMate or IPTV Smarters Pro.",
          "Always connect via 5GHz Wi-Fi or an inexpensive Ethernet adapter during major derbies like Manchester United vs Liverpool or Arsenal vs Tottenham to eliminate local Wi-Fi interference."
        ],
        bullets: [
          "TiviMate IPTV Player: Best on Firestick & Android TV with split-screen Multi-View for simultaneous kick-offs",
          "IBO Player Pro: Fastest channel zapping on Samsung Tizen and LG webOS Smart TVs",
          "Hardware Decoding enabled in player settings prevents frame drops during rapid camera pans"
        ]
      },
      {
        heading: "Preventing Saturday Afternoon ISP Throttling",
        paragraphs: [
          "During peak Premier League weekends between 2:45 PM and 5:00 PM GMT, certain UK broadband providers dynamically shape video streaming traffic. While Royal British IPTV UK routes through dedicated anti-freeze UK and European edge nodes, keeping a lightweight VPN ready guarantees consistent speeds on every ISP."
        ]
      }
    ],
    keyTakeaways: [
      "True 50/60fps feeds are essential for smooth ball motion in Premier League football.",
      "Combining UK Sky/TNT channels with international English feeds ensures 100% fixture coverage.",
      "Using 5GHz Wi-Fi or Ethernet plus Xtream Codes login cuts channel-switching delay under 1 second.",
      "Always test a 6-hour free pass on your own TV before choosing a 6M, 12M, or Lifetime plan."
    ],
    faqs: [
      {
        question: "Can I watch two Premier League games at the same time?",
        answer: "Yes. With TiviMate Multi-View on Firestick or Android TV and multi-connection plans, you can watch up to four live matches side-by-side on one screen."
      },
      {
        question: "What internet speed do I need for 4K Premier League streams?",
        answer: "We recommend at least 25 Mbps stable download speed for smooth 4K UHD playback, and 15 Mbps for Full HD 1080p 60fps feeds."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-f1-silverstone-2026",
    slug: "formula-1-british-grand-prix-silverstone-4k-streaming-guide",
    title: "British Grand Prix at Silverstone 2026: Complete 4K Broadcast & Onboard Camera Guide",
    subtitle: "Experience every qualifying lap, pit strategy call, and high-speed sweep through Maggotts and Becketts in Ultra HD HDR.",
    category: "Formula 1",
    excerpt: "Silverstone delivers some of the fastest corners in motorsport. Learn how UK Formula 1 fans watch Practice, Qualifying, Sprint, and Race Day live in 4K with Sky Sports F1 and F1 TV Pit Lane feeds.",
    metaDescription: "Stream the 2026 Formula 1 British Grand Prix at Silverstone in 4K UHD with Sky Sports F1, onboard driver cams, and zero buffering.",
    targetKeyword: "Watch Formula 1 4K UK",
    secondaryKeywords: [
      "Silverstone British Grand Prix live stream",
      "Sky Sports F1 4K IPTV",
      "F1 onboard cameras live",
      "motorsport IPTV UK"
    ],
    tags: ["Formula 1", "Silverstone", "Sky Sports F1", "4K HDR", "Motorsport"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-05T14:30:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Lewis_Hamilton_2013_Britain_Race.jpg/1280px-Lewis_Hamilton_2013_Britain_Race.jpg",
    imageAlt: "Lewis Hamilton racing at Silverstone during the British Grand Prix",
    imageCredit: "Tim Carey \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Lewis_Hamilton_2013_Britain_Race.jpg",
    sections: [
      {
        heading: "Full Weekend Coverage: FP1 to Chequered Flag",
        paragraphs: [
          "The British Grand Prix at Silverstone is a four-day festival of motorsport that demands uninterrupted high-frame-rate coverage. From Friday Free Practice telemetry breakdowns to Saturday Qualifying drama and Sunday Lights Out, every tenth of a second matters.",
          "With dedicated Sky Sports F1 UHD feeds plus international motorsport backup channels, fans get Martin Brundle grid walks, live timing towers, and post-race paddock interviews without missing a lap."
        ],
        bullets: [
          "Sky Sports F1 UHD (4K) primary broadcast with 5.1 surround sound",
          "Dedicated Pit Lane & Driver Tracker supplementary channels on race weekends",
          "Full replay & catch-up support for early morning Asia-Pacific Grand Prix races"
        ]
      },
      {
        heading: "Why 60fps Frame Rates Transform Formula 1 Viewing",
        paragraphs: [
          "At 200 mph through Copse Corner, standard 25fps compressed streams blur trackside kerbs and car liveries. True 50fps/60fps high-bitrate streams preserve razor-sharp motion clarity, letting you read tyre compounds and front-wing flexing in real time."
        ]
      }
    ],
    keyTakeaways: [
      "Sky Sports F1 4K UHD delivers the sharpest Silverstone weekend coverage for UK fans.",
      "Catch-up VOD lets you watch Australian, Japanese, and Las Vegas races on your own schedule.",
      "Dual-screen setups allow keeping live timing or driver onboard cameras alongside the main feed."
    ],
    faqs: [
      {
        question: "Are F2, F3, and Porsche Supercup support races included?",
        answer: "Yes, Sky Sports F1 broadcasts all official Formula 2 and Formula 3 sprint and feature races live across Grand Prix weekends."
      },
      {
        question: "Does the service work while travelling outside the UK?",
        answer: "Yes. Royal British IPTV UK works globally on phones, tablets, laptops, and travel Firesticks with no UK geo-locks."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-ucl-nights-2026",
    slug: "uefa-champions-league-knockout-nights-4k-uk-guide",
    title: "Champions League Knockout Nights in Ultra HD: Watch Every European Tie Live",
    subtitle: "How British supporters follow Arsenal, Liverpool, Man City, Aston Villa & Europe\u2019s elite across Tuesday and Wednesday 8:00 PM fixtures.",
    category: "Champions League",
    excerpt: "With the expanded UEFA Champions League format delivering heavyweight clashes every matchweek, discover how to stream every English and European tie simultaneously in crisp 4K UHD.",
    metaDescription: "Stream UEFA Champions League 2026 matches live in 4K UHD across TNT Sports and European feeds with zero buffering.",
    targetKeyword: "Champions League IPTV 4K UK",
    secondaryKeywords: [
      "TNT Sports 4K streaming",
      "watch UEFA Champions League UK",
      "European football live streams"
    ],
    tags: ["Champions League", "TNT Sports", "UEFA", "Football", "4K UHD"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-04T18:15:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/2019-05-17_Fu%C3%9Fball%2C_Frauen%2C_UEFA_Women%27s_Champions_League%2C_Olympique_Lyonnais_-_FC_Barcelona_StP_0912_LR10_by_Stepro.jpg/1280px-2019-05-17_Fu%C3%9Fball%2C_Frauen%2C_UEFA_Women%27s_Champions_League%2C_Olympique_Lyonnais_-_FC_Barcelona_StP_0912_LR10_by_Stepro.jpg",
    imageAlt: "Floodlit UEFA Champions League match action inside a packed stadium",
    imageCredit: "Steffen Pr\xF6\xDFdorf \xB7 Wikimedia Commons (CC BY-SA 4.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:2019-05-17_Fu%C3%9Fball,_Frauen,_UEFA_Women%27s_Champions_League,_Olympique_Lyonnais_-_FC_Barcelona_StP_0912_LR10_by_Stepro.jpg",
    sections: [
      {
        heading: "Every Kick-Off Under the Floodlights \u2014 All on One EPG",
        paragraphs: [
          "The revamped UEFA Champions League brings more simultaneous Tuesday and Wednesday blockbusters than ever before. Instead of switching between separate apps and paid add-ons, an organized IPTV sports bouquet puts TNT Sports 1\u20134, TNT Sports Ultimate 4K, and European Golazo/Goals Show feeds right next to each other."
        ],
        bullets: [
          "TNT Sports Ultimate 4K HDR for headline British club fixtures",
          "Simultaneous individual match feeds for every 5:45 PM and 8:00 PM kick-off",
          "Europa League and Europa Conference League Thursday nights included"
        ]
      },
      {
        heading: "Zero-Lag Tips for High-Traffic European Nights",
        paragraphs: [
          "Quarter-final and semi-final nights generate peak European internet traffic. Setting your IPTV app buffer size to Small/Normal and selecting primary UK HEVC streams gives you near-satellite latency so neighbours never spoil a late winner before you see it."
        ]
      }
    ],
    keyTakeaways: [
      "TNT Sports Ultimate 4K and all Red Button match feeds are included without add-on fees.",
      "Multi-view lets you track simultaneous final-matchday group permutations live.",
      "Low-latency UK servers keep you in sync with live commentary and match threads."
    ],
    faqs: [
      {
        question: "Are Champions League and Europa League both included?",
        answer: "Yes, all UEFA club competitions including Champions League, Europa League, and Conference League are included in every plan."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-uk-boxing-ufc-ppv-2026",
    slug: "british-boxing-ufc-ppv-fight-nights-live-4k-guide",
    title: "British Heavyweight Boxing & UFC Fight Nights 2026: Stream Every PPV Card Live",
    subtitle: "From Wembley Stadium title bouts to Las Vegas UFC main events \u2014 watch every undercard, ring walk, and championship round in 4K.",
    category: "Boxing & UFC",
    excerpt: "Tired of paying \xA324.99 every single Saturday for boxing and MMA pay-per-views? Here is how fight fans across Britain watch Sky Sports Box Office, DAZN PPV, TNT Sports Box Office, and UFC Main Cards in one place.",
    metaDescription: "Watch UK Boxing PPV, Sky Sports Box Office, DAZN Boxing, and UFC Fight Nights live in 4K Ultra HD without extra pay-per-view fees.",
    targetKeyword: "UK Boxing PPV IPTV",
    secondaryKeywords: [
      "watch UFC live UK 4K",
      "Sky Sports Box Office stream",
      "DAZN PPV boxing UK",
      "MMA fight night IPTV"
    ],
    tags: ["Boxing", "UFC", "PPV", "Sky Box Office", "DAZN"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-03T16:45:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/KSI_vs_Fury_during_their_boxing_match.jpg/1280px-KSI_vs_Fury_during_their_boxing_match.jpg",
    imageAlt: "Live British arena boxing fight night under bright ring spotlights",
    imageCredit: "GhaziTwaissi \xB7 Wikimedia Commons (CC BY-SA 4.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:KSI_vs_Fury_during_their_boxing_match.jpg",
    sections: [
      {
        heading: "All Major Fight Promotions Under One Subscription",
        paragraphs: [
          "British boxing has never been bigger, with Riyadh Season mega-cards, Matchroom London fight nights, Queensberry heavyweight clashes, and UFC numbered events packed across the calendar. Purchasing every PPV separately easily adds \xA3300+ per year on top of regular subscriptions.",
          "Our dedicated PPV & Live Events category automatically refreshes before every Saturday fight card with multiple redundant 4K and FHD backup feeds so the screen never freezes during the championship rounds."
        ],
        bullets: [
          "Sky Sports Box Office & TNT Sports Box Office live event channels",
          "DAZN Boxing & global PPV feeds with English ring-side commentary",
          "UFC Early Prelims, Prelims, and Main Card live in 60fps"
        ]
      }
    ],
    keyTakeaways: [
      "Zero extra PPV charges \u2014 major boxing and UFC main events are included in every plan.",
      "Dedicated PPV Events category updates hours before ring walks with backup feeds.",
      "Works seamlessly on living room Smart TVs, Firesticks, and mobile phones."
    ],
    faqs: [
      {
        question: "Where do I find PPV boxing events inside my IPTV app?",
        answer: 'Simply open the "UK | PPV & Live Events" or "Sports Events" category in IPTV Smarters or TiviMate; active fight cards appear automatically on event day.'
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-six-nations-rugby-twickenham",
    slug: "six-nations-rugby-twickenham-uk-live-streaming-guide",
    title: "Six Nations Rugby at Twickenham: Full Broadcast Guide & 4K Smart TV Setup",
    subtitle: "Follow England, Ireland, Scotland, Wales, France & Italy across every Calcutta Cup and Super Saturday thriller.",
    category: "Rugby",
    excerpt: "Nothing matches the roar of 82,000 fans at Twickenham Stadium. Explore how to watch every Six Nations, Premiership Rugby, and Champions Cup clash in Ultra HD with crisp stadium audio.",
    metaDescription: "Watch Six Nations Rugby, Premiership Rugby, and European Champions Cup live in 4K UHD on Smart TV and Firestick.",
    targetKeyword: "Six Nations Rugby 4K stream UK",
    secondaryKeywords: [
      "watch Premiership Rugby IPTV",
      "Twickenham rugby live channels",
      "UK rugby streaming guide"
    ],
    tags: ["Six Nations", "Rugby", "Twickenham", "Premiership Rugby", "4K TV"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-02T12:00:00.000Z",
    readingTimeMinutes: 4,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Twickehnam_Pitch.jpg/1280px-Twickehnam_Pitch.jpg",
    imageAlt: "Twickenham Stadium rugby pitch in London ready for matchday",
    imageCredit: "Pete Baugh \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Twickehnam_Pitch.jpg",
    sections: [
      {
        heading: "From Six Nations to Gallagher Premiership & URC",
        paragraphs: [
          "While Six Nations fixtures air across terrestrial UK channels, full domestic and southern-hemisphere rugby\u2014including Gallagher Premiership Rugby, Investec Champions Cup, United Rugby Championship, and The Rugby Championship\u2014is spread across TNT Sports, Premier Sports, and Sky Sports.",
          "Bringing all UK, Irish, French, and New Zealand sports channels into one clean EPG lets rugby supporters jump straight from a Twickenham international to Super Rugby Pacific without missing a kick."
        ]
      }
    ],
    keyTakeaways: [
      "Covers Six Nations, Premiership Rugby, Champions Cup, URC, and Southern Hemisphere tests.",
      "Includes UK BBC, ITV, TNT Sports, Premier Sports, and international rugby feeds.",
      "High-definition 50fps streams keep every scrum, lineout, and try replay razor sharp."
    ],
    faqs: [
      {
        question: "Can I watch Super Rugby and Autumn Internationals too?",
        answer: "Yes, Sky Sports Action, TNT Sports, and international NZ/AU sports networks are all included."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-cricket-lords-wimbledon-summer",
    slug: "england-test-cricket-lords-and-wimbledon-4k-streaming-guide",
    title: "Summer of British Sport: Streaming England Test Cricket at Lord\u2019s & Wimbledon in 4K HDR",
    subtitle: "Ball-by-ball Test cricket, The Hundred, IPL, and Centre Court tennis \u2014 all in crystal-clear Ultra HD on every screen.",
    category: "Cricket & Tennis",
    excerpt: "British summers are defined by five-day Test matches at Lord\u2019s and fortnight-long Wimbledon drama. Learn how to watch every over and every set in 4K with Sky Sports Cricket and global sports feeds.",
    metaDescription: "Watch England Test Cricket at Lords, Sky Sports Cricket, IPL, and Wimbledon tennis live in 4K Ultra HD across all devices.",
    targetKeyword: "Sky Sports Cricket 4K IPTV",
    secondaryKeywords: [
      "watch England Test Cricket live",
      "Wimbledon 4K HDR streaming",
      "cricket IPTV UK Pakistan India"
    ],
    tags: ["Cricket", "Lords", "Sky Sports Cricket", "Wimbledon", "Tennis"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-01T09:30:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Lords_Test_Match%2C_England_v_NZ_Score_Board.jpg/1280px-Lords_Test_Match%2C_England_v_NZ_Score_Board.jpg",
    imageAlt: "England Test Match cricket at Lords Cricket Ground in London",
    imageCredit: "Francium12 \xB7 Wikimedia Commons (CC BY-SA 3.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Lords_Test_Match,_England_v_NZ_Score_Board.jpg",
    sections: [
      {
        heading: "Every Format of Cricket: Tests, ODIs, T20 World Cups & Franchise Leagues",
        paragraphs: [
          "Whether you follow England\u2019s Bazball Test summers at Lord\u2019s, Edgbaston, and The Oval or global franchise tournaments like the IPL, PSL, BBL, and The Hundred, having Sky Sports Cricket alongside PTV Sports, Ten Sports, Willow Cricket, and Star Sports in one playlist means you never miss a single delivery."
        ],
        bullets: [
          "Sky Sports Cricket UHD & Main Event for all England home Tests and Ashes series",
          "Global cricket bouquet including Willow HD, Star Sports, PTV Sports, and SuperSport Cricket",
          "Wimbledon BBC UHD plus Eurosport & Sky Sports Tennis for Grand Slams and ATP/WTA Tours"
        ]
      }
    ],
    keyTakeaways: [
      "Complete UK and international cricket coverage from Test matches to T20 franchise leagues.",
      "All four tennis Grand Slams covered across BBC, Eurosport, and Sky Sports Tennis.",
      "Mobile-friendly streaming lets you follow Test sessions from work or while travelling."
    ],
    faqs: [
      {
        question: "Are Pakistani and Indian cricket channels included alongside UK Sky Sports Cricket?",
        answer: "Yes! Our global catalog includes UK Sky Sports Cricket plus Pakistan, India, Australia, and South Africa sports channels."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-saturday-3pm-blackout-firestick-uk",
    slug: "watch-saturday-3pm-premier-league-blackout-games-firestick-4k-max-uk",
    title: "How to Watch Saturday 3pm Premier League Blackout Games on Firestick 4K Max",
    subtitle: "Access international English-commentary 3pm kick-offs in smooth 50fps/60fps without lag on Amazon Fire TV.",
    category: "Premier League",
    excerpt: "UK broadcasters cannot air Saturday 3pm Premier League fixtures live due to the Article 48 blackout rule. Learn how UK fans tune into international English-commentary feeds on Firestick 4K Max with clean EPG schedules.",
    metaDescription: "Step-by-step guide to watching Saturday 3pm Premier League blackout matches on Firestick 4K Max in the UK with 50fps English commentary and zero buffering.",
    targetKeyword: "watch Saturday 3pm Premier League Firestick 4K UK",
    secondaryKeywords: [
      "Premier League 3pm blackout channels UK",
      "Firestick 4K Max 50fps football settings",
      "Peacock Optus Sport Supersport UK IPTV"
    ],
    tags: ["Premier League", "Saturday 3pm", "Firestick 4K Max", "UK Sports", "Low-KD Guide"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T15:30:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "/assets/images/hero_premier_league_1792306503169.jpg",
    imageAlt: "Premier League Saturday 3pm football match broadcast in 4K UHD on Firestick",
    imageCredit: "Royal British IPTV UK Editorial Photography",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Why Saturday 3pm Matches Require International English Feeds",
        paragraphs: [
          "Under the longstanding UK Saturday afternoon television blackout (2:45pm to 5:15pm), Sky Sports and TNT Sports cannot televise traditional 3pm Premier League fixtures domestically\u2014even when four or five crucial matches kick off simultaneously.",
          "International rights holders such as USA Network, Peacock, Optus Sport, Hub Premier, Astro SuperSport, and SuperSport Premier League broadcast every single 3pm match live with full English commentary and crisp 1080p/4K stadium feeds."
        ],
        bullets: [
          "Dedicated Premier League Hub category groups every 3pm fixture by club name 30 minutes before kick-off",
          "Backup English-commentary streams across US, Canadian, Australian, and South African sports bouquets",
          "Full 7-day Electronic Programme Guide (EPG) showing exact kick-off times in UK GMT/BST"
        ]
      },
      {
        heading: "Best Firestick 4K Max Display & Player Settings for 3pm Kick-Offs",
        paragraphs: [
          "To eliminate motion judder when a goalkeeper launches a 60-yard pass, open Fire TV Settings > Display & Sounds > Display > Video Resolution and enable Match Original Frame Rate. Pair this with TiviMate or IPTV Smarters Pro hardware decoding enabled.",
          "Connecting via a 5GHz Wi-Fi band or an inexpensive USB Ethernet adapter keeps your matchday bitrate steady even on busy Saturday afternoons across BT, Sky, or Virgin Media broadband."
        ]
      }
    ],
    keyTakeaways: [
      "Every Saturday 3pm Premier League fixture is available via international English-commentary channels.",
      "Enabling Match Original Frame Rate on Firestick 4K Max prevents judder on 50fps/60fps football.",
      "Start a free 6-hour trial via WhatsApp (+44-7418-378240) to test 3pm kick-offs live before subscribing."
    ],
    faqs: [
      {
        question: "Do the Saturday 3pm feeds have English commentary?",
        answer: "Yes, international Premier League feeds from Peacock, Astro SuperSport, Hub Premier, and SuperSport carry official Premier League Productions English commentary."
      },
      {
        question: "Can I test a Saturday 3pm fixture before buying a plan?",
        answer: "Yes! Request a free 6-hour test pass on WhatsApp (+44-7418-378240) about 20 minutes before kick-off."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-tivimate-50fps-sky-sports-uhd-settings",
    slug: "best-tivimate-50fps-buffer-settings-sky-sports-uhd-uk-broadband",
    title: "Best TiviMate 50fps & Buffer Settings for Sky Sports UHD on UK Broadband",
    subtitle: "Fix micro-stutters, audio sync drift, and peak-time ISP throttling on BT, Sky, Virgin Media, and TalkTalk.",
    category: "IPTV Guides",
    excerpt: "Fine-tuning TiviMate on Android TV, Nvidia Shield, or Firestick takes less than two minutes and transforms how 50fps Sky Sports Main Event UHD and TNT Sports Ultimate look on 4K televisions.",
    metaDescription: "Copy our exact TiviMate buffer size, AFR frame-rate, and hardware decoder settings for smooth 50fps Sky Sports UHD streaming on UK broadband.",
    targetKeyword: "TiviMate 50fps Sky Sports UHD settings UK",
    secondaryKeywords: [
      "best TiviMate buffer size UK IPTV",
      "stop IPTV buffering BT Virgin Media",
      "TiviMate hardware decoder audio passthrough"
    ],
    tags: ["TiviMate", "Sky Sports UHD", "50fps", "Anti-Buffering", "UK Broadband"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T14:45:00.000Z",
    readingTimeMinutes: 6,
    imageUrl: "/assets/images/devices_streaming_setup_1792306504547.jpg",
    imageAlt: "Smart TV and streaming stick configured with TiviMate 50fps UHD settings",
    imageCredit: "Royal British IPTV UK Editorial Photography",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Optimal TiviMate Playback Configuration for UK 50Hz Sports",
        paragraphs: [
          "UK sports broadcasters transmit live football, rugby, and Formula 1 at 50 frames per second (50fps) rather than 60fps. If your streaming device stays locked at 60Hz, you will notice subtle pan-shot judder across the pitch.",
          "Inside TiviMate, go to Settings > Playback > Auto Frame Rate (AFR) and toggle ON both AFR and Switch Screen Resolution. Set Buffer Size to Small or None on fibre lines above 50 Mbps for fastest zapping, or Medium on busy household Wi-Fi."
        ],
        bullets: [
          "Video Decoder: Hardware (reduces CPU heat and dropped frames on 4K HEVC streams)",
          "Audio Decoder: Hardware with Audio Passthrough enabled for Dolby Digital 5.1 soundbars",
          "Output Format: MPEG-TS for live channels in Xtream Codes API settings for instant lock-on"
        ]
      },
      {
        heading: "Dealing with Peak Matchday UK ISP Throttling",
        paragraphs: [
          "During blockbuster Sunday 4:30pm Super Sunday matches, some UK broadband providers inspect traffic signatures or route connections through congested peering nodes. Switching DNS to Cloudflare (1.1.1.1) or using a UK-optimised WireGuard server resolves routing dips immediately.",
          "Royal British IPTV UK also maintains redundant UK & EU edge nodes so our WhatsApp engineers can switch your routing profile within minutes if needed."
        ]
      }
    ],
    keyTakeaways: [
      "Turn on Auto Frame Rate (AFR) in TiviMate to match native UK 50fps sports broadcasts.",
      "Use Hardware Video Decoding and Small/Medium buffer size for rapid channel switching.",
      "Message our London WhatsApp team (+44-7418-378240) anytime for a personalised TiviMate setup check."
    ],
    faqs: [
      {
        question: "Should I set TiviMate buffer size to Very Large for 4K football?",
        answer: "No\u2014Very Large delays channel switching and increases live score delay. Small or Medium works best on UK fibre broadband."
      },
      {
        question: "Is Xtream Codes better than M3U inside TiviMate?",
        answer: "Yes, Xtream Codes loads the 7-day EPG, live sports categories, and 15,739+ movies & series significantly faster than a single raw M3U file."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-efl-championship-sky-sports-plus-red-button",
    slug: "stream-efl-championship-sky-sports-plus-midweek-red-button-matches-hd",
    title: "How to Stream EFL Championship & Sky Sports+ Midweek Red Button Matches in HD",
    subtitle: "Follow every Tuesday and Wednesday night Championship, League One, and League Two fixture across Britain.",
    category: "Premier League",
    excerpt: "With over 1,000 EFL matches broadcast on Sky Sports+ every season, finding your Championship, League One, or League Two club on midweek nights has never been easier when every Red Button stream is indexed clearly.",
    metaDescription: "Watch every EFL Championship, League One, and League Two midweek Sky Sports+ Red Button match live in HD across Firestick, Smart TV, and mobile.",
    targetKeyword: "stream EFL Championship Sky Sports Plus red button UK",
    secondaryKeywords: [
      "watch League One League Two live UK",
      "Sky Sports Plus IPTV channels list",
      "EFL Carabao Cup live stream HD"
    ],
    tags: ["EFL Championship", "Sky Sports+", "League One", "League Two", "Carabao Cup"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T13:50:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/dc/Fans_at_Wembley_-_England_versus_Ghana.jpg",
    imageAlt: "Packed British football stadium for EFL Championship and play-off matchday",
    imageCredit: "philosophyfootball \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Fans_at_Wembley_-_England_versus_Ghana.jpg",
    sections: [
      {
        heading: "How Sky Sports+ Replaced Traditional Red Button Feeds",
        paragraphs: [
          "Sky Sports+ expanded EFL coverage dramatically\u2014airing all 72 Football League clubs on opening weekend, midweek rounds, bank holiday fixtures, and every single Carabao Cup tie from Round One right through to Wembley.",
          "Instead of hunting through clunky satellite menus, Royal British IPTV UK organises dedicated EFL Championship, League One, League Two, and Sky Sports+ numbered event channels with fixture titles updated ahead of every kick-off."
        ],
        bullets: [
          "Dedicated EFL Club & Sky Sports+ Live Event bouquet updated before every matchday",
          "Covers Championship promotion battles, League One derbies, League Two fixtures, and EFL Trophy",
          "Crystal-clear 1080p 50fps feeds compatible with Firestick, Samsung/LG TVs, and Apple TV"
        ]
      },
      {
        heading: "Never Miss Play-Off Semi-Finals or Midweek Promotion Deciders",
        paragraphs: [
          "Supporters of Leeds, Sheffield United, Sunderland, Middlesbrough, Coventry, Birmingham, Wrexham, and every Football League side can favourite the EFL Live Events folder in TiviMate or Smarters Pro to pull up their club in two remote clicks."
        ]
      }
    ],
    keyTakeaways: [
      "Every Sky Sports+ EFL Championship, League One, League Two, and Carabao Cup stream is included.",
      "Channel titles display the exact match pairing on matchdays so you never have to guess stream numbers.",
      "Ask on WhatsApp (+44-7418-378240) for a free 6-hour trial on Tuesday or Wednesday match nights."
    ],
    faqs: [
      {
        question: "Are League One and League Two midweek Sky Sports+ fixtures included?",
        answer: "Yes, all televised EFL Championship, League One, League Two, and Carabao Cup fixtures appear in our dedicated EFL / Sky Sports+ live event section."
      },
      {
        question: "Can I watch EFL matches on two TVs in the same house?",
        answer: "Yes! Add up to 4 devices to any subscription plan with 20% off every extra device automatically."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-formula-1-sprint-onboard-driver-cameras-4k",
    slug: "watch-formula-1-sprint-weekends-sky-f1-onboard-driver-cameras-4k-uk",
    title: "Watch Formula 1 Sprint Weekends & Sky F1 Onboard Driver Cameras in 4K UHD",
    subtitle: "Track Lewis Hamilton, Lando Norris, and George Russell from FP1 through Sprint Shootout and Grand Prix Sunday.",
    category: "Formula 1",
    excerpt: "Formula 1 Sprint weekends pack qualifying and wheel-to-wheel racing into every single day from Friday to Sunday. Discover how UK motorsport fans stream Sky Sports F1 UHD plus Pit Lane and driver onboard cams.",
    metaDescription: "Watch Formula 1 Sprint weekends, Sky Sports F1 4K UHD, and F1 TV onboard driver cameras live in the UK at 50fps on Smart TV and Firestick.",
    targetKeyword: "watch Formula 1 onboard driver cameras 4K UK",
    secondaryKeywords: [
      "Sky Sports F1 4K UHD live UK",
      "F1 Sprint weekend schedule streaming",
      "Formula 1 50fps IPTV Firestick"
    ],
    tags: ["Formula 1", "Sky Sports F1", "4K UHD", "Sprint Weekend", "Onboard Cams"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T12:40:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Lewis_Hamilton_2013_Britain_Race.jpg/1280px-Lewis_Hamilton_2013_Britain_Race.jpg",
    imageAlt: "Formula 1 race car speeding through corner during British Grand Prix",
    imageCredit: "Tim Carey \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Lewis_Hamilton_2013_Britain_Race.jpg",
    sections: [
      {
        heading: "Full Sky Sports F1 UHD Plus Multi-Angle Motorsport Coverage",
        paragraphs: [
          "Modern Formula 1 coverage is about far more than the main world feed. British motorsport fans love watching Ted\u2019s Notebook, Martin Brundle\u2019s grid walk, live pit-wall timing, and onboard helmet cameras through Eau Rouge, Maggotts & Becketts, and Monaco.",
          "Our UK & Motorsport bouquet delivers Sky Sports F1 HD/4K UHD alongside F1 Live alternate feeds, MotoGP on TNT Sports, IndyCar, and British Touring Car Championship (BTCC) coverage all in one place."
        ],
        bullets: [
          "Sky Sports F1 UHD (3840x2160) & Main Event UHD for every Grand Prix and Sprint race",
          "Full weekend schedule: FP1, Sprint Qualifying, Sprint Race, Grand Prix Qualifying, and Race Day",
          "50fps high-bitrate video keeps 200mph kerbs, DRS zones, and timing towers razor sharp"
        ]
      },
      {
        heading: "Pairing Main Race Feed with Multi-Device Onboard Viewing",
        paragraphs: [
          "With our multi-device discount (20% off every extra connection up to 4 devices), you can run Sky Sports F1 UHD on your living-room 4K TV while keeping live driver onboards or timing feeds open on an iPad beside you."
        ]
      }
    ],
    keyTakeaways: [
      "Includes Sky Sports F1 UHD, F1 alternate feeds, MotoGP, BTCC, and IndyCar.",
      "Ideal for multi-screen Grand Prix Sundays with 20% off every additional device.",
      "Claim a free 6-hour test on WhatsApp (+44-7418-378240) during any qualifying or race session."
    ],
    faqs: [
      {
        question: "Does Sky Sports F1 include pre-race grid walks and post-race analysis?",
        answer: "Yes, it is the complete 24/7 Sky Sports F1 UK channel including every practice, qualifying, grid walk, and post-race show."
      },
      {
        question: "Are MotoGP and World Superbikes included too?",
        answer: "Yes, TNT Sports 1\u20134 and Eurosport UK cover every MotoGP, Moto2, Moto3, and WSBK race weekend."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-six-nations-premiership-rugby-samsung-lg-tv",
    slug: "watch-six-nations-premiership-rugby-live-samsung-lg-smart-tv-uk",
    title: "How to Watch Six Nations & Premiership Rugby Live on Samsung & LG Smart TVs",
    subtitle: "Set up IBO Player or IPTV Smarters directly on Tizen and webOS TVs with zero extra boxes required.",
    category: "Rugby",
    excerpt: "You do not need an extra set-top box to enjoy Gallagher Premiership Rugby, Investec Champions Cup, URC, and Six Nations rugby on your living-room Samsung or LG Smart TV. Follow our 3-minute native app setup.",
    metaDescription: "Watch Six Nations, Gallagher Premiership Rugby, URC, and Champions Cup live in HD & 4K directly on Samsung Tizen and LG webOS Smart TVs.",
    targetKeyword: "watch Six Nations rugby Samsung LG Smart TV UK",
    secondaryKeywords: [
      "Gallagher Premiership Rugby TNT Sports Smart TV",
      "Premier Sports URC Champions Cup LG TV",
      "IBO Player UK rugby setup"
    ],
    tags: ["Rugby", "Six Nations", "Premiership Rugby", "Samsung TV", "LG Smart TV"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T11:30:00.000Z",
    readingTimeMinutes: 4,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Twickehnam_Pitch.jpg/1280px-Twickehnam_Pitch.jpg",
    imageAlt: "Twickenham rugby stadium ready for Six Nations and Premiership clash",
    imageCredit: "Pete Baugh \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Twickehnam_Pitch.jpg",
    sections: [
      {
        heading: "Every UK & European Rugby Broadcaster Inside One Smart TV App",
        paragraphs: [
          "Rugby union rights in Britain are split across BBC and ITV (Six Nations), TNT Sports (Gallagher Premiership Rugby & Autumn Nations Series), and Premier Sports (Investec Champions Cup, Challenge Cup, URC, and Top 14).",
          "By installing IBO Player Pro, SmartOne IPTV, or IPTV Smarters directly from the Samsung Smart Hub or LG Content Store, you can flick between Twickenham, Murrayfield, Thomond Park, and Allianz Stadium with your regular TV remote."
        ],
        bullets: [
          "BBC One, ITV1, S4C, TNT Sports 1\u20134, Premier Sports 1\u20132, and Sky Sports Action included",
          "No external Firestick required\u2014runs natively on Samsung Tizen (2018+) and LG webOS (4.0+)",
          "Includes southern-hemisphere Super Rugby Pacific and Rugby Championship via Sky Sport NZ feeds"
        ]
      },
      {
        heading: "Quick 3-Step Samsung & LG Smart TV Activation",
        paragraphs: [
          "Download IBO Player Pro or IPTV Smarters from your TV app store, note the MAC address or open Xtream Codes login, and message our WhatsApp support desk (+44-7418-378240). Our UK technicians load your playlist remotely or send your instant credentials in under 3 minutes."
        ]
      }
    ],
    keyTakeaways: [
      "Watch Six Nations, Premiership Rugby, URC, Champions Cup, and Super Rugby in one TV app.",
      "Works directly on Samsung Tizen and LG webOS without buying extra hardware.",
      "Free 6-hour Smart TV test pass available anytime via WhatsApp (+44-7418-378240)."
    ],
    faqs: [
      {
        question: "Does Premier Sports cover both URC and Investec Champions Cup?",
        answer: "Yes, Premier Sports 1, Premier Sports 2, and Premier Sports Rugby carry live URC, Champions Cup, and French Top 14 matches."
      },
      {
        question: "Can you help upload the playlist to my Samsung or LG TV?",
        answer: "Yes! Send your app MAC address or device key on WhatsApp (+44-7418-378240) and our engineer will configure it for you."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-cheltenham-grand-national-racing-tv-uk",
    slug: "watch-cheltenham-festival-grand-national-racing-tv-sky-sports-racing-4k",
    title: "Watch Cheltenham Festival, Grand National & Racing TV Live in 4K Across the UK",
    subtitle: "Follow every UK & Irish racecourse on ITV Racing, Racing TV, and Sky Sports Racing with ultra-low delay.",
    category: "UK Trending",
    excerpt: "From the Cheltenham Roar and Aintree Grand National to Royal Ascot and daily jumps & flat cards across Britain and Ireland, learn how horse racing fans stream every furlong live with minimal broadcast latency.",
    metaDescription: "Stream Cheltenham Festival, Aintree Grand National, Royal Ascot, Racing TV, and Sky Sports Racing live in HD/4K across all UK devices.",
    targetKeyword: "watch Racing TV Sky Sports Racing live UK IPTV",
    secondaryKeywords: [
      "Cheltenham Festival live stream 4K UK",
      "Grand National Aintree IPTV channels",
      "low latency UK horse racing streams"
    ],
    tags: ["Horse Racing", "Cheltenham Festival", "Grand National", "Racing TV", "Sky Sports Racing"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T10:15:00.000Z",
    readingTimeMinutes: 4,
    imageUrl: "/assets/images/friends_sports_viewing_1792306503581.jpg",
    imageAlt: "British sports fans watching live UK racing and matchday broadcast on 4K TV",
    imageCredit: "Royal British IPTV UK Editorial Photography",
    imageSourceUrl: "https://royalbritishiptv.com/iptv-uk-1/blog",
    sections: [
      {
        heading: "Every British & Irish Racecourse in One Dedicated Bouquet",
        paragraphs: [
          "Serious horse racing followers in the UK know that terrestrial ITV Racing only covers selected feature cards. Watching every daily meeting at Newmarket, York, Sandown, Leopardstown, Punchestown, Ascot, and Doncaster requires both Racing TV and Sky Sports Racing.",
          "Our UK Sports section includes Racing TV HD, Sky Sports Racing HD, ITV1 & ITV4 HD, plus dedicated low-latency feeds so you watch the final fence and photo-finish results without frustrating lag."
        ],
        bullets: [
          "Full 365-day coverage of all 59 British racecourses and all 26 Irish racecourses",
          "Major festivals: Cheltenham Gold Cup, Aintree Grand National, Royal Ascot, Glorious Goodwood & York Ebor",
          "Watch seamlessly on iPhone, iPad, Android mobile, Firestick, or living-room Smart TV"
        ]
      },
      {
        heading: "Reducing Stream Latency on Race Day",
        paragraphs: [
          "In TiviMate or IPTV Smarters Pro, select MPEG-TS stream format and set your buffer size to None or Small to shave several seconds off live stream delay during major jumps and flat races."
        ]
      }
    ],
    keyTakeaways: [
      "Includes Racing TV HD, Sky Sports Racing HD, ITV1, and ITV4 for complete UK & Irish racing.",
      "Low-latency UK servers keep photo finishes crisp and smooth on mobile or TV.",
      "Message WhatsApp (+44-7418-378240) to activate a free 6-hour trial before the first race of the card."
    ],
    faqs: [
      {
        question: "Are Irish racing meetings from Leopardstown and Punchestown included?",
        answer: "Yes! Racing TV covers all 26 Irish racecourses alongside its 34 British tracks."
      },
      {
        question: "Can I watch Racing TV on my mobile while away from home?",
        answer: "Yes, our Xtream Codes login works on iOS, Android, laptops, and Smart TVs over Wi-Fi, 4G, or 5G."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-ufc-fight-night-prelims-uk-firestick",
    slug: "watch-ufc-fight-night-prelims-main-cards-uk-no-buffering-firestick",
    title: "How to Watch UFC Fight Night Prelims & Main Cards in the UK Without Buffering",
    subtitle: "Catch early prelims, numbered UFC PPV cards, and UK boxing nights at 3am GMT in rock-solid 60fps.",
    category: "Boxing & UFC",
    excerpt: "Staying up until 3am UK time for a Las Vegas UFC main event only to suffer a frozen stream is every fight fan\u2019s nightmare. Here is how to get rock-solid 60fps UFC & boxing fight night reliability on Firestick and Smart TV.",
    metaDescription: "Watch UFC Fight Night early prelims, TNT Sports UFC main cards, and UK boxing PPV events live on Firestick with zero buffering.",
    targetKeyword: "watch UFC Fight Night UK no buffering Firestick",
    secondaryKeywords: [
      "UFC prelims TNT Sports UK stream",
      "watch UFC PPV events 60fps UK",
      "British boxing DAZN Sky Sports Box Office"
    ],
    tags: ["UFC", "Fight Night", "TNT Sports", "Boxing PPV", "60fps"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-11T09:10:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/KSI_vs_Fury_during_their_boxing_match.jpg/1280px-KSI_vs_Fury_during_their_boxing_match.jpg",
    imageAlt: "Packed British arena during live boxing and UFC fight night main event",
    imageCredit: "GhaziTwaissi \xB7 Wikimedia Commons (CC BY-SA 4.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:KSI_vs_Fury_during_their_boxing_match.jpg",
    sections: [
      {
        heading: "Early Prelims, Main Card & Dedicated Fight Night Backup Streams",
        paragraphs: [
          "UFC broadcasts split across UFC Fight Pass (early prelims), TNT Sports 1/2 in the UK, and ESPN+ / PPV in North America. When a huge title fight starts, lower-tier servers collapse under sudden viewer spikes.",
          "Royal British IPTV UK runs dedicated UK Fight Night & PPV event channels alongside TNT Sports 1\u20134, Sky Sports Box Office, and DAZN UK\u2014giving you at least three independent HD/4K 60fps backups for every major card."
        ],
        bullets: [
          "Dedicated PPV & Fight Night category updated 24 hours ahead of every Saturday UFC and boxing event",
          "Includes UFC Early Prelims, Main Prelims, Main Card, and post-fight press conference",
          "60fps high-motion encoding keeps fast jabs, takedowns, and knockout replays crystal clear"
        ]
      },
      {
        heading: "Simple Pre-Fight Checklist for Zero-Freeze Main Events",
        paragraphs: [
          "Restart your Firestick or TV box 30 minutes before the main card, clear app cache in Settings > Applications, and bookmark both the TNT Sports UK channel and the PPV Backup channel in your Favourites list."
        ]
      }
    ],
    keyTakeaways: [
      "Covers every UFC Fight Night, numbered PPV, DAZN UK boxing card, and Sky Sports Box Office event.",
      "Multiple independent 60fps backup streams prevent peak-hour freezes during title fights.",
      "Request a free 6-hour trial via WhatsApp (+44-7418-378240) to test fight night quality firsthand."
    ],
    faqs: [
      {
        question: "Are numbered UFC PPV events and UK boxing PPVs included at no extra charge?",
        answer: "Yes! Every subscription includes our live PPV & Fight Night bouquet with zero extra per-event fees."
      },
      {
        question: "Can I watch the early prelims before TNT Sports coverage starts?",
        answer: "Yes, our UFC Fight Night event streams carry early prelims right through to the main event."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-world-snooker-crucible-uk-championship-guide",
    slug: "watch-world-snooker-championship-crucible-uk-championship-live-tv-guide",
    title: "Watch World Snooker Crucible & UK Championship Live: Complete UK TV Guide",
    subtitle: "Follow every frame across Table 1 and Table 2 from York Barbican, Alexandra Palace, and Sheffield.",
    category: "Cricket & Tennis",
    excerpt: "Snooker\u2019s Triple Crown\u2014the UK Championship, The Masters, and the World Snooker Championship at the Crucible\u2014splits sessions across BBC, Eurosport, and TNT Sports. Discover how to watch both tables seamlessly in HD.",
    metaDescription: "Complete UK guide to watching World Snooker Championship at the Crucible, UK Championship, and Masters live across BBC, Eurosport, and TNT Sports.",
    targetKeyword: "watch World Snooker Championship Crucible live UK",
    secondaryKeywords: [
      "UK Championship snooker live channels",
      "Eurosport TNT Sports snooker Table 1 Table 2",
      "snooker Masters Alexandra Palace stream"
    ],
    tags: ["Snooker", "Crucible", "UK Championship", "Eurosport", "BBC Sport"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-10T18:20:00.000Z",
    readingTimeMinutes: 4,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Centre_Court_Scoreboard.JPG/1280px-Centre_Court_Scoreboard.JPG",
    imageAlt: "Classic British championship arena scoreboard during live televised tournament",
    imageCredit: "Clavecin \xB7 Wikimedia Commons (Public domain)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Centre_Court_Scoreboard.JPG",
    sections: [
      {
        heading: "How to Follow Both Tables During Triple Crown & Home Nations Events",
        paragraphs: [
          "British snooker fans often run into a familiar annoyance: BBC switches away from a tense deciding frame for the evening news, or your favourite player is competing on Table 2 while only Table 1 is on free-to-air TV.",
          "Having BBC One, BBC Two, BBC Red Button, Eurosport 1 & 2, TNT Sports, and ITV4 in a single EPG lets you follow every session from morning break-off to midnight deciders without interruption."
        ],
        bullets: [
          "Complete Triple Crown: World Snooker Championship (Crucible), UK Championship (York), and The Masters",
          "All Home Nations Series (English, Scottish, Welsh & Northern Ireland Open) plus Champion of Champions on ITV4",
          "Sharp 1080p/4K colour accuracy makes subtle baize angles and red clusters easy to read on large screens"
        ]
      },
      {
        heading: "Split-Screen Table 1 & Table 2 Viewing on Smart TV & Firestick",
        paragraphs: [
          "Using TiviMate\u2019s Multi-View feature, snooker fans can open BBC Two on the left and Eurosport 2 on the right during the opening week of the Crucible so you never miss a maximum 147 break on the neighbouring table."
        ]
      }
    ],
    keyTakeaways: [
      "Covers every Triple Crown, Home Nations, and World Snooker Tour ranking event live.",
      "Includes BBC One/Two, BBC Red Button, Eurosport 1 & 2, TNT Sports, and ITV4.",
      "Test live snooker coverage free for 6 hours via WhatsApp (+44-7418-378240)."
    ],
    faqs: [
      {
        question: "Are ITV4 tournaments like the Champion of Champions and Players Championship included?",
        answer: "Yes, ITV1, ITV4 HD, BBC Red Button, Eurosport, and TNT Sports are all part of our UK channel lineup."
      },
      {
        question: "Does the 7-day EPG show exact snooker session times?",
        answer: "Yes, our UK EPG displays full afternoon and evening session listings across all UK sports channels."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-england-test-cricket-t20-multi-device-4k",
    slug: "watch-england-test-cricket-t20-world-cup-4k-multi-device-uk",
    title: "How to Watch England Test Cricket & T20 World Cup in 4K Across Multiple Devices",
    subtitle: "Follow every session on Sky Sports Cricket UHD on your living-room TV and iPad simultaneously with 20% off extra screens.",
    category: "Cricket & Tennis",
    excerpt: "Five-day Test matches and international T20 tournaments rarely fit around a single sofa. Learn how UK cricket fans combine Sky Sports Cricket UHD, Willow HD, and Star Sports across up to 4 devices with 20% off every extra screen.",
    metaDescription: "Watch England Test Cricket, The Ashes, IPL, and T20 World Cup live in 4K across up to 4 devices with 20% off each extra screen.",
    targetKeyword: "watch England Test cricket 4K multi device UK",
    secondaryKeywords: [
      "Sky Sports Cricket UHD multi room IPTV",
      "watch Ashes Test cricket on iPad Firestick",
      "Willow Cricket PTV Sports Star Sports UK"
    ],
    tags: ["England Cricket", "Sky Sports Cricket", "Multi-Device", "T20 World Cup", "4K UHD"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-10T15:00:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Lords_Test_Match%2C_England_v_NZ_Score_Board.jpg/1280px-Lords_Test_Match%2C_England_v_NZ_Score_Board.jpg",
    imageAlt: "England Test cricket match scoreboard at Lords Cricket Ground in London",
    imageCredit: "Francium12 \xB7 Wikimedia Commons (CC BY-SA 3.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Lords_Test_Match,_England_v_NZ_Score_Board.jpg",
    sections: [
      {
        heading: "From Lord\u2019s Morning Sessions to Overseas Winter Tours",
        paragraphs: [
          "England\u2019s cricket calendar runs twelve months a year\u2014from home Test series and The Hundred on Sky Sports Cricket to winter tours in Australia, India, Pakistan, South Africa, and the Caribbean on TNT Sports and international cricket networks.",
          "Having Sky Sports Cricket UHD, TNT Sports, Willow Cricket, Star Sports, PTV Sports, and SuperSport Cricket inside a single subscription guarantees ball-by-ball coverage regardless of which broadcaster holds rights for a given tour."
        ],
        bullets: [
          "Add 2, 3, or 4 simultaneous devices with an automatic 20% discount on every additional device",
          "Watch Test sessions on the living-room 4K TV while a family member follows IPL or PSL on a tablet",
          "Zero extra satellite boxes or multi-room cabling required\u2014just sign in via Xtream Codes"
        ]
      },
      {
        heading: "How Our 20% Multi-Device Discount Works",
        paragraphs: [
          "On any 6-month, 12-month, or 24-month plan, your first device is standard price and every extra device (up to 4 total) automatically receives 20% off. Select your device count on the Pricing section and send your order directly to our UK WhatsApp desk (+44-7418-378240)."
        ]
      }
    ],
    keyTakeaways: [
      "Complete coverage of England Tests, The Ashes, T20 World Cup, IPL, PSL, and The Hundred.",
      "Save 20% automatically on every extra device (up to 4 simultaneous screens per household).",
      "Try Sky Sports Cricket UHD free for 6 hours via WhatsApp (+44-7418-378240)."
    ],
    faqs: [
      {
        question: "Can two people watch different matches at the exact same time?",
        answer: "Yes! With a 2-, 3-, or 4-device subscription, each screen streams independently\u2014for example, cricket on one TV and Premier League football on another."
      },
      {
        question: "Does the 20% extra-device discount apply to the 12-month and 24-month plans?",
        answer: "Yes, the 20% discount on each added device applies across all 6-month, 12-month, and 24-month packages."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  },
  {
    id: "blog-lowkd-champions-league-multiview-tivimate-4-matches",
    slug: "champions-league-europa-league-multiview-watch-4-matches-tivimate-uk",
    title: "Champions League & Europa League Multi-View: Watch 4 Live Matches at Once on TiviMate",
    subtitle: "Follow Arsenal, Liverpool, Man City, Aston Villa, and Celtic simultaneously on Tuesday, Wednesday & Thursday European nights.",
    category: "Champions League",
    excerpt: "Under the expanded UEFA league-phase format, up to 18 Champions League matches can kick off at 8pm on the final matchday. Learn how to configure 4-screen Multi-View on TiviMate with multi-device connections.",
    metaDescription: "Step-by-step guide to watching 4 UEFA Champions League and Europa League live matches at once on TiviMate Multi-View in the UK.",
    targetKeyword: "Champions League multiview 4 matches TiviMate UK",
    secondaryKeywords: [
      "watch multiple Champions League games at once",
      "TNT Sports Amazon Prime UCL IPTV UK",
      "TiviMate split screen Firestick 4K Max"
    ],
    tags: ["Champions League", "Europa League", "TiviMate Multi-View", "TNT Sports", "4K Football"],
    author: "Royal British IPTV Editorial Desk",
    publishedAt: "2026-12-10T12:15:00.000Z",
    readingTimeMinutes: 5,
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg/1280px-Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg",
    imageAlt: "Floodlit European Champions League night inside famous English football stadium",
    imageCredit: "Peter Barr \xB7 Wikimedia Commons (CC BY-SA 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg",
    sections: [
      {
        heading: "How to Launch 4-Screen Multi-View for European Nights",
        paragraphs: [
          "Tuesday, Wednesday, and Thursday European football nights feature simultaneous kick-offs across TNT Sports 1\u201310, Amazon Prime UK Tuesday top-pick feeds, and European broadcasters. Instead of flicking back and forth when a goal alert pings on your phone, TiviMate Multi-View lets you watch up to four matches on one screen.",
          "Hold the OK/Select button while watching any Champions League channel, choose Multi-View > Add Screen, and pick your second, third, or fourth match. Use your remote arrows to highlight whichever match you want active audio from\u2014or press OK to expand a penalty shootout to full screen instantly."
        ],
        bullets: [
          "Requires one active device connection per simultaneous Multi-View stream (add up to 4 devices at 20% off each)",
          "Works smoothly on Firestick 4K Max, Nvidia Shield TV Pro, and modern Android TV boxes",
          "Includes TNT Sports Ultimate 4K, TNT Sports 1\u201310, and Amazon Prime Video UK UCL event feeds"
        ]
      },
      {
        heading: "Recommended Broadband Speed for 2-Screen & 4-Screen European Nights",
        paragraphs: [
          "A single Full HD 50fps stream uses roughly 8\u201312 Mbps. For two simultaneous HD streams, any 35 Mbps+ fibre line is plenty; for full 4-screen Multi-View, we recommend at least 60\u201380 Mbps broadband and an Ethernet or 5GHz Wi-Fi connection."
        ]
      }
    ],
    keyTakeaways: [
      "Watch up to 4 Champions League, Europa League, or Conference League games simultaneously in TiviMate.",
      "Switch live audio between matches in one click and expand key moments to full screen.",
      "Order a 2- to 4-device plan on WhatsApp (+44-7418-378240) with 20% off every extra connection."
    ],
    faqs: [
      {
        question: "Do I need more than 1 device connection to use TiviMate Multi-View?",
        answer: "Yes\u2014each simultaneous live channel inside Multi-View uses one connection, so a 2-device plan powers 2-screen split view and a 4-device plan powers full 4-screen Multi-View."
      },
      {
        question: "Are Tuesday Amazon Prime UK Champions League games included alongside TNT Sports?",
        answer: "Yes! Both TNT Sports 1\u201310 and Amazon Prime UK Champions League live event streams are included in our UK Sports lineup."
      }
    ],
    isAutoGenerated: false,
    sourceType: "editorial"
  }
];

// server/geminiKeyPool.ts
import { GoogleGenAI } from "@google/genai";
var QUOTA_COOLDOWN_MS = 60 * 60 * 1e3;
var INVALID_KEY_COOLDOWN_MS = 24 * 60 * 60 * 1e3;
var activeIndex = 0;
var exhaustedUntil = /* @__PURE__ */ new Map();
function parseGeminiApiKeys(env = process.env) {
  const ordered = [];
  const seen = /* @__PURE__ */ new Set();
  const addKey = (raw) => {
    if (!raw) return;
    const trimmed = raw.trim().replace(/^["']|["']$/g, "");
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    ordered.push(trimmed);
  };
  if (env.GEMINI_API_KEYS) {
    for (const part of env.GEMINI_API_KEYS.split(/[\s,;]+/)) {
      addKey(part);
    }
  }
  addKey(env.GEMINI_API_KEY);
  const numberedEntries = [];
  for (const [key, value] of Object.entries(env)) {
    const match = /^GEMINI_API_KEY_(\d+)$/.exec(key);
    if (match && value) {
      numberedEntries.push({ num: Number.parseInt(match[1], 10), value });
    }
  }
  numberedEntries.sort((a, b) => a.num - b.num);
  for (const entry of numberedEntries) {
    addKey(entry.value);
  }
  return ordered;
}
function hasConfiguredGeminiKeys(env = process.env) {
  return parseGeminiApiKeys(env).length > 0;
}
function classifyRotatableGeminiError(err) {
  const anyErr = err;
  const statusCode = Number(anyErr?.status ?? anyErr?.code ?? anyErr?.error?.code ?? 0);
  const message = [
    anyErr?.message,
    anyErr?.error?.message,
    anyErr?.error?.status,
    typeof err === "string" ? err : ""
  ].filter(Boolean).join(" ").toLowerCase();
  if (statusCode === 401 || statusCode === 403 || message.includes("api_key_invalid") || message.includes("api key not valid") || message.includes("invalid api key") || message.includes("permission_denied") || message.includes("billing") || message.includes("unauthorized")) {
    return {
      rotatable: true,
      cooldownMs: INVALID_KEY_COOLDOWN_MS,
      reason: "invalid_or_unauthorized_key"
    };
  }
  if (statusCode === 429 || message.includes("resource_exhausted") || message.includes("quota") || message.includes("credit") || message.includes("rate limit") || message.includes("too many requests") || message.includes("limit exceeded") || message.includes("exhausted")) {
    return {
      rotatable: true,
      cooldownMs: QUOTA_COOLDOWN_MS,
      reason: "quota_or_credits_exhausted"
    };
  }
  return { rotatable: false, cooldownMs: 0, reason: "non_rotatable" };
}
function getGeminiKeyPoolStatus(env = process.env, now = Date.now()) {
  const keys = parseGeminiApiKeys(env);
  if (keys.length === 0) {
    return {
      totalKeys: 0,
      availableKeys: 0,
      exhaustedKeys: 0,
      activeSlot: 0,
      rotationEnabled: true
    };
  }
  let exhaustedCount = 0;
  for (const key of keys) {
    const until = exhaustedUntil.get(key) ?? 0;
    if (until > now) {
      exhaustedCount += 1;
    } else if (until > 0) {
      exhaustedUntil.delete(key);
    }
  }
  const normalizedActive = (activeIndex % keys.length + keys.length) % keys.length;
  let displaySlot = normalizedActive + 1;
  for (let offset = 0; offset < keys.length; offset++) {
    const idx = (normalizedActive + offset) % keys.length;
    if ((exhaustedUntil.get(keys[idx]) ?? 0) <= now) {
      displaySlot = idx + 1;
      break;
    }
  }
  return {
    totalKeys: keys.length,
    availableKeys: Math.max(0, keys.length - exhaustedCount),
    exhaustedKeys: exhaustedCount,
    activeSlot: displaySlot,
    rotationEnabled: true
  };
}
function defaultClientFactory(apiKey) {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { "User-Agent": "aistudio-build" }
    }
  });
}
async function executeWithKeyRotation(fn, options) {
  const env = options?.env ?? process.env;
  const nowFn = options?.now ?? Date.now;
  const createClient = options?.clientFactory ?? defaultClientFactory;
  const keys = parseGeminiApiKeys(env);
  if (keys.length === 0) {
    throw new Error(
      "No Gemini API keys are configured. Add GEMINI_API_KEYS (comma-separated) or GEMINI_API_KEY in Settings > Secrets."
    );
  }
  const now = nowFn();
  const startIdx = (activeIndex % keys.length + keys.length) % keys.length;
  const availableIndices = [];
  const cooldownIndices = [];
  for (let offset = 0; offset < keys.length; offset++) {
    const idx = (startIdx + offset) % keys.length;
    const until = exhaustedUntil.get(keys[idx]) ?? 0;
    if (until <= now) {
      if (until > 0) exhaustedUntil.delete(keys[idx]);
      availableIndices.push(idx);
    } else {
      cooldownIndices.push(idx);
    }
  }
  cooldownIndices.sort(
    (a, b) => (exhaustedUntil.get(keys[a]) ?? 0) - (exhaustedUntil.get(keys[b]) ?? 0)
  );
  const candidateIndices = availableIndices.length > 0 ? availableIndices : cooldownIndices;
  let lastRotatableError = null;
  for (const idx of candidateIndices) {
    const key = keys[idx];
    const slot = idx + 1;
    const client = createClient(key);
    try {
      const result = await fn(client, slot);
      exhaustedUntil.delete(key);
      activeIndex = idx;
      return result;
    } catch (err) {
      const classification = classifyRotatableGeminiError(err);
      if (!classification.rotatable) {
        throw err;
      }
      lastRotatableError = err;
      exhaustedUntil.set(key, nowFn() + classification.cooldownMs);
      activeIndex = (idx + 1) % keys.length;
      console.warn(
        `[GeminiKeyPool] Key slot #${slot}/${keys.length} unavailable (${classification.reason}); rotating to next key.`
      );
    }
  }
  const detail = lastRotatableError instanceof Error ? lastRotatableError.message : "Quota or credits exhausted";
  throw new Error(
    `All ${keys.length} configured Gemini API key(s) are currently exhausted or rejected (${detail}). Add additional keys to GEMINI_API_KEYS in Settings > Secrets.`
  );
}

// server/blogEngine.ts
var DATA_DIR = process.env.PERSISTENT_DATA_DIR ? path.resolve(process.env.PERSISTENT_DATA_DIR) : path.resolve(process.cwd(), "data");
var STORE_PATH = path.join(DATA_DIR, "auto-blog-store.json");
var DEFAULT_FALLBACK_IMAGES = {
  "Premier League": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg/1280px-Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg",
    imageCredit: "Peter Barr \xB7 Wikimedia Commons (CC BY-SA 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Liverpool_Football_Club_-_geograph.org.uk_-_2662943.jpg",
    imageAlt: "Anfield stadium pitch in Liverpool during matchday"
  },
  "Formula 1": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Lewis_Hamilton_2013_Britain_Race.jpg/1280px-Lewis_Hamilton_2013_Britain_Race.jpg",
    imageCredit: "Tim Carey \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Lewis_Hamilton_2013_Britain_Race.jpg",
    imageAlt: "Formula 1 racing at Silverstone British Grand Prix"
  },
  "Champions League": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/d/dc/Fans_at_Wembley_-_England_versus_Ghana.jpg",
    imageCredit: "philosophyfootball \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Fans_at_Wembley_-_England_versus_Ghana.jpg",
    imageAlt: "Packed football crowd at Wembley Stadium in London"
  },
  "Boxing & UFC": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/KSI_vs_Fury_during_their_boxing_match.jpg/1280px-KSI_vs_Fury_during_their_boxing_match.jpg",
    imageCredit: "GhaziTwaissi \xB7 Wikimedia Commons (CC BY-SA 4.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:KSI_vs_Fury_during_their_boxing_match.jpg",
    imageAlt: "Live boxing fight night inside a British arena"
  },
  Rugby: {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Twickehnam_Pitch.jpg/1280px-Twickehnam_Pitch.jpg",
    imageCredit: "Pete Baugh \xB7 Wikimedia Commons (CC BY 2.0)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Twickehnam_Pitch.jpg",
    imageAlt: "Twickenham Stadium rugby pitch in London"
  },
  "Cricket & Tennis": {
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Centre_Court_Scoreboard.JPG/1280px-Centre_Court_Scoreboard.JPG",
    imageCredit: "Clavecin \xB7 Wikimedia Commons (Public domain)",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:Centre_Court_Scoreboard.JPG",
    imageAlt: "Wimbledon Centre Court grass tennis stadium in London"
  }
};
var AUTO_PILOT_SEED_TOPICS = [
  {
    title: "FA Cup & Carabao Cup Wembley Finals 2026: Complete UK 4K Live Streaming Guide",
    targetKeyword: "FA Cup Wembley live stream 4K UK",
    secondaryKeywords: ["Carabao Cup IPTV UK", "Wembley football 4K", "watch English cup finals"],
    category: "Premier League",
    imageSearchQuery: "Wembley Stadium football match London crowd"
  },
  {
    title: "Wimbledon Championships 2026: Watch Every Centre Court Match Live in 4K HDR",
    targetKeyword: "Wimbledon 2026 4K live stream UK",
    secondaryKeywords: ["Centre Court tennis UHD", "BBC iPlayer 4K Wimbledon", "tennis IPTV UK"],
    category: "Cricket & Tennis",
    imageSearchQuery: "Wimbledon Centre Court grass tennis match"
  },
  {
    title: "Anfield & Emirates Stadium Derby Nights: How to Get Zero-Buffering 60fps Football",
    targetKeyword: "Zero buffering Premier League IPTV UK",
    secondaryKeywords: ["TiviMate 60fps football settings", "Liverpool Arsenal 4K stream", "UK sports IPTV"],
    category: "Premier League",
    imageSearchQuery: "Anfield stadium Liverpool football pitch"
  },
  {
    title: "Premier League Multi-View on Firestick 4K Max: Watch 4 Live Matches Simultaneously",
    targetKeyword: "Firestick 4K IPTV multiview Premier League",
    secondaryKeywords: ["TiviMate multiview setup", "watch 4 football matches", "Best IPTV Firestick UK"],
    category: "IPTV Guides",
    imageSearchQuery: "football stadium match England Premier League"
  },
  {
    title: "The Ashes & England Test Cricket Abroad: Never Miss a Session on Sky Sports Cricket",
    targetKeyword: "Watch England Test Cricket live 4K",
    secondaryKeywords: ["Sky Sports Cricket IPTV", "Ashes live stream UK", "cricket IPTV channels"],
    category: "Cricket & Tennis",
    imageSearchQuery: "England cricket test match stadium pitch"
  },
  {
    title: "Formula 1 Night Races & Sprint Weekends: Best 4K IPTV Settings for Motorsport Fans",
    targetKeyword: "Formula 1 4K HDR streaming IPTV UK",
    secondaryKeywords: ["Sky Sports F1 live stream", "F1 sprint race UK", "motorsport 60fps IPTV"],
    category: "Formula 1",
    imageSearchQuery: "Formula One racing car track Grand Prix"
  }
];
var schedulerTimer = null;
var isAutoJobRunning = false;
function slugify(input) {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 82);
}
function stripHtml(value) {
  return value.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}
function ensureStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.posts) && parsed.posts.length > 0) {
        const deletedIds = Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [];
        const deletedSet = new Set(deletedIds);
        const existingIds = new Set(parsed.posts.map((p) => p.id));
        const missingSeedPosts = INITIAL_BLOG_POSTS.filter(
          (seed) => !existingIds.has(seed.id) && !deletedSet.has(seed.id)
        );
        const mergedPosts = missingSeedPosts.length > 0 ? [...missingSeedPosts, ...parsed.posts].sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        ) : parsed.posts;
        const hydrated = {
          posts: mergedPosts,
          deletedIds,
          keywordQueue: Array.isArray(parsed.keywordQueue) ? parsed.keywordQueue : [],
          uploadedBatches: Array.isArray(parsed.uploadedBatches) ? parsed.uploadedBatches : [],
          scheduler: parsed.scheduler || {
            enabled: true,
            intervalMinutes: 60,
            lastRunAt: null,
            nextRunAt: new Date(Date.now() + 60 * 60 * 1e3).toISOString(),
            totalAutoPublished: 0
          }
        };
        if (missingSeedPosts.length > 0) {
          saveStore(hydrated);
        }
        return hydrated;
      }
    }
  } catch (err) {
    console.error("Failed to read blog store, re-seeding:", err);
  }
  const initial = {
    posts: [...INITIAL_BLOG_POSTS],
    deletedIds: [],
    keywordQueue: [],
    uploadedBatches: [],
    scheduler: {
      enabled: true,
      intervalMinutes: 60,
      lastRunAt: null,
      nextRunAt: new Date(Date.now() + 60 * 60 * 1e3).toISOString(),
      totalAutoPublished: 0
    }
  };
  saveStore(initial);
  return initial;
}
function saveStore(store) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
  } catch (err) {
    console.error("Failed to persist blog store:", err);
  }
}
function getBlogDashboard() {
  const store = ensureStore();
  return {
    posts: store.posts,
    keywordQueue: store.keywordQueue,
    uploadedBatches: store.uploadedBatches,
    scheduler: store.scheduler,
    keyPool: getGeminiKeyPoolStatus()
  };
}
function getBlogBySlug(slug) {
  const store = ensureStore();
  return store.posts.find((p) => p.slug === slug) || null;
}
function deleteBlogById(id) {
  const store = ensureStore();
  const prevLen = store.posts.length;
  store.posts = store.posts.filter((p) => p.id !== id);
  if (store.posts.length !== prevLen) {
    const deleted = new Set(store.deletedIds || []);
    deleted.add(id);
    store.deletedIds = Array.from(deleted);
    saveStore(store);
    return true;
  }
  return false;
}
function deleteQueuedTopic(topicId) {
  const store = ensureStore();
  const prevLen = store.keywordQueue.length;
  store.keywordQueue = store.keywordQueue.filter((t) => t.id !== topicId);
  if (store.keywordQueue.length !== prevLen) {
    saveStore(store);
    return true;
  }
  return false;
}
function parseKeywordsFromFile(filename, rawContent) {
  const trimmed = (rawContent || "").trim();
  if (!trimmed) return [];
  const ext = path.extname(filename || "").toLowerCase();
  const rawTerms = [];
  if (ext === ".json" || trimmed.startsWith("[") || trimmed.startsWith("{")) {
    try {
      const parsed = JSON.parse(trimmed);
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed.keywords) ? parsed.keywords : Array.isArray(parsed.topics) ? parsed.topics : [];
      for (const item of list) {
        if (typeof item === "string") {
          rawTerms.push(item);
        } else if (item && typeof item === "object") {
          const val = item.keyword || item.term || item.query || item.topic || item.title;
          if (typeof val === "string") rawTerms.push(val);
        }
      }
    } catch {
    }
  }
  if (rawTerms.length === 0) {
    const lines = trimmed.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      if (ext === ".csv" || line.includes(",") && lines.length > 2) {
        const match = line.match(/^"([^"]+)"|^([^,;\t]+)/);
        const cell = (match?.[1] || match?.[2] || "").trim();
        if (i === 0 && /^(keyword|keywords|search.?term|query|topic|title|phrase)$/i.test(cell)) {
          continue;
        }
        if (cell) rawTerms.push(cell);
      } else {
        const parts = line.includes(";") ? line.split(";") : line.split(",").length > 3 ? line.split(",") : [line];
        for (const p of parts) {
          const clean = p.replace(/^[-*•\d.)\s]+/, "").trim();
          if (clean) rawTerms.push(clean);
        }
      }
    }
  }
  const seen = /* @__PURE__ */ new Set();
  const deduped = [];
  for (const term of rawTerms) {
    const normalized = term.replace(/\s+/g, " ").trim();
    const key = normalized.toLowerCase();
    if (normalized.length >= 2 && normalized.length <= 120 && !seen.has(key)) {
      seen.add(key);
      deduped.push(normalized);
      if (deduped.length >= 400) break;
    }
  }
  return deduped;
}
async function fetchAuthenticInternetImage(primaryQuery, category, excludeUrls = /* @__PURE__ */ new Set()) {
  const categoryQueries = {
    "Premier League": [
      "Premier League stadium football match England",
      "Wembley Stadium football match pitch",
      "Anfield Old Trafford football match"
    ],
    "Formula 1": [
      "Formula One Grand Prix race car circuit",
      "Silverstone Formula 1 British Grand Prix"
    ],
    "Champions League": [
      "UEFA Champions League football stadium night",
      "European football stadium match floodlights"
    ],
    "Boxing & UFC": [
      "boxing match ring arena fight night",
      "mixed martial arts MMA octagon fight"
    ],
    Rugby: [
      "Twickenham Stadium rugby union match",
      "Six Nations rugby match stadium"
    ],
    "Cricket & Tennis": [
      "England cricket test match Lords stadium",
      "Wimbledon tennis court grass match"
    ],
    "IPTV Guides": [
      "football stadium match night crowd England",
      "Wembley Stadium matchday England"
    ]
  };
  const candidates = [
    primaryQuery,
    ...categoryQueries[category] || ["British sports stadium match England"]
  ].filter(Boolean);
  for (const query of candidates) {
    try {
      const apiUrl = "https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=18&gsrsearch=" + encodeURIComponent(query) + "&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=1280&format=json&origin=*";
      const response = await fetch(apiUrl, {
        headers: {
          "User-Agent": "RoyalBritishIPTVBlogBot/1.0 (https://royalbritishiptv.com)"
        },
        signal: AbortSignal.timeout(8e3)
      });
      if (!response.ok) continue;
      const data = await response.json();
      const pages = Object.values(data.query?.pages || {});
      for (const page of pages) {
        const info = page.imageinfo?.[0];
        if (!info) continue;
        const mime = (info.mime || "").toLowerCase();
        if (!["image/jpeg", "image/jpg", "image/webp"].includes(mime)) continue;
        if (!info.width || !info.height || info.width < 900) continue;
        const ratio = info.width / info.height;
        if (ratio < 1.2 || ratio > 2.35) continue;
        const lowerTitle = (page.title || "").toLowerCase();
        if (/logo|icon|map|diagram|flag|coat|svg|seal|emblem|19\d\d|18\d\d|painting|drawing|poster|ticket|statue|portrait|headshot|signature|autograph/.test(
          lowerTitle
        )) {
          continue;
        }
        const rawUrl = (info.thumburl || info.url || "").split("?")[0];
        if (!rawUrl) continue;
        const normalizedUrl = rawUrl.replace(
          "https://thumb.wikimedia.org/",
          "https://upload.wikimedia.org/"
        );
        if (excludeUrls.has(normalizedUrl)) continue;
        const artist = stripHtml(info.extmetadata?.Artist?.value || "Wikimedia Commons").slice(
          0,
          70
        );
        const license = stripHtml(
          info.extmetadata?.LicenseShortName?.value || "Creative Commons"
        ).slice(0, 30);
        const desc = stripHtml(
          info.extmetadata?.ImageDescription?.value || (page.title || "").replace(/^File:/i, "").replace(/\.[^.]+$/, "").replace(/_/g, " ")
        ).slice(0, 140);
        return {
          imageUrl: normalizedUrl,
          imageAlt: desc || primaryQuery,
          imageCredit: `${artist} \xB7 Wikimedia Commons (${license})`,
          imageSourceUrl: info.descriptionurl || "https://commons.wikimedia.org"
        };
      }
    } catch {
    }
  }
  return DEFAULT_FALLBACK_IMAGES[category] || DEFAULT_FALLBACK_IMAGES["Premier League"];
}
async function analyzeUploadedKeywords(filename, rawContent, maxTopics = 8) {
  const keywords = parseKeywordsFromFile(filename, rawContent);
  if (keywords.length === 0) {
    throw new Error("No valid keywords were found in the uploaded file. Please upload a .txt, .csv, or .json file with one keyword per line.");
  }
  const targetTopicCount = Math.min(Math.max(1, maxTopics), Math.min(12, Math.max(3, keywords.length)));
  const prompt = `You are a senior UK Sports & IPTV SEO Editor for Royal British IPTV UK (royalbritishiptv.com), specializing in United Kingdom IPTV & British IPTV Subscription Plans.
Analyze the following uploaded keywords and organize them into the ${targetTopicCount} BEST, highest-converting blog article topics for British sports fans (Premier League, Champions League, Formula 1, Boxing & UFC, Rugby, Cricket & Tennis, or IPTV Guides).

Uploaded Keywords (${keywords.length} total):
${keywords.slice(0, 200).join("\n")}

Rules:
- Pick the best distinct topics so there is NO cannibalization between articles.
- Each topic must use one primary targetKeyword from (or closely matching) the uploaded list and 2-4 secondaryKeywords.
- Category must be one of: "Premier League", "Formula 1", "Champions League", "Boxing & UFC", "Rugby", "Cricket & Tennis", "IPTV Guides".
- "imageSearchQuery" must be a concise 4-7 word English search query for Wikimedia Commons that will return a real-world landscape photograph of a stadium, match, race car, boxing ring, tennis court, or cricket ground (never logos or people's portraits).`;
  const interaction = await executeWithKeyRotation(
    (ai) => ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: prompt,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              targetKeyword: { type: "string" },
              secondaryKeywords: {
                type: "array",
                items: { type: "string" }
              },
              category: { type: "string" },
              searchIntent: { type: "string" },
              angle: { type: "string" },
              imageSearchQuery: { type: "string" }
            },
            required: [
              "title",
              "targetKeyword",
              "secondaryKeywords",
              "category",
              "searchIntent",
              "angle",
              "imageSearchQuery"
            ]
          }
        }
      }
    })
  );
  const parsed = JSON.parse((interaction.output_text || "[]").trim());
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const safeFilename = filename || "uploaded-keywords.txt";
  const topics = parsed.map((item, idx) => ({
    id: `topic-${Date.now()}-${idx}`,
    title: item.title,
    targetKeyword: item.targetKeyword,
    secondaryKeywords: Array.isArray(item.secondaryKeywords) ? item.secondaryKeywords.slice(0, 5) : [],
    category: item.category || "Premier League",
    searchIntent: item.searchIntent || "Informational / Commercial",
    angle: item.angle || "In-depth UK sports streaming guide",
    imageSearchQuery: item.imageSearchQuery || `${item.category} stadium match England`,
    sourceFile: safeFilename,
    createdAt: now,
    status: "pending"
  }));
  const batch = {
    id: `batch-${Date.now()}`,
    filename: safeFilename,
    uploadedAt: now,
    keywordCount: keywords.length,
    sampleKeywords: keywords.slice(0, 12),
    topicsGenerated: topics.length
  };
  const store = ensureStore();
  store.keywordQueue = [...topics, ...store.keywordQueue].slice(0, 120);
  store.uploadedBatches = [batch, ...store.uploadedBatches].slice(0, 20);
  saveStore(store);
  return {
    extractedCount: keywords.length,
    topics,
    batch
  };
}
async function generateAndPublishArticle(options) {
  const store = ensureStore();
  let queuedTopic;
  if (options.topicId) {
    queuedTopic = store.keywordQueue.find((t) => t.id === options.topicId);
  }
  let topicTitle = options.title || queuedTopic?.title;
  let targetKeyword = options.targetKeyword || queuedTopic?.targetKeyword;
  let secondaryKeywords = options.secondaryKeywords || queuedTopic?.secondaryKeywords || [];
  let category = options.category || queuedTopic?.category || "Premier League";
  let angle = options.angle || queuedTopic?.angle || "Comprehensive UK sports viewing guide";
  let imageSearchQuery = options.imageSearchQuery || queuedTopic?.imageSearchQuery || "";
  const sourceType = options.sourceType || (queuedTopic ? "keyword-file" : "auto-pilot");
  if (!topicTitle) {
    const nextPending = store.keywordQueue.find((t) => t.status === "pending");
    if (nextPending) {
      queuedTopic = nextPending;
      topicTitle = nextPending.title;
      targetKeyword = nextPending.targetKeyword;
      secondaryKeywords = nextPending.secondaryKeywords;
      category = nextPending.category;
      angle = nextPending.angle;
      imageSearchQuery = nextPending.imageSearchQuery;
    } else {
      const existingTitles = new Set(store.posts.map((p) => p.title.toLowerCase()));
      const freshSeed = AUTO_PILOT_SEED_TOPICS.find((s) => !existingTitles.has(s.title.toLowerCase())) || AUTO_PILOT_SEED_TOPICS[store.posts.length % AUTO_PILOT_SEED_TOPICS.length];
      topicTitle = freshSeed.title;
      targetKeyword = freshSeed.targetKeyword;
      secondaryKeywords = freshSeed.secondaryKeywords;
      category = freshSeed.category;
      imageSearchQuery = freshSeed.imageSearchQuery;
    }
  }
  const existingHeadlines = store.posts.slice(0, 12).map((p) => `- ${p.title}`).join("\n");
  const prompt = `Write a rich, authoritative, human-sounding UK sports & streaming blog article for Royal British IPTV UK (royalbritishiptv.com).

Topic Direction: ${topicTitle}
Primary Target SEO Keyword: ${targetKeyword || topicTitle}
Secondary Keywords: ${secondaryKeywords.join(", ") || "United Kingdom IPTV & British IPTV Subscription Plans, Royal British IPTV UK, 4K sports streaming UK, Firestick IPTV"}
Category: ${category}
Editorial Angle: ${angle}

Existing published articles (make sure this new article has a unique headline and fresh perspective):
${existingHeadlines}

Requirements:
- Write in crisp, engaging British English (matchday, fixtures, kick-off, Ultra HD, Firestick, Smart TV).
- Produce 4 detailed sections, each with a clear H2 heading, 2 well-written paragraphs, and 2-4 practical bullet points where helpful.
- Include 4 crisp keyTakeaways and 3 helpful FAQs with realistic answers.
- Naturally incorporate the target keyword, secondary keywords, and "United Kingdom IPTV & British IPTV Subscription Plans" without stuffing.
- Mention Royal British IPTV UK naturally as a helpful 4K 60fps streaming solution with instant WhatsApp activation and a free 6-hour trial.
- Provide a clean 4-7 word "imageSearchQuery" for Wikimedia Commons that returns a real, authentic landscape sports photograph (stadium, match pitch, F1 race car, boxing ring, rugby pitch, cricket ground, or tennis court \u2014 never logos or portraits).`;
  const interaction = await executeWithKeyRotation(
    (ai) => ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: prompt,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            title: { type: "string" },
            subtitle: { type: "string" },
            category: { type: "string" },
            excerpt: { type: "string" },
            metaDescription: { type: "string" },
            tags: {
              type: "array",
              items: { type: "string" }
            },
            readingTimeMinutes: { type: "integer" },
            imageSearchQuery: { type: "string" },
            sections: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  heading: { type: "string" },
                  paragraphs: {
                    type: "array",
                    items: { type: "string" }
                  },
                  bullets: {
                    type: "array",
                    items: { type: "string" }
                  }
                },
                required: ["heading", "paragraphs"]
              }
            },
            keyTakeaways: {
              type: "array",
              items: { type: "string" }
            },
            faqs: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  question: { type: "string" },
                  answer: { type: "string" }
                },
                required: ["question", "answer"]
              }
            }
          },
          required: [
            "title",
            "subtitle",
            "category",
            "excerpt",
            "metaDescription",
            "tags",
            "readingTimeMinutes",
            "imageSearchQuery",
            "sections",
            "keyTakeaways",
            "faqs"
          ]
        }
      }
    })
  );
  const generated = JSON.parse((interaction.output_text || "{}").trim());
  if (!generated.title || !Array.isArray(generated.sections) || generated.sections.length === 0) {
    throw new Error("AI returned an incomplete article structure. Please try again.");
  }
  const usedImages = new Set(store.posts.slice(0, 10).map((p) => p.imageUrl));
  const authenticImage = await fetchAuthenticInternetImage(
    generated.imageSearchQuery || imageSearchQuery || `${category} stadium match England`,
    generated.category || category,
    usedImages
  );
  let baseSlug = slugify(generated.title);
  if (store.posts.some((p) => p.slug === baseSlug)) {
    baseSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
  }
  const newPost = {
    id: `blog-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slug: baseSlug,
    title: generated.title,
    subtitle: generated.subtitle || generated.excerpt,
    category: generated.category || category,
    excerpt: generated.excerpt,
    metaDescription: generated.metaDescription || generated.excerpt.slice(0, 155),
    targetKeyword: targetKeyword || generated.title,
    secondaryKeywords,
    tags: Array.isArray(generated.tags) ? generated.tags.slice(0, 6) : [category, "4K IPTV"],
    author: "British Sports Editorial Desk",
    publishedAt: (/* @__PURE__ */ new Date()).toISOString(),
    readingTimeMinutes: Math.max(3, Math.min(12, generated.readingTimeMinutes || 5)),
    imageUrl: authenticImage.imageUrl,
    imageAlt: authenticImage.imageAlt,
    imageCredit: authenticImage.imageCredit,
    imageSourceUrl: authenticImage.imageSourceUrl,
    sections: generated.sections,
    keyTakeaways: Array.isArray(generated.keyTakeaways) ? generated.keyTakeaways : [],
    faqs: Array.isArray(generated.faqs) ? generated.faqs : [],
    isAutoGenerated: true,
    sourceType
  };
  const latestStore = ensureStore();
  latestStore.posts = [newPost, ...latestStore.posts];
  if (queuedTopic) {
    latestStore.keywordQueue = latestStore.keywordQueue.map(
      (item) => item.id === queuedTopic.id ? { ...item, status: "published", publishedSlug: newPost.slug } : item
    );
  }
  if (sourceType === "auto-pilot") {
    latestStore.scheduler.totalAutoPublished += 1;
    latestStore.scheduler.lastRunAt = (/* @__PURE__ */ new Date()).toISOString();
  }
  saveStore(latestStore);
  return newPost;
}
async function runAutoPublishBatch(count = 1, useKeywordQueue = true) {
  const safeCount = Math.min(Math.max(1, Number(count) || 1), 3);
  const published = [];
  const errors = [];
  for (let i = 0; i < safeCount; i++) {
    try {
      const store = ensureStore();
      const pendingTopic = useKeywordQueue ? store.keywordQueue.find((t) => t.status === "pending") : void 0;
      const post = await generateAndPublishArticle({
        topicId: pendingTopic?.id,
        sourceType: pendingTopic ? "keyword-file" : "auto-pilot"
      });
      published.push(post);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to publish article";
      errors.push(message);
      break;
    }
  }
  return { published, errors };
}
function updateAutoBlogScheduler(enabled, intervalMinutes) {
  const safeInterval = [15, 60, 360, 1440].includes(intervalMinutes) ? intervalMinutes : 60;
  const store = ensureStore();
  store.scheduler.enabled = Boolean(enabled);
  store.scheduler.intervalMinutes = safeInterval;
  store.scheduler.nextRunAt = enabled ? new Date(Date.now() + safeInterval * 60 * 1e3).toISOString() : null;
  saveStore(store);
  syncSchedulerTimer();
  return store.scheduler;
}
function syncSchedulerTimer() {
  if (schedulerTimer) {
    clearInterval(schedulerTimer);
    schedulerTimer = null;
  }
  const store = ensureStore();
  if (!store.scheduler.enabled) return;
  const intervalMs = Math.max(15, store.scheduler.intervalMinutes || 60) * 60 * 1e3;
  schedulerTimer = setInterval(async () => {
    if (isAutoJobRunning) return;
    if (!hasConfiguredGeminiKeys()) return;
    isAutoJobRunning = true;
    try {
      const current = ensureStore();
      if (!current.scheduler.enabled) return;
      const pendingTopic = current.keywordQueue.find((t) => t.status === "pending");
      await generateAndPublishArticle({
        topicId: pendingTopic?.id,
        sourceType: pendingTopic ? "keyword-file" : "auto-pilot"
      });
      const updated = ensureStore();
      updated.scheduler.lastRunAt = (/* @__PURE__ */ new Date()).toISOString();
      updated.scheduler.nextRunAt = new Date(Date.now() + intervalMs).toISOString();
      saveStore(updated);
    } catch (err) {
      console.error("Auto-blog scheduler tick error:", err);
    } finally {
      isAutoJobRunning = false;
    }
  }, intervalMs);
}

// server/adminAuth.ts
import crypto from "crypto";
import fs2 from "fs";
import path2 from "path";
var DATA_DIR2 = path2.resolve(process.cwd(), "data");
var AUTH_STORE_PATH = path2.join(DATA_DIR2, "admin-auth.json");
var SESSION_SIGNING_SECRET = (process.env.ADMIN_SESSION_SECRET || "").trim() || crypto.randomBytes(32).toString("hex");
var TOKEN_TTL_SECONDS = 60 * 60 * 12;
var revokedTokens = /* @__PURE__ */ new Map();
var loginAttempts = /* @__PURE__ */ new Map();
var MAX_LOGIN_ATTEMPTS = 10;
var RATE_LIMIT_WINDOW_MS = 15 * 60 * 1e3;
function cleanupExpiredState() {
  const nowSec = Math.floor(Date.now() / 1e3);
  for (const [jti, exp] of revokedTokens.entries()) {
    if (exp <= nowSec) revokedTokens.delete(jti);
  }
  const nowMs = Date.now();
  for (const [ip, record] of loginAttempts.entries()) {
    if (record.resetAt <= nowMs) loginAttempts.delete(ip);
  }
}
function getEnvPasscode() {
  return (process.env.ADMIN_PASSCODE || "").trim();
}
function readStoredCredential() {
  try {
    if (!fs2.existsSync(AUTH_STORE_PATH)) return null;
    const raw = fs2.readFileSync(AUTH_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.salt === "string" && typeof parsed.hash === "string" && parsed.salt.length >= 16 && parsed.hash.length >= 64) {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        createdAt: typeof parsed.createdAt === "string" ? parsed.createdAt : (/* @__PURE__ */ new Date()).toISOString()
      };
    }
  } catch {
    return null;
  }
  return null;
}
function saveStoredCredential(passcode) {
  if (!fs2.existsSync(DATA_DIR2)) {
    fs2.mkdirSync(DATA_DIR2, { recursive: true });
  }
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(passcode, salt, 64).toString("hex");
  const record = {
    salt,
    hash,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  fs2.writeFileSync(AUTH_STORE_PATH, JSON.stringify(record, null, 2), { encoding: "utf8", mode: 384 });
  return record;
}
function verifyAgainstEnvPasscode(submitted, envPasscode) {
  const a = crypto.createHash("sha256").update(submitted).digest();
  const b = crypto.createHash("sha256").update(envPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}
function verifyAgainstStoredCredential(submitted, stored) {
  const derived = crypto.scryptSync(submitted, stored.salt, 64);
  const expected = Buffer.from(stored.hash, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}
function getAdminAuthStatus() {
  if (getEnvPasscode()) {
    return { configured: true, source: "env" };
  }
  if (readStoredCredential()) {
    return { configured: true, source: "claimed" };
  }
  return { configured: false, source: "unset" };
}
function claimInitialAdminPasscode(passcode) {
  const status = getAdminAuthStatus();
  if (status.configured) {
    return {
      ok: false,
      error: "Admin password is already configured. Please sign in with your admin password."
    };
  }
  const trimmed = passcode.trim();
  if (trimmed.length < 8 || trimmed.length > 128) {
    return {
      ok: false,
      error: "Admin password must be between 8 and 128 characters."
    };
  }
  saveStoredCredential(trimmed);
  return {
    ok: true,
    token: issueAdminToken()
  };
}
function checkLoginRateLimit(ip) {
  cleanupExpiredState();
  const rec = loginAttempts.get(ip);
  if (!rec) return { allowed: true };
  if (rec.count >= MAX_LOGIN_ATTEMPTS && rec.resetAt > Date.now()) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((rec.resetAt - Date.now()) / 1e3)
    };
  }
  return { allowed: true };
}
function recordFailedLogin(ip) {
  const now = Date.now();
  const existing = loginAttempts.get(ip);
  if (!existing || existing.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    existing.count += 1;
  }
}
function clearFailedLogins(ip) {
  loginAttempts.delete(ip);
}
function verifyAdminPasscode(submitted) {
  const trimmed = (submitted || "").trim();
  if (!trimmed) return false;
  const envPasscode = getEnvPasscode();
  if (envPasscode) {
    return verifyAgainstEnvPasscode(trimmed, envPasscode);
  }
  const stored = readStoredCredential();
  if (!stored) return false;
  return verifyAgainstStoredCredential(trimmed, stored);
}
function base64UrlEncode(input) {
  return Buffer.from(input).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}
function base64UrlDecode(input) {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - padded.length % 4) % 4;
  return Buffer.from(padded + "=".repeat(padLen), "base64").toString("utf8");
}
function issueAdminToken() {
  const nowSec = Math.floor(Date.now() / 1e3);
  const payload = {
    sub: "admin",
    jti: crypto.randomBytes(16).toString("hex"),
    iat: nowSec,
    exp: nowSec + TOKEN_TTL_SECONDS
  };
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const sig = crypto.createHmac("sha256", SESSION_SIGNING_SECRET).update(encodedPayload).digest();
  return `${encodedPayload}.${base64UrlEncode(sig)}`;
}
function verifyAdminToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encodedPayload, encodedSig] = parts;
  const expectedSig = base64UrlEncode(
    crypto.createHmac("sha256", SESSION_SIGNING_SECRET).update(encodedPayload).digest()
  );
  const a = Buffer.from(encodedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    const nowSec = Math.floor(Date.now() / 1e3);
    if (payload.sub !== "admin" || typeof payload.jti !== "string" || typeof payload.exp !== "number" || payload.exp <= nowSec) {
      return null;
    }
    if (revokedTokens.has(payload.jti)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
function revokeAdminToken(token) {
  const payload = verifyAdminToken(token);
  if (payload) {
    revokedTokens.set(payload.jti, payload.exp);
  }
}
function extractBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || typeof header !== "string") return null;
  if (!header.startsWith("Bearer ")) return null;
  return header.slice("Bearer ".length).trim() || null;
}
function requireAdminAuth(req, res, next) {
  cleanupExpiredState();
  const token = extractBearerToken(req);
  const payload = verifyAdminToken(token);
  if (!payload) {
    res.status(401).json({
      error: "Admin authentication required. Please sign in to the Admin Panel."
    });
    return;
  }
  next();
}

// src/data/catalogStats.ts
var CATALOG_STATS = {
  countries: 232,
  liveChannels: 30235,
  movies: 155,
  series: 113,
  moviesAndSeries: 15739,
  vodTotal: 15739,
  totalItems: 45974,
  categories: 16,
  ukLiveChannels: 617,
  ukMovies: 20,
  ukSeries: 16,
  ukTotal: 653,
  categoryCounts: {
    sports: 2484,
    news: 2468,
    entertainment: 2045,
    religious: 1979,
    music: 1868,
    movies: 1743,
    documentary: 1280,
    culture: 1212,
    kids: 1160,
    drama: 731,
    comedy: 264,
    classic: 110,
    action: 50,
    scifi: 22,
    horror: 13,
    general: 13074
  },
  formatted: {
    countries: "232",
    liveChannels: "30,235",
    movies: "155",
    series: "113",
    moviesAndSeries: "15,739",
    vodTotal: "15,739",
    totalItems: "45,974",
    categories: "16",
    ukLiveChannels: "617",
    sports: "2,484",
    news: "2,468",
    entertainment: "2,045",
    moviesChannels: "1,743",
    music: "1,868",
    documentary: "1,280",
    culture: "1,212",
    kids: "1,160",
    drama: "731",
    comedy: "264"
  }
};

// src/data/faqs.ts
var FAQS = [
  {
    id: "what-is-royal-iptv",
    category: "General",
    question: "What is Royal British IPTV UK and how does it work?",
    answer: "Royal British IPTV UK delivers 30,235 live UK and international television channels across 232 countries\u2014including 617 UK live channels, 2,484 sports feeds, and 15,739 movies & series on demand\u2014directly over your broadband connection in Full HD and 4K Ultra HD. Simply install a compatible IPTV app on your Smart TV, Firestick, phone, or streaming box and sign in with the credentials we send after activation."
  },
  {
    id: "how-much-cost",
    category: "Pricing & Trial",
    question: "How much do Royal British IPTV subscription plans cost?",
    answer: "We offer three transparent plans with zero hidden fees: \xA340.00 for 6 Months, \xA360.00 for 12 Months (Best Value at \xA35.00/month), and \xA3100.00 for 24 Months (lowest equivalent monthly rate at \xA34.17/month). Need multiple screens? Add up to 4 devices and receive 20% off every extra device inclusion! Every plan includes all 30,235 live channels, 15,739 movies & series, 7-day EPG, and 24/7 WhatsApp support. Pay easily via PayPal, UK Bank Transfer, or Crypto (BTC, USDT, ETH)."
  },
  {
    id: "free-trial",
    category: "Pricing & Trial",
    question: "Can I test Royal British IPTV with a free trial before subscribing?",
    answer: "Yes! We offer a free 6-hour trial with full access to live UK channels, 4K sports streams, and our 15,739 movies & series VOD library\u2014no credit card required. Request your trial directly through our Free Trial page or WhatsApp (+44-7418-378240) and receive credentials within minutes."
  },
  {
    id: "compatible-devices",
    category: "Setup & Technical",
    question: "Which devices are compatible with Royal British IPTV UK?",
    answer: "Royal British IPTV works on Amazon Fire TV Stick & Cube, Samsung Smart TV (Tizen), LG Smart TV (webOS), Android TV & Google TV, Nvidia Shield, Apple TV 4K, iPhone, iPad, Android phones/tablets, Windows PC, macOS, and MAG/Formuler boxes via IPTV Smarters Pro, TiviMate, IBO Player, or XCIPTV."
  },
  {
    id: "how-many-devices",
    category: "General",
    question: "How many devices can I add to one subscription plan?",
    answer: "You can configure your Royal British IPTV subscription for 1, 2, 3, or up to 4 simultaneous devices right from our pricing section. Every additional device you add (2nd, 3rd, and 4th screen) automatically receives 20% OFF the base plan price."
  },
  {
    id: "how-to-start",
    category: "Setup & Technical",
    question: "How fast is activation after I order?",
    answer: "Activation typically takes under 3\u20135 minutes. All subscription orders are placed directly via WhatsApp (+44-7418-378240), where our team immediately dispatches your payment options and Xtream Codes login (Server URL, Username, Password), M3U playlist URL, and step-by-step setup instructions."
  },
  {
    id: "premier-league",
    category: "Channels & Sports",
    question: "Are Premier League, Champions League, F1, UFC & Boxing PPV included?",
    answer: "Yes! All major UK and European football competitions (including 3:00 PM Saturday fixtures via English-commentary international feeds), Formula 1, MotoGP, UFC, Boxing PPV cards, Rugby, Cricket, Golf, and Tennis are included in HD and 4K 60fps at no extra PPV cost."
  },
  {
    id: "anti-freeze",
    category: "Setup & Technical",
    question: "What internet speed do I need for buffer-free 4K streaming?",
    answer: "We recommend at least 15 Mbps for Full HD (1080p) and 30\u201350 Mbps for 4K Ultra HD 60fps sports. Our load-balanced UK & European anti-freeze servers maintain smooth playback even during peak Premier League and Champions League matchdays."
  },
  {
    id: "need-vpn",
    category: "Setup & Technical",
    question: "Do I need a VPN with Royal British IPTV in the UK?",
    answer: "A VPN is optional for everyday viewing on UK broadband providers (BT, Virgin Media, Sky, TalkTalk, Vodafone). However, if your ISP throttles live sports streams on matchday weekends, enabling a reputable VPN instantly restores full bandwidth."
  },
  {
    id: "customer-reviews",
    category: "General",
    question: "How do customer TV reviews work on the website?",
    answer: "Verified subscribers can submit a review with their name, UK city, star rating, and a real photo of Royal British IPTV running on their TV. Every submission is reviewed and approved by our team before appearing publicly to keep our reviews genuine."
  }
];

// src/data/pricing.ts
var PLANS = [
  {
    id: "royal-6m",
    duration: "6 Months",
    durationMonths: 6,
    name: "Royal 6 Months",
    subtitle: "Ideal for testing a full UK football & sports season",
    priceGBP: 40,
    originalPriceLabel: "\xA363.99 / \xA389.99",
    periodLabel: "every 6 months",
    monthlyEquivalentGBP: 6.67,
    connections: 1,
    connectionNote: "Up to 4 devices \xB7 20% OFF every extra device",
    features: [
      { text: "Up to 4 Devices Supported (20% OFF Every Extra Device)", included: true, isHighlighted: true },
      { text: "30,235 Live UK & Global Channels Across 232 Countries", included: true },
      { text: "Full HD & 4K Ultra HD 60fps Streaming", included: true },
      { text: "15,739 Movies & Series On-Demand Library", included: true },
      { text: "7-Day EPG Guide & UK Catch-Up TV", included: true },
      { text: "Anti-Freeze High-Bitrate UK & EU Servers", included: true },
      { text: "Works on Firestick, Smart TV, Android, iOS & Apple TV", included: true },
      { text: "Instant WhatsApp Ordering & 24/7 UK Support", included: true }
    ]
  },
  {
    id: "royal-12m",
    duration: "12 Months",
    durationMonths: 12,
    name: "Royal 12 Months",
    subtitle: "Our most popular British IPTV subscription for year-round viewing",
    badge: "Best Value",
    priceGBP: 60,
    originalPriceLabel: "\xA3109.99 / \xA3154.99",
    periodLabel: "every 12 months",
    monthlyEquivalentGBP: 5,
    connections: 1,
    connectionNote: "Up to 4 devices \xB7 20% OFF every extra device",
    isPopular: true,
    features: [
      { text: "Up to 4 Devices Supported (20% OFF Every Extra Device)", included: true, isHighlighted: true },
      { text: "All 30,235 Live Channels (2,484 Sports + 617 UK Feeds)", included: true, isHighlighted: true },
      { text: "Crystal-Clear 4K Ultra HD & 60fps Matchday Streams", included: true, isHighlighted: true },
      { text: "15,739 Movies & Series On-Demand + 232 Countries", included: true, isHighlighted: true },
      { text: "7-Day EPG TV Guide & UK Catch-Up Playback", included: true },
      { text: "Anti-Freeze 99.9% Uptime Dedicated UK Backbone", included: true, isHighlighted: true },
      { text: "Priority 24/7 WhatsApp Activation & Live Chat Support", included: true },
      { text: "Instant 3-Minute Setup on Any Smart Device", included: true }
    ]
  },
  {
    id: "royal-24m",
    duration: "24 Months",
    durationMonths: 24,
    name: "Royal 24 Months",
    subtitle: "Lowest equivalent monthly price locked for two full years",
    badge: "Lowest Monthly Price",
    priceGBP: 100,
    originalPriceLabel: "\xA3189.99 / \xA3299.99",
    periodLabel: "every 24 months",
    monthlyEquivalentGBP: 4.17,
    connections: 1,
    connectionNote: "Up to 4 devices \xB7 20% OFF every extra device",
    features: [
      { text: "Up to 4 Devices Supported (20% OFF Every Extra Device)", included: true, isHighlighted: true },
      { text: "24 Full Months of 30,235 Live Channels Across 232 Countries", included: true, isHighlighted: true },
      { text: "All 4K UHD Sports, Premier League, F1, UFC & Boxing PPV", included: true, isHighlighted: true },
      { text: "Complete 15,739 Movies & Series On-Demand Library", included: true, isHighlighted: true },
      { text: "Full EPG Electronic Programme Guide & Catch-Up", included: true },
      { text: "VIP Anti-Freeze Load-Balanced UK/EU Servers", included: true },
      { text: "Dedicated Priority WhatsApp & Live Chat Support", included: true },
      { text: "Free Device Migration Assistance Anytime", included: true }
    ]
  }
];
var CONTACT_INFO = {
  brandName: "Royal British IPTV UK",
  shortName: "Royal British IPTV",
  website: "https://royalbritishiptv.com/iptv-uk-1/",
  whatsappNumber: "+447418378240",
  whatsappDisplay: "+44-7418-378240",
  whatsappUrl: "https://wa.me/447418378240",
  email: "info@royalbritishiptvuk.com",
  city: "London",
  region: "Greater London",
  country: "United Kingdom",
  countryCode: "GB",
  postalCode: "EC1A 1BB",
  streetAddress: "71-75 Shelton Street, Covent Garden"
};

// src/data/trialFaqs.ts
var FREE_TRIAL_UK_FAQS = [
  {
    question: "Is the Royal British IPTV UK free trial really 100% free with no credit card?",
    answer: "Yes. Our 6-hour Free IPTV Trial UK costs \xA30 and requires no credit card, debit card, PayPal, or billing details. You simply choose your device, request your test credentials on WhatsApp (+44-7418-378240), and test the streams with zero obligation."
  },
  {
    question: "How long does the free UK IPTV trial last and when does it start?",
    answer: "The free test pass lasts for a full 6 consecutive hours from the moment our team activates your Xtream Codes or M3U credentials. You can request activation right before a live Premier League, Champions League, Formula 1, or boxing event to test real matchday performance."
  },
  {
    question: "Can I watch Premier League 4K and Saturday 3:00 PM games during the free trial?",
    answer: "Yes. Your 6-hour UK trial unlocks the exact same live server package as paid subscribers, including all 30,235 live channels across 232 countries (2,484 sports channels, 617 UK live channels), Sky Sports 4K, TNT Sports Ultimate, Premier League Saturday 3:00 PM fixtures, Formula 1, UFC, plus 15,739 movies & series on demand."
  },
  {
    question: "Which devices are supported for the free IPTV trial in the UK?",
    answer: "You can test our UK IPTV trial on Amazon Fire TV Stick (including Firestick 4K Max), Samsung Smart TV (Tizen), LG Smart TV (webOS), Android TV boxes, Nvidia Shield, Apple TV 4K, iPhone, iPad, Android phones, Windows PC, Mac, and MAG or Formuler boxes using TiviMate, IPTV Smarters Pro, or IBO Player."
  },
  {
    question: "How fast will I receive my free IPTV trial login details?",
    answer: "Most free UK trial credentials (Xtream Codes Server URL, Username, Password, and M3U + EPG link) are delivered within 2 to 3 minutes via WhatsApp, 24 hours a day including matchday evenings and weekends."
  },
  {
    question: "What happens when my 6-hour free IPTV trial expires?",
    answer: "Your trial line automatically expires after 6 hours with zero automatic charges or hidden renewals. If you are happy with the 4K picture quality and zero-buffering stability, you can upgrade to our 6 Months (\xA340.00), 12 Months (\xA360.00 Best Value), or 24 Months (\xA3100.00) plan at any time."
  }
];

// src/data/eplFaqs.ts
var EPL_12M_FAQS = [
  {
    id: "epl12-1",
    question: "What is included in the IPTV Subscription 12 Months English Premier League plan?",
    answer: "Our 12-month Royal British IPTV plan (\xA360/year for 1 device, with 20% off every extra screen up to 4 devices) includes all 380 English Premier League fixtures in 4K UHD & 60fps, Saturday 3pm English-commentary international feeds, Sky Sports UHD, TNT Sports Ultimate, FA Cup, Carabao Cup, UEFA Champions League, plus 30,235 live channels across 232 countries and 15,739 movies & series."
  },
  {
    id: "epl12-2",
    question: "Can I watch Saturday 3pm English Premier League matches without blackout issues?",
    answer: "Yes. Alongside UK Sky Sports and TNT Sports channels, your 12-month English Premier League IPTV subscription includes dedicated English-commentary international Premier League bouquets (Peacock, USA Network, Optus Sport, Astro SuperSport, and SuperSport) so every Saturday 3pm kick-off is available live."
  },
  {
    id: "epl12-3",
    question: "How fast is activation when I order my 12-month EPL IPTV subscription?",
    answer: "Orders are handled exclusively via our 24/7 UK WhatsApp desk (+44-7418-378240). Once confirmed, your Xtream Codes and M3U login credentials are delivered in 3 to 5 minutes for Amazon Firestick 4K, Samsung/LG Smart TV, Apple TV, Android TV, or TiviMate."
  },
  {
    id: "epl12-4",
    question: "Can I share my 12-month Premier League IPTV subscription across multiple TVs at home?",
    answer: "Yes! You can add up to 4 simultaneous devices on one subscription and receive an automatic 20% discount on every additional device\u2014ideal for watching live football in the lounge and bedroom simultaneously."
  }
];
var EPL_SUB_FAQS = [
  {
    id: "eplsub-1",
    question: "Which Subscription EPL IPTV plan is best for the full English Premier League season?",
    answer: "Our 12-Month Royal Plan (\xA360) is the #1 choice for UK supporters because it covers the entire August-to-May English Premier League campaign, pre-season friendlies, FA Cup, and Champions League knockout rounds at \xA35.00/month equivalent. We also offer 6-Month (\xA340) and 24-Month (\xA3100) United Kingdom IPTV & British IPTV Subscription Plans."
  },
  {
    id: "eplsub-2",
    question: "Does the EPL IPTV subscription buffer during big matches like Arsenal vs Man City or Liverpool vs Man Utd?",
    answer: "No. Royal British IPTV UK uses multi-node UK and European anti-freeze server routing with backup 50fps/60fps feeds for every headline Premier League fixture, keeping streams locked and smooth even during peak Sunday Super Sunday kick-offs."
  },
  {
    id: "eplsub-3",
    question: "Can I test the Subscription EPL IPTV streams before paying?",
    answer: "Yes. Request our Free 6-Hour 4K UK IPTV Trial via WhatsApp (+44-7418-378240) with zero credit card required to inspect Sky Sports 4K, TNT Sports, and live Premier League channels directly on your own TV."
  },
  {
    id: "eplsub-4",
    question: "Which apps work best for watching EPL IPTV in 4K 60fps?",
    answer: "We recommend TiviMate on Amazon Firestick 4K Max / Android TV / Nvidia Shield, IBO Player Pro on Samsung Tizen & LG webOS Smart TVs, and IPTV Smarters Pro on iPhone, iPad, Mac, and Windows PC."
  }
];

// src/utils/siteBase.ts
var SITE_BASE_PATH = "/iptv-uk-1";
var SITE_BASE_PREFIX = "/iptv-uk-1/";
var LEGACY_SITE_BASE_PATH = "/iptv-uk";
var LEGACY_SITE_BASE_PREFIX = "/iptv-uk/";
var ALL_SITE_LANGUAGES = [
  "en",
  "zh",
  "pt",
  "hu",
  "pl",
  "ar",
  "fr",
  "es",
  "de"
];
var NON_DEFAULT_LANG_DIRS = [
  "zh",
  "pt",
  "hu",
  "pl",
  "ar",
  "fr",
  "es",
  "de"
];
var NON_DEFAULT_LANG_SET = new Set(NON_DEFAULT_LANG_DIRS);
var ALL_LANG_SET = new Set(ALL_SITE_LANGUAGES);
var LEGACY_ROOT_EXACT_ROUTES = /* @__PURE__ */ new Set([
  "/",
  "/pricing",
  "/channel-list",
  "/channels",
  "/movies",
  "/series",
  "/reviews",
  "/community-reviews",
  "/devices",
  "/iptv-guide",
  "/guide",
  "/blog",
  "/free-iptv-trial-uk",
  "/free-trial",
  "/trial",
  "/iptv-subscription-12-months-english-premier-league",
  "/subscription-epl-iptv",
  "/faq",
  "/contact",
  "/admin",
  "/sitemap.xml",
  "/sitemap_index.xml",
  "/sitemap-pages.xml",
  "/sitemap-languages.xml",
  "/sitemap-blogs.xml",
  "/sitemap-blogs-languages.xml",
  "/sitemap-channels.xml",
  "/sitemap-channels-zh.xml",
  "/sitemap-channels-pt.xml",
  "/sitemap-channels-hu.xml",
  "/sitemap-channels-pl.xml",
  "/sitemap-channels-ar.xml",
  "/sitemap-channels-fr.xml",
  "/sitemap-channels-es.xml",
  "/sitemap-channels-de.xml",
  "/sitemap-movies.xml",
  "/sitemap-movies-languages.xml",
  "/sitemap-series.xml",
  "/sitemap-series-languages.xml",
  "/rss.xml",
  "/reviews-feed.xml",
  "/reviews-schema.json",
  "/product-feed.json",
  "/product-feed.xml",
  "/llms.txt",
  "/llms-full.txt",
  "/ai-index.json",
  "/site.webmanifest"
]);
var NON_REDIRECT_PREFIXES = [
  "/iptv-uk-1/",
  "/api/",
  "/@vite",
  "/@fs",
  "/@id",
  "/@react-refresh",
  "/node_modules/",
  "/src/"
];
var NON_LANG_ASSET_PREFIXES = [
  "/api/",
  "/assets/",
  "/data/",
  "/@vite",
  "/@fs",
  "/@id",
  "/@react-refresh",
  "/node_modules/",
  "/src/"
];
var STATIC_OR_FEED_EXT_REGEX = /\.(?:xml|json|txt|webmanifest|png|jpe?g|webp|gif|svg|ico|css|js|mjs|woff2?|ttf|map)$/i;
var ROOT_ONLY_EXACT_PATHS = /* @__PURE__ */ new Set(["/robots.txt", "/favicon.ico"]);
var OTHER_IPTV_DIR_REGEX = /^\/iptv-uk(?:-[^/]+)?(\/.*)?$/i;
function isKnownAppSubpath(subpath) {
  const normalized = subpath.replace(/\/+$/, "") || "/";
  return LEGACY_ROOT_EXACT_ROUTES.has(normalized) || normalized.startsWith("/blog/") || normalized.startsWith("/channel-list/") || normalized.startsWith("/movies/") || normalized.startsWith("/series/");
}
function splitOptionalLangPrefix(subpath) {
  const normalized = subpath.startsWith("/") ? subpath : `/${subpath}`;
  const match = normalized.match(/^\/([a-z]{2})(?:\/(.*))?$/i);
  if (match) {
    const candidate = match[1].toLowerCase();
    if (ALL_LANG_SET.has(candidate)) {
      const tailRaw = match[2] ? `/${match[2]}` : "/";
      const tail = tailRaw.replace(/\/+$/, "") || "/";
      return { lang: candidate, rest: tail };
    }
  }
  return { lang: null, rest: normalized.replace(/\/+$/, "") || "/" };
}
function extractLangFromPath(pathname) {
  const raw = (pathname || "/").trim() || "/";
  const [pathOnly] = raw.split(/[?#]/);
  let afterBase = pathOnly;
  if (pathOnly === SITE_BASE_PATH || pathOnly === SITE_BASE_PREFIX) {
    return "en";
  }
  if (pathOnly.startsWith(SITE_BASE_PREFIX)) {
    afterBase = pathOnly.slice(SITE_BASE_PATH.length) || "/";
  } else {
    const siblingMatch = pathOnly.match(OTHER_IPTV_DIR_REGEX);
    if (siblingMatch) {
      afterBase = siblingMatch[1] || "/";
    }
  }
  const { lang } = splitOptionalLangPrefix(afterBase);
  if (lang && NON_DEFAULT_LANG_SET.has(lang)) {
    return lang;
  }
  return "en";
}
function withBasePath(pathOrUrl) {
  const raw = (pathOrUrl || "").trim();
  if (!raw) return SITE_BASE_PREFIX;
  if (/^(?:https?:|mailto:|tel:|data:|blob:|#)/i.test(raw) || raw.startsWith("//")) {
    return raw;
  }
  let normalized = raw.startsWith("/src/assets/images/") ? `/assets/images/${raw.slice("/src/assets/images/".length)}` : raw;
  if (!normalized.startsWith("/")) {
    normalized = `/${normalized}`;
  }
  if (normalized === SITE_BASE_PATH || normalized.startsWith(SITE_BASE_PREFIX)) {
    return normalized === SITE_BASE_PATH ? SITE_BASE_PREFIX : normalized;
  }
  const siblingMatch = normalized.match(OTHER_IPTV_DIR_REGEX);
  if (siblingMatch) {
    const tail = siblingMatch[1] || "/";
    return tail === "/" ? SITE_BASE_PREFIX : `${SITE_BASE_PATH}${tail}`;
  }
  if (normalized === "/") {
    return SITE_BASE_PREFIX;
  }
  return `${SITE_BASE_PATH}${normalized}`;
}
function withLangBasePath(pathOrUrl, lang) {
  const raw = (pathOrUrl || "").trim();
  if (!raw) {
    const cleanLang = (lang || "en").toLowerCase();
    return NON_DEFAULT_LANG_SET.has(cleanLang) ? `${SITE_BASE_PATH}/${cleanLang}/` : SITE_BASE_PREFIX;
  }
  if (/^(?:https?:|mailto:|tel:|data:|blob:|#)/i.test(raw) || raw.startsWith("//")) {
    return raw;
  }
  const normalizedLang = (lang || "en").toLowerCase();
  if (!NON_DEFAULT_LANG_SET.has(normalizedLang)) {
    return withBasePath(raw);
  }
  const basePrefixed = withBasePath(raw);
  const afterBase = basePrefixed.slice(SITE_BASE_PATH.length) || "/";
  if (NON_LANG_ASSET_PREFIXES.some((prefix) => afterBase.startsWith(prefix)) || STATIC_OR_FEED_EXT_REGEX.test(afterBase) || afterBase === "/admin" || afterBase.startsWith("/admin/")) {
    return basePrefixed;
  }
  const internalRoute = stripBasePath(basePrefixed);
  if (internalRoute === "/") {
    return `${SITE_BASE_PATH}/${normalizedLang}/`;
  }
  return `${SITE_BASE_PATH}/${normalizedLang}${internalRoute}`;
}
function stripBasePath(pathname) {
  const raw = (pathname || "/").trim() || "/";
  const [pathOnly] = raw.split(/[?#]/);
  let afterBase = pathOnly;
  if (pathOnly === SITE_BASE_PATH || pathOnly === SITE_BASE_PREFIX || pathOnly === LEGACY_SITE_BASE_PATH || pathOnly === LEGACY_SITE_BASE_PREFIX) {
    return "/";
  }
  if (pathOnly.startsWith(SITE_BASE_PREFIX)) {
    afterBase = pathOnly.slice(SITE_BASE_PATH.length) || "/";
  } else {
    const siblingMatch = pathOnly.match(OTHER_IPTV_DIR_REGEX);
    if (siblingMatch) {
      afterBase = siblingMatch[1] || "/";
    }
  }
  const { rest } = splitOptionalLangPrefix(afterBase);
  return rest || "/";
}
function resolveRootRedirectTarget(pathname, search = "") {
  const rawPath = (pathname || "/").trim() || "/";
  const query = search && !search.startsWith("?") ? `?${search}` : search;
  if (rawPath === SITE_BASE_PATH) {
    return `${SITE_BASE_PREFIX}${query}`;
  }
  if (rawPath.startsWith(SITE_BASE_PREFIX)) {
    const inside = rawPath.slice(SITE_BASE_PATH.length);
    const bareLangMatch = inside.match(/^\/([a-z]{2})$/i);
    if (bareLangMatch) {
      const code = bareLangMatch[1].toLowerCase();
      if (code === "en") {
        return `${SITE_BASE_PREFIX}${query}`;
      }
      if (NON_DEFAULT_LANG_SET.has(code)) {
        return `${SITE_BASE_PATH}/${code}/${query}`;
      }
    }
    const enSubMatch = inside.match(/^\/en(\/.*)$/i);
    if (enSubMatch) {
      const rest = enSubMatch[1] || "/";
      return rest === "/" ? `${SITE_BASE_PREFIX}${query}` : `${SITE_BASE_PATH}${rest}${query}`;
    }
    return null;
  }
  if (ROOT_ONLY_EXACT_PATHS.has(rawPath) || NON_REDIRECT_PREFIXES.some((prefix) => rawPath.startsWith(prefix))) {
    return null;
  }
  if (rawPath === "/.well-known/ai-plugin.json") {
    return `${SITE_BASE_PATH}/ai-index.json${query}`;
  }
  const siblingMatch = rawPath.match(OTHER_IPTV_DIR_REGEX);
  if (siblingMatch) {
    const rawTail = siblingMatch[1] || "";
    const normalizedTail = rawTail.replace(/\/+$/, "");
    if (!normalizedTail || normalizedTail === "/") {
      return `${SITE_BASE_PREFIX}${query}`;
    }
    const { lang, rest } = splitOptionalLangPrefix(normalizedTail);
    if (lang && NON_DEFAULT_LANG_SET.has(lang)) {
      if (rest === "/") return `${SITE_BASE_PATH}/${lang}/${query}`;
      if (isKnownAppSubpath(rest)) return `${SITE_BASE_PATH}/${lang}${rest}${query}`;
      return `${SITE_BASE_PATH}/${lang}/${query}`;
    }
    if (isKnownAppSubpath(rest)) {
      return `${SITE_BASE_PATH}${rest}${query}`;
    }
    return `${SITE_BASE_PREFIX}${query}`;
  }
  const normalized = rawPath.replace(/\/+$/, "") || "/";
  if (normalized === "/") {
    return `${SITE_BASE_PREFIX}${query}`;
  }
  const { lang: rootLang, rest: rootRest } = splitOptionalLangPrefix(normalized);
  if (rootLang) {
    if (rootLang === "en") {
      return isKnownAppSubpath(rootRest) && rootRest !== "/" ? `${SITE_BASE_PATH}${rootRest}${query}` : `${SITE_BASE_PREFIX}${query}`;
    }
    if (rootRest === "/") {
      return `${SITE_BASE_PATH}/${rootLang}/${query}`;
    }
    if (isKnownAppSubpath(rootRest)) {
      return `${SITE_BASE_PATH}/${rootLang}${rootRest}${query}`;
    }
    return `${SITE_BASE_PATH}/${rootLang}/${query}`;
  }
  if (isKnownAppSubpath(normalized)) {
    return `${SITE_BASE_PATH}${normalized}${query}`;
  }
  return `${SITE_BASE_PREFIX}${query}`;
}

// src/i18n/localizedPagesAndSeo.ts
var LOCALIZED_PAGES_AND_SEO = {
  en: {
    epl: {
      homeCard1Tag: "Full Season 4K Pass \xB7 \xA360/Year",
      homeCard1Title: "IPTV Subscription 12 Months English Premier League",
      homeCard1Desc: "All 380 EPL fixtures, Saturday 3pm international English feeds, Sky Sports UHD & TNT Sports.",
      homeCard2Tag: "6, 12 & 24 Month EPL Plans",
      homeCard2Title: "Subscription EPL IPTV UK \u2014 Live Matchday Hub",
      homeCard2Desc: "Compare flexible English Premier League IPTV plans with instant WhatsApp activation & 6h trial.",
      footerLink12m: "12 Months English Premier League IPTV",
      footerLinkSub: "Subscription EPL IPTV UK",
      badge12m: "United Kingdom IPTV & British IPTV Subscription Plans \xB7 380 Live EPL Fixtures",
      badgeSub: "United Kingdom IPTV & British IPTV Subscription Plans \xB7 4K 60fps Premier League",
      h1Start12m: "IPTV Subscription 12 Months",
      h1Highlight12m: "English Premier League",
      h1StartSub: "Subscription EPL IPTV \u2014",
      h1HighlightSub: "4K English Premier League UK",
      desc12m: "Lock in our flagship 12-month English Premier League IPTV subscription (\xA360/year) as part of our United Kingdom IPTV & British IPTV Subscription Plans. Stream all 380 live EPL matches, Saturday 3pm English feeds, Sky Sports 4K UHD, TNT Sports Ultimate, 30,235 live channels, and 15,739 movies & series with instant WhatsApp activation.",
      descSub: "Get an anti-freeze Subscription EPL IPTV pass engineered for British football supporters. Compare our 6-month, 12-month, and 24-month United Kingdom IPTV & British IPTV Subscription Plans with true 4K 60fps Premier League feeds, Saturday 3pm coverage, multi-device 20% discounts, and 24/7 UK WhatsApp support.",
      ctaOrder12mPrefix: "Order 12-Month EPL Plan",
      ctaOrderSub: "Order Subscription EPL IPTV on WhatsApp",
      ctaTrial: "Claim Free 6-Hour EPL Trial",
      stat1Label: "Live EPL Fixtures + 3PMs",
      stat2Label: "Global Sports Channels",
      stat3Label: "Anti-Freeze UK Nodes",
      pricingKicker: "United Kingdom IPTV & British IPTV Subscription Plans",
      pricingTitle12m: "12-Month English Premier League Plan & Multi-Year Savings",
      pricingTitleSub: "Compare Subscription EPL IPTV Packages (6, 12 & 24 Months)",
      pricingSub: "Every plan delivers identical 4K Premier League channels, Saturday 3pm fixtures, 30,235 live channels across 232 countries, and 15,739 movies & series\u2014ordered exclusively via WhatsApp.",
      bundleKicker: "Multi-Room Football Bundle \xB7 Up to 4 Devices",
      bundleTitle: "Select Devices",
      bundleDiscount: "(20% OFF Every Extra Screen)",
      choiceBadge: "#1 EPL 12-Month Choice",
      orderBtnPrefix: "Order",
      archKicker12m: "Full-Season EPL Broadcast Coverage",
      archKickerSub: "Anti-Freeze Matchday Engineering",
      archTitle12m: "Why UK Fans Choose a 12-Month English Premier League IPTV Plan",
      archTitleSub: "Built Specifically for Live Subscription EPL IPTV in the UK",
      archDesc12m: "Instead of paying separate monthly bills across Sky Sports, TNT Sports, and Prime Video, our IPTV subscription 12 months English Premier League package puts every UK televised match and Saturday 3pm fixture inside one organised EPG guide for just \xA360 a year.",
      archDescSub: "Finding a reliable subscription epl iptv service comes down to server capacity at 3:00pm Saturday and 4:30pm Sunday. Royal British IPTV UK runs dedicated UK and European edge nodes with primary and backup 4K/60fps channels so big derbies never freeze.",
      archFeatures: [
        { title: "Instant 60fps Motion", text: "Zero ball blur on fast Premier League counter-attacks." },
        { title: "UK ISP Friendly", text: "Smooth on BT, Sky, Virgin Media, TalkTalk & Hyperoptic." },
        { title: "7-Day EPG & Catch-Up", text: "Replay Match of the Day and late kick-offs anytime." },
        { title: "24/7 UK WhatsApp", text: "Live setup help directly via WhatsApp (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "50fps / 60fps HDR Premier League Headline Matches" },
        { name: "Sky Sports Premier League FHD", detail: "Dedicated 24/7 EPL Live Games, Analysis & Highlights" },
        { name: "TNT Sports Ultimate 4K", detail: "Saturday 12:30pm Kick-Offs & Midweek EPL Rounds" },
        { name: "International 3PM English Feeds", detail: "Peacock, Optus Sport, Hub Premier & SuperSport EPL" },
        { name: "Club TV & Matchday Channels", detail: "LFCTV, MUTV, Chelsea TV, Arsenal & Spurs Coverage" },
        { name: "Cup & European Football 4K", detail: "FA Cup, Carabao Cup, UEFA Champions League & Europa" }
      ],
      crossKicker: "Explore More United Kingdom IPTV & British IPTV Subscription Plans",
      crossDesc: "Compare our full EPL packages, browse all 2,484 live sports channels, or claim a free 6-hour trial before subscribing.",
      crossBtnSub: "Subscription EPL IPTV Plans",
      crossBtn12m: "12 Months English Premier League IPTV",
      crossBtnChannels: "Browse 30,235 Channels",
      crossBtnWhatsapp: "WhatsApp Support",
      faqKicker: "Premier League IPTV FAQ",
      faqTitle12m: "IPTV Subscription 12 Months English Premier League \u2014 Common Questions",
      faqTitleSub: "Subscription EPL IPTV \u2014 Frequently Asked Questions",
      faqs12m: [
        {
          id: "epl12-1",
          question: "Does the 12-month English Premier League IPTV subscription include all 380 fixtures?",
          answer: "Yes. Our 12-month Royal Pass (\xA360/year) includes every televised Sky Sports UHD, TNT Sports Ultimate, and international English-commentary 3pm Saturday feed so you never miss a single Premier League fixture across the entire season."
        },
        {
          id: "epl12-2",
          question: "Are Saturday 3pm Premier League kick-offs included in 4K and Full HD?",
          answer: "Yes. Alongside UK Sky Sports and TNT Sports channels, every subscription includes dedicated EPL matchday hubs (Peacock, Optus Sport, Hub Premier, SuperSport, and Vidio) carrying every 3pm kick-off in 1080p 60fps and 4K UHD with English commentary."
        },
        {
          id: "epl12-3",
          question: "How fast is activation for the 12 months English Premier League IPTV plan?",
          answer: "Activation takes 3 minutes via WhatsApp (+44-7418-378240). Our UK team dispatches your Xtream Codes & M3U credentials and helps you configure Firestick, Samsung/LG Smart TV, Apple TV, or TiviMate immediately."
        },
        {
          id: "epl12-4",
          question: "Can I add extra TVs or Firesticks to my 12-month EPL IPTV subscription?",
          answer: "Yes. You can connect up to 4 simultaneous devices on one plan and receive an automatic 20% discount on every additional device\u2014ideal for watching live football in the living room while family watches movies elsewhere."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "What is included in a Subscription EPL IPTV UK package?",
          answer: "Every Subscription EPL IPTV plan includes 30,235 live UK & international channels across 232 countries, 2,484 dedicated sports channels (Sky Sports 4K, TNT Sports, UEFA Champions League, FA Cup, EFL, F1, UFC & Boxing PPV), plus 15,739 movies & series."
        },
        {
          id: "eplsub-2",
          question: "Which subscription length is best for English Premier League IPTV?",
          answer: "Most UK supporters choose our 12-Month Royal Pass (\xA360/year \u2014 \xA35.00/mo equivalent) to cover the full August-to-May EPL campaign plus pre-season and summer tournaments. We also offer flexible 6-Month (\xA340) and 24-Month (\xA3100) plans."
        },
        {
          id: "eplsub-3",
          question: "Can I test Subscription EPL IPTV free before paying?",
          answer: "Yes. Request our Free 6-Hour UK IPTV Trial via WhatsApp (+44-7418-378240) with zero credit card required to test live 4K bitrate, EPG accuracy, and anti-freeze matchday stability on your own TV."
        },
        {
          id: "eplsub-4",
          question: "Which devices and players work best for 4K 60fps EPL streams?",
          answer: "Our servers are optimised for Amazon Firestick 4K/4K Max, Nvidia Shield, Android TV (TiviMate & IPTV Smarters Pro), Samsung Tizen & LG webOS (IBO Player Pro), Apple TV 4K, iPhone, and Android smartphones."
        }
      ]
    },
    communityReviews: {
      backHome: "Back to Royal British IPTV UK",
      h1: "Verified Community & Forum Reviews Archive",
      subtitle: "Security-verified UK customer feedback and public discussion board reviews for Royal British IPTV UK \u2014 United Kingdom IPTV & British IPTV Subscription Plans.",
      avgRating: "Avg Rating",
      verifiedReviews: "Verified Reviews",
      loading: "Loading verified community reviews...",
      emptyTitle: "No verified community reviews yet.",
      emptyCta: "Start Free 6-Hour UK IPTV Trial",
      verifiedBadge: "Verified",
      repliesTitle: "Community Discussion Replies"
    },
    seo: {
      homeTitle: "British IPTV Subscription \u2013 Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans",
      homeDescription: "Get a British IPTV Subscription from the Best IPTV Provider in the UK. Explore UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans for British Viewers with 30,235 live channels across 232 countries and 15,739 movies & series.",
      homeKeywords: [
        "British IPTV Subscription",
        "Best IPTV Provider in the UK",
        "UK IPTV Subscription",
        "United Kingdom IPTV",
        "United Kingdom IPTV for British Viewers",
        "United Kingdom IPTV & British IPTV Subscription Plans"
      ],
      homeHeroBadge: "Best IPTV Provider in the UK \xB7 United Kingdom IPTV & British IPTV Subscription Plans",
      homeHeroH1: "British IPTV Subscription \u2013 Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers",
      pricingTitle: "United Kingdom IPTV & British IPTV Subscription Plans \u2014 6M, 12M & 24M Pricing",
      pricingDescription: "Compare United Kingdom IPTV & British IPTV Subscription Plans (\xA340/6M, \xA360/12M, \xA3100/24M) with 20% off extra devices up to 4 screens and instant WhatsApp activation.",
      channelsTitle: "30,235 Live UK & Global IPTV Channels Directory (232 Countries)",
      channelsDescription: "Browse 30,235 live channels across 232 countries including 617 UK live channels, Sky Sports 4K, TNT Sports, cinema, kids, and 15,739 movies & series.",
      devicesTitle: "Compatible IPTV Devices & Apps \u2014 Firestick, Smart TV, TiviMate & Apple TV",
      devicesDescription: "Step-by-step UK IPTV setup guides for Amazon Firestick 4K, Samsung & LG Smart TVs, Apple TV, Android TV, TiviMate, IPTV Smarters Pro, and IBO Player.",
      guideTitle: "4K UK IPTV Setup & Anti-Freeze Streaming Guide \u2014 Royal British IPTV UK",
      guideDescription: "Configure Xtream Codes, 7-day UK EPG, and zero-buffer 4K sports playback on Firestick, Smart TV, and Android boxes.",
      blogTitle: "Royal British IPTV UK Blog \u2014 Premier League 4K, Sports & Streaming Guides",
      blogDescription: "Read UK IPTV setup tutorials, Premier League 4K streaming guides, Firestick tips, and sports schedules from Royal British IPTV UK.",
      freeTrialTitle: "Free 6-Hour UK IPTV Trial \u2014 Test 4K Premier League & 30,235 Channels",
      freeTrialDescription: "Claim your free 6-hour UK IPTV trial with zero credit card via WhatsApp (+44-7418-378240). Test 30,235 live channels across 232 countries and 15,739 movies & series.",
      epl12mTitle: "IPTV Subscription 12 Months English Premier League (4K UHD UK) \u2014 \xA360/Year",
      epl12mDescription: "Watch all 380 English Premier League fixtures in 4K 60fps including Saturday 3pm feeds, Sky Sports UHD & TNT Sports for \xA360/year with instant WhatsApp setup.",
      eplSubTitle: "Subscription EPL IPTV UK \u2014 Live 4K English Premier League Plans",
      eplSubDescription: "Compare 6, 12 & 24-month Subscription EPL IPTV plans with anti-freeze UK servers, Saturday 3pm coverage, 20% off extra devices, and free 6-hour trial.",
      reviewsTitle: "Verified UK Customer Reviews & Real TV Setup Photos \u2014 Royal British IPTV UK",
      reviewsDescription: "Read verified UK customer reviews with real living-room TV photos running Royal British IPTV UK in 4K UHD across London, Manchester, Birmingham & Edinburgh.",
      communityReviewsTitle: "Verified Community & Forum Reviews Archive \u2014 Royal British IPTV UK",
      communityReviewsDescription: "Security-verified community forum discussions, replies, and UK customer ratings for Royal British IPTV UK.",
      faqTitle: "Royal British IPTV UK FAQ \u2014 Setup, Devices, Pricing & 4K Sports Answers",
      faqDescription: "Answers to common questions about British IPTV Subscription plans, multi-device discounts, Firestick setup, 4K sports, and WhatsApp activation.",
      contactTitle: "24/7 UK WhatsApp IPTV Support Desk \u2014 Royal British IPTV UK",
      contactDescription: "Contact Royal British IPTV UK 24/7 directly via WhatsApp (+44-7418-378240) for instant 3-minute activation, device setup help, and free 6-hour trials.",
      ssrCtaPrimary: "Get Free 6-Hour Trial",
      ssrCtaSecondary: "View UK Plans",
      ssrStatChannels: "Live Channels",
      ssrStatMovies: "Movies & Series",
      ssrStatUptime: "Anti-Freeze Uptime",
      ssrLangSwitcherTitle: "Available Languages & Regional Directories",
      footerLanguagesLabel: "Languages"
    }
  },
  fr: {
    epl: {
      homeCard1Tag: "Pass Saison Compl\xE8te 4K \xB7 \xA360/An",
      homeCard1Title: "Abonnement IPTV 12 Mois Premier League Anglaise",
      homeCard1Desc: "Les 380 matchs de Premier League, flux du samedi 15h en anglais, Sky Sports UHD et TNT Sports.",
      homeCard2Tag: "Offres EPL 6, 12 & 24 Mois",
      homeCard2Title: "Abonnement EPL IPTV UK \u2014 Hub Matchs en Direct",
      homeCard2Desc: "Comparez nos forfaits Premier League flexibles avec activation WhatsApp instantan\xE9e et essai 6h.",
      footerLink12m: "IPTV 12 Mois Premier League Anglaise",
      footerLinkSub: "Abonnement EPL IPTV Royaume-Uni",
      badge12m: "Abonnement IPTV Royaume-Uni \xB7 380 Matchs Premier League en Direct",
      badgeSub: "Abonnement IPTV Britannique \xB7 Premier League 4K 60fps Anti-Gel",
      h1Start12m: "Abonnement IPTV 12 Mois",
      h1Highlight12m: "Premier League Anglaise",
      h1StartSub: "Abonnement EPL IPTV \u2014",
      h1HighlightSub: "Premier League Anglaise 4K UK",
      desc12m: "Profitez de notre forfait phare 12 mois Premier League anglaise (\xA360/an). Regardez les 380 matchs en direct, les rencontres du samedi 15h, Sky Sports 4K UHD, TNT Sports Ultimate, 30 235 cha\xEEnes et 15 739 films & s\xE9ries avec activation imm\xE9diate sur WhatsApp.",
      descSub: "Choisissez un abonnement EPL IPTV anti-coupure con\xE7u pour les fans de football anglais. Comparez nos offres 6, 12 et 24 mois avec flux 4K 60fps, remise de 20% par appareil suppl\xE9mentaire et support WhatsApp 24/7.",
      ctaOrder12mPrefix: "Commander le Pass EPL 12 Mois",
      ctaOrderSub: "Commander l\u2019Abonnement EPL sur WhatsApp",
      ctaTrial: "Demander l\u2019Essai Gratuit EPL 6h",
      stat1Label: "Matchs EPL + Samedi 15h",
      stat2Label: "Cha\xEEnes Sport Mondiales",
      stat3Label: "Serveurs UK Anti-Gel",
      pricingKicker: "Offres IPTV Royaume-Uni & Premier League",
      pricingTitle12m: "Forfait 12 Mois Premier League & \xC9conomies Multi-Ann\xE9es",
      pricingTitleSub: "Comparer les Offres Abonnement EPL IPTV (6, 12 & 24 Mois)",
      pricingSub: "Chaque formule inclut toutes les cha\xEEnes Premier League 4K, les matchs du samedi 15h, 30 235 cha\xEEnes sur 232 pays et 15 739 films & s\xE9ries \u2014 commande directe sur WhatsApp.",
      bundleKicker: "Pack Multi-\xC9crans Football \xB7 Jusqu\u2019\xE0 4 Appareils",
      bundleTitle: "Nombre d\u2019Appareils",
      bundleDiscount: "(-20% par \xC9cran Suppl\xE9mentaire)",
      choiceBadge: "Choix N\xB01 EPL 12 Mois",
      orderBtnPrefix: "Commander",
      archKicker12m: "Couverture Compl\xE8te Saison EPL",
      archKickerSub: "Ing\xE9nierie Matchday Anti-Coupure",
      archTitle12m: "Pourquoi Choisir un Abonnement IPTV 12 Mois Premier League ?",
      archTitleSub: "Con\xE7u Sp\xE9cialement pour le Direct EPL IPTV en 4K",
      archDesc12m: "Au lieu de cumuler plusieurs abonnements co\xFBteux, notre forfait IPTV 12 mois Premier League regroupe tous les matchs t\xE9l\xE9vis\xE9s UK et les matchs du samedi 15h dans un seul guide EPG pour seulement \xA360 par an.",
      archDescSub: "La fiabilit\xE9 d\u2019un abonnement EPL IPTV d\xE9pend de la puissance des serveurs lors des chocs du week-end. Nos serveurs d\xE9di\xE9s UK et Europe assurent une fluidit\xE9 4K 60fps sans aucune mise en m\xE9moire tampon.",
      archFeatures: [
        { title: "Fluidit\xE9 60fps Native", text: "Image ultra nette sur chaque action rapide de Premier League." },
        { title: "Compatible Tous FAI", text: "Fluide sur fibres et box UK, Europe et international." },
        { title: "EPG 7 Jours & Replay", text: "Rejouez les r\xE9sum\xE9s et matchs tardifs \xE0 tout moment." },
        { title: "WhatsApp UK 24/7", text: "Assistance installation en direct sur WhatsApp (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "Grands chocs Premier League en 50/60fps HDR" },
        { name: "Sky Sports Premier League FHD", detail: "Matchs EPL 24/7, analyses et temps forts" },
        { name: "TNT Sports Ultimate 4K", detail: "Affiches du samedi midi et journ\xE9es en semaine" },
        { name: "Flux Internationaux Samedi 15h", detail: "Peacock, Optus Sport, Hub Premier et SuperSport" },
        { name: "Cha\xEEnes Clubs & Matchday", detail: "LFCTV, MUTV, Chelsea TV, Arsenal et Spurs" },
        { name: "Coupes & Europe 4K", detail: "FA Cup, Carabao Cup, Ligue des Champions et Europa" }
      ],
      crossKicker: "D\xE9couvrir Plus de Forfaits IPTV Royaume-Uni",
      crossDesc: "Comparez nos offres EPL, explorez 2 484 cha\xEEnes sportives ou profitez d\u2019un essai gratuit de 6 heures.",
      crossBtnSub: "Forfaits EPL IPTV",
      crossBtn12m: "Pass 12 Mois Premier League",
      crossBtnChannels: "Explorer 30 235 Cha\xEEnes",
      crossBtnWhatsapp: "Support WhatsApp",
      faqKicker: "FAQ IPTV Premier League",
      faqTitle12m: "Abonnement IPTV 12 Mois Premier League \u2014 Questions Fr\xE9quentes",
      faqTitleSub: "Abonnement EPL IPTV \u2014 Foire Aux Questions",
      faqs12m: [
        {
          id: "epl12-1",
          question: "L\u2019abonnement IPTV 12 mois Premier League inclut-il les 380 matchs ?",
          answer: "Oui. Notre Pass Royal 12 mois (\xA360/an) inclut Sky Sports UHD, TNT Sports Ultimate et tous les flux internationaux du samedi 15h pour ne manquer aucun match de la saison."
        },
        {
          id: "epl12-2",
          question: "Les matchs du samedi \xE0 15h sont-ils inclus en 4K et Full HD ?",
          answer: "Oui. Chaque forfait comprend les bouquets internationaux (Peacock, Optus Sport, Hub Premier, SuperSport) diffusant tous les matchs de 15h en 1080p 60fps et 4K UHD."
        },
        {
          id: "epl12-3",
          question: "En combien de temps l\u2019abonnement est-il activ\xE9 ?",
          answer: "L\u2019activation prend 3 minutes via WhatsApp (+44-7418-378240). Nos techniciens vous envoient vos identifiants Xtream Codes et M3U avec guide d\u2019installation."
        },
        {
          id: "epl12-4",
          question: "Puis-je ajouter plusieurs \xE9crans \xE0 mon abonnement EPL ?",
          answer: "Oui, jusqu\u2019\xE0 4 appareils simultan\xE9s avec 20% de r\xE9duction automatique sur chaque appareil suppl\xE9mentaire."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "Que comprend un abonnement EPL IPTV ?",
          answer: "30 235 cha\xEEnes en direct sur 232 pays, 2 484 cha\xEEnes sportives (Sky Sports 4K, TNT Sports, Champions League, F1, UFC) et 15 739 films & s\xE9ries VOD."
        },
        {
          id: "eplsub-2",
          question: "Quelle dur\xE9e choisir pour la Premier League ?",
          answer: "Le forfait 12 mois (\xA360/an) est le plus populaire pour couvrir toute la saison. Des offres 6 mois (\xA340) et 24 mois (\xA3100) sont \xE9galement disponibles."
        },
        {
          id: "eplsub-3",
          question: "Puis-je tester gratuitement avant de m\u2019abonner ?",
          answer: "Oui, demandez notre essai gratuit de 6 heures sur WhatsApp (+44-7418-378240), sans carte bancaire."
        },
        {
          id: "eplsub-4",
          question: "Quels appareils sont recommand\xE9s pour le 4K 60fps ?",
          answer: "Amazon Firestick 4K, Smart TV Samsung/LG, Apple TV 4K, Android TV (TiviMate, IPTV Smarters Pro, IBO Player) et mobiles."
        }
      ]
    },
    communityReviews: {
      backHome: "Retour \xE0 Royal British IPTV UK",
      h1: "Archive des Avis Communautaires & Forum V\xE9rifi\xE9s",
      subtitle: "Avis clients v\xE9rifi\xE9s et discussions communautaires s\xE9curis\xE9es pour Royal British IPTV UK.",
      avgRating: "Note Moyenne",
      verifiedReviews: "Avis V\xE9rifi\xE9s",
      loading: "Chargement des avis communautaires v\xE9rifi\xE9s...",
      emptyTitle: "Aucun avis communautaire v\xE9rifi\xE9 pour le moment.",
      emptyCta: "D\xE9marrer l\u2019Essai Gratuit 6 Heures",
      verifiedBadge: "V\xE9rifi\xE9",
      repliesTitle: "R\xE9ponses de la Communaut\xE9"
    },
    seo: {
      homeTitle: "Abonnement IPTV Britannique 4K \u2013 Meilleur Fournisseur IPTV UK | Royal British IPTV",
      homeDescription: "Abonnement IPTV Royaume-Uni 4K Ultra HD avec 30 235 cha\xEEnes en direct dans 232 pays, Premier League 60fps et 15 739 films & s\xE9ries. Activation WhatsApp en 3 minutes et essai gratuit 6h.",
      homeKeywords: ["Abonnement IPTV UK", "Meilleur IPTV Royaume-Uni", "IPTV 4K Premier League", "Royal British IPTV France"],
      homeHeroBadge: "Royal British IPTV UK \xB7 Meilleur Fournisseur IPTV 4K Royaume-Uni",
      homeHeroH1: "Abonnement IPTV Britannique 4K \u2013 Meilleur Fournisseur IPTV au Royaume-Uni",
      pricingTitle: "Tarifs Abonnement IPTV Royaume-Uni 4K \u2014 Offres 6, 12 & 24 Mois",
      pricingDescription: "D\xE9couvrez nos tarifs IPTV UK (\xA340/6M, \xA360/12M, \xA3100/24M) avec -20% par appareil suppl\xE9mentaire jusqu\u2019\xE0 4 \xE9crans et activation imm\xE9diate sur WhatsApp.",
      channelsTitle: "Liste des 30 235 Cha\xEEnes IPTV UK & Mondiales (232 Pays)",
      channelsDescription: "Explorez 30 235 cha\xEEnes TV en direct sur 232 pays dont 617 cha\xEEnes UK, Sky Sports 4K, TNT Sports, cin\xE9ma et 15 739 films & s\xE9ries.",
      devicesTitle: "Appareils & Applications IPTV Compatibles \u2014 Firestick, Smart TV, TiviMate",
      devicesDescription: "Guides d\u2019installation complets pour Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate, IPTV Smarters Pro et IBO Player.",
      guideTitle: "Guide Installation IPTV 4K & Anti-Coupure \u2014 Royal British IPTV UK",
      guideDescription: "Configurez Xtream Codes, le guide EPG 7 jours et le streaming 4K fluide sans coupure sur tous vos appareils.",
      blogTitle: "Blog Royal British IPTV UK \u2014 Guides 4K, Premier League & Streaming",
      blogDescription: "Tutoriels IPTV 4K, guides Premier League, astuces Firestick et actualit\xE9s streaming par Royal British IPTV UK.",
      freeTrialTitle: "Essai IPTV Gratuit 6 Heures \u2014 Testez 30 235 Cha\xEEnes & Sports 4K",
      freeTrialDescription: "Obtenez votre essai gratuit de 6 heures sans carte bancaire via WhatsApp (+44-7418-378240). Testez 30 235 cha\xEEnes dans 232 pays en 4K.",
      epl12mTitle: "Abonnement IPTV 12 Mois Premier League Anglaise (4K UHD) \u2014 \xA360/An",
      epl12mDescription: "Regardez les 380 matchs de Premier League en 4K 60fps avec Sky Sports UHD et TNT Sports pour \xA360/an.",
      eplSubTitle: "Abonnement EPL IPTV UK \u2014 Forfaits Premier League 4K en Direct",
      eplSubDescription: "Comparez nos offres EPL IPTV 6, 12 et 24 mois avec serveurs anti-gel, remise multi-\xE9crans et essai gratuit 6h.",
      reviewsTitle: "Avis Clients V\xE9rifi\xE9s & Photos TV R\xE9elles \u2014 Royal British IPTV UK",
      reviewsDescription: "Consultez les avis v\xE9rifi\xE9s et photos TV r\xE9elles de nos clients utilisant Royal British IPTV UK en 4K.",
      communityReviewsTitle: "Archive des Avis Forum & Communaut\xE9 \u2014 Royal British IPTV UK",
      communityReviewsDescription: "Discussions v\xE9rifi\xE9es et retours d\u2019exp\xE9rience communautaires sur Royal British IPTV UK.",
      faqTitle: "FAQ Royal British IPTV UK \u2014 Installation, Appareils, Tarifs & 4K",
      faqDescription: "Toutes les r\xE9ponses sur nos abonnements IPTV 4K, l\u2019installation Firestick/Smart TV et le support WhatsApp 24/7.",
      contactTitle: "Support IPTV WhatsApp 24/7 \u2014 Royal British IPTV UK",
      contactDescription: "Contactez notre support 24/7 directement sur WhatsApp (+44-7418-378240) pour une activation en 3 minutes ou un essai gratuit 6h.",
      ssrCtaPrimary: "Essai Gratuit 6 Heures",
      ssrCtaSecondary: "Voir les Offres",
      ssrStatChannels: "Cha\xEEnes Live",
      ssrStatMovies: "Films & S\xE9ries",
      ssrStatUptime: "Stabilit\xE9 Anti-Gel",
      ssrLangSwitcherTitle: "Langues & R\xE9pertoires R\xE9gionaux Disponibles",
      footerLanguagesLabel: "Langues"
    }
  },
  es: {
    epl: {
      homeCard1Tag: "Pase Temporada 4K \xB7 \xA360/A\xF1o",
      homeCard1Title: "Suscripci\xF3n IPTV 12 Meses Premier League Inglesa",
      homeCard1Desc: "Los 380 partidos de la EPL, transmisiones del s\xE1bado 15h en ingl\xE9s, Sky Sports UHD y TNT Sports.",
      homeCard2Tag: "Planes EPL 6, 12 y 24 Meses",
      homeCard2Title: "Suscripci\xF3n EPL IPTV UK \u2014 Hub de Partidos en Vivo",
      homeCard2Desc: "Compara planes flexibles de la Premier League con activaci\xF3n por WhatsApp y prueba gratis de 6h.",
      footerLink12m: "IPTV 12 Meses Premier League Inglesa",
      footerLinkSub: "Suscripci\xF3n EPL IPTV Reino Unido",
      badge12m: "Planes IPTV Reino Unido \xB7 380 Partidos de Premier League en Vivo",
      badgeSub: "IPTV Brit\xE1nico 4K 60fps \xB7 Especialista Premier League Sin Cortes",
      h1Start12m: "Suscripci\xF3n IPTV 12 Meses",
      h1Highlight12m: "Premier League Inglesa",
      h1StartSub: "Suscripci\xF3n EPL IPTV \u2014",
      h1HighlightSub: "Premier League Inglesa 4K UK",
      desc12m: "Asegura nuestro plan anual de 12 meses de la Premier League (\xA360/a\xF1o). Disfruta los 380 partidos en vivo, f\xFAtbol de s\xE1bado 15h, Sky Sports 4K UHD, TNT Sports Ultimate, 30.235 canales y 15.739 pel\xEDculas y series con activaci\xF3n inmediata en WhatsApp.",
      descSub: "Obt\xE9n una suscripci\xF3n EPL IPTV anti-cortes creada para aficionados al f\xFAtbol ingl\xE9s. Compara planes de 6, 12 y 24 meses en 4K 60fps con 20% de descuento en pantallas extra y soporte WhatsApp 24/7.",
      ctaOrder12mPrefix: "Pedir Plan EPL 12 Meses",
      ctaOrderSub: "Pedir Suscripci\xF3n EPL IPTV por WhatsApp",
      ctaTrial: "Solicitar Prueba Gratis EPL 6h",
      stat1Label: "Partidos EPL + S\xE1bados 15h",
      stat2Label: "Canales Deportivos Globales",
      stat3Label: "Servidores UK Sin Cortes",
      pricingKicker: "Planes IPTV Reino Unido y Premier League",
      pricingTitle12m: "Plan 12 Meses Premier League y Ahorro Multianual",
      pricingTitleSub: "Comparar Paquetes Suscripci\xF3n EPL IPTV (6, 12 y 24 Meses)",
      pricingSub: "Todos los planes incluyen canales 4K de la Premier League, 30.235 canales en 232 pa\xEDses y 15.739 pel\xEDculas y series mediante pedido directo por WhatsApp.",
      bundleKicker: "Pack Multidispositivo F\xFAtbol \xB7 Hasta 4 Pantallas",
      bundleTitle: "Seleccionar Dispositivos",
      bundleDiscount: "(20% DTO. en Cada Pantalla Extra)",
      choiceBadge: "Opci\xF3n #1 EPL 12 Meses",
      orderBtnPrefix: "Pedir",
      archKicker12m: "Cobertura Total Temporada EPL",
      archKickerSub: "Ingenier\xEDa Anti-Corte en D\xEDas de Partido",
      archTitle12m: "Por Qu\xE9 Elegir un Plan IPTV de 12 Meses para la Premier League",
      archTitleSub: "Dise\xF1ado Especialmente para Suscripci\xF3n EPL IPTV en Vivo",
      archDesc12m: "En lugar de pagar m\xFAltiples facturas mensuales, nuestro paquete anual de Premier League re\xFAne todos los partidos en una sola gu\xEDa EPG organizada por solo \xA360 al a\xF1o.",
      archDescSub: "Un servicio EPL IPTV confiable necesita servidores potentes los fines de semana. Operamos nodos dedicados en Reino Unido y Europa en 4K 60fps sin interrupciones.",
      archFeatures: [
        { title: "Fluidez 60fps Real", text: "Imagen n\xEDtida en cada jugada r\xE1pida de la Premier League." },
        { title: "Compatible con Todo ISP", text: "Funciona sin cortes en fibra \xF3ptica UK y mundial." },
        { title: "Gu\xEDa EPG 7 D\xEDas", text: "Repeticiones y horarios completos en todo momento." },
        { title: "WhatsApp UK 24/7", text: "Asistencia de instalaci\xF3n en directo (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "Partidos estelares de Premier League en 50/60fps HDR" },
        { name: "Sky Sports Premier League FHD", detail: "F\xFAtbol EPL 24/7, an\xE1lisis y res\xFAmenes" },
        { name: "TNT Sports Ultimate 4K", detail: "Partidos de s\xE1bado mediod\xEDa y jornadas entre semana" },
        { name: "Se\xF1ales Internacionales 15h", detail: "Peacock, Optus Sport, Hub Premier y SuperSport" },
        { name: "Canales de Clubes EPL", detail: "LFCTV, MUTV, Chelsea TV, Arsenal y Spurs" },
        { name: "Copas y Europa 4K", detail: "FA Cup, Carabao Cup, Champions League y Europa" }
      ],
      crossKicker: "Explora M\xE1s Planes IPTV Reino Unido",
      crossDesc: "Compara nuestros paquetes EPL, explora 2.484 canales deportivos o solicita una prueba gratuita de 6 horas.",
      crossBtnSub: "Planes EPL IPTV",
      crossBtn12m: "IPTV 12 Meses Premier League",
      crossBtnChannels: "Ver 30.235 Canales",
      crossBtnWhatsapp: "Soporte WhatsApp",
      faqKicker: "Preguntas Frecuentes EPL IPTV",
      faqTitle12m: "Suscripci\xF3n IPTV 12 Meses Premier League \u2014 Dudas Comunes",
      faqTitleSub: "Suscripci\xF3n EPL IPTV \u2014 Preguntas Frecuentes",
      faqs12m: [
        {
          id: "epl12-1",
          question: "\xBFIncluye el plan de 12 meses los 380 partidos de la Premier League?",
          answer: "S\xED. Nuestro Pase Anual (\xA360/a\xF1o) incluye Sky Sports UHD, TNT Sports Ultimate y se\xF1ales internacionales en ingl\xE9s para cubrir los 380 partidos."
        },
        {
          id: "epl12-2",
          question: "\xBFEst\xE1n incluidos los partidos del s\xE1bado a las 15:00 en 4K y Full HD?",
          answer: "S\xED. Incluye canales dedicados internacionales como Peacock, Optus Sport, Hub Premier y SuperSport en 60fps y 4K UHD."
        },
        {
          id: "epl12-3",
          question: "\xBFCu\xE1nto tarda la activaci\xF3n?",
          answer: "Solo 3 minutos a trav\xE9s de WhatsApp (+44-7418-378240) con credenciales Xtream Codes y M3U listas para usar."
        },
        {
          id: "epl12-4",
          question: "\xBFPuedo usar varios dispositivos en la misma suscripci\xF3n?",
          answer: "S\xED, hasta 4 dispositivos simult\xE1neos con 20% de descuento autom\xE1tico en cada dispositivo adicional."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "\xBFQu\xE9 incluye una Suscripci\xF3n EPL IPTV?",
          answer: "30.235 canales en vivo de 232 pa\xEDses, 2.484 canales deportivos 4K (Premier League, Champions, F1, UFC) y 15.739 pel\xEDculas y series."
        },
        {
          id: "eplsub-2",
          question: "\xBFQu\xE9 duraci\xF3n conviene m\xE1s para la Premier League?",
          answer: "El plan de 12 meses (\xA360/a\xF1o) cubre toda la temporada. Tambi\xE9n ofrecemos planes de 6 meses (\xA340) y 24 meses (\xA3100)."
        },
        {
          id: "eplsub-3",
          question: "\xBFPuedo probar el servicio gratis antes de pagar?",
          answer: "S\xED, pide nuestra prueba gratuita de 6 horas por WhatsApp (+44-7418-378240) sin tarjeta."
        },
        {
          id: "eplsub-4",
          question: "\xBFEn qu\xE9 dispositivos funciona mejor?",
          answer: "Firestick 4K, Smart TV Samsung y LG, Apple TV 4K, Android TV (TiviMate, IPTV Smarters Pro, IBO Player) y m\xF3viles."
        }
      ]
    },
    communityReviews: {
      backHome: "Volver a Royal British IPTV UK",
      h1: "Archivo de Rese\xF1as Verificadas de la Comunidad y Foro",
      subtitle: "Opiniones verificadas de clientes del Reino Unido y discusiones comunitarias sobre Royal British IPTV UK.",
      avgRating: "Nota Media",
      verifiedReviews: "Rese\xF1as Verificadas",
      loading: "Cargando rese\xF1as verificadas...",
      emptyTitle: "A\xFAn no hay rese\xF1as comunitarias verificadas.",
      emptyCta: "Iniciar Prueba Gratis de 6 Horas",
      verifiedBadge: "Verificado",
      repliesTitle: "Respuestas de la Comunidad"
    },
    seo: {
      homeTitle: "Suscripci\xF3n IPTV Brit\xE1nica 4K \u2013 Mejor Proveedor IPTV Reino Unido | Royal British IPTV",
      homeDescription: "Suscripci\xF3n IPTV Reino Unido 4K con 30.235 canales en vivo en 232 pa\xEDses, Premier League 60fps y 15.739 pel\xEDculas y series. Activaci\xF3n en 3 minutos por WhatsApp y prueba gratis 6h.",
      homeKeywords: ["Suscripci\xF3n IPTV UK", "Mejor IPTV Reino Unido", "IPTV 4K Premier League", "Royal British IPTV Espa\xF1ol"],
      homeHeroBadge: "Royal British IPTV UK \xB7 Mejor Proveedor IPTV 4K en el Reino Unido",
      homeHeroH1: "Suscripci\xF3n IPTV Brit\xE1nica 4K \u2013 Mejor Proveedor IPTV del Reino Unido",
      pricingTitle: "Planes y Precios IPTV Reino Unido 4K \u2014 6, 12 y 24 Meses",
      pricingDescription: "Compara precios de IPTV UK (\xA340/6M, \xA360/12M, \xA3100/24M) con 20% de descuento en pantallas extra y activaci\xF3n por WhatsApp.",
      channelsTitle: "Lista de 30.235 Canales IPTV UK y Mundiales (232 Pa\xEDses)",
      channelsDescription: "Explora 30.235 canales en vivo de 232 pa\xEDses, Sky Sports 4K, TNT Sports, cine, infantil y 15.739 pel\xEDculas y series.",
      devicesTitle: "Dispositivos y Apps IPTV Compatibles \u2014 Firestick, Smart TV y TiviMate",
      devicesDescription: "Gu\xEDas de instalaci\xF3n para Amazon Firestick 4K, Samsung y LG Smart TV, Apple TV, Android TV, TiviMate e IPTV Smarters Pro.",
      guideTitle: "Gu\xEDa de Configuraci\xF3n IPTV 4K Sin Cortes \u2014 Royal British IPTV UK",
      guideDescription: "Configura Xtream Codes, gu\xEDa EPG de 7 d\xEDas y streaming 4K fluido en Firestick y Smart TV.",
      blogTitle: "Blog Royal British IPTV UK \u2014 Gu\xEDas 4K, Premier League y Streaming",
      blogDescription: "Art\xEDculos y gu\xEDas sobre IPTV 4K, Premier League, Firestick y deportes en vivo por Royal British IPTV UK.",
      freeTrialTitle: "Prueba IPTV Gratis 6 Horas \u2014 30.235 Canales y Deportes 4K",
      freeTrialDescription: "Solicita tu prueba gratuita de 6 horas sin tarjeta por WhatsApp (+44-7418-378240). Prueba 30.235 canales en 232 pa\xEDses.",
      epl12mTitle: "Suscripci\xF3n IPTV 12 Meses Premier League Inglesa (4K UHD) \u2014 \xA360/A\xF1o",
      epl12mDescription: "Mira los 380 partidos de la Premier League en 4K 60fps con Sky Sports UHD y TNT Sports por \xA360 al a\xF1o.",
      eplSubTitle: "Suscripci\xF3n EPL IPTV UK \u2014 Planes Premier League 4K en Vivo",
      eplSubDescription: "Planes EPL IPTV de 6, 12 y 24 meses con servidores estables, 20% dto. en pantallas extra y prueba gratis 6h.",
      reviewsTitle: "Rese\xF1as Verificadas y Fotos Reales de TV \u2014 Royal British IPTV UK",
      reviewsDescription: "Lee opiniones reales con fotos de TV de clientes disfrutando Royal British IPTV UK en 4K.",
      communityReviewsTitle: "Archivo de Rese\xF1as de Foro y Comunidad \u2014 Royal British IPTV UK",
      communityReviewsDescription: "Opiniones verificadas de la comunidad y respuestas de usuarios de Royal British IPTV UK.",
      faqTitle: "Preguntas Frecuentes IPTV UK \u2014 Precios, Dispositivos y 4K",
      faqDescription: "Resuelve tus dudas sobre planes IPTV Reino Unido, descuento multidispositivo, Firestick y soporte WhatsApp.",
      contactTitle: "Soporte IPTV WhatsApp 24/7 \u2014 Royal British IPTV UK",
      contactDescription: "Escr\xEDbenos 24/7 por WhatsApp (+44-7418-378240) para activaci\xF3n en 3 minutos y ayuda de configuraci\xF3n.",
      ssrCtaPrimary: "Prueba Gratis 6 Horas",
      ssrCtaSecondary: "Ver Planes UK",
      ssrStatChannels: "Canales en Vivo",
      ssrStatMovies: "Pel\xEDculas y Series",
      ssrStatUptime: "Estabilidad Anti-Corte",
      ssrLangSwitcherTitle: "Idiomas y Directorios Regionales Disponibles",
      footerLanguagesLabel: "Idiomas"
    }
  },
  de: {
    epl: {
      homeCard1Tag: "Saisonpass 4K \xB7 \xA360/Jahr",
      homeCard1Title: "IPTV-Abo 12 Monate Englische Premier League",
      homeCard1Desc: "Alle 380 EPL-Spiele, Samstag-15-Uhr-Feeds auf Englisch, Sky Sports UHD & TNT Sports.",
      homeCard2Tag: "6, 12 & 24 Monate EPL-Tarife",
      homeCard2Title: "EPL IPTV Abo UK \u2014 Live-Spieltag-Hub",
      homeCard2Desc: "Vergleiche flexible Premier-League-IPTV-Tarife mit sofortiger WhatsApp-Aktivierung & 6h-Test.",
      footerLink12m: "12 Monate Premier League IPTV",
      footerLinkSub: "EPL IPTV Abonnement UK",
      badge12m: "UK IPTV-Abonnements \xB7 Alle 380 Live-Premier-League-Spiele",
      badgeSub: "Britisches 4K 60fps IPTV \xB7 Anti-Freeze Premier League",
      h1Start12m: "IPTV-Abo 12 Monate",
      h1Highlight12m: "Englische Premier League",
      h1StartSub: "EPL IPTV Abo \u2014",
      h1HighlightSub: "4K Premier League UK Live",
      desc12m: "Sichere dir unser 12-Monats-Abo f\xFCr die Englische Premier League (\xA360/Jahr). Streame alle 380 Live-Spiele, Samstag-15-Uhr-\xDCbertragungen, Sky Sports 4K UHD, TNT Sports Ultimate, 30.235 Live-Sender und 15.739 Filme & Serien mit sofortiger WhatsApp-Aktivierung.",
      descSub: "Erhalte ein ruckelfreies EPL IPTV Abo f\xFCr echte Fu\xDFballfans. Vergleiche unsere 6-, 12- und 24-Monats-Tarife mit echtem 4K 60fps, 20% Rabatt auf Zusatzger\xE4te und 24/7 UK WhatsApp-Support.",
      ctaOrder12mPrefix: "12-Monats-EPL-Tarif bestellen",
      ctaOrderSub: "EPL IPTV Abo per WhatsApp bestellen",
      ctaTrial: "Kostenlosen 6h-EPL-Test anfordern",
      stat1Label: "Live-EPL-Spiele + 15-Uhr-Feeds",
      stat2Label: "Globale Sportsender",
      stat3Label: "Anti-Freeze UK-Server",
      pricingKicker: "UK IPTV & Premier League Abonnements",
      pricingTitle12m: "12-Monats-Premier-League-Tarif & Mehrjahresrabatte",
      pricingTitleSub: "EPL IPTV Pakete vergleichen (6, 12 & 24 Monate)",
      pricingSub: "Jeder Tarif bietet identische 4K Premier League Sender, 30.235 Live-Kan\xE4le in 232 L\xE4ndern und 15.739 Filme & Serien \u2014 direkt per WhatsApp bestellbar.",
      bundleKicker: "Multi-Device Fu\xDFball-Bundle \xB7 Bis zu 4 Ger\xE4te",
      bundleTitle: "Ger\xE4teanzahl w\xE4hlen",
      bundleDiscount: "(20% RABATT pro Zusatzger\xE4t)",
      choiceBadge: "#1 EPL 12-Monats-Wahl",
      orderBtnPrefix: "Bestellen",
      archKicker12m: "Komplette EPL-Saisonabdeckung",
      archKickerSub: "Anti-Freeze Spieltag-Architektur",
      archTitle12m: "Warum Fans das 12-Monats-Premier-League-IPTV-Abo w\xE4hlen",
      archTitleSub: "Speziell entwickelt f\xFCr Live EPL IPTV in 4K",
      archDesc12m: "Statt mehrere teure Pay-TV-Abos zu zahlen, b\xFCndelt unser 12-Monats-Paket alle UK-Spiele und Samstag-15-Uhr-Matches in einem \xFCbersichtlichen EPG f\xFCr nur \xA360 pro Jahr.",
      archDescSub: "Zuverl\xE4ssiges EPL-Streaming braucht stabile Server an Spitzenspieltagen. Unsere dedizierten UK- und Europa-Server liefern 4K 60fps ohne Ruckeln.",
      archFeatures: [
        { title: "Fl\xFCssiges 60fps Bild", text: "Keine Bewegungsunsch\xE4rfe bei schnellen Spielz\xFCgen." },
        { title: "ISP-Freundlich", text: "Stabil bei allen UK- und europ\xE4ischen Internetanbietern." },
        { title: "7-Tage-EPG & Replay", text: "Sp\xE4te Ansto\xDFzeiten und Highlights jederzeit ansehen." },
        { title: "24/7 UK WhatsApp", text: "Pers\xF6nliche Einrichtungshilfe (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "Top-Spiele der Premier League in 50/60fps HDR" },
        { name: "Sky Sports Premier League FHD", detail: "24/7 EPL Live-Spiele, Analysen & Highlights" },
        { name: "TNT Sports Ultimate 4K", detail: "Samstags-Fr\xFChspiele & englische Wochen in UHD" },
        { name: "Internationale 15-Uhr-Feeds", detail: "Peacock, Optus Sport, Hub Premier & SuperSport" },
        { name: "Vereins-TV & Spieltagskan\xE4le", detail: "LFCTV, MUTV, Chelsea TV, Arsenal & Spurs" },
        { name: "Pokal & Europapokal 4K", detail: "FA Cup, Carabao Cup, Champions League & Europa" }
      ],
      crossKicker: "Weitere UK IPTV-Tarife entdecken",
      crossDesc: "Vergleiche alle EPL-Pakete, durchsuche 2.484 Sportsender oder teste 6 Stunden kostenlos.",
      crossBtnSub: "EPL IPTV Tarife",
      crossBtn12m: "12 Monate Premier League IPTV",
      crossBtnChannels: "30.235 Sender ansehen",
      crossBtnWhatsapp: "WhatsApp-Support",
      faqKicker: "Premier League IPTV FAQ",
      faqTitle12m: "IPTV-Abo 12 Monate Premier League \u2014 H\xE4ufige Fragen",
      faqTitleSub: "EPL IPTV Abo \u2014 H\xE4ufig gestellte Fragen",
      faqs12m: [
        {
          id: "epl12-1",
          question: "Sind alle 380 Premier-League-Spiele im 12-Monats-Abo enthalten?",
          answer: "Ja. Unser 12-Monats-Pass (\xA360/Jahr) umfasst Sky Sports UHD, TNT Sports Ultimate und alle internationalen 15-Uhr-Feeds."
        },
        {
          id: "epl12-2",
          question: "Laufen Samstag-15-Uhr-Spiele in 4K und Full HD?",
          answer: "Ja, \xFCber internationale englische Sportkan\xE4le wie Peacock, Optus Sport, Hub Premier und SuperSport in 60fps und 4K."
        },
        {
          id: "epl12-3",
          question: "Wie schnell erfolgt die Aktivierung?",
          answer: "Innerhalb von 3 Minuten \xFCber WhatsApp (+44-7418-378240) inklusive Xtream Codes & M3U Zugangsdaten."
        },
        {
          id: "epl12-4",
          question: "Kann ich mehrere Ger\xE4te gleichzeitig nutzen?",
          answer: "Ja, bis zu 4 Ger\xE4te gleichzeitig mit 20% Rabatt auf jedes weitere Ger\xE4t."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "Was ist im EPL IPTV Abonnement enthalten?",
          answer: "30.235 Live-Sender aus 232 L\xE4ndern, 2.484 Sportsender (Premier League, Champions League, F1, UFC) und 15.739 Filme & Serien."
        },
        {
          id: "eplsub-2",
          question: "Welche Laufzeit lohnt sich am meisten?",
          answer: "Der 12-Monats-Tarif (\xA360/Jahr) deckt die gesamte Saison ab. Au\xDFerdem bieten wir 6 Monate (\xA340) und 24 Monate (\xA3100)."
        },
        {
          id: "eplsub-3",
          question: "Gibt es einen kostenlosen Test vor dem Kauf?",
          answer: "Ja, fordere deinen kostenlosen 6-Stunden-Test ohne Kreditkarte \xFCber WhatsApp (+44-7418-378240) an."
        },
        {
          id: "eplsub-4",
          question: "Welche Ger\xE4te werden unterst\xFCtzt?",
          answer: "Firestick 4K, Samsung & LG Smart TV, Apple TV 4K, Android TV (TiviMate, IPTV Smarters Pro, IBO Player) und Smartphones."
        }
      ]
    },
    communityReviews: {
      backHome: "Zur\xFCck zu Royal British IPTV UK",
      h1: "Verifiziertes Community- & Foren-Bewertungsarchiv",
      subtitle: "Sicherheitsgepr\xFCftes Kundenfeedback und Community-Diskussionen zu Royal British IPTV UK.",
      avgRating: "\xD8 Bewertung",
      verifiedReviews: "Gepr\xFCfte Bewertungen",
      loading: "Verifizierte Bewertungen werden geladen...",
      emptyTitle: "Noch keine verifizierten Community-Bewertungen vorhanden.",
      emptyCta: "Kostenlosen 6-Stunden-Test starten",
      verifiedBadge: "Verifiziert",
      repliesTitle: "Community-Antworten"
    },
    seo: {
      homeTitle: "Britisches IPTV-Abo 4K \u2013 Bester UK IPTV-Anbieter | Royal British IPTV UK",
      homeDescription: "Britisches 4K IPTV-Abonnement mit 30.235 Live-Sendern aus 232 L\xE4ndern, Premier League 60fps und 15.739 Filmen & Serien. 3-Minuten-WhatsApp-Aktivierung & 6h Gratis-Test.",
      homeKeywords: ["UK IPTV Abo", "Bester IPTV Anbieter UK", "Premier League 4K IPTV", "Royal British IPTV Deutsch"],
      homeHeroBadge: "Royal British IPTV UK \xB7 Bester 4K IPTV-Anbieter im Vereinigten K\xF6nigreich",
      homeHeroH1: "Britisches IPTV-Abo 4K \u2013 Bester IPTV-Anbieter im Vereinigten K\xF6nigreich",
      pricingTitle: "UK IPTV Preise & Tarife 4K \u2014 6, 12 & 24 Monate",
      pricingDescription: "Vergleiche unsere UK IPTV-Tarife (\xA340/6M, \xA360/12M, \xA3100/24M) mit 20% Rabatt pro Zusatzger\xE4t und sofortiger WhatsApp-Aktivierung.",
      channelsTitle: "30.235 Live UK & Globale IPTV-Senderliste (232 L\xE4nder)",
      channelsDescription: "Entdecke 30.235 Live-Kan\xE4le aus 232 L\xE4ndern inklusive Sky Sports 4K, TNT Sports, Kino und 15.739 Filmen & Serien.",
      devicesTitle: "Kompatible IPTV-Ger\xE4te & Apps \u2014 Firestick, Smart TV, TiviMate",
      devicesDescription: "Schritt-f\xFCr-Schritt-Anleitungen f\xFCr Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate und IBO Player.",
      guideTitle: "4K IPTV Einrichtungs- & Anti-Freeze-Anleitung \u2014 Royal British IPTV UK",
      guideDescription: "Optimiere Xtream Codes, 7-Tage-EPG und ruckelfreies 4K-Sportstreaming auf deinem Smart TV oder Firestick.",
      blogTitle: "Royal British IPTV UK Blog \u2014 Premier League 4K & Streaming-Guides",
      blogDescription: "Anleitungen, Premier-League-4K-Tipps und Streaming-Ratgeber von Royal British IPTV UK.",
      freeTrialTitle: "Kostenloser 6-Stunden-IPTV-Test \u2014 30.235 Sender & 4K Sport",
      freeTrialDescription: "Fordere deinen kostenlosen 6h UK IPTV-Test ohne Kreditkarte per WhatsApp (+44-7418-378240) an.",
      epl12mTitle: "IPTV-Abo 12 Monate Englische Premier League (4K UHD) \u2014 \xA360/Jahr",
      epl12mDescription: "Alle 380 Premier-League-Spiele in 4K 60fps mit Sky Sports UHD und TNT Sports f\xFCr \xA360/Jahr.",
      eplSubTitle: "EPL IPTV Abo UK \u2014 Live 4K Premier League Pakete",
      eplSubDescription: "Vergleiche 6-, 12- & 24-Monats-EPL-IPTV-Tarife mit Anti-Freeze-Servern, 20% Mehrger\xE4te-Rabatt und 6h-Test.",
      reviewsTitle: "Verifizierte Kundenbewertungen & Echte TV-Fotos \u2014 Royal British IPTV UK",
      reviewsDescription: "Echte Kundenbewertungen mit Wohnzimmer-TV-Fotos zu Royal British IPTV UK in 4K UHD.",
      communityReviewsTitle: "Community- & Foren-Bewertungsarchiv \u2014 Royal British IPTV UK",
      communityReviewsDescription: "Gepr\xFCfte Forendiskussionen und Kundenbewertungen f\xFCr Royal British IPTV UK.",
      faqTitle: "Royal British IPTV UK FAQ \u2014 Preise, Einrichtung & 4K-Sport",
      faqDescription: "Antworten auf alle Fragen zu UK IPTV-Tarifen, Firestick, Smart TV und WhatsApp-Aktivierung.",
      contactTitle: "24/7 UK WhatsApp IPTV-Support \u2014 Royal British IPTV UK",
      contactDescription: "Kontaktiere unseren 24/7-Support direkt \xFCber WhatsApp (+44-7418-378240) f\xFCr schnelle Aktivierung und Hilfe.",
      ssrCtaPrimary: "6h Gratis-Test starten",
      ssrCtaSecondary: "Tarife ansehen",
      ssrStatChannels: "Live-Sender",
      ssrStatMovies: "Filme & Serien",
      ssrStatUptime: "Anti-Freeze Uptime",
      ssrLangSwitcherTitle: "Verf\xFCgbare Sprachen & Regionale Verzeichnisse",
      footerLanguagesLabel: "Sprachen"
    }
  },
  ar: {
    epl: {
      homeCard1Tag: "\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 4K \xB7 \xA360/\u0633\u0646\u0648\u064A\u0627\u064B",
      homeCard1Title: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0644\u0645\u062F\u0629 12 \u0634\u0647\u0631\u0627\u064B \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
      homeCard1Desc: "\u062C\u0645\u064A\u0639 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u062C \u0627\u0644\u0640 380\u060C \u0628\u062B \u0627\u0644\u0633\u0628\u062A \u0627\u0644\u0633\u0627\u0639\u0629 3 \u0645\u0633\u0627\u0621\u064B\u060C Sky Sports UHD \u0648 TNT Sports.",
      homeCard2Tag: "\u0628\u0627\u0642\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 6 \u064812 \u064824 \u0634\u0647\u0631\u0627\u064B",
      homeCard2Title: "\u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A \u2014 \u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",
      homeCard2Desc: "\u0642\u0627\u0631\u0646 \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0627\u0644\u0645\u0631\u0646\u0629 \u0645\u0639 \u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A.",
      footerLink12m: "\u0627\u0634\u062A\u0631\u0627\u0643 12 \u0634\u0647\u0631\u0627\u064B \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A IPTV",
      footerLinkSub: "\u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",
      badge12m: "\u0628\u0627\u0642\u0627\u062A IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 \xB7 \u062C\u0645\u064A\u0639 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 380 \u0645\u0628\u0627\u0634\u0631\u0629",
      badgeSub: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A 4K 60fps \xB7 \u0628\u062B \u0645\u0628\u0627\u0634\u0631 \u0628\u062F\u0648\u0646 \u062A\u0642\u0637\u064A\u0639",
      h1Start12m: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0644\u0645\u062F\u0629 12 \u0634\u0647\u0631\u0627\u064B",
      h1Highlight12m: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632",
      h1StartSub: "\u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV \u2014",
      h1HighlightSub: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 4K \u0645\u0628\u0627\u0634\u0631",
      desc12m: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u0628\u0627\u0642\u0629 \u0627\u0644\u0639\u0627\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632 (\xA360/\u0633\u0646\u0648\u064A\u0627\u064B). \u0634\u0627\u0647\u062F \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0640 380 \u0645\u0628\u0627\u0634\u0631\u0629 \u0628\u062C\u0648\u062F\u0629 4K 60fps \u0645\u0639 \u0642\u0646\u0648\u0627\u062A Sky Sports UHD \u0648 TNT Sports \u064830,235 \u0642\u0646\u0627\u0629 \u0639\u0627\u0644\u0645\u064A\u0629 \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u0628\u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.",
      descSub: "\u0627\u0634\u062A\u0631\u0643 \u0641\u064A \u062E\u062F\u0645\u0629 EPL IPTV \u0645\u0642\u0627\u0648\u0645\u0629 \u0644\u0644\u062A\u0642\u0637\u064A\u0639 \u0648\u0645\u0635\u0645\u0645\u0629 \u0644\u0639\u0634\u0627\u0642 \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629. \u0642\u0627\u0631\u0646 \u0628\u0627\u0642\u0627\u062A 6 \u064812 \u064824 \u0634\u0647\u0631\u0627\u064B \u0645\u0639 \u062E\u0635\u0645 20% \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A \u0648\u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u0633\u0627\u0639\u0629.",
      ctaOrder12mPrefix: "\u0627\u0637\u0644\u0628 \u0628\u0627\u0642\u0629 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 12 \u0634\u0647\u0631\u0627\u064B",
      ctaOrderSub: "\u0627\u0637\u0644\u0628 \u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
      ctaTrial: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      stat1Label: "\u0645\u0628\u0627\u0631\u0627\u0629 \u062F\u0648\u0631\u064A \u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0645\u0628\u0627\u0634\u0631\u0629",
      stat2Label: "\u0642\u0646\u0627\u0629 \u0631\u064A\u0627\u0636\u064A\u0629 \u0639\u0627\u0644\u0645\u064A\u0629",
      stat3Label: "\u062E\u0648\u0627\u062F\u0645 \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0636\u062F \u0627\u0644\u062A\u0642\u0637\u064A\u0639",
      pricingKicker: "\u0628\u0627\u0642\u0627\u062A IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 \u0648\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
      pricingTitle12m: "\u0628\u0627\u0642\u0629 12 \u0634\u0647\u0631\u0627\u064B \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u0639\u0631\u0648\u0636 \u0627\u0644\u062A\u0648\u0641\u064A\u0631",
      pricingTitleSub: "\u0642\u0627\u0631\u0646 \u0628\u0627\u0642\u0627\u062A \u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV (6 \u064812 \u064824 \u0634\u0647\u0631\u0627\u064B)",
      pricingSub: "\u0643\u0644 \u0628\u0627\u0642\u0629 \u062A\u0634\u0645\u0644 \u062C\u0645\u064A\u0639 \u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u062C \u0628\u062F\u0642\u0629 4K \u064830,235 \u0642\u0646\u0627\u0629 \u0641\u064A 232 \u062F\u0648\u0644\u0629 \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u2014 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0642\u0637.",
      bundleKicker: "\u0628\u0627\u0642\u0629 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062A\u0639\u062F\u062F\u0629 \xB7 \u062D\u062A\u0649 4 \u0634\u0627\u0634\u0627\u062A",
      bundleTitle: "\u0627\u062E\u062A\u0631 \u0639\u062F\u062F \u0627\u0644\u0623\u062C\u0647\u0632\u0629",
      bundleDiscount: "(\u062E\u0635\u0645 20% \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A)",
      choiceBadge: "\u0627\u0644\u0623\u0643\u062B\u0631 \u0637\u0644\u0628\u0627\u064B \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
      orderBtnPrefix: "\u0627\u0637\u0644\u0628",
      archKicker12m: "\u062A\u063A\u0637\u064A\u0629 \u0643\u0627\u0645\u0644\u0629 \u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
      archKickerSub: "\u0647\u0646\u062F\u0633\u0629 \u0628\u062B \u0645\u0633\u062A\u0642\u0631\u0629 \u0623\u064A\u0627\u0645 \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A",
      archTitle12m: "\u0644\u0645\u0627\u0630\u0627 \u064A\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0634\u062C\u0639\u0648\u0646 \u0628\u0627\u0642\u0629 12 \u0634\u0647\u0631\u0627\u064B \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u061F",
      archTitleSub: "\u0645\u0635\u0645\u0645\u0629 \u062E\u0635\u064A\u0635\u0627\u064B \u0644\u0628\u062B \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u062C \u0628\u062C\u0648\u062F\u0629 4K",
      archDesc12m: "\u0628\u062F\u0644\u0627\u064B \u0645\u0646 \u062F\u0641\u0639 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0634\u0647\u0631\u064A\u0629 \u0645\u062A\u0639\u062F\u062F\u0629 \u0648\u0645\u0643\u0644\u0641\u0629\u060C \u062A\u062C\u0645\u0639 \u0628\u0627\u0642\u062A\u0646\u0627 \u0627\u0644\u0633\u0646\u0648\u064A\u0629 \u0643\u0644 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0633\u0628\u062A \u0641\u064A \u062F\u0644\u064A\u0644 \u0642\u0646\u0648\u0627\u062A \u0648\u0627\u062D\u062F \u0645\u0646\u0638\u0645 \u0628\u0633\u0639\u0631 \xA360 \u0641\u0642\u0637 \u0633\u0646\u0648\u064A\u0627\u064B.",
      archDescSub: "\u062A\u0639\u062A\u0645\u062F \u062C\u0648\u062F\u0629 \u0627\u0644\u0628\u062B \u0627\u0644\u0631\u064A\u0627\u0636\u064A \u0639\u0644\u0649 \u0642\u0648\u0629 \u0627\u0644\u0633\u064A\u0631\u0641\u0631\u0627\u062A \u0648\u0642\u062A \u0627\u0644\u0630\u0631\u0648\u0629. \u0646\u0633\u062A\u062E\u062F\u0645 \u062E\u0648\u0627\u062F\u0645 \u0645\u062E\u0635\u0635\u0629 \u0641\u064A \u0644\u0646\u062F\u0646 \u0648\u0623\u0648\u0631\u0648\u0628\u0627 \u0644\u0636\u0645\u0627\u0646 \u0628\u062B 4K 60fps \u0628\u062F\u0648\u0646 \u0623\u064A \u062A\u0642\u0637\u064A\u0639.",
      archFeatures: [
        { title: "\u0633\u0644\u0627\u0633\u0629 60 \u0625\u0637\u0627\u0631\u0627\u064B \u0641\u064A \u0627\u0644\u062B\u0627\u0646\u064A\u0629", text: "\u0648\u0636\u0648\u062D \u0631\u064A\u0627\u0636\u064A \u0641\u0627\u0626\u0642 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0647\u062C\u0645\u0627\u062A \u0627\u0644\u0633\u0631\u064A\u0639\u0629." },
        { title: "\u0645\u062A\u0648\u0627\u0641\u0642 \u0645\u0639 \u062C\u0645\u064A\u0639 \u0627\u0644\u0634\u0628\u0643\u0627\u062A", text: "\u064A\u0639\u0645\u0644 \u0628\u0633\u0644\u0627\u0633\u0629 \u0645\u0639 \u0643\u0644 \u0645\u0632\u0648\u062F\u064A \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u064A \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 \u0648\u0627\u0644\u0639\u0627\u0644\u0645." },
        { title: "\u062F\u0644\u064A\u0644 EPG \u0644\u0645\u062F\u0629 7 \u0623\u064A\u0627\u0645", text: "\u0625\u0639\u0627\u062F\u0629 \u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0645\u0644\u062E\u0635\u0627\u062A \u0648\u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0645\u062A\u0623\u062E\u0631\u0629 \u0641\u064A \u0623\u064A \u0648\u0642\u062A." },
        { title: "\u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 24/7", text: "\u0645\u0633\u0627\u0639\u062F\u0629 \u0641\u0648\u0631\u064A\u0629 \u0644\u0644\u0625\u0639\u062F\u0627\u062F \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "\u0642\u0645\u0645 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0628\u062C\u0648\u062F\u0629 HDR 50/60fps" },
        { name: "Sky Sports Premier League FHD", detail: "\u062A\u063A\u0637\u064A\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u062A\u062D\u0644\u064A\u0644\u0627\u062A" },
        { name: "TNT Sports Ultimate 4K", detail: "\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0633\u0628\u062A \u0627\u0644\u0645\u0628\u0643\u0631\u0629 \u0648\u062C\u0648\u0644\u0627\u062A \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0623\u0633\u0628\u0648\u0639" },
        { name: "\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0633\u0628\u062A \u0627\u0644\u0633\u0627\u0639\u0629 3 \u0645\u0633\u0627\u0621\u064B", detail: "Peacock \u0648 Optus Sport \u0648 Hub Premier \u0648 SuperSport" },
        { name: "\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0623\u0646\u062F\u064A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629", detail: "LFCTV \u0648 MUTV \u0648 Chelsea TV \u0648 Arsenal \u0648 Spurs" },
        { name: "\u0627\u0644\u0643\u0624\u0648\u0633 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 4K", detail: "\u0643\u0623\u0633 \u0627\u0644\u0627\u062A\u062D\u0627\u062F \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u0643\u0623\u0633 \u0627\u0644\u0631\u0627\u0628\u0637\u0629 \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644" }
      ],
      crossKicker: "\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0628\u0627\u0642\u0627\u062A IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627",
      crossDesc: "\u0642\u0627\u0631\u0646 \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0645\u064A\u0631\u0644\u064A\u062C \u0623\u0648 \u062A\u0635\u0641\u062D 2,484 \u0642\u0646\u0627\u0629 \u0631\u064A\u0627\u0636\u064A\u0629 \u0623\u0648 \u0627\u0637\u0644\u0628 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A.",
      crossBtnSub: "\u0628\u0627\u0642\u0627\u062A EPL IPTV",
      crossBtn12m: "\u0628\u0627\u0642\u0629 12 \u0634\u0647\u0631\u0627\u064B \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A",
      crossBtnChannels: "\u062A\u0635\u0641\u062D 30,235 \u0642\u0646\u0627\u0629",
      crossBtnWhatsapp: "\u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628",
      faqKicker: "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A IPTV",
      faqTitle12m: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV 12 \u0634\u0647\u0631\u0627\u064B \u0644\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u2014 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629",
      faqTitleSub: "\u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV \u2014 \u0625\u062C\u0627\u0628\u0627\u062A \u0633\u0631\u064A\u0639\u0629",
      faqs12m: [
        {
          id: "epl12-1",
          question: "\u0647\u0644 \u062A\u0634\u0645\u0644 \u0628\u0627\u0642\u0629 12 \u0634\u0647\u0631\u0627\u064B \u062C\u0645\u064A\u0639 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0627\u0644\u0640 380\u061F",
          answer: "\u0646\u0639\u0645\u060C \u062A\u0634\u0645\u0644 \u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0633\u0646\u0648\u064A\u0629 (\xA360/\u0633\u0646\u0629) \u062C\u0645\u064A\u0639 \u0642\u0646\u0648\u0627\u062A Sky Sports UHD \u0648 TNT Sports \u0648\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u062F\u0648\u0644\u064A\u0629 \u0627\u0644\u0646\u0627\u0642\u0644\u0629 \u0644\u0643\u0644 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0645\u0648\u0633\u0645."
        },
        {
          id: "epl12-2",
          question: "\u0647\u0644 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0633\u0628\u062A \u0627\u0644\u0633\u0627\u0639\u0629 3 \u0645\u0633\u0627\u0621\u064B \u0645\u062A\u0648\u0641\u0631\u0629 \u0628\u062C\u0648\u062F\u0629 4K\u061F",
          answer: "\u0646\u0639\u0645\u060C \u062A\u062A\u0648\u0641\u0631 \u0639\u0628\u0631 \u0628\u0627\u0642\u0627\u062A Peacock \u0648 Optus Sport \u0648 Hub Premier \u0648 SuperSport \u0628\u062C\u0648\u062F\u0629 1080p 60fps \u0648 4K UHD."
        },
        {
          id: "epl12-3",
          question: "\u0643\u0645 \u064A\u0633\u062A\u063A\u0631\u0642 \u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u0628\u0639\u062F \u0627\u0644\u0637\u0644\u0628\u061F",
          answer: "\u064A\u0633\u062A\u063A\u0631\u0642 \u0627\u0644\u062A\u0641\u0639\u064A\u0644 3 \u062F\u0642\u0627\u0626\u0642 \u0641\u0642\u0637 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240) \u0645\u0639 \u0625\u0631\u0633\u0627\u0644 \u0628\u064A\u0627\u0646\u0627\u062A Xtream Codes \u0648 M3U \u0641\u0648\u0631\u0627\u064B."
        },
        {
          id: "epl12-4",
          question: "\u0647\u0644 \u064A\u0645\u0643\u0646\u0646\u064A \u0625\u0636\u0627\u0641\u0629 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0634\u0627\u0634\u0629 \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u061F",
          answer: "\u0646\u0639\u0645\u060C \u062D\u062A\u0649 4 \u0623\u062C\u0647\u0632\u0629 \u0645\u062A\u0632\u0627\u0645\u0646\u0629 \u0645\u0639 \u062E\u0635\u0645 20% \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0644\u0649 \u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "\u0645\u0627\u0630\u0627 \u064A\u0634\u0645\u0644 \u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV\u061F",
          answer: "30,235 \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 232 \u062F\u0648\u0644\u0629\u060C \u06482,484 \u0642\u0646\u0627\u0629 \u0631\u064A\u0627\u0636\u064A\u0629 \u0628\u062C\u0648\u062F\u0629 4K\u060C \u0628\u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 15,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B."
        },
        {
          id: "eplsub-2",
          question: "\u0645\u0627 \u0647\u064A \u0623\u0641\u0636\u0644 \u0645\u062F\u0629 \u0627\u0634\u062A\u0631\u0627\u0643 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u061F",
          answer: "\u0628\u0627\u0642\u0629 12 \u0634\u0647\u0631\u0627\u064B (\xA360/\u0633\u0646\u0629) \u0647\u064A \u0627\u0644\u0623\u0641\u0636\u0644 \u0644\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0645\u0648\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644\u060C \u0648\u062A\u062A\u0648\u0641\u0631 \u0623\u064A\u0636\u0627\u064B \u0628\u0627\u0642\u0629 6 \u0623\u0634\u0647\u0631 (\xA340) \u064824 \u0634\u0647\u0631\u0627\u064B (\xA3100)."
        },
        {
          id: "eplsub-3",
          question: "\u0647\u0644 \u064A\u0645\u0643\u0646\u0646\u064A \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u0627\u064B \u0642\u0628\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u061F",
          answer: "\u0646\u0639\u0645\u060C \u0627\u0637\u0644\u0628 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629 \u0628\u0646\u0643\u064A\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240)."
        },
        {
          id: "eplsub-4",
          question: "\u0645\u0627 \u0647\u064A \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062A\u0648\u0627\u0641\u0642\u0629\u061F",
          answer: "Firestick 4K \u0648\u0634\u0627\u0634\u0627\u062A Samsung \u0648 LG \u0648 Apple TV 4K \u0648 Android TV \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A TiviMate \u0648 IPTV Smarters Pro \u0648 IBO Player."
        }
      ]
    },
    communityReviews: {
      backHome: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 Royal British IPTV UK",
      h1: "\u0623\u0631\u0634\u064A\u0641 \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639 \u0648\u0627\u0644\u0645\u0646\u062A\u062F\u0649 \u0627\u0644\u0645\u0648\u062B\u0642\u0629",
      subtitle: "\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0648\u0645\u0646\u0627\u0642\u0634\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062F\u0649 \u0627\u0644\u0623\u0645\u0646\u064A\u0629 \u0644\u062E\u062F\u0645\u0629 Royal British IPTV UK.",
      avgRating: "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",
      verifiedReviews: "\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0645\u0648\u062B\u0642\u0629",
      loading: "\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0627\u0644\u0645\u0648\u062B\u0642\u0629...",
      emptyTitle: "\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0645\u062C\u062A\u0645\u0639\u064A\u0629 \u0645\u0648\u062B\u0642\u0629 \u0628\u0639\u062F.",
      emptyCta: "\u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      verifiedBadge: "\u0645\u0648\u062B\u0642",
      repliesTitle: "\u0631\u062F\u0648\u062F \u0627\u0644\u0645\u062C\u062A\u0645\u0639"
    },
    seo: {
      homeTitle: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A 4K \u2013 \u0623\u0641\u0636\u0644 \u0645\u0632\u0648\u062F IPTV \u0641\u064A \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629 | Royal British IPTV",
      homeDescription: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A 4K \u0645\u0639 30,235 \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 232 \u062F\u0648\u0644\u0629 \u0648\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 60fps \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B. \u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A.",
      homeKeywords: ["\u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A", "\u0623\u0641\u0636\u0644 IPTV \u0641\u064A \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627", "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 4K IPTV", "Royal British IPTV \u0639\u0631\u0628\u064A"],
      homeHeroBadge: "Royal British IPTV UK \xB7 \u0623\u0641\u0636\u0644 \u0645\u0632\u0648\u062F IPTV 4K \u0641\u064A \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629",
      homeHeroH1: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A 4K \u2013 \u0623\u0641\u0636\u0644 \u0645\u0632\u0648\u062F IPTV \u0641\u064A \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629",
      pricingTitle: "\u0623\u0633\u0639\u0627\u0631 \u0648\u0628\u0627\u0642\u0627\u062A IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 4K \u2014 6 \u064812 \u064824 \u0634\u0647\u0631\u0627\u064B",
      pricingDescription: "\u0642\u0627\u0631\u0646 \u0628\u0627\u0642\u0627\u062A IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 (\xA340 \u0644\u06406 \u0623\u0634\u0647\u0631\u060C \xA360 \u0644\u064012 \u0634\u0647\u0631\u0627\u064B\u060C \xA3100 \u0644\u064024 \u0634\u0647\u0631\u0627\u064B) \u0645\u0639 \u062E\u0635\u0645 20% \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A \u0648\u062A\u0641\u0639\u064A\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0648\u0631\u064A.",
      channelsTitle: "\u062F\u0644\u064A\u0644 30,235 \u0642\u0646\u0627\u0629 IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0648\u0639\u0627\u0644\u0645\u064A\u0629 (232 \u062F\u0648\u0644\u0629)",
      channelsDescription: "\u062A\u0635\u0641\u062D 30,235 \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 232 \u062F\u0648\u0644\u0629 \u0628\u0645\u0627 \u0641\u064A \u0630\u0644\u0643 \u0642\u0646\u0648\u0627\u062A Sky Sports 4K \u0648 TNT Sports \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B.",
      devicesTitle: "\u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0648\u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0645\u062A\u0648\u0627\u0641\u0642\u0629 \u2014 Firestick \u0648 Smart TV \u0648 TiviMate",
      devicesDescription: "\u0623\u062F\u0644\u0629 \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0644\u0623\u062C\u0647\u0632\u0629 Firestick 4K \u0648\u0634\u0627\u0634\u0627\u062A Samsung \u0648 LG \u0648 Apple TV \u0648 Android TV \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A TiviMate \u0648 Smarters Pro.",
      guideTitle: "\u062F\u0644\u064A\u0644 \u0625\u0639\u062F\u0627\u062F IPTV 4K \u0648\u0645\u0646\u0639 \u0627\u0644\u062A\u0642\u0637\u064A\u0639 \u2014 Royal British IPTV UK",
      guideDescription: "\u062A\u0639\u0644\u0645 \u0643\u064A\u0641\u064A\u0629 \u0636\u0628\u0637 Xtream Codes \u0648\u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0646\u0648\u0627\u062A EPG \u0644\u0645\u062F\u0629 7 \u0623\u064A\u0627\u0645 \u0644\u0644\u0628\u062B \u0627\u0644\u0631\u064A\u0627\u0636\u064A \u0628\u062F\u0642\u0629 4K \u0628\u062F\u0648\u0646 \u062A\u0642\u0637\u064A\u0639.",
      blogTitle: "\u0645\u062F\u0648\u0646\u0629 Royal British IPTV UK \u2014 \u0623\u062F\u0644\u0629 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 4K \u0648\u0627\u0644\u0628\u062B \u0627\u0644\u0645\u0628\u0627\u0634\u0631",
      blogDescription: "\u0645\u0642\u0627\u0644\u0627\u062A \u0648\u0623\u062F\u0644\u0629 \u062A\u0634\u063A\u064A\u0644 4K IPTV \u0648\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0648\u0623\u0641\u0636\u0644 \u0646\u0635\u0627\u0626\u062D Firestick \u0648 Smart TV.",
      freeTrialTitle: "\u062A\u062C\u0631\u0628\u0629 IPTV \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u2014 30,235 \u0642\u0646\u0627\u0629 \u0648\u0631\u064A\u0627\u0636\u0629 4K",
      freeTrialDescription: "\u0627\u0637\u0644\u0628 \u062A\u062C\u0631\u0628\u062A\u0643 \u0627\u0644\u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629 \u0628\u0646\u0643\u064A\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240).",
      epl12mTitle: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV 12 \u0634\u0647\u0631\u0627\u064B \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0627\u0644\u0645\u0645\u062A\u0627\u0632 (4K UHD) \u2014 \xA360/\u0633\u0646\u0648\u064A\u0627\u064B",
      epl12mDescription: "\u0634\u0627\u0647\u062F \u062C\u0645\u064A\u0639 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0627\u0644\u0640 380 \u0628\u062F\u0642\u0629 4K 60fps \u0645\u0639 Sky Sports UHD \u0648 TNT Sports \u0628\u0633\u0639\u0631 \xA360 \u0633\u0646\u0648\u064A\u0627\u064B.",
      eplSubTitle: "\u0627\u0634\u062A\u0631\u0627\u0643 EPL IPTV \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 \u2014 \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 4K \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",
      eplSubDescription: "\u0642\u0627\u0631\u0646 \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A 6 \u064812 \u064824 \u0634\u0647\u0631\u0627\u064B \u0645\u0639 \u062E\u0648\u0627\u062F\u0645 \u0636\u062F \u0627\u0644\u062A\u0642\u0637\u064A\u0639 \u0648\u062E\u0635\u0645 20% \u0644\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0625\u0636\u0627\u0641\u064A\u0629.",
      reviewsTitle: "\u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0648\u0635\u0648\u0631 \u0627\u0644\u0634\u0627\u0634\u0627\u062A \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u2014 Royal British IPTV UK",
      reviewsDescription: "\u0634\u0627\u0647\u062F \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0639 \u0635\u0648\u0631 \u062A\u0644\u0641\u0627\u0632 \u0645\u0646 \u0645\u0634\u062A\u0631\u0643\u064A\u0646 \u0641\u064A \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 \u064A\u0633\u062A\u062E\u062F\u0645\u0648\u0646 Royal British IPTV UK.",
      communityReviewsTitle: "\u0623\u0631\u0634\u064A\u0641 \u062A\u0642\u064A\u064A\u0645\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u062F\u0649 \u0648\u0627\u0644\u0645\u062C\u062A\u0645\u0639 \u2014 Royal British IPTV UK",
      communityReviewsDescription: "\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0648\u0645\u0646\u0627\u0642\u0634\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639 \u062D\u0648\u0644 \u062E\u062F\u0645\u0629 Royal British IPTV UK.",
      faqTitle: "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 Royal British IPTV UK \u2014 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0648\u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u06484K",
      faqDescription: "\u0625\u062C\u0627\u0628\u0627\u062A \u0643\u0627\u0645\u0644\u0629 \u062D\u0648\u0644 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A IPTV \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0648\u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0648\u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062A\u0648\u0627\u0641\u0642\u0629.",
      contactTitle: "\u062F\u0639\u0645 IPTV \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 24/7 \u2014 Royal British IPTV UK",
      contactDescription: "\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240) \u0644\u0644\u062A\u0641\u0639\u064A\u0644 \u062E\u0644\u0627\u0644 3 \u062F\u0642\u0627\u0626\u0642 \u0648\u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A.",
      ssrCtaPrimary: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      ssrCtaSecondary: "\u0639\u0631\u0636 \u0627\u0644\u0628\u0627\u0642\u0627\u062A",
      ssrStatChannels: "\u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629",
      ssrStatMovies: "\u0641\u064A\u0644\u0645 \u0648\u0645\u0633\u0644\u0633\u0644",
      ssrStatUptime: "\u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u0636\u062F \u0627\u0644\u062A\u0642\u0637\u064A\u0639",
      ssrLangSwitcherTitle: "\u0627\u0644\u0644\u063A\u0627\u062A \u0648\u0627\u0644\u0623\u062F\u0644\u0629 \u0627\u0644\u0625\u0642\u0644\u064A\u0645\u064A\u0629 \u0627\u0644\u0645\u062A\u0648\u0641\u0631\u0629",
      footerLanguagesLabel: "\u0627\u0644\u0644\u063A\u0627\u062A"
    }
  },
  zh: {
    epl: {
      homeCard1Tag: "\u5168\u8D5B\u5B63 4K \u901A\u884C\u8BC1 \xB7 \xA360/\u5E74",
      homeCard1Title: "\u82F1\u8D85\u8054\u8D5B 12 \u4E2A\u6708 4K IPTV \u8BA2\u9605\u5957\u9910",
      homeCard1Desc: "\u5168\u90E8 380 \u573A\u82F1\u8D85\u8D5B\u4E8B\u3001\u5468\u516D 15:00 \u82F1\u8BED\u76F4\u64AD\u6E90\u3001Sky Sports UHD \u4E0E TNT Sports\u3002",
      homeCard2Tag: "6\u300112 \u53CA 24 \u4E2A\u6708\u82F1\u8D85\u5957\u9910",
      homeCard2Title: "\u82F1\u56FD EPL \u82F1\u8D85 IPTV \u8BA2\u9605 \u2014 \u6BD4\u8D5B\u65E5\u76F4\u64AD\u4E2D\u5FC3",
      homeCard2Desc: "\u5BF9\u6BD4\u7075\u6D3B\u82F1\u8D85 IPTV \u5957\u9910\uFF0C\u652F\u6301 WhatsApp 3 \u5206\u949F\u6781\u901F\u5F00\u901A\u4E0E 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528\u3002",
      footerLink12m: "12\u4E2A\u6708\u82F1\u8D85\u8054\u8D5B IPTV \u8BA2\u9605",
      footerLinkSub: "\u82F1\u56FD\u82F1\u8D85 EPL IPTV \u8BA2\u9605",
      badge12m: "\u82F1\u56FD IPTV \u8BA2\u9605\u8BA1\u5212 \xB7 \u5168\u90E8 380 \u573A\u82F1\u8D85\u5B9E\u65F6\u76F4\u64AD",
      badgeSub: "\u82F1\u56FD 4K 60fps IPTV \xB7 \u96F6\u5361\u987F\u82F1\u8D85\u8D5B\u4E8B\u4E13\u7EBF",
      h1Start12m: "12\u4E2A\u6708\u82F1\u8D85\u8054\u8D5B",
      h1Highlight12m: "4K IPTV \u8BA2\u9605\u5957\u9910",
      h1StartSub: "\u82F1\u8D85 EPL IPTV \u8BA2\u9605 \u2014",
      h1HighlightSub: "\u82F1\u56FD 4K 60fps \u9AD8\u6E05\u76F4\u64AD",
      desc12m: "\u9009\u62E9\u6211\u4EEC\u7684\u5E74\u5EA6\u65D7\u8230 12 \u4E2A\u6708\u82F1\u8D85 IPTV \u8BA2\u9605\uFF08\xA360/\u5E74\uFF09\u3002\u6D41\u7545\u89C2\u770B\u5168\u90E8 380 \u573A\u82F1\u8D85\u6BD4\u8D5B\u3001\u5468\u516D 15:00 \u8D5B\u4E8B\u3001Sky Sports 4K UHD\u3001TNT Sports\u300130,235 \u4E2A\u5168\u7403\u76F4\u64AD\u9891\u9053\u4E0E 15,739 \u90E8\u7535\u5F71\u5267\u96C6\uFF0CWhatsApp \u6781\u901F\u5F00\u901A\u3002",
      descSub: "\u4E13\u4E3A\u82F1\u8D85\u7403\u8FF7\u6253\u9020\u7684\u9632\u5361\u987F EPL IPTV \u8BA2\u9605\u3002\u81EA\u7531\u5BF9\u6BD4 6\u300112 \u4E0E 24 \u4E2A\u6708\u82F1\u56FD IPTV \u5957\u9910\uFF0C\u652F\u6301\u771F 4K 60fps\u3001\u989D\u5916\u8BBE\u5907\u7ACB\u51CF 20% \u4E0E 24/7 \u82F1\u56FD WhatsApp \u5BA2\u670D\u652F\u6301\u3002",
      ctaOrder12mPrefix: "\u8BA2\u8D2D 12 \u4E2A\u6708\u82F1\u8D85\u5957\u9910",
      ctaOrderSub: "\u901A\u8FC7 WhatsApp \u8BA2\u8D2D\u82F1\u8D85 IPTV",
      ctaTrial: "\u9886\u53D6 6 \u5C0F\u65F6\u514D\u8D39\u82F1\u8D85\u8BD5\u7528",
      stat1Label: "\u5168\u8D5B\u5B63\u82F1\u8D85 + \u5468\u516D 15:00",
      stat2Label: "\u5168\u7403\u4F53\u80B2\u9891\u9053",
      stat3Label: "\u82F1\u56FD\u9632\u5361\u987F\u8282\u70B9",
      pricingKicker: "\u82F1\u56FD IPTV \u4E0E\u82F1\u8D85\u8BA2\u9605\u65B9\u6848",
      pricingTitle12m: "12 \u4E2A\u6708\u82F1\u8D85\u5E74\u5EA6\u65B9\u6848\u53CA\u591A\u5E74\u4F18\u60E0",
      pricingTitleSub: "\u5BF9\u6BD4\u82F1\u8D85 EPL IPTV \u5957\u9910\uFF086\u300112 \u4E0E 24 \u4E2A\u6708\uFF09",
      pricingSub: "\u6240\u6709\u5957\u9910\u5747\u5305\u542B\u5B8C\u6574 4K \u82F1\u8D85\u9891\u9053\u3001232 \u4E2A\u56FD\u5BB6\u7684 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E 15,739 \u90E8\u70B9\u64AD\u5F71\u89C6\uFF0C\u4EC5\u901A\u8FC7 WhatsApp \u76F4\u63A5\u4E0B\u5355\u5F00\u901A\u3002",
      bundleKicker: "\u591A\u8BBE\u5907\u5BB6\u5EAD\u8DB3\u7403\u5957\u9910 \xB7 \u6700\u591A 4 \u53F0\u8BBE\u5907",
      bundleTitle: "\u9009\u62E9\u8BBE\u5907\u6570\u91CF",
      bundleDiscount: "\uFF08\u6BCF\u589E\u52A0 1 \u53F0\u8BBE\u5907\u4EAB 8 \u6298\uFF09",
      choiceBadge: "\u82F1\u8D85\u5E74\u5EA6\u4EBA\u6C14\u9996\u9009",
      orderBtnPrefix: "\u8BA2\u8D2D",
      archKicker12m: "\u5168\u8D5B\u5B63\u82F1\u8D85\u5B8C\u6574\u8F6C\u64AD",
      archKickerSub: "\u6BD4\u8D5B\u65E5\u9632\u5361\u987F\u4E13\u7EBF\u67B6\u6784",
      archTitle12m: "\u4E3A\u4EC0\u4E48\u7403\u8FF7\u9009\u62E9 12 \u4E2A\u6708\u82F1\u8D85 IPTV \u65B9\u6848\uFF1F",
      archTitleSub: "\u4E13\u4E3A\u82F1\u56FD 4K \u82F1\u8D85\u76F4\u64AD\u6253\u9020\u7684\u7A33\u5B9A\u670D\u52A1",
      archDesc12m: "\u65E0\u9700\u540C\u65F6\u4E3A\u591A\u5BB6\u6602\u8D35\u6709\u7EBF\u7535\u89C6\u4ED8\u8D39\uFF0C\u6BCF\u5E74\u4EC5\u9700 \xA360 \u5373\u53EF\u5728\u4E00\u4E2A\u6E05\u6670\u7684 7 \u5929 EPG \u8282\u76EE\u5355\u4E2D\u7545\u770B\u6240\u6709\u82F1\u8D85\u8F6C\u64AD\u4E0E\u5468\u516D 15:00 \u7126\u70B9\u5927\u6218\u3002",
      archDescSub: "\u7A33\u5B9A\u7684\u82F1\u8D85\u76F4\u64AD\u5173\u952E\u5728\u4E8E\u5468\u672B\u9AD8\u5CF0\u671F\u7684\u670D\u52A1\u5668\u627F\u8F7D\u80FD\u529B\u3002\u6211\u4EEC\u5728\u4F26\u6566\u4E0E\u6B27\u6D32\u90E8\u7F72\u9AD8\u5E26\u5BBD\u9632\u5361\u987F\u8282\u70B9\uFF0C\u786E\u4FDD\u5FB7\u6BD4\u5927\u6218\u5168\u7A0B 4K 60fps \u96F6\u7F13\u51B2\u3002",
      archFeatures: [
        { title: "\u539F\u751F 60fps \u6D41\u7545\u753B\u9762", text: "\u9AD8\u901F\u53CD\u51FB\u4E0E\u4F20\u7403\u753B\u9762\u6E05\u6670\u65E0\u62D6\u5F71\u3002" },
        { title: "\u5168\u5BBD\u5E26\u8FD0\u8425\u5546\u517C\u5BB9", text: "\u517C\u5BB9\u82F1\u56FD\u53CA\u5168\u7403\u4E3B\u6D41\u5149\u7EA4\u4E0E\u5BB6\u7528\u5BBD\u5E26\u3002" },
        { title: "7 \u5929 EPG \u4E0E\u56DE\u770B", text: "\u968F\u65F6\u91CD\u6E29\u7CBE\u5F69\u96C6\u9526\u4E0E\u6DF1\u591C\u6BD4\u8D5B\u3002" },
        { title: "24/7 WhatsApp \u5BA2\u670D", text: "\u4E13\u5C5E\u771F\u4EBA\u6280\u672F\u6307\u5BFC\uFF08+44-7418-378240\uFF09\u3002" }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "50/60fps HDR \u82F1\u8D85\u7126\u70B9\u5927\u6218\u76F4\u64AD" },
        { name: "Sky Sports Premier League FHD", detail: "\u5168\u5929\u5019\u82F1\u8D85\u76F4\u64AD\u3001\u8D5B\u540E\u5206\u6790\u4E0E\u96C6\u9526" },
        { name: "TNT Sports Ultimate 4K", detail: "\u5468\u516D\u65E9\u573A\u53CA\u5468\u4E2D\u82F1\u8D85\u8D85\u6E05\u8F6C\u64AD" },
        { name: "\u56FD\u9645\u5468\u516D 15:00 \u82F1\u8BED\u6E90", detail: "Peacock\u3001Optus Sport\u3001Hub Premier \u4E0E SuperSport" },
        { name: "\u82F1\u8D85\u4FF1\u4E50\u90E8\u5B98\u65B9\u9891\u9053", detail: "LFCTV\u3001MUTV\u3001Chelsea TV\u3001\u963F\u68EE\u7EB3\u4E0E\u70ED\u523A" },
        { name: "\u676F\u8D5B\u4E0E\u6B27\u6218 4K", detail: "\u8DB3\u603B\u676F\u3001\u8054\u8D5B\u676F\u3001\u6B27\u51A0\u4E0E\u6B27\u8054\u676F\u5168\u8986\u76D6" }
      ],
      crossKicker: "\u63A2\u7D22\u66F4\u591A\u82F1\u56FD IPTV \u8BA2\u9605\u8BA1\u5212",
      crossDesc: "\u5BF9\u6BD4\u5B8C\u6574\u82F1\u8D85\u65B9\u6848\u3001\u6D4F\u89C8 2,484 \u4E2A\u4F53\u80B2\u9891\u9053\u6216\u5148\u9886\u53D6 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528\u3002",
      crossBtnSub: "\u82F1\u8D85 EPL \u5957\u9910",
      crossBtn12m: "12 \u4E2A\u6708\u82F1\u8D85\u5E74\u5361",
      crossBtnChannels: "\u6D4F\u89C8 30,235 \u4E2A\u9891\u9053",
      crossBtnWhatsapp: "WhatsApp \u5BA2\u670D",
      faqKicker: "\u82F1\u8D85 IPTV \u5E38\u89C1\u95EE\u9898",
      faqTitle12m: "12 \u4E2A\u6708\u82F1\u8D85 IPTV \u8BA2\u9605 \u2014 \u5E38\u89C1\u95EE\u9898",
      faqTitleSub: "\u82F1\u8D85 EPL IPTV \u8BA2\u9605 \u2014 \u5E38\u89C1\u95EE\u9898\u89E3\u7B54",
      faqs12m: [
        {
          id: "epl12-1",
          question: "12 \u4E2A\u6708\u82F1\u8D85 IPTV \u5957\u9910\u5305\u542B\u5168\u90E8 380 \u573A\u6BD4\u8D5B\u5417\uFF1F",
          answer: "\u662F\u7684\u3002\xA360/\u5E74\u7684\u5E74\u5EA6\u65B9\u6848\u5305\u542B Sky Sports UHD\u3001TNT Sports Ultimate \u53CA\u56FD\u9645\u82F1\u8BED\u76F4\u64AD\u6E90\uFF0C\u8986\u76D6\u5168\u8D5B\u5B63 380 \u573A\u82F1\u8D85\u8D5B\u4E8B\u3002"
        },
        {
          id: "epl12-2",
          question: "\u662F\u5426\u652F\u6301\u5468\u516D\u4E0B\u5348 3 \u70B9\u7684\u82F1\u8D85\u6BD4\u8D5B\uFF1F",
          answer: "\u652F\u6301\u3002\u5185\u7F6E Peacock\u3001Optus Sport\u3001Hub Premier \u7B49\u82F1\u8BED\u9AD8\u6E05 60fps \u4E0E 4K \u76F4\u64AD\u9891\u9053\u3002"
        },
        {
          id: "epl12-3",
          question: "\u4E0B\u5355\u540E\u591A\u4E45\u53EF\u4EE5\u5F00\u901A\u4F7F\u7528\uFF1F",
          answer: "\u901A\u8FC7 WhatsApp\uFF08+44-7418-378240\uFF09\u4EC5\u9700 3 \u5206\u949F\u5373\u53EF\u83B7\u53D6 Xtream Codes \u4E0E M3U \u8D26\u53F7\u3002"
        },
        {
          id: "epl12-4",
          question: "\u4E00\u4E2A\u8BA2\u9605\u53EF\u4EE5\u6DFB\u52A0\u591A\u53F0\u7535\u89C6\u6216\u8BBE\u5907\u5417\uFF1F",
          answer: "\u6700\u591A\u652F\u6301 4 \u53F0\u8BBE\u5907\u540C\u65F6\u89C2\u770B\uFF0C\u4E14\u6BCF\u589E\u52A0 1 \u53F0\u8BBE\u5907\u81EA\u52A8\u7ACB\u51CF 20%\u3002"
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "\u82F1\u8D85 EPL IPTV \u5957\u9910\u5305\u542B\u54EA\u4E9B\u5185\u5BB9\uFF1F",
          answer: "\u5305\u542B 232 \u4E2A\u56FD\u5BB6 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u30012,484 \u4E2A\u4F53\u80B2\u9891\u9053\u53CA 15,739 \u90E8\u70B9\u64AD\u7535\u5F71\u4E0E\u5267\u96C6\u3002"
        },
        {
          id: "eplsub-2",
          question: "\u54EA\u79CD\u65F6\u957F\u6700\u5212\u7B97\uFF1F",
          answer: "12 \u4E2A\u6708\u5E74\u5361\uFF08\xA360/\u5E74\uFF09\u6700\u53D7\u7403\u8FF7\u6B22\u8FCE\uFF0C\u540C\u65F6\u63D0\u4F9B 6 \u4E2A\u6708\uFF08\xA340\uFF09\u4E0E 24 \u4E2A\u6708\uFF08\xA3100\uFF09\u5957\u9910\u3002"
        },
        {
          id: "eplsub-3",
          question: "\u8D2D\u4E70\u524D\u53EF\u4EE5\u514D\u8D39\u8BD5\u7528\u5417\uFF1F",
          answer: "\u53EF\u4EE5\uFF0C\u901A\u8FC7 WhatsApp\uFF08+44-7418-378240\uFF09\u5373\u53EF\u514D\u8D39\u9886\u53D6 6 \u5C0F\u65F6\u8BD5\u7528\uFF0C\u65E0\u9700\u4FE1\u7528\u5361\u3002"
        },
        {
          id: "eplsub-4",
          question: "\u652F\u6301\u54EA\u4E9B\u64AD\u653E\u8BBE\u5907\uFF1F",
          answer: "\u5168\u9762\u652F\u6301 Firestick 4K\u3001\u4E09\u661F/LG \u667A\u80FD\u7535\u89C6\u3001Apple TV\u3001Android TV\u3001TiviMate\u3001IPTV Smarters Pro \u4E0E IBO Player\u3002"
        }
      ]
    },
    communityReviews: {
      backHome: "\u8FD4\u56DE Royal British IPTV UK",
      h1: "\u5DF2\u9A8C\u8BC1\u793E\u533A\u4E0E\u8BBA\u575B\u771F\u5B9E\u8BC4\u4EF7\u6863\u6848",
      subtitle: "Royal British IPTV UK \u5B89\u5168\u6838\u9A8C\u7684\u7528\u6237\u53CD\u9988\u4E0E\u516C\u5F00\u793E\u533A\u8BA8\u8BBA\u8BC4\u4EF7\u3002",
      avgRating: "\u5E73\u5747\u8BC4\u5206",
      verifiedReviews: "\u5DF2\u9A8C\u8BC1\u8BC4\u4EF7",
      loading: "\u6B63\u5728\u52A0\u8F7D\u5DF2\u9A8C\u8BC1\u793E\u533A\u8BC4\u4EF7...",
      emptyTitle: "\u6682\u65E0\u5DF2\u9A8C\u8BC1\u793E\u533A\u8BC4\u4EF7\u3002",
      emptyCta: "\u5F00\u542F 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528",
      verifiedBadge: "\u5DF2\u9A8C\u8BC1",
      repliesTitle: "\u793E\u533A\u8BA8\u8BBA\u56DE\u590D"
    },
    seo: {
      homeTitle: "\u82F1\u56FD 4K IPTV \u8BA2\u9605 \u2013 \u82F1\u56FD\u9996\u9009\u7A33\u5B9A IPTV \u670D\u52A1\u5546 | Royal British IPTV UK",
      homeDescription: "\u9009\u62E9 Royal British IPTV UK \u82F1\u56FD 4K IPTV \u8BA2\u9605\uFF0C\u7545\u770B 232 \u4E2A\u56FD\u5BB6 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u3001\u82F1\u8D85 60fps \u4E0E 15,739 \u90E8\u7535\u5F71\u5267\u96C6\u3002WhatsApp 3 \u5206\u949F\u5F00\u901A\u5E76\u4EAB 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528\u3002",
      homeKeywords: ["\u82F1\u56FD IPTV \u8BA2\u9605", "4K \u82F1\u8D85\u76F4\u64AD IPTV", "\u82F1\u56FD\u7535\u89C6\u76F4\u64AD", "Royal British IPTV \u4E2D\u6587"],
      homeHeroBadge: "Royal British IPTV UK \xB7 \u82F1\u56FD\u9AD8\u54C1\u8D28 4K IPTV \u670D\u52A1\u5546",
      homeHeroH1: "\u82F1\u56FD 4K IPTV \u8BA2\u9605 \u2013 \u4E13\u4E3A\u82F1\u56FD\u4E0E\u6D77\u5916\u89C2\u4F17\u6253\u9020\u7684\u7A33\u5B9A IPTV \u670D\u52A1",
      pricingTitle: "\u82F1\u56FD IPTV \u8BA2\u9605\u4EF7\u683C\u65B9\u6848 \u2014 6\u300112 \u4E0E 24 \u4E2A\u6708 4K \u5957\u9910",
      pricingDescription: "\u900F\u660E\u4EF7\u683C\uFF086\u4E2A\u6708 \xA340\u300112\u4E2A\u6708 \xA360\u300124\u4E2A\u6708 \xA3100\uFF09\uFF0C\u591A\u8BBE\u5907\u4EAB 8 \u6298\uFF0CWhatsApp \u5373\u523B\u5F00\u901A\u3002",
      channelsTitle: "30,235 \u4E2A\u82F1\u56FD\u53CA\u5168\u7403 IPTV \u76F4\u64AD\u9891\u9053\u76EE\u5F55\uFF08232 \u4E2A\u56FD\u5BB6\uFF09",
      channelsDescription: "\u6D4F\u89C8 232 \u4E2A\u56FD\u5BB6 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\uFF0C\u6DB5\u76D6 Sky Sports 4K\u3001TNT Sports\u3001\u5F71\u9662\u9891\u9053\u4E0E 15,739 \u90E8\u5F71\u89C6\u70B9\u64AD\u3002",
      devicesTitle: "\u517C\u5BB9 IPTV \u8BBE\u5907\u4E0E\u64AD\u653E\u5668 \u2014 Firestick\u3001\u667A\u80FD\u7535\u89C6\u4E0E TiviMate",
      devicesDescription: "Firestick 4K\u3001\u4E09\u661F\u4E0E LG \u7535\u89C6\u3001Apple TV\u3001Android TV \u53CA TiviMate \u8BE6\u7EC6\u5B89\u88C5\u6559\u7A0B\u3002",
      guideTitle: "4K \u82F1\u56FD IPTV \u5B89\u88C5\u4E0E\u9632\u5361\u987F\u8BBE\u7F6E\u6307\u5357 \u2014 Royal British IPTV UK",
      guideDescription: "\u5FEB\u901F\u914D\u7F6E Xtream Codes\u30017 \u5929 EPG \u8282\u76EE\u5355\u4E0E\u96F6\u7F13\u51B2 4K \u4F53\u80B2\u76F4\u64AD\u3002",
      blogTitle: "Royal British IPTV UK \u535A\u5BA2 \u2014 \u82F1\u8D85 4K \u4E0E\u6D41\u5A92\u4F53\u5B9E\u7528\u6307\u5357",
      blogDescription: "\u9605\u8BFB\u82F1\u56FD IPTV \u8BBE\u7F6E\u653B\u7565\u3001\u82F1\u8D85 4K \u89C2\u8D5B\u6280\u5DE7\u4E0E Firestick \u6559\u7A0B\u3002",
      freeTrialTitle: "\u514D\u8D39 6 \u5C0F\u65F6\u82F1\u56FD IPTV \u8BD5\u7528 \u2014 \u7545\u6D4B 30,235 \u4E2A\u9891\u9053\u4E0E 4K \u4F53\u80B2",
      freeTrialDescription: "\u65E0\u9700\u4FE1\u7528\u5361\uFF0C\u901A\u8FC7 WhatsApp\uFF08+44-7418-378240\uFF09\u514D\u8D39\u9886\u53D6 6 \u5C0F\u65F6 4K \u8BD5\u7528\u4F53\u9A8C\u3002",
      epl12mTitle: "\u82F1\u8D85\u8054\u8D5B 12 \u4E2A\u6708 4K IPTV \u8BA2\u9605\u5957\u9910 \u2014 \xA360/\u5E74",
      epl12mDescription: "\u5168\u5E74\u7545\u770B 380 \u573A\u82F1\u8D85 4K 60fps \u8D5B\u4E8B\u3001Sky Sports UHD \u4E0E TNT Sports\uFF0C\u4EC5\u9700 \xA360/\u5E74\u3002",
      eplSubTitle: "\u82F1\u56FD\u82F1\u8D85 EPL IPTV \u8BA2\u9605 \u2014 4K \u76F4\u64AD\u5957\u9910\u5BF9\u6BD4",
      eplSubDescription: "\u5BF9\u6BD4 6\u300112 \u4E0E 24 \u4E2A\u6708\u82F1\u8D85 IPTV \u5957\u9910\uFF0C\u82F1\u56FD\u9632\u5361\u987F\u8282\u70B9\u4E0E 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528\u3002",
      reviewsTitle: "\u82F1\u56FD\u7528\u6237\u771F\u5B9E\u8BC4\u4EF7\u4E0E\u7535\u89C6\u5B9E\u62CD \u2014 Royal British IPTV UK",
      reviewsDescription: "\u67E5\u770B\u82F1\u56FD\u5404\u5730\u7528\u6237\u5206\u4EAB\u7684 Royal British IPTV UK 4K \u7535\u89C6\u5B9E\u62CD\u4E0E\u4E94\u661F\u597D\u8BC4\u3002",
      communityReviewsTitle: "\u793E\u533A\u4E0E\u8BBA\u575B\u5DF2\u9A8C\u8BC1\u8BC4\u4EF7\u6863\u6848 \u2014 Royal British IPTV UK",
      communityReviewsDescription: "\u6C47\u603B\u5B89\u5168\u6838\u9A8C\u7684\u793E\u533A\u8BA8\u8BBA\u8BC4\u4EF7\u4E0E\u771F\u5B9E\u7528\u6237\u56DE\u590D\u3002",
      faqTitle: "Royal British IPTV UK \u5E38\u89C1\u95EE\u9898 \u2014 \u4EF7\u683C\u3001\u8BBE\u5907\u4E0E 4K \u76F4\u64AD",
      faqDescription: "\u5173\u4E8E\u82F1\u56FD IPTV \u8BA2\u9605\u3001\u591A\u8BBE\u5907\u4F18\u60E0\u3001Firestick \u5B89\u88C5\u4E0E WhatsApp \u5F00\u901A\u7684\u5168\u90E8\u89E3\u7B54\u3002",
      contactTitle: "24/7 \u82F1\u56FD WhatsApp IPTV \u5BA2\u670D\u652F\u6301 \u2014 Royal British IPTV UK",
      contactDescription: "\u5168\u5929\u5019\u901A\u8FC7 WhatsApp\uFF08+44-7418-378240\uFF09\u83B7\u53D6 3 \u5206\u949F\u6781\u901F\u5F00\u901A\u4E0E\u6280\u672F\u652F\u6301\u3002",
      ssrCtaPrimary: "\u9886\u53D6 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528",
      ssrCtaSecondary: "\u67E5\u770B\u82F1\u56FD\u5957\u9910",
      ssrStatChannels: "\u76F4\u64AD\u9891\u9053",
      ssrStatMovies: "\u7535\u5F71\u4E0E\u5267\u96C6",
      ssrStatUptime: "\u9632\u5361\u987F\u7A33\u5B9A\u7387",
      ssrLangSwitcherTitle: "\u652F\u6301\u7684\u8BED\u8A00\u4E0E\u5730\u533A\u76EE\u5F55",
      footerLanguagesLabel: "\u8BED\u8A00"
    }
  },
  pt: {
    epl: {
      homeCard1Tag: "Passe \xC9poca Completa 4K \xB7 \xA360/Ano",
      homeCard1Title: "Subscri\xE7\xE3o IPTV 12 Meses Premier League Inglesa",
      homeCard1Desc: "Todos os 380 jogos da EPL, transmiss\xF5es de s\xE1bado \xE0s 15h, Sky Sports UHD e TNT Sports.",
      homeCard2Tag: "Planos EPL 6, 12 e 24 Meses",
      homeCard2Title: "Subscri\xE7\xE3o EPL IPTV UK \u2014 Hub de Jogos em Direto",
      homeCard2Desc: "Compare planos flex\xEDveis da Premier League com ativa\xE7\xE3o imediata via WhatsApp e teste gr\xE1tis de 6h.",
      footerLink12m: "IPTV 12 Meses Premier League Inglesa",
      footerLinkSub: "Subscri\xE7\xE3o EPL IPTV Reino Unido",
      badge12m: "Planos IPTV Reino Unido \xB7 380 Jogos Premier League em Direto",
      badgeSub: "IPTV Brit\xE2nico 4K 60fps \xB7 Especialista Premier League Sem Cortes",
      h1Start12m: "Subscri\xE7\xE3o IPTV 12 Meses",
      h1Highlight12m: "Premier League Inglesa",
      h1StartSub: "Subscri\xE7\xE3o EPL IPTV \u2014",
      h1HighlightSub: "Premier League 4K Reino Unido",
      desc12m: "Garanta o nosso plano anual de 12 meses da Premier League (\xA360/ano). Veja todos os 380 jogos em direto, jogos de s\xE1bado \xE0s 15h, Sky Sports 4K UHD, TNT Sports Ultimate, 30.235 canais e 15.739 filmes e s\xE9ries com ativa\xE7\xE3o imediata via WhatsApp.",
      descSub: "Escolha uma subscri\xE7\xE3o EPL IPTV anti-congelamento criada para adeptos do futebol ingl\xEAs. Compare planos de 6, 12 e 24 meses em 4K 60fps com 20% de desconto em ecr\xE3s extra e suporte WhatsApp 24/7.",
      ctaOrder12mPrefix: "Pedir Plano EPL 12 Meses",
      ctaOrderSub: "Pedir Subscri\xE7\xE3o EPL IPTV no WhatsApp",
      ctaTrial: "Pedir Teste Gr\xE1tis EPL 6h",
      stat1Label: "Jogos EPL + S\xE1bados 15h",
      stat2Label: "Canais de Desporto Globais",
      stat3Label: "Servidores UK Anti-Freeze",
      pricingKicker: "Planos IPTV Reino Unido e Premier League",
      pricingTitle12m: "Plano 12 Meses Premier League e Poupan\xE7a Plurianual",
      pricingTitleSub: "Comparar Pacotes Subscri\xE7\xE3o EPL IPTV (6, 12 e 24 Meses)",
      pricingSub: "Cada plano inclui canais 4K da Premier League, 30.235 canais em 232 pa\xEDses e 15.739 filmes e s\xE9ries \u2014 encomenda exclusiva por WhatsApp.",
      bundleKicker: "Pacote Multi-Ecr\xE3 Futebol \xB7 At\xE9 4 Dispositivos",
      bundleTitle: "Escolher Dispositivos",
      bundleDiscount: "(20% DESC. por Ecr\xE3 Extra)",
      choiceBadge: "Escolha #1 EPL 12 Meses",
      orderBtnPrefix: "Pedir",
      archKicker12m: "Cobertura Completa da \xC9poca EPL",
      archKickerSub: "Engenharia Anti-Freeze em Dia de Jogo",
      archTitle12m: "Porque Escolher um Plano IPTV de 12 Meses para a Premier League",
      archTitleSub: "Criado para Transmiss\xE3o EPL IPTV em 4K sem Cortes",
      archDesc12m: "Em vez de pagar m\xFAltiplas mensalidades elevadas, o nosso plano anual re\xFAne todos os jogos da Premier League num \xFAnico guia EPG por apenas \xA360 por ano.",
      archDescSub: "A estabilidade no fim de semana depende de servidores robustos. Operamos n\xF3s dedicados no Reino Unido e Europa em 4K 60fps sem falhas.",
      archFeatures: [
        { title: "Fluidez 60fps Real", text: "Imagem cristalina em cada jogada r\xE1pida." },
        { title: "Compat\xEDvel com Todos ISPs", text: "Funciona perfeitamente em fibra UK e internacional." },
        { title: "EPG 7 Dias e Replay", text: "Reveja resumos e jogos noturnos quando quiser." },
        { title: "WhatsApp UK 24/7", text: "Ajuda de configura\xE7\xE3o em direto (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "Grandes jogos da Premier League em 50/60fps HDR" },
        { name: "Sky Sports Premier League FHD", detail: "Jogos EPL 24/7, an\xE1lises e destaques" },
        { name: "TNT Sports Ultimate 4K", detail: "Jogos de s\xE1bado ao meio-dia e jornadas a meio da semana" },
        { name: "Feeds Internacionais 15h", detail: "Peacock, Optus Sport, Hub Premier e SuperSport" },
        { name: "Canais de Clubes EPL", detail: "LFCTV, MUTV, Chelsea TV, Arsenal e Spurs" },
        { name: "Ta\xE7as e Europa 4K", detail: "FA Cup, Carabao Cup, Champions League e Europa" }
      ],
      crossKicker: "Explorar Mais Planos IPTV Reino Unido",
      crossDesc: "Compare os pacotes EPL, explore 2.484 canais de desporto ou pe\xE7a um teste gr\xE1tis de 6 horas.",
      crossBtnSub: "Planos EPL IPTV",
      crossBtn12m: "IPTV 12 Meses Premier League",
      crossBtnChannels: "Ver 30.235 Canais",
      crossBtnWhatsapp: "Suporte WhatsApp",
      faqKicker: "FAQ Premier League IPTV",
      faqTitle12m: "Subscri\xE7\xE3o IPTV 12 Meses Premier League \u2014 Perguntas Frequentes",
      faqTitleSub: "Subscri\xE7\xE3o EPL IPTV \u2014 D\xFAvidas Comuns",
      faqs12m: [
        {
          id: "epl12-1",
          question: "O plano de 12 meses inclui todos os 380 jogos da Premier League?",
          answer: "Sim. O Passe Anual (\xA360/ano) inclui Sky Sports UHD, TNT Sports Ultimate e transmiss\xF5es internacionais dos jogos das 15h."
        },
        {
          id: "epl12-2",
          question: "Os jogos de s\xE1bado \xE0s 15h est\xE3o dispon\xEDveis em 4K e Full HD?",
          answer: "Sim, atrav\xE9s de canais dedicados como Peacock, Optus Sport, Hub Premier e SuperSport em 60fps e 4K."
        },
        {
          id: "epl12-3",
          question: "Quanto tempo demora a ativa\xE7\xE3o?",
          answer: "Apenas 3 minutos via WhatsApp (+44-7418-378240) com dados Xtream Codes e M3U."
        },
        {
          id: "epl12-4",
          question: "Posso adicionar mais dispositivos ao meu plano?",
          answer: "Sim, at\xE9 4 dispositivos em simult\xE2neo com 20% de desconto autom\xE1tico em cada ecr\xE3 adicional."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "O que inclui a Subscri\xE7\xE3o EPL IPTV?",
          answer: "30.235 canais em direto de 232 pa\xEDses, 2.484 canais desportivos 4K e 15.739 filmes e s\xE9ries."
        },
        {
          id: "eplsub-2",
          question: "Qual \xE9 o melhor plano para a Premier League?",
          answer: "O plano de 12 meses (\xA360/ano) \xE9 o mais escolhido. Tamb\xE9m temos planos de 6 meses (\xA340) e 24 meses (\xA3100)."
        },
        {
          id: "eplsub-3",
          question: "Posso testar gratuitamente antes de subscrever?",
          answer: "Sim, pe\xE7a o teste gr\xE1tis de 6 horas no WhatsApp (+44-7418-378240) sem cart\xE3o."
        },
        {
          id: "eplsub-4",
          question: "Que dispositivos funcionam melhor?",
          answer: "Firestick 4K, Smart TV Samsung/LG, Apple TV 4K, Android TV, TiviMate, IPTV Smarters Pro e IBO Player."
        }
      ]
    },
    communityReviews: {
      backHome: "Voltar para Royal British IPTV UK",
      h1: "Arquivo de Avalia\xE7\xF5es Verificadas da Comunidade e F\xF3rum",
      subtitle: "Feedback verificado de clientes do Reino Unido e discuss\xF5es da comunidade Royal British IPTV UK.",
      avgRating: "Nota M\xE9dia",
      verifiedReviews: "Avalia\xE7\xF5es Verificadas",
      loading: "A carregar avalia\xE7\xF5es verificadas...",
      emptyTitle: "Ainda n\xE3o existem avalia\xE7\xF5es verificadas da comunidade.",
      emptyCta: "Iniciar Teste Gr\xE1tis de 6 Horas",
      verifiedBadge: "Verificado",
      repliesTitle: "Respostas da Comunidade"
    },
    seo: {
      homeTitle: "Subscri\xE7\xE3o IPTV Brit\xE2nica 4K \u2013 Melhor Fornecedor IPTV UK | Royal British IPTV",
      homeDescription: "Subscri\xE7\xE3o IPTV Reino Unido 4K com 30.235 canais em direto em 232 pa\xEDses, Premier League 60fps e 15.739 filmes e s\xE9ries. Ativa\xE7\xE3o WhatsApp em 3 minutos e teste gr\xE1tis 6h.",
      homeKeywords: ["Subscri\xE7\xE3o IPTV UK", "Melhor IPTV Reino Unido", "IPTV 4K Premier League", "Royal British IPTV Portugu\xEAs"],
      homeHeroBadge: "Royal British IPTV UK \xB7 Melhor Fornecedor IPTV 4K no Reino Unido",
      homeHeroH1: "Subscri\xE7\xE3o IPTV Brit\xE2nica 4K \u2013 Melhor Fornecedor IPTV no Reino Unido",
      pricingTitle: "Pre\xE7os e Planos IPTV Reino Unido 4K \u2014 6, 12 e 24 Meses",
      pricingDescription: "Compare planos IPTV UK (\xA340/6M, \xA360/12M, \xA3100/24M) com 20% de desconto em ecr\xE3s extra e ativa\xE7\xE3o WhatsApp.",
      channelsTitle: "Lista de 30.235 Canais IPTV UK e Mundiais (232 Pa\xEDses)",
      channelsDescription: "Explore 30.235 canais em direto de 232 pa\xEDses, Sky Sports 4K, TNT Sports, cinema e 15.739 filmes e s\xE9ries.",
      devicesTitle: "Dispositivos e Apps IPTV Compat\xEDveis \u2014 Firestick, Smart TV e TiviMate",
      devicesDescription: "Guias de configura\xE7\xE3o para Firestick 4K, Smart TV Samsung/LG, Apple TV, Android TV e TiviMate.",
      guideTitle: "Guia de Instala\xE7\xE3o IPTV 4K Sem Cortes \u2014 Royal British IPTV UK",
      guideDescription: "Configure Xtream Codes, EPG de 7 dias e streaming 4K fluido em qualquer dispositivo.",
      blogTitle: "Blog Royal British IPTV UK \u2014 Guias 4K, Premier League e Streaming",
      blogDescription: "Tutoriais IPTV 4K, guias da Premier League e dicas para Firestick e Smart TV.",
      freeTrialTitle: "Teste IPTV Gr\xE1tis 6 Horas \u2014 30.235 Canais e Desporto 4K",
      freeTrialDescription: "Pe\xE7a o seu teste gr\xE1tis de 6 horas sem cart\xE3o via WhatsApp (+44-7418-378240).",
      epl12mTitle: "Subscri\xE7\xE3o IPTV 12 Meses Premier League Inglesa (4K UHD) \u2014 \xA360/Ano",
      epl12mDescription: "Veja os 380 jogos da Premier League em 4K 60fps com Sky Sports UHD e TNT Sports por \xA360/ano.",
      eplSubTitle: "Subscri\xE7\xE3o EPL IPTV UK \u2014 Planos Premier League 4K em Direto",
      eplSubDescription: "Compare planos EPL IPTV de 6, 12 e 24 meses com servidores est\xE1veis e teste gr\xE1tis de 6h.",
      reviewsTitle: "Avalia\xE7\xF5es Verificadas e Fotos Reais de TV \u2014 Royal British IPTV UK",
      reviewsDescription: "Leia opini\xF5es reais com fotos de TV de clientes Royal British IPTV UK em 4K.",
      communityReviewsTitle: "Arquivo de Avalia\xE7\xF5es da Comunidade e F\xF3rum \u2014 Royal British IPTV UK",
      communityReviewsDescription: "Avalia\xE7\xF5es verificadas da comunidade e respostas sobre Royal British IPTV UK.",
      faqTitle: "FAQ Royal British IPTV UK \u2014 Pre\xE7os, Dispositivos e 4K",
      faqDescription: "Respostas sobre planos IPTV Reino Unido, descontos multi-dispositivo e suporte WhatsApp.",
      contactTitle: "Suporte IPTV WhatsApp 24/7 \u2014 Royal British IPTV UK",
      contactDescription: "Contacte a nossa equipa 24/7 via WhatsApp (+44-7418-378240) para ativa\xE7\xE3o em 3 minutos.",
      ssrCtaPrimary: "Teste Gr\xE1tis 6 Horas",
      ssrCtaSecondary: "Ver Planos UK",
      ssrStatChannels: "Canais em Direto",
      ssrStatMovies: "Filmes e S\xE9ries",
      ssrStatUptime: "Estabilidade Anti-Freeze",
      ssrLangSwitcherTitle: "Idiomas e Diret\xF3rios Regionais Dispon\xEDveis",
      footerLanguagesLabel: "Idiomas"
    }
  },
  hu: {
    epl: {
      homeCard1Tag: "Teljes Szezon 4K B\xE9rlet \xB7 \xA360/\xC9v",
      homeCard1Title: "12 H\xF3napos Angol Premier League IPTV El\u0151fizet\xE9s",
      homeCard1Desc: "Mind a 380 EPL m\xE9rk\u0151z\xE9s, szombati 15:00-s angol k\xF6zvet\xEDt\xE9sek, Sky Sports UHD \xE9s TNT Sports.",
      homeCard2Tag: "6, 12 \xE9s 24 H\xF3napos EPL Csomagok",
      homeCard2Title: "EPL IPTV El\u0151fizet\xE9s UK \u2014 \xC9l\u0151 Meccsnapi K\xF6zpont",
      homeCard2Desc: "Hasonl\xEDtsd \xF6ssze a rugalmas Premier League IPTV csomagokat azonnali WhatsApp aktiv\xE1l\xE1ssal \xE9s 6 \xF3r\xE1s pr\xF3b\xE1val.",
      footerLink12m: "12 H\xF3napos Premier League IPTV",
      footerLinkSub: "EPL IPTV El\u0151fizet\xE9s UK",
      badge12m: "UK IPTV El\u0151fizet\xE9sek \xB7 Mind a 380 \xC9l\u0151 Premier League Meccs",
      badgeSub: "Brit 4K 60fps IPTV \xB7 Akad\xE1smentes Premier League",
      h1Start12m: "12 H\xF3napos IPTV El\u0151fizet\xE9s",
      h1Highlight12m: "Angol Premier League",
      h1StartSub: "EPL IPTV El\u0151fizet\xE9s \u2014",
      h1HighlightSub: "4K Premier League UK \xC9l\u0151ben",
      desc12m: "V\xE1laszd a 12 h\xF3napos Angol Premier League IPTV csomagunkat (\xA360/\xE9v). K\xF6vesd mind a 380 \xE9l\u0151 m\xE9rk\u0151z\xE9st, a szombati 15:00-s meccseket, a Sky Sports 4K UHD \xE9s TNT Sports csatorn\xE1kat, 30 235 \xE9l\u0151 ad\xF3t \xE9s 15 739 filmet \xE9s sorozatot azonnali WhatsApp aktiv\xE1l\xE1ssal.",
      descSub: "Akad\xE1smentes EPL IPTV el\u0151fizet\xE9s futballrajong\xF3knak. Hasonl\xEDtsd \xF6ssze 6, 12 \xE9s 24 h\xF3napos UK IPTV csomagjainkat 4K 60fps min\u0151s\xE9ggel, 20% extra eszk\xF6z kedvezm\xE9nnyel \xE9s 24/7 WhatsApp t\xE1mogat\xE1ssal.",
      ctaOrder12mPrefix: "12 H\xF3napos EPL Csomag Rendel\xE9se",
      ctaOrderSub: "EPL IPTV Rendel\xE9s WhatsAppon",
      ctaTrial: "Ingyenes 6 \xD3r\xE1s EPL Pr\xF3ba",
      stat1Label: "\xC9l\u0151 EPL Meccs + 15:00-s Meccsek",
      stat2Label: "Glob\xE1lis Sportcsatorna",
      stat3Label: "Anti-Freeze UK Szerverek",
      pricingKicker: "UK IPTV \xE9s Premier League Csomagok",
      pricingTitle12m: "12 H\xF3napos Premier League Csomag \xE9s T\xF6bb\xE9ves Kedvezm\xE9nyek",
      pricingTitleSub: "EPL IPTV Csomagok \xD6sszehasonl\xEDt\xE1sa (6, 12 \xE9s 24 H\xF3nap)",
      pricingSub: "Minden csomag tartalmazza a 4K Premier League csatorn\xE1kat, 232 orsz\xE1g 30 235 csatorn\xE1j\xE1t \xE9s 15 739 filmet \u2014 k\xF6zvetlen WhatsApp rendel\xE9ssel.",
      bundleKicker: "T\xF6bbk\xE9perny\u0151s Foci Csomag \xB7 Ak\xE1r 4 Eszk\xF6z",
      bundleTitle: "Eszk\xF6z\xF6k Sz\xE1ma",
      bundleDiscount: "(20% KEDVEZM\xC9NY Minden Extra Eszk\xF6zre)",
      choiceBadge: "#1 EPL 12 H\xF3napos V\xE1laszt\xE1s",
      orderBtnPrefix: "Rendel\xE9s",
      archKicker12m: "Teljes EPL Szezon Lefedetts\xE9g",
      archKickerSub: "Anti-Freeze Meccsnapi Szerverek",
      archTitle12m: "Mi\xE9rt V\xE1lasztj\xE1k a Szurkol\xF3k a 12 H\xF3napos EPL IPTV Csomagot?",
      archTitleSub: "Kifejezetten \xC9l\u0151 4K EPL IPTV Streamel\xE9sre Tervezve",
      archDesc12m: "T\xF6bb dr\xE1ga t\xE9v\xE9el\u0151fizet\xE9s helyett \xE9ves csomagunk egyetlen \xE1tl\xE1that\xF3 EPG m\u0171sor\xFAjs\xE1gban adja oda az \xF6sszes Premier League m\xE9rk\u0151z\xE9st \xE9vi mind\xF6ssze \xA360-\xE9rt.",
      archDescSub: "A megb\xEDzhat\xF3 h\xE9tv\xE9gi k\xF6zvet\xEDt\xE9s kulcsa a szerverkapacit\xE1s. Dedik\xE1lt brit \xE9s eur\xF3pai szervereink 4K 60fps sebess\xE9ggel futnak akad\xE1s n\xE9lk\xFCl.",
      archFeatures: [
        { title: "Val\xF3di 60fps K\xE9pfriss\xEDt\xE9s", text: "Tiszta, folyamatos mozg\xE1s minden Premier League t\xE1mad\xE1sn\xE1l." },
        { title: "Minden ISP-vel Stabil", text: "Gond n\xE9lk\xFCl fut brit \xE9s eur\xF3pai internetszolg\xE1ltat\xF3kn\xE1l." },
        { title: "7 Napos EPG \xE9s Visszan\xE9z\xE9s", text: "N\xE9zd vissza az \xF6sszefoglal\xF3kat \xE9s k\xE9s\u0151i meccseket." },
        { title: "24/7 UK WhatsApp", text: "\xC9l\u0151 be\xE1ll\xEDt\xE1si seg\xEDts\xE9g WhatsAppon (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "Kiemelt Premier League rangad\xF3k 50/60fps HDR-ben" },
        { name: "Sky Sports Premier League FHD", detail: "24/7 \xE9l\u0151 EPL m\xE9rk\u0151z\xE9sek \xE9s elemz\xE9sek" },
        { name: "TNT Sports Ultimate 4K", detail: "Szombat d\xE9li \xE9s h\xE9tk\xF6zi fordul\xF3k 4K-ban" },
        { name: "Nemzetk\xF6zi 15:00-s Angol Ad\xF3k", detail: "Peacock, Optus Sport, Hub Premier \xE9s SuperSport" },
        { name: "Klub TV \xE9s Meccsnapi Ad\xF3k", detail: "LFCTV, MUTV, Chelsea TV, Arsenal \xE9s Spurs" },
        { name: "Kupa \xE9s Bajnokok Lig\xE1ja 4K", detail: "FA Kupa, Ligakupa, BL \xE9s Eur\xF3pa-liga" }
      ],
      crossKicker: "Fedezd Fel Tov\xE1bbi UK IPTV Csomagjainkat",
      crossDesc: "Hasonl\xEDtsd \xF6ssze az EPL csomagokat, b\xF6ng\xE9ssz 2 484 sportcsatorna k\xF6z\xF6tt vagy k\xE9rj 6 \xF3r\xE1s ingyenes pr\xF3b\xE1t.",
      crossBtnSub: "EPL IPTV Csomagok",
      crossBtn12m: "12 H\xF3napos Premier League IPTV",
      crossBtnChannels: "30 235 Csatorna Megtekint\xE9se",
      crossBtnWhatsapp: "WhatsApp \xDCgyf\xE9lszolg\xE1lat",
      faqKicker: "Premier League IPTV GYIK",
      faqTitle12m: "12 H\xF3napos Premier League IPTV \u2014 Gyakori K\xE9rd\xE9sek",
      faqTitleSub: "EPL IPTV El\u0151fizet\xE9s \u2014 Gyakran Ism\xE9telt K\xE9rd\xE9sek",
      faqs12m: [
        {
          id: "epl12-1",
          question: "Mind a 380 Premier League meccs benne van a 12 h\xF3napos csomagban?",
          answer: "Igen. Az \xE9ves b\xE9rlet (\xA360/\xE9v) tartalmazza a Sky Sports UHD, TNT Sports Ultimate \xE9s a nemzetk\xF6zi 15:00-s angol k\xF6zvet\xEDt\xE9seket."
        },
        {
          id: "epl12-2",
          question: "A szombat 15:00-s meccsek is mennek 4K \xE9s Full HD min\u0151s\xE9gben?",
          answer: "Igen, olyan nemzetk\xF6zi sportcsatorn\xE1kon kereszt\xFCl, mint a Peacock, Optus Sport, Hub Premier \xE9s SuperSport."
        },
        {
          id: "epl12-3",
          question: "Mennyi id\u0151 az aktiv\xE1l\xE1s?",
          answer: "Mind\xF6ssze 3 perc WhatsAppon (+44-7418-378240) Xtream Codes \xE9s M3U adatokkal."
        },
        {
          id: "epl12-4",
          question: "T\xF6bb t\xE9v\xE9n is haszn\xE1lhatom ugyanazt az el\u0151fizet\xE9st?",
          answer: "Igen, ak\xE1r 4 egyidej\u0171 eszk\xF6z\xF6n, minden tov\xE1bbi eszk\xF6zre 20% kedvezm\xE9nnyel."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "Mit tartalmaz az EPL IPTV el\u0151fizet\xE9s?",
          answer: "232 orsz\xE1g 30 235 \xE9l\u0151 csatorn\xE1j\xE1t, 2 484 sportcsatorn\xE1t \xE9s 15 739 filmet \xE9s sorozatot."
        },
        {
          id: "eplsub-2",
          question: "Melyik id\u0151tartamot \xE9rdemes v\xE1lasztani?",
          answer: "A 12 h\xF3napos csomag (\xA360/\xE9v) a legn\xE9pszer\u0171bb. El\xE9rhet\u0151 6 h\xF3napos (\xA340) \xE9s 24 h\xF3napos (\xA3100) csomag is."
        },
        {
          id: "eplsub-3",
          question: "Kipr\xF3b\xE1lhatom ingyen v\xE1s\xE1rl\xE1s el\u0151tt?",
          answer: "Igen, k\xE9rj 6 \xF3r\xE1s ingyenes pr\xF3b\xE1t bankk\xE1rtya n\xE9lk\xFCl WhatsAppon (+44-7418-378240)."
        },
        {
          id: "eplsub-4",
          question: "Milyen eszk\xF6z\xF6k\xF6n m\u0171k\xF6dik?",
          answer: "Firestick 4K, Samsung \xE9s LG Smart TV, Apple TV 4K, Android TV, TiviMate, IPTV Smarters Pro \xE9s IBO Player."
        }
      ]
    },
    communityReviews: {
      backHome: "Vissza a Royal British IPTV UK oldalra",
      h1: "Ellen\u0151rz\xF6tt K\xF6z\xF6ss\xE9gi \xE9s F\xF3rum \xC9rt\xE9kel\xE9sek Arch\xEDvuma",
      subtitle: "Biztons\xE1gosan ellen\u0151rz\xF6tt brit v\xE1s\xE1rl\xF3i v\xE9lem\xE9nyek \xE9s k\xF6z\xF6ss\xE9gi f\xF3rumbejegyz\xE9sek.",
      avgRating: "\xC1tlagos \xC9rt\xE9kel\xE9s",
      verifiedReviews: "Ellen\u0151rz\xF6tt V\xE9lem\xE9ny",
      loading: "Ellen\u0151rz\xF6tt v\xE9lem\xE9nyek bet\xF6lt\xE9se...",
      emptyTitle: "M\xE9g nincs ellen\u0151rz\xF6tt k\xF6z\xF6ss\xE9gi \xE9rt\xE9kel\xE9s.",
      emptyCta: "Ingyenes 6 \xD3r\xE1s Pr\xF3ba Ind\xEDt\xE1sa",
      verifiedBadge: "Ellen\u0151rz\xF6tt",
      repliesTitle: "K\xF6z\xF6ss\xE9gi V\xE1laszok"
    },
    seo: {
      homeTitle: "Brit 4K IPTV El\u0151fizet\xE9s \u2013 Legjobb UK IPTV Szolg\xE1ltat\xF3 | Royal British IPTV UK",
      homeDescription: "Brit 4K IPTV el\u0151fizet\xE9s 232 orsz\xE1g 30 235 \xE9l\u0151 csatorn\xE1j\xE1val, Premier League 60fps k\xF6zvet\xEDt\xE9ssel \xE9s 15 739 filmmel. 3 perces WhatsApp aktiv\xE1l\xE1s \xE9s 6 \xF3r\xE1s ingyenes pr\xF3ba.",
      homeKeywords: ["Brit IPTV El\u0151fizet\xE9s", "UK IPTV 4K", "Premier League IPTV", "Royal British IPTV Magyar"],
      homeHeroBadge: "Royal British IPTV UK \xB7 A Legjobb 4K IPTV Szolg\xE1ltat\xF3 az Egyes\xFClt Kir\xE1lys\xE1gban",
      homeHeroH1: "Brit 4K IPTV El\u0151fizet\xE9s \u2013 Megb\xEDzhat\xF3 UK IPTV Szolg\xE1ltat\xF3",
      pricingTitle: "UK IPTV \xC1rak \xE9s Csomagok 4K \u2014 6, 12 \xE9s 24 H\xF3nap",
      pricingDescription: "\xC1tl\xE1that\xF3 UK IPTV \xE1rak (\xA340/6H, \xA360/12H, \xA3100/24H) 20% extra eszk\xF6z kedvezm\xE9nnyel \xE9s WhatsApp aktiv\xE1l\xE1ssal.",
      channelsTitle: "30 235 \xC9l\u0151 UK \xE9s Glob\xE1lis IPTV Csatornalista (232 Orsz\xE1g)",
      channelsDescription: "B\xF6ng\xE9ssz 232 orsz\xE1g 30 235 \xE9l\u0151 csatorn\xE1ja, Sky Sports 4K, TNT Sports \xE9s 15 739 film k\xF6z\xF6tt.",
      devicesTitle: "Kompatibilis IPTV Eszk\xF6z\xF6k \xE9s Appok \u2014 Firestick, Smart TV, TiviMate",
      devicesDescription: "Be\xE1ll\xEDt\xE1si \xFAtmutat\xF3k Firestick 4K, Samsung/LG Smart TV, Apple TV \xE9s Android TV eszk\xF6z\xF6kh\xF6z.",
      guideTitle: "4K IPTV Be\xE1ll\xEDt\xE1si \xE9s Anti-Freeze \xDAtmutat\xF3 \u2014 Royal British IPTV UK",
      guideDescription: "Xtream Codes, 7 napos EPG \xE9s akad\xE1smentes 4K sportk\xF6zvet\xEDt\xE9s be\xE1ll\xEDt\xE1sa.",
      blogTitle: "Royal British IPTV UK Blog \u2014 Premier League 4K \xE9s Streaming \xDAtmutat\xF3k",
      blogDescription: "Hasznos IPTV be\xE1ll\xEDt\xE1si tippek, Premier League 4K cikkek \xE9s Firestick \xFAtmutat\xF3k.",
      freeTrialTitle: "Ingyenes 6 \xD3r\xE1s UK IPTV Pr\xF3ba \u2014 30 235 Csatorna \xE9s 4K Sport",
      freeTrialDescription: "Ig\xE9nyelj 6 \xF3r\xE1s ingyenes IPTV pr\xF3b\xE1t bankk\xE1rtya n\xE9lk\xFCl WhatsAppon (+44-7418-378240).",
      epl12mTitle: "12 H\xF3napos Angol Premier League IPTV El\u0151fizet\xE9s (4K UHD) \u2014 \xA360/\xC9v",
      epl12mDescription: "Mind a 380 Premier League meccs 4K 60fps min\u0151s\xE9gben \xE9vi \xA360-\xE9rt.",
      eplSubTitle: "EPL IPTV El\u0151fizet\xE9s UK \u2014 \xC9l\u0151 4K Premier League Csomagok",
      eplSubDescription: "6, 12 \xE9s 24 h\xF3napos EPL IPTV csomagok akad\xE1smentes szerverekkel \xE9s 6 \xF3r\xE1s pr\xF3b\xE1val.",
      reviewsTitle: "Ellen\u0151rz\xF6tt V\xE1s\xE1rl\xF3i V\xE9lem\xE9nyek \xE9s Val\xF3di TV Fot\xF3k \u2014 Royal British IPTV UK",
      reviewsDescription: "Val\xF3di brit v\xE1s\xE1rl\xF3i v\xE9lem\xE9nyek \xE9s nappali TV fot\xF3k a Royal British IPTV UK 4K szolg\xE1ltat\xE1s\xE1r\xF3l.",
      communityReviewsTitle: "K\xF6z\xF6ss\xE9gi \xE9s F\xF3rum \xC9rt\xE9kel\xE9sek Arch\xEDvuma \u2014 Royal British IPTV UK",
      communityReviewsDescription: "Ellen\u0151rz\xF6tt f\xF3rumv\xE9lem\xE9nyek \xE9s v\xE1s\xE1rl\xF3i tapasztalatok.",
      faqTitle: "Royal British IPTV UK GYIK \u2014 \xC1rak, Eszk\xF6z\xF6k \xE9s 4K Sport",
      faqDescription: "V\xE1laszok a brit IPTV el\u0151fizet\xE9sekkel, Firestick be\xE1ll\xEDt\xE1ssal \xE9s WhatsApp rendel\xE9ssel kapcsolatban.",
      contactTitle: "24/7 UK WhatsApp IPTV \xDCgyf\xE9lszolg\xE1lat \u2014 Royal British IPTV UK",
      contactDescription: "\xCDrj nek\xFCnk 24/7 WhatsAppon (+44-7418-378240) azonnali 3 perces aktiv\xE1l\xE1s\xE9rt.",
      ssrCtaPrimary: "6 \xD3r\xE1s Ingyenes Pr\xF3ba",
      ssrCtaSecondary: "Csomagok Megtekint\xE9se",
      ssrStatChannels: "\xC9l\u0151 Csatorna",
      ssrStatMovies: "Film \xE9s Sorozat",
      ssrStatUptime: "Anti-Freeze Stabilit\xE1s",
      ssrLangSwitcherTitle: "El\xE9rhet\u0151 Nyelvek \xE9s Region\xE1lis K\xF6nyvt\xE1rak",
      footerLanguagesLabel: "Nyelvek"
    }
  },
  pl: {
    epl: {
      homeCard1Tag: "Karnet Ca\u0142y Sezon 4K \xB7 \xA360/Rok",
      homeCard1Title: "Subskrypcja IPTV 12 Miesi\u0119cy Premier League",
      homeCard1Desc: "Wszystkie 380 mecz\xF3w EPL, sobotnie transmisje o 15:00, Sky Sports UHD i TNT Sports.",
      homeCard2Tag: "Plany EPL 6, 12 i 24 Miesi\u0105ce",
      homeCard2Title: "Subskrypcja EPL IPTV UK \u2014 Centrum Mecz\xF3w Na \u017Bywo",
      homeCard2Desc: "Por\xF3wnaj elastyczne plany Premier League z aktywacj\u0105 przez WhatsApp i darmowym testem 6h.",
      footerLink12m: "IPTV 12 Miesi\u0119cy Premier League",
      footerLinkSub: "Subskrypcja EPL IPTV UK",
      badge12m: "Plany UK IPTV \xB7 Wszystkie 380 Mecz\xF3w Premier League Na \u017Bywo",
      badgeSub: "Brytyjskie IPTV 4K 60fps \xB7 Premier League Bez Zaci\u0119\u0107",
      h1Start12m: "Subskrypcja IPTV 12 Miesi\u0119cy",
      h1Highlight12m: "Angielska Premier League",
      h1StartSub: "Subskrypcja EPL IPTV \u2014",
      h1HighlightSub: "4K Premier League UK Na \u017Bywo",
      desc12m: "Wybierz flagowy plan 12 miesi\u0119cy Premier League (\xA360/rok). Ogl\u0105daj wszystkie 380 mecz\xF3w na \u017Cywo, sobotnie transmisje o 15:00, Sky Sports 4K UHD, TNT Sports Ultimate, 30 235 kana\u0142\xF3w i 15 739 film\xF3w oraz seriali z aktywacj\u0105 przez WhatsApp.",
      descSub: "Niezawodna subskrypcja EPL IPTV bez buforowania stworzona dla kibic\xF3w pi\u0142ki angielskiej. Por\xF3wnaj pakiety 6, 12 i 24 miesi\u0105ce w 4K 60fps z rabatem 20% na dodatkowe ekrany i wsparciem WhatsApp 24/7.",
      ctaOrder12mPrefix: "Zam\xF3w Plan EPL 12 Miesi\u0119cy",
      ctaOrderSub: "Zam\xF3w Subskrypcj\u0119 EPL przez WhatsApp",
      ctaTrial: "Odbierz Darmowy Test EPL 6h",
      stat1Label: "Mecze EPL + Soboty 15:00",
      stat2Label: "Globalne Kana\u0142y Sportowe",
      stat3Label: "Serwery UK Anti-Freeze",
      pricingKicker: "Plany UK IPTV i Premier League",
      pricingTitle12m: "Plan 12 Miesi\u0119cy Premier League i Oszcz\u0119dno\u015Bci Wieloletnie",
      pricingTitleSub: "Por\xF3wnaj Pakiety Subskrypcji EPL IPTV (6, 12 i 24 Miesi\u0105ce)",
      pricingSub: "Ka\u017Cdy plan zawiera kana\u0142y 4K Premier League, 30 235 kana\u0142\xF3w z 232 kraj\xF3w i 15 739 film\xF3w oraz seriali \u2014 zam\xF3wienia wy\u0142\u0105cznie przez WhatsApp.",
      bundleKicker: "Pakiet Multi-Device \xB7 Do 4 Urz\u0105dze\u0144",
      bundleTitle: "Wybierz Liczb\u0119 Urz\u0105dze\u0144",
      bundleDiscount: "(20% TANIEJ za Ka\u017Cdy Kolejny Ekran)",
      choiceBadge: "Wyb\xF3r #1 EPL 12 Miesi\u0119cy",
      orderBtnPrefix: "Zam\xF3w",
      archKicker12m: "Pe\u0142na Transmisja Sezonu EPL",
      archKickerSub: "Infrastruktura Meczowa Anti-Freeze",
      archTitle12m: "Dlaczego Kibice Wybieraj\u0105 12-Miesi\u0119czny Plan EPL IPTV?",
      archTitleSub: "Stworzony Specjalnie Dla Transmisji EPL IPTV w 4K",
      archDesc12m: "Zamiast p\u0142aci\u0107 kilka wysokich abonament\xF3w, nasz roczny pakiet gromadzi wszystkie mecze Premier League w jednym czytelnym przewodniku EPG za jedyne \xA360 rocznie.",
      archDescSub: "Stabilno\u015B\u0107 w sobotnie popo\u0142udnia wymaga mocnych serwer\xF3w. Korzystamy z dedykowanych w\u0119z\u0142\xF3w w UK i Europie zapewniaj\u0105cych p\u0142ynne 4K 60fps bez przyci\u0119\u0107.",
      archFeatures: [
        { title: "P\u0142ynno\u015B\u0107 60fps", text: "Wyra\u017Any obraz podczas szybkich akcji Premier League." },
        { title: "Zgodno\u015B\u0107 z ISP", text: "Bezproblemowe dzia\u0142anie w brytyjskich i europejskich sieciach." },
        { title: "EPG 7 Dni i Powt\xF3rki", text: "Ogl\u0105daj skr\xF3ty i p\xF3\u017Ane mecze w dowolnym momencie." },
        { title: "WhatsApp UK 24/7", text: "Pomoc przy konfiguracji na \u017Cywo (+44-7418-378240)." }
      ],
      bouquets: [
        { name: "Sky Sports Main Event 4K UHD", detail: "Najwa\u017Cniejsze hity Premier League w 50/60fps HDR" },
        { name: "Sky Sports Premier League FHD", detail: "Mecze EPL 24/7, analizy i skr\xF3ty" },
        { name: "TNT Sports Ultimate 4K", detail: "Sobotnie mecze o 12:30 i kolejki w tygodniu" },
        { name: "Mi\u0119dzynarodowe Transmisje 15:00", detail: "Peacock, Optus Sport, Hub Premier i SuperSport" },
        { name: "Kana\u0142y Klubowe EPL", detail: "LFCTV, MUTV, Chelsea TV, Arsenal i Spurs" },
        { name: "Puchary i Liga Mistrz\xF3w 4K", detail: "FA Cup, Carabao Cup, Liga Mistrz\xF3w i Liga Europy" }
      ],
      crossKicker: "Odkryj Wi\u0119cej Plan\xF3w UK IPTV",
      crossDesc: "Por\xF3wnaj pakiety EPL, przegl\u0105daj 2 484 kana\u0142y sportowe lub odbierz 6-godzinny test za darmo.",
      crossBtnSub: "Plany EPL IPTV",
      crossBtn12m: "IPTV 12 Miesi\u0119cy Premier League",
      crossBtnChannels: "Zobacz 30 235 Kana\u0142\xF3w",
      crossBtnWhatsapp: "Wsparcie WhatsApp",
      faqKicker: "FAQ Premier League IPTV",
      faqTitle12m: "Subskrypcja IPTV 12 Miesi\u0119cy Premier League \u2014 Pytania",
      faqTitleSub: "Subskrypcja EPL IPTV \u2014 Najcz\u0119stsze Pytania",
      faqs12m: [
        {
          id: "epl12-1",
          question: "Czy plan 12 miesi\u0119cy obejmuje wszystkie 380 mecz\xF3w Premier League?",
          answer: "Tak. Plan roczny (\xA360/rok) obejmuje Sky Sports UHD, TNT Sports Ultimate oraz mi\u0119dzynarodowe transmisje sobotnie o 15:00."
        },
        {
          id: "epl12-2",
          question: "Czy mecze sobotnie o 15:00 dzia\u0142aj\u0105 w 4K i Full HD?",
          answer: "Tak, poprzez mi\u0119dzynarodowe kana\u0142y angielskoj\u0119zyczne takie jak Peacock, Optus Sport, Hub Premier i SuperSport."
        },
        {
          id: "epl12-3",
          question: "Jak szybko aktywujecie dost\u0119p?",
          answer: "W 3 minuty przez WhatsApp (+44-7418-378240) wraz z danymi Xtream Codes i M3U."
        },
        {
          id: "epl12-4",
          question: "Czy mog\u0119 doda\u0107 dodatkowe urz\u0105dzenia do konta?",
          answer: "Tak, do 4 urz\u0105dze\u0144 jednocze\u015Bnie z automatycznym rabatem 20% na ka\u017Cde kolejne urz\u0105dzenie."
        }
      ],
      faqsSub: [
        {
          id: "eplsub-1",
          question: "Co zawiera Subskrypcja EPL IPTV?",
          answer: "30 235 kana\u0142\xF3w na \u017Cywo z 232 kraj\xF3w, 2 484 kana\u0142y sportowe 4K oraz 15 739 film\xF3w i seriali."
        },
        {
          id: "eplsub-2",
          question: "Kt\xF3ry okres subskrypcji jest najlepszy?",
          answer: "Plan 12 miesi\u0119cy (\xA360/rok) pokrywa ca\u0142y sezon. Dost\u0119pne s\u0105 te\u017C plany 6 miesi\u0119cy (\xA340) i 24 miesi\u0105ce (\xA3100)."
        },
        {
          id: "eplsub-3",
          question: "Czy mog\u0119 przetestowa\u0107 us\u0142ug\u0119 za darmo?",
          answer: "Tak, popro\u015B o darmowy 6-godzinny test bez karty przez WhatsApp (+44-7418-378240)."
        },
        {
          id: "eplsub-4",
          question: "Na jakich urz\u0105dzeniach dzia\u0142a us\u0142uga?",
          answer: "Firestick 4K, Smart TV Samsung i LG, Apple TV 4K, Android TV, TiviMate, IPTV Smarters Pro i IBO Player."
        }
      ]
    },
    communityReviews: {
      backHome: "Powr\xF3t do Royal British IPTV UK",
      h1: "Archiwum Zweryfikowanych Opinii Spo\u0142eczno\u015Bci i Forum",
      subtitle: "Zweryfikowane opinie klient\xF3w z UK i dyskusje spo\u0142eczno\u015Bci o Royal British IPTV UK.",
      avgRating: "\u015Arednia Ocena",
      verifiedReviews: "Zweryfikowane Opinie",
      loading: "\u0141adowanie zweryfikowanych opinii...",
      emptyTitle: "Brak zweryfikowanych opinii spo\u0142eczno\u015Bci.",
      emptyCta: "Rozpocznij Darmowy Test 6h",
      verifiedBadge: "Zweryfikowano",
      repliesTitle: "Odpowiedzi Spo\u0142eczno\u015Bci"
    },
    seo: {
      homeTitle: "Brytyjska Subskrypcja IPTV 4K \u2013 Najlepszy Dostawca UK IPTV | Royal British IPTV",
      homeDescription: "Brytyjska subskrypcja IPTV 4K z 30 235 kana\u0142ami na \u017Cywo z 232 kraj\xF3w, Premier League 60fps i 15 739 filmami oraz serialami. Aktywacja w 3 minuty przez WhatsApp i darmowy test 6h.",
      homeKeywords: ["Brytyjska Subskrypcja IPTV", "UK IPTV 4K", "Premier League IPTV", "Royal British IPTV Polski"],
      homeHeroBadge: "Royal British IPTV UK \xB7 Najlepszy Dostawca 4K IPTV w Wielkiej Brytanii",
      homeHeroH1: "Brytyjska Subskrypcja IPTV 4K \u2013 Najlepszy Dostawca IPTV w Wielkiej Brytanii",
      pricingTitle: "Cennik UK IPTV 4K \u2014 Plany 6, 12 i 24 Miesi\u0105ce",
      pricingDescription: "Por\xF3wnaj ceny UK IPTV (\xA340/6M, \xA360/12M, \xA3100/24M) z rabatem 20% na kolejne urz\u0105dzenia i aktywacj\u0105 WhatsApp.",
      channelsTitle: "Lista 30 235 Kana\u0142\xF3w IPTV UK i \u015Awiatowych (232 Kraje)",
      channelsDescription: "Przegl\u0105daj 30 235 kana\u0142\xF3w na \u017Cywo z 232 kraj\xF3w, Sky Sports 4K, TNT Sports i 15 739 film\xF3w oraz seriali.",
      devicesTitle: "Kompatybilne Urz\u0105dzenia i Aplikacje IPTV \u2014 Firestick, Smart TV, TiviMate",
      devicesDescription: "Poradniki konfiguracji dla Firestick 4K, Samsung i LG Smart TV, Apple TV, Android TV i TiviMate.",
      guideTitle: "Poradnik Konfiguracji 4K IPTV Anti-Freeze \u2014 Royal British IPTV UK",
      guideDescription: "Skonfiguruj Xtream Codes, 7-dniowy przewodnik EPG i p\u0142ynny sport w 4K bez zaci\u0119\u0107.",
      blogTitle: "Blog Royal British IPTV UK \u2014 Poradniki 4K, Premier League i Streaming",
      blogDescription: "Poradniki IPTV 4K, transmisje Premier League i wskaz\xF3wki dla Firestick oraz Smart TV.",
      freeTrialTitle: "Darmowy 6-Godzinny Test UK IPTV \u2014 30 235 Kana\u0142\xF3w i Sport 4K",
      freeTrialDescription: "Odbierz darmowy 6-godzinny test bez karty przez WhatsApp (+44-7418-378240).",
      epl12mTitle: "Subskrypcja IPTV 12 Miesi\u0119cy Premier League (4K UHD) \u2014 \xA360/Rok",
      epl12mDescription: "Wszystkie 380 mecz\xF3w Premier League w 4K 60fps z Sky Sports UHD i TNT Sports za \xA360 rocznie.",
      eplSubTitle: "Subskrypcja EPL IPTV UK \u2014 Plany Premier League 4K Na \u017Bywo",
      eplSubDescription: "Plany EPL IPTV 6, 12 i 24 miesi\u0105ce z serwerami Anti-Freeze, rabatem 20% i darmowym testem 6h.",
      reviewsTitle: "Zweryfikowane Opinie Klient\xF3w i Prawdziwe Zdj\u0119cia TV \u2014 Royal British IPTV UK",
      reviewsDescription: "Zobacz prawdziwe zdj\u0119cia telewizor\xF3w i zweryfikowane opinie u\u017Cytkownik\xF3w Royal British IPTV UK.",
      communityReviewsTitle: "Archiwum Opinii Spo\u0142eczno\u015Bci i Forum \u2014 Royal British IPTV UK",
      communityReviewsDescription: "Zweryfikowane dyskusje forumowe i oceny klient\xF3w Royal British IPTV UK.",
      faqTitle: "FAQ Royal British IPTV UK \u2014 Ceny, Urz\u0105dzenia i Sport 4K",
      faqDescription: "Odpowiedzi na pytania o subskrypcje UK IPTV, Firestick, Smart TV i aktywacj\u0119 przez WhatsApp.",
      contactTitle: "Wsparcie IPTV WhatsApp 24/7 \u2014 Royal British IPTV UK",
      contactDescription: "Skontaktuj si\u0119 z nami 24/7 przez WhatsApp (+44-7418-378240) dla szybkiej aktywacji w 3 minuty.",
      ssrCtaPrimary: "Darmowy Test 6 Godzin",
      ssrCtaSecondary: "Zobacz Plany UK",
      ssrStatChannels: "Kana\u0142y Na \u017Bywo",
      ssrStatMovies: "Filmy i Seriale",
      ssrStatUptime: "Stabilno\u015B\u0107 Anti-Freeze",
      ssrLangSwitcherTitle: "Dost\u0119pne J\u0119zyki i Katalogi Regionalne",
      footerLanguagesLabel: "J\u0119zyki"
    }
  }
};
function getLocalizedPagesAndSeo(code) {
  const key = (code || "en").toLowerCase();
  return LOCALIZED_PAGES_AND_SEO[key] || LOCALIZED_PAGES_AND_SEO.en;
}

// src/i18n/countryIptvSeo.ts
function buildLocalizedCountryIptvCopy(params) {
  const { lang, countryName, regionName, liveCount } = params;
  const countStr = liveCount > 0 ? liveCount.toLocaleString() : "100+";
  const sampleNames = (params.sampleChannelNames || []).slice(0, 4).join(", ");
  const totalVod = CATALOG_STATS.formatted.moviesAndSeries;
  const wa = CONTACT_INFO.whatsappDisplay;
  switch (lang) {
    case "fr":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} Cha\xEEnes IPTV ${countryName} en Direct 4K | Royal British IPTV`,
        metaDescription: `Regardez ${countStr} cha\xEEnes ${countryName} IPTV en direct${sampleNames ? ` dont ${sampleNames}` : ""} en 4K UHD & Full HD. Abonnement ${countryName} IPTV anti-gel, EPG 7 jours et activation WhatsApp 24/7.`,
        keywords: [
          `${countryName} IPTV`,
          `IPTV ${countryName}`,
          `cha\xEEnes ${countryName} IPTV`,
          `abonnement ${countryName} IPTV`,
          `meilleur IPTV ${countryName}`,
          `${countryName} IPTV 4K`,
          `${countryName} TV en direct IPTV`,
          `${countryName} sport IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 Flux 4K Anti-Freeze`,
        h1: `${countryName} IPTV \u2014 ${countStr} Cha\xEEnes ${countryName} IPTV en Direct (4K & HD)`,
        subtitle: `Acc\xE9dez \xE0 ${countStr} cha\xEEnes ${countryName} IPTV en direct, ${totalVod} films & s\xE9ries VOD et un guide EPG 7 jours \u2014 abonnement ${countryName} IPTV activ\xE9 en 3 minutes via WhatsApp.`,
        overviewHeading: `Abonnement ${countryName} IPTV 4K \u2014 Guide Complet des Cha\xEEnes ${countryName} IPTV`,
        overviewParagraphs: [
          `Notre service ${countryName} IPTV donne un acc\xE8s instantan\xE9 \xE0 ${countStr} cha\xEEnes ${countryName} IPTV en direct (${regionName}) en 4K Ultra HD et Full HD 60fps. Chaque abonnement ${countryName} IPTV inclut les cha\xEEnes nationales, le sport en direct, l\u2019actualit\xE9, le cin\xE9ma et ${totalVod} films et s\xE9ries \xE0 la demande.`,
          `Compatible avec Amazon Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate et IPTV Smarters Pro, notre bouquet ${countryName} IPTV fonctionne sur jusqu\u2019\xE0 4 appareils simultan\xE9s (-20% par appareil suppl\xE9mentaire) avec un essai gratuit de 6 heures via WhatsApp (${wa}).`
        ],
        tagsHeading: `Mots-cl\xE9s & Bouquets ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Cha\xEEnes ${countryName} IPTV`,
          `Abonnement ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Meilleur ${countryName} IPTV`
        ],
        liveChannelsHeading: `Cha\xEEnes ${countryName} IPTV en Direct`,
        moviesHeading: `Films ${countryName} IPTV`,
        seriesHeading: `S\xE9ries TV ${countryName} IPTV`,
        moreCountriesHeading: "Explorer d\u2019Autres Pays IPTV",
        faqHeading: `Questions Fr\xE9quentes sur ${countryName} IPTV`,
        faqs: [
          {
            question: `Combien de cha\xEEnes sont incluses dans ${countryName} IPTV ?`,
            answer: `Notre r\xE9pertoire ${countryName} IPTV propose ${countStr} cha\xEEnes en direct (${regionName}) ainsi que l\u2019acc\xE8s complet aux 30 235 cha\xEEnes mondiales et ${totalVod} films & s\xE9ries.`
          },
          {
            question: `Puis-je tester ${countryName} IPTV gratuitement avant de m\u2019abonner ?`,
            answer: `Oui, demandez un essai gratuit ${countryName} IPTV de 6 heures sans carte bancaire sur WhatsApp (${wa}) pour v\xE9rifier la fluidit\xE9 4K sur votre appareil.`
          },
          {
            question: `Quels appareils sont compatibles avec l\u2019abonnement ${countryName} IPTV ?`,
            answer: `${countryName} IPTV fonctionne sur Firestick 4K, Smart TV Samsung & LG, Apple TV, Android TV, iOS, Android, PC et Mac via TiviMate, IPTV Smarters Pro ou IBO Player.`
          }
        ],
        breadcrumbHome: "Accueil",
        breadcrumbChannels: "Liste des Cha\xEEnes IPTV",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Liste des Cha\xEEnes ${countryName} IPTV en Direct 4K \u2014 Royal British IPTV UK`,
        itemListName: `Cha\xEEnes ${countryName} IPTV en Direct`,
        broadcastLineupName: `${countryName} IPTV TV en Direct`
      };
    case "ar":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} \u0642\u0646\u0627\u0629 ${countryName} IPTV \u0645\u0628\u0627\u0634\u0631\u0629 4K | Royal British IPTV`,
        metaDescription: `\u0634\u0627\u0647\u062F ${countStr} \u0642\u0646\u0627\u0629 ${countryName} IPTV \u0645\u0628\u0627\u0634\u0631\u0629${sampleNames ? ` \u0645\u062B\u0644 ${sampleNames}` : ""} \u0628\u062F\u0642\u0629 4K UHD \u0648 Full HD \u0628\u062F\u0648\u0646 \u062A\u0642\u0637\u064A\u0639. \u0627\u0634\u062A\u0631\u0627\u0643 ${countryName} IPTV \u0645\u0639 \u062F\u0644\u064A\u0644 EPG \u0648\u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.`,
        keywords: [
          `${countryName} IPTV`,
          `\u0642\u0646\u0648\u0627\u062A ${countryName} IPTV`,
          `\u0627\u0634\u062A\u0631\u0627\u0643 ${countryName} IPTV`,
          `\u0623\u0641\u0636\u0644 ${countryName} IPTV`,
          `\u0628\u062B \u0645\u0628\u0627\u0634\u0631 ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `\u0631\u064A\u0627\u0636\u0629 ${countryName} IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 \u0628\u062B 4K \u0628\u062F\u0648\u0646 \u062A\u0642\u0637\u064A\u0639`,
        h1: `${countryName} IPTV \u2014 ${countStr} \u0642\u0646\u0627\u0629 ${countryName} IPTV \u0645\u0628\u0627\u0634\u0631\u0629 (4K \u0648 Full HD)`,
        subtitle: `\u0627\u0633\u062A\u0645\u062A\u0639 \u0628\u0640 ${countStr} \u0642\u0646\u0627\u0629 ${countryName} IPTV \u0645\u0628\u0627\u0634\u0631\u0629\u060C \u0648${totalVod} \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628\u060C \u0645\u0639 \u062F\u0644\u064A\u0644 \u0628\u0631\u0627\u0645\u062C EPG \u0644\u0640 7 \u0623\u064A\u0627\u0645 \u0648\u062A\u0641\u0639\u064A\u0644 \u0627\u0634\u062A\u0631\u0627\u0643 ${countryName} IPTV \u062E\u0644\u0627\u0644 3 \u062F\u0642\u0627\u0626\u0642 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.`,
        overviewHeading: `\u0627\u0634\u062A\u0631\u0627\u0643 ${countryName} IPTV 4K \u2014 \u062F\u0644\u064A\u0644\u0643 \u0627\u0644\u0634\u0627\u0645\u0644 \u0644\u0642\u0646\u0648\u0627\u062A ${countryName} IPTV \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629`,
        overviewParagraphs: [
          `\u064A\u0645\u0646\u062D\u0643 \u0627\u0634\u062A\u0631\u0627\u0643 ${countryName} IPTV \u0648\u0635\u0648\u0644\u0627\u064B \u0641\u0648\u0631\u064A\u0627\u064B \u0625\u0644\u0649 ${countStr} \u0642\u0646\u0627\u0629 ${countryName} IPTV \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 ${regionName} \u0628\u062C\u0648\u062F\u0629 4K UHD \u0648 Full HD \u064860 \u0625\u0637\u0627\u0631\u0627\u064B \u0641\u064A \u0627\u0644\u062B\u0627\u0646\u064A\u0629\u060C \u0628\u0645\u0627 \u0641\u064A \u0630\u0644\u0643 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629 \u0648\u0627\u0644\u0623\u062E\u0628\u0627\u0631 \u0648\u0627\u0644\u0623\u0641\u0644\u0627\u0645 \u0648\u0627\u0644\u062A\u0631\u0641\u064A\u0647 \u0627\u0644\u0639\u0627\u0626\u0644\u064A \u0628\u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 ${totalVod} \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B.`,
          `\u064A\u0639\u0645\u0644 ${countryName} IPTV \u0628\u0633\u0644\u0627\u0633\u0629 \u0639\u0644\u0649 \u0623\u062C\u0647\u0632\u0629 Firestick 4K \u0648\u062A\u0644\u0641\u0632\u064A\u0648\u0646\u0627\u062A Samsung \u0648 LG \u0627\u0644\u0630\u0643\u064A\u0629 \u0648 Apple TV \u0648 Android TV \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A TiviMate \u0648 IPTV Smarters Pro \u0645\u0639 \u062F\u0639\u0645 \u062D\u062A\u0649 4 \u0623\u062C\u0647\u0632\u0629 (\u062E\u0635\u0645 20% \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A) \u0648\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (${wa}).`
        ],
        tagsHeading: `\u062A\u0635\u0646\u064A\u0641\u0627\u062A \u0648\u0643\u0644\u0645\u0627\u062A ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `\u0642\u0646\u0648\u0627\u062A ${countryName} IPTV`,
          `\u0627\u0634\u062A\u0631\u0627\u0643 ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `\u0631\u064A\u0627\u0636\u0629 ${countryName} IPTV`,
          `\u0623\u0641\u0636\u0644 ${countryName} IPTV`
        ],
        liveChannelsHeading: `\u0642\u0646\u0648\u0627\u062A ${countryName} IPTV \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629`,
        moviesHeading: `\u0623\u0641\u0644\u0627\u0645 ${countryName} IPTV`,
        seriesHeading: `\u0645\u0633\u0644\u0633\u0644\u0627\u062A ${countryName} IPTV`,
        moreCountriesHeading: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0642\u0646\u0648\u0627\u062A IPTV \u0644\u062F\u0648\u0644 \u0623\u062E\u0631\u0649",
        faqHeading: `\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 \u062D\u0648\u0644 ${countryName} IPTV`,
        faqs: [
          {
            question: `\u0643\u0645 \u0639\u062F\u062F \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0645\u062A\u0648\u0641\u0631\u0629 \u0641\u064A \u0628\u0627\u0642\u0629 ${countryName} IPTV\u061F`,
            answer: `\u062A\u0636\u0645 \u0642\u0627\u0626\u0645\u0629 ${countryName} IPTV \u0646\u062D\u0648 ${countStr} \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 ${regionName} \u0628\u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 30,235 \u0642\u0646\u0627\u0629 \u0639\u0627\u0644\u0645\u064A\u0629 \u0648${totalVod} \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B.`
          },
          {
            question: `\u0647\u0644 \u064A\u0645\u0643\u0646\u0646\u064A \u062A\u062C\u0631\u0628\u0629 ${countryName} IPTV \u0645\u062C\u0627\u0646\u0627\u064B \u0642\u0628\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u061F`,
            answer: `\u0646\u0639\u0645\u060C \u064A\u0645\u0643\u0646\u0643 \u0637\u0644\u0628 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0644\u062E\u062F\u0645\u0629 ${countryName} IPTV \u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (${wa}).`
          },
          {
            question: `\u0645\u0627 \u0647\u064A \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u062A\u064A \u062A\u062F\u0639\u0645 \u0627\u0634\u062A\u0631\u0627\u0643 ${countryName} IPTV\u061F`,
            answer: `\u064A\u0639\u0645\u0644 ${countryName} IPTV \u0639\u0644\u0649 Firestick 4K \u0648 Samsung \u0648 LG Smart TV \u0648 Apple TV \u0648 Android TV \u0648\u0627\u0644\u062C\u0648\u0627\u0644\u0627\u062A \u0639\u0628\u0631 TiviMate \u0648 IPTV Smarters Pro \u0648 IBO Player.`
          }
        ],
        breadcrumbHome: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
        breadcrumbChannels: "\u0642\u0627\u0626\u0645\u0629 \u0642\u0646\u0648\u0627\u062A IPTV",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `\u0642\u0627\u0626\u0645\u0629 \u0642\u0646\u0648\u0627\u062A ${countryName} IPTV \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 4K \u2014 Royal British IPTV UK`,
        itemListName: `\u0642\u0646\u0648\u0627\u062A ${countryName} IPTV \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629`,
        broadcastLineupName: `\u0642\u0646\u0648\u0627\u062A ${countryName} IPTV`
      };
    case "de":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} Live ${countryName} IPTV Sender 4K | Royal British IPTV`,
        metaDescription: `Sehen Sie ${countStr} Live-${countryName} IPTV Sender${sampleNames ? ` inklusive ${sampleNames}` : ""} in 4K UHD & Full HD. Anti-Freeze ${countryName} IPTV Abo mit 7-Tage-EPG & sofortiger WhatsApp-Aktivierung.`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV Sender`,
          `${countryName} IPTV Abo`,
          `bestes ${countryName} IPTV`,
          `${countryName} Live TV IPTV`,
          `${countryName} IPTV 4K`,
          `${countryName} Sport IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 4K Anti-Freeze`,
        h1: `${countryName} IPTV \u2014 ${countStr} Live ${countryName} IPTV Sender (4K & Full HD)`,
        subtitle: `Streamen Sie ${countStr} Live-${countryName} IPTV Kan\xE4le, ${totalVod} VOD Filme & Serien und 7-Tage-EPG \u2014 ${countryName} IPTV Abo in 3 Minuten \xFCber WhatsApp aktiviert.`,
        overviewHeading: `${countryName} IPTV Abo 4K \u2014 Vollst\xE4ndige ${countryName} IPTV Senderliste`,
        overviewParagraphs: [
          `Mit unserem ${countryName} IPTV Paket erhalten Sie sofortigen Zugriff auf ${countStr} Live-${countryName} IPTV Sender aus ${regionName} in gestochen scharfem 4K UHD und 60fps Full HD \u2014 inklusive Sport, Nachrichten, Unterhaltung und ${totalVod} Filmen & Serien auf Abruf.`,
          `Unser ${countryName} IPTV Dienst l\xE4uft stabil auf Amazon Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate und IPTV Smarters Pro auf bis zu 4 Ger\xE4ten (20% Rabatt je Zusatzger\xE4t) inklusive kostenlosem 6-Stunden-Test \xFCber WhatsApp (${wa}).`
        ],
        tagsHeading: `${countryName} IPTV Stichw\xF6rter & Pakete`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV Sender`,
          `${countryName} IPTV Abo`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Bestes ${countryName} IPTV`
        ],
        liveChannelsHeading: `Live ${countryName} IPTV Sender`,
        moviesHeading: `${countryName} IPTV Filme`,
        seriesHeading: `${countryName} IPTV Serien`,
        moreCountriesHeading: "Weitere L\xE4nder-IPTV Verzeichnisse entdecken",
        faqHeading: `H\xE4ufige Fragen zu ${countryName} IPTV`,
        faqs: [
          {
            question: `Wie viele Sender sind in ${countryName} IPTV enthalten?`,
            answer: `Unser ${countryName} IPTV Verzeichnis bietet ${countStr} Live-Sender aus ${regionName} plus vollen Zugang zu 30.235 weltweiten Kan\xE4len und ${totalVod} Filmen & Serien.`
          },
          {
            question: `Kann ich ${countryName} IPTV kostenlos testen?`,
            answer: `Ja, fordern Sie einen kostenlosen 6-Stunden ${countryName} IPTV Test ohne Kreditkarte direkt per WhatsApp (${wa}) an.`
          },
          {
            question: `Auf welchen Ger\xE4ten funktioniert das ${countryName} IPTV Abo?`,
            answer: `${countryName} IPTV funktioniert auf Firestick 4K, Samsung & LG Smart TVs, Apple TV, Android TV, iOS, Android, Windows und Mac mit TiviMate, IPTV Smarters Pro oder IBO Player.`
          }
        ],
        breadcrumbHome: "Startseite",
        breadcrumbChannels: "IPTV Senderliste",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV Live-Senderliste 4K \u2014 Royal British IPTV UK`,
        itemListName: `${countryName} IPTV Live-Sender`,
        broadcastLineupName: `${countryName} IPTV Live TV`
      };
    case "es":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} Canales ${countryName} IPTV en Vivo 4K | Royal British IPTV`,
        metaDescription: `Disfruta de ${countStr} canales ${countryName} IPTV en vivo${sampleNames ? ` incluyendo ${sampleNames}` : ""} en 4K UHD y Full HD. Suscripci\xF3n ${countryName} IPTV sin cortes con EPG de 7 d\xEDas y activaci\xF3n por WhatsApp.`,
        keywords: [
          `${countryName} IPTV`,
          `IPTV ${countryName}`,
          `canales ${countryName} IPTV`,
          `suscripci\xF3n ${countryName} IPTV`,
          `mejor IPTV ${countryName}`,
          `${countryName} IPTV 4K`,
          `deportes ${countryName} IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 Streaming 4K Anti-Freeze`,
        h1: `${countryName} IPTV \u2014 ${countStr} Canales ${countryName} IPTV en Vivo (4K y HD)`,
        subtitle: `Accede a ${countStr} canales ${countryName} IPTV en directo, ${totalVod} pel\xEDculas y series VOD y gu\xEDa EPG de 7 d\xEDas \u2014 suscripci\xF3n ${countryName} IPTV activada en 3 minutos por WhatsApp.`,
        overviewHeading: `Suscripci\xF3n ${countryName} IPTV 4K \u2014 Lista Completa de Canales ${countryName} IPTV`,
        overviewParagraphs: [
          `Nuestro servicio ${countryName} IPTV te ofrece ${countStr} canales ${countryName} IPTV en vivo (${regionName}) en 4K Ultra HD y Full HD a 60fps, con deportes en directo, noticias, cine y ${totalVod} pel\xEDculas y series bajo demanda.`,
          `Compatible con Amazon Firestick 4K, Smart TV Samsung y LG, Apple TV, Android TV, TiviMate e IPTV Smarters Pro, tu plan ${countryName} IPTV admite hasta 4 dispositivos (20% de descuento por pantalla adicional) con prueba gratuita de 6 horas v\xEDa WhatsApp (${wa}).`
        ],
        tagsHeading: `Etiquetas y Paquetes ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Canales ${countryName} IPTV`,
          `Suscripci\xF3n ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `Deportes ${countryName} IPTV`,
          `Mejor ${countryName} IPTV`
        ],
        liveChannelsHeading: `Canales ${countryName} IPTV en Vivo`,
        moviesHeading: `Pel\xEDculas ${countryName} IPTV`,
        seriesHeading: `Series ${countryName} IPTV`,
        moreCountriesHeading: "Explorar M\xE1s Pa\xEDses IPTV",
        faqHeading: `Preguntas Frecuentes sobre ${countryName} IPTV`,
        faqs: [
          {
            question: `\xBFCu\xE1ntos canales incluye ${countryName} IPTV?`,
            answer: `El directorio ${countryName} IPTV ofrece ${countStr} canales en vivo de ${regionName}, adem\xE1s de 30.235 canales internacionales y ${totalVod} pel\xEDculas y series.`
          },
          {
            question: `\xBFPuedo probar ${countryName} IPTV gratis antes de contratar?`,
            answer: `S\xED, solicita una prueba gratuita de 6 horas de ${countryName} IPTV sin tarjeta de cr\xE9dito escribiendo por WhatsApp (${wa}).`
          },
          {
            question: `\xBFEn qu\xE9 dispositivos funciona ${countryName} IPTV?`,
            answer: `${countryName} IPTV funciona en Firestick 4K, Smart TV Samsung y LG, Apple TV, Android TV, m\xF3viles y PC mediante TiviMate, IPTV Smarters Pro o IBO Player.`
          }
        ],
        breadcrumbHome: "Inicio",
        breadcrumbChannels: "Lista de Canales IPTV",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Lista de Canales ${countryName} IPTV en Vivo 4K \u2014 Royal British IPTV UK`,
        itemListName: `Canales ${countryName} IPTV en Vivo`,
        broadcastLineupName: `${countryName} IPTV TV en Vivo`
      };
    case "pt":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} Canais ${countryName} IPTV ao Vivo 4K | Royal British IPTV`,
        metaDescription: `Assista a ${countStr} canais ${countryName} IPTV ao vivo${sampleNames ? ` incluindo ${sampleNames}` : ""} em 4K UHD e Full HD. Assinatura ${countryName} IPTV anti-travamento com EPG de 7 dias e ativa\xE7\xE3o via WhatsApp.`,
        keywords: [
          `${countryName} IPTV`,
          `IPTV ${countryName}`,
          `canais ${countryName} IPTV`,
          `assinatura ${countryName} IPTV`,
          `melhor IPTV ${countryName}`,
          `${countryName} IPTV 4K`,
          `esportes ${countryName} IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 Streaming 4K Anti-Freeze`,
        h1: `${countryName} IPTV \u2014 ${countStr} Canais ${countryName} IPTV ao Vivo (4K & HD)`,
        subtitle: `Explore ${countStr} canais ${countryName} IPTV ao vivo, ${totalVod} filmes e s\xE9ries VOD e guia EPG de 7 dias \u2014 assinatura ${countryName} IPTV ativada em 3 minutos pelo WhatsApp.`,
        overviewHeading: `Assinatura ${countryName} IPTV 4K \u2014 Lista Completa de Canais ${countryName} IPTV`,
        overviewParagraphs: [
          `Nosso servi\xE7o ${countryName} IPTV oferece ${countStr} canais ${countryName} IPTV ao vivo (${regionName}) em 4K Ultra HD e Full HD 60fps, com esportes ao vivo, not\xEDcias, entretenimento e ${totalVod} filmes e s\xE9ries sob demanda.`,
          `Compat\xEDvel com Amazon Firestick 4K, Smart TVs Samsung e LG, Apple TV, Android TV, TiviMate e IPTV Smarters Pro, o plano ${countryName} IPTV suporta at\xE9 4 telas (20% OFF por dispositivo extra) com teste gr\xE1tis de 6 horas via WhatsApp (${wa}).`
        ],
        tagsHeading: `Tags e Pacotes ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Canais ${countryName} IPTV`,
          `Assinatura ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `Esportes ${countryName} IPTV`,
          `Melhor ${countryName} IPTV`
        ],
        liveChannelsHeading: `Canais ${countryName} IPTV ao Vivo`,
        moviesHeading: `Filmes ${countryName} IPTV`,
        seriesHeading: `S\xE9ries ${countryName} IPTV`,
        moreCountriesHeading: "Explorar Mais Pa\xEDses IPTV",
        faqHeading: `Perguntas Frequentes sobre ${countryName} IPTV`,
        faqs: [
          {
            question: `Quantos canais est\xE3o inclu\xEDdos em ${countryName} IPTV?`,
            answer: `O diret\xF3rio ${countryName} IPTV inclui ${countStr} canais ao vivo (${regionName}), al\xE9m de 30.235 canais globais e ${totalVod} filmes e s\xE9ries.`
          },
          {
            question: `Posso testar ${countryName} IPTV gratuitamente?`,
            answer: `Sim, solicite um teste gratuito de 6 horas de ${countryName} IPTV sem cart\xE3o de cr\xE9dito via WhatsApp (${wa}).`
          },
          {
            question: `Quais dispositivos funcionam com ${countryName} IPTV?`,
            answer: `${countryName} IPTV \xE9 compat\xEDvel com Firestick 4K, Smart TVs Samsung e LG, Apple TV, Android TV, iOS, Android e PC usando TiviMate, IPTV Smarters Pro ou IBO Player.`
          }
        ],
        breadcrumbHome: "In\xEDcio",
        breadcrumbChannels: "Lista de Canais IPTV",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Lista de Canais ${countryName} IPTV ao Vivo 4K \u2014 Royal British IPTV UK`,
        itemListName: `Canais ${countryName} IPTV ao Vivo`,
        broadcastLineupName: `${countryName} IPTV TV ao Vivo`
      };
    case "pl":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} Kana\u0142\xF3w ${countryName} IPTV Na \u017Bywo 4K | Royal British IPTV`,
        metaDescription: `Ogl\u0105daj ${countStr} kana\u0142\xF3w ${countryName} IPTV na \u017Cywo${sampleNames ? ` w tym ${sampleNames}` : ""} w 4K UHD i Full HD. Subskrypcja ${countryName} IPTV Anti-Freeze z EPG 7 dni i aktywacj\u0105 WhatsApp.`,
        keywords: [
          `${countryName} IPTV`,
          `kana\u0142y ${countryName} IPTV`,
          `subskrypcja ${countryName} IPTV`,
          `najlepsze ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `${countryName} sport IPTV`,
          `${countryName} TV na \u017Cywo IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 Streaming 4K Anti-Freeze`,
        h1: `${countryName} IPTV \u2014 ${countStr} Kana\u0142\xF3w ${countryName} IPTV Na \u017Bywo (4K & HD)`,
        subtitle: `Ogl\u0105daj ${countStr} kana\u0142\xF3w ${countryName} IPTV na \u017Cywo, ${totalVod} film\xF3w i seriali VOD oraz przewodnik EPG 7 dni \u2014 subskrypcja ${countryName} IPTV aktywowana w 3 minuty na WhatsApp.`,
        overviewHeading: `Subskrypcja ${countryName} IPTV 4K \u2014 Pe\u0142na Lista Kana\u0142\xF3w ${countryName} IPTV`,
        overviewParagraphs: [
          `Us\u0142uga ${countryName} IPTV zapewnia natychmiastowy dost\u0119p do ${countStr} kana\u0142\xF3w ${countryName} IPTV na \u017Cywo (${regionName}) w jako\u015Bci 4K UHD i Full HD 60fps \u2014 w tym sport na \u017Cywo, wiadomo\u015Bci, filmy i ${totalVod} tytu\u0142\xF3w VOD.`,
          `${countryName} IPTV dzia\u0142a p\u0142ynnie na Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate oraz IPTV Smarters Pro (do 4 urz\u0105dze\u0144 z 20% rabatem na dodatkowe ekrany) wraz z darmowym 6-godzinnym testem na WhatsApp (${wa}).`
        ],
        tagsHeading: `Tagi i Pakiety ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Kana\u0142y ${countryName} IPTV`,
          `Subskrypcja ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Najlepsze ${countryName} IPTV`
        ],
        liveChannelsHeading: `Kana\u0142y ${countryName} IPTV Na \u017Bywo`,
        moviesHeading: `Filmy ${countryName} IPTV`,
        seriesHeading: `Seriale ${countryName} IPTV`,
        moreCountriesHeading: "Przegl\u0105daj Inne Kraje IPTV",
        faqHeading: `Najcz\u0119stsze Pytania o ${countryName} IPTV`,
        faqs: [
          {
            question: `Ile kana\u0142\xF3w zawiera pakiet ${countryName} IPTV?`,
            answer: `Katalog ${countryName} IPTV obejmuje ${countStr} kana\u0142\xF3w na \u017Cywo z regionu ${regionName} oraz 30 235 kana\u0142\xF3w ze \u015Bwiata i ${totalVod} film\xF3w i seriali.`
          },
          {
            question: `Czy mog\u0119 za darmo przetestowa\u0107 ${countryName} IPTV?`,
            answer: `Tak, zam\xF3w darmowy 6-godzinny test ${countryName} IPTV bez karty przez WhatsApp (${wa}).`
          },
          {
            question: `Na jakich urz\u0105dzeniach dzia\u0142a ${countryName} IPTV?`,
            answer: `${countryName} IPTV obs\u0142uguje Firestick 4K, Samsung i LG Smart TV, Apple TV, Android TV, smartfony i komputery przez TiviMate, IPTV Smarters Pro i IBO Player.`
          }
        ],
        breadcrumbHome: "Strona g\u0142\xF3wna",
        breadcrumbChannels: "Lista Kana\u0142\xF3w IPTV",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Lista Kana\u0142\xF3w ${countryName} IPTV Na \u017Bywo 4K \u2014 Royal British IPTV UK`,
        itemListName: `Kana\u0142y ${countryName} IPTV Na \u017Bywo`,
        broadcastLineupName: `${countryName} IPTV TV Na \u017Bywo`
      };
    case "hu":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} \xC9l\u0151 ${countryName} IPTV Csatorna 4K | Royal British IPTV`,
        metaDescription: `N\xE9zz ${countStr} \xE9l\u0151 ${countryName} IPTV csatorn\xE1t${sampleNames ? ` k\xF6zt\xFCk ${sampleNames}` : ""} 4K UHD \xE9s Full HD min\u0151s\xE9gben. Akad\xE1smentes ${countryName} IPTV el\u0151fizet\xE9s 7 napos EPG-vel \xE9s WhatsApp aktiv\xE1l\xE1ssal.`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV csatorn\xE1k`,
          `${countryName} IPTV el\u0151fizet\xE9s`,
          `legjobb ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `${countryName} sport IPTV`,
          `${countryName} \xE9l\u0151 TV IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 4K Anti-Freeze Streaming`,
        h1: `${countryName} IPTV \u2014 ${countStr} \xC9l\u0151 ${countryName} IPTV Csatorna (4K & HD)`,
        subtitle: `\xC9lvezd a ${countStr} \xE9l\u0151 ${countryName} IPTV csatorn\xE1t, ${totalVod} VOD filmet \xE9s sorozatot, valamint a 7 napos EPG m\u0171sor\xFAjs\xE1got \u2014 ${countryName} IPTV aktiv\xE1l\xE1s 3 perc alatt WhatsAppon.`,
        overviewHeading: `${countryName} IPTV El\u0151fizet\xE9s 4K \u2014 Teljes ${countryName} IPTV Csatornalista`,
        overviewParagraphs: [
          `A ${countryName} IPTV csomag azonnali hozz\xE1f\xE9r\xE9st ny\xFAjt ${countStr} \xE9l\u0151 ${countryName} IPTV csatorn\xE1hoz (${regionName}) 4K Ultra HD \xE9s 60fps Full HD min\u0151s\xE9gben \u2014 \xE9l\u0151 sport, h\xEDrek, filmcsatorn\xE1k \xE9s ${totalVod} VOD tartalom.`,
          `A ${countryName} IPTV el\u0151fizet\xE9s t\xF6k\xE9letesen fut Firestick 4K, Samsung \xE9s LG Smart TV, Apple TV, Android TV, TiviMate \xE9s IPTV Smarters Pro alkalmaz\xE1sokon, ak\xE1r 4 eszk\xF6z\xF6n (20% kedvezm\xE9ny minden extra eszk\xF6zre) \xE9s ingyenes 6 \xF3r\xE1s WhatsApp pr\xF3b\xE1val (${wa}).`
        ],
        tagsHeading: `${countryName} IPTV C\xEDmk\xE9k \xE9s Csomagok`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV Csatorn\xE1k`,
          `${countryName} IPTV El\u0151fizet\xE9s`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Legjobb ${countryName} IPTV`
        ],
        liveChannelsHeading: `\xC9l\u0151 ${countryName} IPTV Csatorn\xE1k`,
        moviesHeading: `${countryName} IPTV Filmek`,
        seriesHeading: `${countryName} IPTV Sorozatok`,
        moreCountriesHeading: "Tov\xE1bbi Orsz\xE1gok IPTV List\xE1i",
        faqHeading: `Gyakori K\xE9rd\xE9sek \u2014 ${countryName} IPTV`,
        faqs: [
          {
            question: `H\xE1ny csatorn\xE1t tartalmaz a ${countryName} IPTV csomag?`,
            answer: `A ${countryName} IPTV lista ${countStr} \xE9l\u0151 csatorn\xE1t tartalmaz (${regionName}), tov\xE1bb\xE1 hozz\xE1f\xE9r\xE9st a teljes 30 235 glob\xE1lis csatorn\xE1hoz \xE9s ${totalVod} filmhez \xE9s sorozathoz.`
          },
          {
            question: `Kipr\xF3b\xE1lhatom ingyen a ${countryName} IPTV szolg\xE1ltat\xE1st?`,
            answer: `Igen, k\xE9rj ingyenes 6 \xF3r\xE1s ${countryName} IPTV pr\xF3b\xE1t bankk\xE1rtya n\xE9lk\xFCl WhatsAppon (${wa}).`
          },
          {
            question: `Milyen eszk\xF6z\xF6k\xF6n m\u0171k\xF6dik a ${countryName} IPTV?`,
            answer: `A ${countryName} IPTV m\u0171k\xF6dik Firestick 4K, Samsung \xE9s LG Smart TV, Apple TV, Android TV, telefon \xE9s PC eszk\xF6z\xF6k\xF6n TiviMate, IPTV Smarters Pro vagy IBO Player seg\xEDts\xE9g\xE9vel.`
          }
        ],
        breadcrumbHome: "Kezd\u0151lap",
        breadcrumbChannels: "IPTV Csatornalista",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV \xC9l\u0151 Csatornalista 4K \u2014 Royal British IPTV UK`,
        itemListName: `\xC9l\u0151 ${countryName} IPTV Csatorn\xE1k`,
        broadcastLineupName: `${countryName} IPTV \xC9l\u0151 TV`
      };
    case "zh":
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} \u4E2A ${countryName} IPTV 4K \u76F4\u64AD\u9891\u9053 | Royal British IPTV`,
        metaDescription: `\u7545\u770B ${countStr} \u4E2A ${countryName} IPTV \u9AD8\u6E05\u76F4\u64AD\u9891\u9053${sampleNames ? `\uFF08\u542B ${sampleNames}\uFF09` : ""}\uFF0C\u652F\u6301 4K UHD \u9632\u5361\u987F\u64AD\u653E\u30017\u5929 EPG \u8282\u76EE\u5355\u53CA WhatsApp 3\u5206\u949F\u6781\u901F\u5F00\u901A\u3002`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV \u9891\u9053`,
          `${countryName} IPTV \u8BA2\u9605`,
          `\u6700\u4F73 ${countryName} IPTV`,
          `${countryName} 4K IPTV`,
          `${countryName} \u4F53\u80B2 IPTV`,
          `${countryName} \u76F4\u64AD\u7535\u89C6 IPTV`,
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 4K \u9632\u5361\u987F\u76F4\u64AD`,
        h1: `${countryName} IPTV \u2014 ${countStr} \u4E2A ${countryName} IPTV \u76F4\u64AD\u9891\u9053\uFF084K \u4E0E\u5168\u9AD8\u6E05\uFF09`,
        subtitle: `\u7ACB\u5373\u89E3\u9501 ${countStr} \u4E2A ${countryName} IPTV \u76F4\u64AD\u9891\u9053\u3001${totalVod} \u90E8\u70B9\u64AD\u7535\u5F71\u5267\u96C6\u4E0E 7 \u5929 EPG \u6307\u5357 \u2014 \u901A\u8FC7 WhatsApp 3 \u5206\u949F\u5F00\u901A ${countryName} IPTV \u8BA2\u9605\u3002`,
        overviewHeading: `${countryName} IPTV 4K \u8BA2\u9605 \u2014 ${countryName} IPTV \u5B8C\u6574\u76F4\u64AD\u9891\u9053\u6307\u5357`,
        overviewParagraphs: [
          `\u6211\u4EEC\u7684 ${countryName} IPTV \u670D\u52A1\u4E3A\u60A8\u5E26\u6765 ${countStr} \u4E2A\u6765\u81EA ${regionName} \u7684 ${countryName} IPTV \u76F4\u64AD\u9891\u9053\uFF0C\u63D0\u4F9B 4K \u8D85\u6E05\u4E0E 60fps \u5168\u9AD8\u6E05\u753B\u8D28\uFF0C\u6DB5\u76D6\u4F53\u80B2\u76F4\u64AD\u3001\u65B0\u95FB\u8D44\u8BAF\u3001\u5F71\u89C6\u7EFC\u827A\u4EE5\u53CA ${totalVod} \u90E8\u70B9\u64AD\u7535\u5F71\u548C\u5267\u96C6\u3002`,
          `${countryName} IPTV \u5168\u9762\u517C\u5BB9 Amazon Firestick 4K\u3001\u4E09\u661F\u4E0E LG \u667A\u80FD\u7535\u89C6\u3001Apple TV\u3001Android TV\u3001TiviMate \u4E0E IPTV Smarters Pro\uFF0C\u652F\u6301\u6700\u591A 4 \u53F0\u8BBE\u5907\u540C\u65F6\u89C2\u770B\uFF08\u6BCF\u589E\u4E00\u53F0\u4EAB 8 \u6298\uFF09\uFF0C\u5E76\u53EF\u901A\u8FC7 WhatsApp (${wa}) \u514D\u8D39\u9886\u53D6 6 \u5C0F\u65F6\u8BD5\u7528\u3002`
        ],
        tagsHeading: `${countryName} IPTV \u5173\u952E\u8BCD\u4E0E\u9891\u9053\u6807\u7B7E`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV \u9891\u9053`,
          `${countryName} IPTV \u8BA2\u9605`,
          `${countryName} 4K IPTV`,
          `${countryName} \u4F53\u80B2 IPTV`,
          `\u6700\u4F73 ${countryName} IPTV`
        ],
        liveChannelsHeading: `${countryName} IPTV \u76F4\u64AD\u9891\u9053`,
        moviesHeading: `${countryName} IPTV \u7535\u5F71`,
        seriesHeading: `${countryName} IPTV \u5267\u96C6`,
        moreCountriesHeading: "\u6D4F\u89C8\u66F4\u591A\u56FD\u5BB6 IPTV \u9891\u9053",
        faqHeading: `${countryName} IPTV \u5E38\u89C1\u95EE\u9898`,
        faqs: [
          {
            question: `${countryName} IPTV \u5305\u542B\u591A\u5C11\u4E2A\u76F4\u64AD\u9891\u9053\uFF1F`,
            answer: `${countryName} IPTV \u76EE\u5F55\u63D0\u4F9B ${countStr} \u4E2A ${regionName} \u76F4\u64AD\u9891\u9053\uFF0C\u540C\u65F6\u5305\u542B\u5168\u7403 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E ${totalVod} \u90E8\u70B9\u64AD\u5F71\u89C6\u3002`
          },
          {
            question: `\u8BA2\u9605\u524D\u53EF\u4EE5\u514D\u8D39\u8BD5\u7528 ${countryName} IPTV \u5417\uFF1F`,
            answer: `\u53EF\u4EE5\uFF0C\u901A\u8FC7 WhatsApp (${wa}) \u5373\u53EF\u514D\u4FE1\u7528\u5361\u9886\u53D6 6 \u5C0F\u65F6 ${countryName} IPTV \u514D\u8D39\u8BD5\u7528\u3002`
          },
          {
            question: `${countryName} IPTV \u652F\u6301\u54EA\u4E9B\u8BBE\u5907\u548C\u64AD\u653E\u5668\uFF1F`,
            answer: `\u652F\u6301 Firestick 4K\u3001Samsung/LG \u667A\u80FD\u7535\u89C6\u3001Apple TV\u3001Android TV\u3001\u624B\u673A\u53CA\u7535\u8111\uFF0C\u517C\u5BB9 TiviMate\u3001IPTV Smarters Pro \u548C IBO Player\u3002`
          }
        ],
        breadcrumbHome: "\u9996\u9875",
        breadcrumbChannels: "IPTV \u9891\u9053\u5217\u8868",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV 4K \u76F4\u64AD\u9891\u9053\u5217\u8868 \u2014 Royal British IPTV UK`,
        itemListName: `${countryName} IPTV \u76F4\u64AD\u9891\u9053`,
        broadcastLineupName: `${countryName} IPTV \u76F4\u64AD\u7535\u89C6`
      };
    case "en":
    default:
      return {
        metaTitle: `${countryName} IPTV \u2014 ${countStr} Live ${countryName} IPTV Channels (4K) | Royal British IPTV`,
        metaDescription: `Stream ${countStr} live ${countryName} IPTV channels${sampleNames ? ` including ${sampleNames}` : ""} in 4K UHD & Full HD. Reliable ${countryName} IPTV subscription with 7-day EPG, anti-freeze UK/EU servers & instant WhatsApp activation.`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV channels`,
          `${countryName} IPTV subscription`,
          `best ${countryName} IPTV`,
          `${countryName} live TV IPTV`,
          `${countryName} 4K IPTV`,
          `${countryName} sports IPTV`,
          `watch ${countryName} IPTV online`,
          "United Kingdom IPTV & British IPTV Subscription Plans",
          "Royal British IPTV UK"
        ],
        badge: `${countryName} IPTV \xB7 ${regionName} \xB7 4K Anti-Freeze Lineup`,
        h1: `${countryName} IPTV \u2014 ${countStr} Live ${countryName} IPTV Channels (4K & Full HD)`,
        subtitle: `Watch ${countStr} live ${countryName} IPTV channels, ${totalVod} on-demand movies & series, and a full 7-day EPG \u2014 instant ${countryName} IPTV subscription activation via WhatsApp.`,
        overviewHeading: `Best ${countryName} IPTV Subscription \u2014 Complete ${countryName} IPTV Channels Directory`,
        overviewParagraphs: [
          `Royal British IPTV UK delivers a high-stability ${countryName} IPTV lineup featuring ${countStr} live ${countryName} IPTV channels from ${regionName} in 4K Ultra HD and 60fps Full HD. Every ${countryName} IPTV subscription includes national live TV, live sports, news, cinema, and ${totalVod} VOD movies & boxsets alongside our United Kingdom IPTV & British IPTV Subscription Plans.`,
          `Stream ${countryName} IPTV on Amazon Firestick 4K, Samsung & LG Smart TVs, Apple TV 4K, Android TV, TiviMate, and IPTV Smarters Pro across up to 4 simultaneous devices (20% off every extra device). Request a free 6-hour ${countryName} IPTV test pass with zero credit card via WhatsApp (${wa}).`
        ],
        tagsHeading: `${countryName} IPTV Tags & Popular Searches`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV Channels`,
          `${countryName} IPTV Subscription`,
          `4K ${countryName} IPTV`,
          `${countryName} Sports IPTV`,
          `Best ${countryName} IPTV`
        ],
        liveChannelsHeading: `Live ${countryName} IPTV Channels`,
        moviesHeading: `${countryName} IPTV Movies`,
        seriesHeading: `${countryName} IPTV Series`,
        moreCountriesHeading: "Explore More Country IPTV Channels",
        faqHeading: `${countryName} IPTV \u2014 Frequently Asked Questions`,
        faqs: [
          {
            question: `How many live channels are included with ${countryName} IPTV?`,
            answer: `Our ${countryName} IPTV directory includes ${countStr} live channels from ${regionName}, plus full access to all 30,235 global live IPTV feeds and ${totalVod} on-demand movies & series.`
          },
          {
            question: `Can I get a free trial for ${countryName} IPTV before subscribing?`,
            answer: `Yes \u2014 message our 24/7 UK WhatsApp team (${wa}) for a free 6-hour ${countryName} IPTV trial pass with no credit card required.`
          },
          {
            question: `Which devices work with a ${countryName} IPTV subscription?`,
            answer: `${countryName} IPTV works on Amazon Firestick 4K/Max, Samsung & LG Smart TVs, Apple TV 4K, Android TV, iOS, Android, Windows, and macOS via TiviMate, IPTV Smarters Pro, and IBO Player.`
          }
        ],
        breadcrumbHome: "Home",
        breadcrumbChannels: "IPTV Channel List",
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV Live Channels List 4K \u2014 Royal British IPTV UK`,
        itemListName: `${countryName} IPTV Live Channels`,
        broadcastLineupName: `${countryName} IPTV Live TV`
      };
  }
}

// src/i18n/translations.ts
var LANGUAGES = [
  { code: "en", label: "English", nativeLabel: "English", flag: "\u{1F1EC}\u{1F1E7}", dir: "ltr" },
  { code: "zh", label: "Chinese", nativeLabel: "\u4E2D\u6587", flag: "\u{1F1E8}\u{1F1F3}", dir: "ltr" },
  { code: "pt", label: "Portuguese", nativeLabel: "Portugu\xEAs", flag: "\u{1F1F5}\u{1F1F9}", dir: "ltr" },
  { code: "hu", label: "Hungarian", nativeLabel: "Magyar", flag: "\u{1F1ED}\u{1F1FA}", dir: "ltr" },
  { code: "pl", label: "Polish", nativeLabel: "Polski", flag: "\u{1F1F5}\u{1F1F1}", dir: "ltr" },
  { code: "ar", label: "Arabic", nativeLabel: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629", flag: "\u{1F1F8}\u{1F1E6}", dir: "rtl" },
  { code: "fr", label: "French", nativeLabel: "Fran\xE7ais", flag: "\u{1F1EB}\u{1F1F7}", dir: "ltr" },
  { code: "es", label: "Spanish", nativeLabel: "Espa\xF1ol", flag: "\u{1F1EA}\u{1F1F8}", dir: "ltr" },
  { code: "de", label: "German", nativeLabel: "Deutsch", flag: "\u{1F1E9}\u{1F1EA}", dir: "ltr" }
];

// src/i18n/globalStrings.ts
var GLOBAL_STRINGS = {
  en: {
    nav: {
      reviews: "Reviews",
      claimFreeTrial: "Claim Free 6-Hour UK Trial",
      whatsappTooltip: "WhatsApp Support (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "December \xB7 Christmas & New Year:",
      ribbonBody: "Ho Ho Ho! Enjoy 20% OFF every extra device (up to 4 screens) for festive UK streaming.",
      badge: "December \xB7 Christmas & New Year",
      eyebrow: "Ho Ho Ho! Seasons Greetings from Santa Claus",
      headline: "Merry Christmas & Happy New Year!",
      body: "From Santa's sleigh over snowy London to your living room screen\u2014wishing you and your family a joyful December, a magical Christmas, and a brilliant New Year! Gather everyone around for Boxing Day football, Ally Pally darts, and 15,739 movies & series in crystal-clear 4K.",
      perk1Label: "Festive Family Bonus",
      perk1Title: "20% Off Every Extra Device",
      perk1Desc: "Add up to 4 screens for the whole house via WhatsApp.",
      perk2Label: "Christmas & New Year Gift",
      perk2Title: "Free 6-Hour 4K Trial Pass",
      perk2Desc: "30,235 live channels & 15,739 movies & series\u2014no card needed.",
      ctaPlans: "See Festive Multi-Device Plans",
      ctaTrial: "Free 6h Trial"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 Best IPTV Provider in the UK \xB7 United Kingdom IPTV & British IPTV Subscription Plans",
      h1Part1: "British IPTV Subscription \u2013 Best IPTV Provider in the UK |",
      h1Highlight: "UK IPTV Subscription & United Kingdom IPTV for British Viewers",
      heroDesc: "Experience a reliable British IPTV Subscription from the Best IPTV Provider in the UK. Our UK IPTV Subscription & United Kingdom IPTV plans for British Viewers deliver 30,235 live UK & international channels across 232 countries, 4K 60fps Premier League sports, and 15,739 movies & series\u2014activated in 3 minutes via WhatsApp with 20% off extra devices.",
      ctaPrimary: "Get Your UK IPTV Subscription",
      ctaTrial: "Start Free 6-Hour Trial",
      statLiveChannels: "Live TV Channels",
      statCountries: "Countries Covered",
      statMoviesSeries: "Movies & Series",
      whyKicker: "Built for British Viewers",
      whyTitle: "Why Choose the Best IPTV Provider in the UK for Your British IPTV Subscription?",
      whySub: "Engineered on dedicated London & European streaming clusters, our United Kingdom IPTV & British IPTV Subscription Plans give British Viewers instant channel switching, crisp 4K Ultra HD Premier League clarity, and dependable weekend matchday uptime.",
      whyCards: [
        {
          title: "Anti-Freeze UK Streaming",
          desc: "Multi-node United Kingdom IPTV load balancing keeps every UK IPTV Subscription silky smooth during Premier League, Champions League, and boxing PPV nights with zero buffering."
        },
        {
          title: "Full HD & True 4K UHD",
          desc: "Stream BBC, ITV, Sky Sports, TNT Sports, and UK cinema channels in 1080p Full HD and native 4K 60fps with every British IPTV Subscription plan."
        },
        {
          title: "UK & Expat Coverage",
          desc: "Complete United Kingdom IPTV access across England, Scotland, Wales, Northern Ireland, and British Viewers streaming live UK TV anywhere abroad."
        },
        {
          title: "24/7 UK WhatsApp Desk",
          desc: "Trusted as the Best IPTV Provider in the UK for direct human activation and Firestick or Smart TV setup guidance exclusively via WhatsApp (+44-7418-378240)."
        }
      ],
      banner1Title: "Compare Our UK IPTV Subscription & British IPTV Subscription Plans Before You Subscribe",
      banner1Sub: "Test live 4K sports bitrate, 7-day UK EPG accuracy, and anti-freeze United Kingdom IPTV stability on your own TV with a free 6-hour trial pass for British Viewers.",
      banner1BtnPlans: "View Royal Plans",
      banner1BtnChannels: "Browse Channels",
      suiteKicker: "Complete Entertainment Suite",
      suiteTitle: "Every Live Sport, Movie & UK Channel for British Viewers",
      suiteCards: [
        {
          title: "All Live UK & World Sports",
          desc: "Premier League, Champions League, FA Cup, F1, UFC, Boxing PPV, Rugby, Cricket & Golf in smooth 60fps on your UK IPTV Subscription."
        },
        {
          title: "15,739 Movies & Series VOD",
          desc: "Massive on-demand movie and boxset library alongside 1,743 dedicated cinema & movie channels included in every British IPTV Subscription."
        },
        {
          title: "7-Day EPG & Catch-Up TV",
          desc: "Full Electronic Programme Guide across United Kingdom IPTV channels so British Viewers never miss kick-off or primetime dramas."
        },
        {
          title: "99.9% Anti-Freeze Uptime",
          desc: "High-capacity UK & European server clusters built by the Best IPTV Provider in the UK to absorb Saturday 3PM and Champions League peaks."
        },
        {
          title: "Up to 4 Devices \xB7 20% Off Extra",
          desc: "Watch across your living room Smart TV, bedroom Firestick, and mobile\u2014get 20% OFF every extra device added."
        },
        {
          title: "Encrypted & Private Streams",
          desc: "Fast, secure Xtream Codes & M3U connections compatible with all UK broadband ISPs and optional VPNs."
        }
      ],
      pricingKicker: "Transparent UK Pricing \xB7 WhatsApp Ordering",
      pricingTitleStart: "United Kingdom IPTV &",
      pricingTitleHighlight: "British IPTV Subscription Plans",
      pricingSub: "No contracts, no satellite dish, no hidden charges. Choose your flexible UK IPTV Subscription from the Best IPTV Provider in the UK\u2014built for British Viewers with instant WhatsApp activation, 30,235 live channels across 232 countries, and 15,739 movies & series.",
      bundleKicker: "Multi-Device Bundle \xB7 Max 4 Devices",
      bundleTitle: "Select Number of Devices",
      bundleDiscountBadge: "(20% OFF Every Extra Device)",
      bundleHintSingle: "Add a 2nd, 3rd, or 4th screen to unlock an automatic 20% discount on every added device.",
      bundleHintMultiPrefix: "20% OFF applied automatically to your",
      bundleHintMultiSuffixSingle: "extra device!",
      bundleHintMultiSuffixPlural: "extra devices!",
      deviceSingular: "Device",
      devicePlural: "Devices",
      devShortSingular: "Dev",
      devShortPlural: "Devs",
      savePrefix: "Save",
      offExtraTag: "20% OFF Extra",
      moEq: "/mo eq.",
      activeDeviceSingle: "1 Active Device \xB7 Add up to 4 (20% OFF extra)",
      activeDevicesMulti: "Simultaneous Devices \xB7 Extra @ 20% OFF",
      orderOnWhatsapp: "on WhatsApp",
      planDurations: {
        "6-months": {
          duration: "6 Months",
          subtitle: "Ideal UK IPTV Subscription for testing a full UK football & sports season",
          periodLabel: "every 6 months"
        },
        "12-months": {
          duration: "12 Months",
          subtitle: "Our #1 British IPTV Subscription for British Viewers & all 380 Premier League games",
          badge: "Best Value",
          periodLabel: "every 12 months"
        },
        "24-months": {
          duration: "24 Months",
          subtitle: "Lowest United Kingdom IPTV monthly price locked for two full years",
          badge: "Lowest Monthly Price",
          periodLabel: "every 24 months"
        }
      },
      trialStripTitle: "Not sure yet? Try the Best IPTV Provider in the UK Free for 6 Hours",
      trialStripSub: "No credit card required. Test our UK IPTV Subscription with live 4K UK sports, cinema channels, and EPG directly on your Firestick or Smart TV.",
      trialStripBtn: "Claim Free 6h Trial",
      categoriesKicker: "30,235 Live Channels \xB7 232 Countries",
      categoriesTitle: "United Kingdom IPTV Categories Tailored for British Viewers",
      categoriesSub: "Every tier of our British IPTV Subscription & UK IPTV Subscription plans includes BBC, ITV, Sky Sports, TNT Sports, Sky Cinema, and international European, US, Irish, and Asian bouquets with a full 7-day EPG guide.",
      categoriesBtnExplore: "Explore All Channels",
      categoriesBtnDevices: "Supported Devices",
      channelsWord: "Channels",
      moviesSeriesWord: "Movies & Series",
      categoryNames: [
        "UK Live Broadcasts",
        "UK & Global Sports 4K",
        "News & Business TV",
        "Entertainment & Prime",
        "Music & Concert Channels",
        "Movies & Cinema Feeds",
        "Documentary & Nature",
        "Culture & Lifestyle",
        "Kids & Family TV",
        "On-Demand Movies & Series"
      ],
      stepsKicker: "Quick 3-Minute Setup",
      stepsTitle: "How Your British IPTV Subscription Works",
      stepsSub: "No engineer visits and no satellite dish required. Activate your UK IPTV Subscription from the Best IPTV Provider in the UK on any Smart TV or Firestick in three quick steps.",
      steps: [
        {
          title: "Choose Your Plan",
          desc: "Pick our 6, 12, or 24-month United Kingdom IPTV & British IPTV Subscription Plans\u2014or request a free 6-hour trial first."
        },
        {
          title: "Order on WhatsApp Only",
          desc: "Confirm your UK IPTV Subscription and device count (up to 4 with 20% off extra screens) directly with our 24/7 UK team on WhatsApp (+44-7418-378240)."
        },
        {
          title: "Login & Start Watching",
          desc: "Enter your Xtream Codes or M3U credentials into IPTV Smarters, TiviMate, or IBO Player and enjoy 4K United Kingdom IPTV for British Viewers immediately."
        }
      ],
      chatWhatsappNow: "Chat on WhatsApp Now",
      banner2Title: "Ready to Upgrade Your Living Room with the Best IPTV Provider in the UK?",
      banner2Sub: "Join British Viewers switching to our British IPTV Subscription & UK IPTV Subscription plans with 30,235 live channels, Premier League 4K, F1, UFC, and 15,739 movies & series.",
      banner2BtnFrom: "Subscribe Now \u2014 From",
      banner2BtnGuide: "Read Setup Guide",
      faqKicker: "Frequently Asked Questions",
      faqTitle: "Everything British Viewers Need to Know",
      faqs: [
        {
          id: "faq-1",
          question: "What is included in a British IPTV Subscription & UK IPTV Subscription?",
          answer: "As the Best IPTV Provider in the UK, Royal British IPTV UK delivers 30,235 live UK and international television channels across 232 countries\u2014including 617 UK live channels, 2,484 sports feeds, all 380 English Premier League fixtures, and 15,739 movies & series on demand\u2014built for British Viewers in Full HD and 4K Ultra HD."
        },
        {
          id: "faq-2",
          question: "How much do United Kingdom IPTV & British IPTV Subscription Plans cost?",
          answer: "Our UK IPTV Subscription plans are \xA340 for 6 Months, \xA360 for 12 Months (Best Value), or \xA3100 for 24 Months. Add up to 4 simultaneous devices with an automatic 20% discount on every additional device. All orders go directly via WhatsApp."
        },
        {
          id: "faq-3",
          question: "Can British Viewers test United Kingdom IPTV with a free trial before subscribing?",
          answer: "Yes! Request a free 6-hour British IPTV Subscription trial pass with no credit card required. Test live 4K UK sports, cinema channels, and 7-day EPG directly on your Firestick or Smart TV."
        },
        {
          id: "faq-4",
          question: "Which devices are compatible with Royal British IPTV UK?",
          answer: "Works seamlessly on Amazon Firestick 4K, Samsung Tizen, LG webOS, Android TV, Nvidia Shield, Apple TV 4K, iOS, Android, Windows, Mac, and MAG/Formuler boxes."
        },
        {
          id: "faq-5",
          question: "How many devices can I add to one subscription plan?",
          answer: "You can configure 1 to 4 simultaneous devices per plan\u2014and every extra device added (2nd, 3rd, and 4th) automatically receives 20% OFF."
        },
        {
          id: "faq-6",
          question: "How fast is activation after I order on WhatsApp?",
          answer: "Activation takes 2\u20133 minutes via our 24/7 UK WhatsApp team (+44-7418-378240). We deliver your Xtream Codes / M3U login right away."
        }
      ]
    },
    reviews: {
      kicker: "Verified UK TV Setups",
      titleStart: "Customer Reviews &",
      titleHighlight: "Real TV Photos",
      sub: "See our United Kingdom IPTV & British IPTV Subscription Plans running in living rooms across Britain. Every review includes the customer's TV photo, name, and city\u2014and is verified by our admin team before publishing.",
      avgRating: "Avg Rating",
      approvedReviews: "Approved Reviews",
      placeReviewBtn: "Place a Review",
      viewTvPhoto: "View TV Photo",
      verified: "Verified",
      retryBtn: "Retry Loading Reviews",
      emptyTitle: "Be the first to share your Royal British IPTV TV setup!",
      emptySub: "Upload a photo of your TV screen with your name and city. Once approved by our admin team, your review will appear right here.",
      emptyBtn: "Place the First Review",
      bottomTitle: "Already watching Royal British IPTV on your TV?",
      bottomSub: "Snap a quick photo of your screen, add your name and city, and submit your review in 30 seconds.",
      bottomBtn: "Submit Your TV Review",
      modalTitle: "Place a Customer Review",
      modalSub: "Share your TV setup photo, name, and city with Royal British IPTV UK",
      labelName: "Your Name",
      labelCity: "Your City",
      labelRating: "Your Rating",
      labelDevice: "TV / Device Used",
      optionalTag: "(Optional)",
      labelPhoto: "Photo of Your TV Running Royal British IPTV",
      labelComment: "Your Review",
      submitBtn: "Submit Review for Approval",
      submittedTitle: "Review Submitted for Approval",
      pendingBadge: "Status: Pending Admin Approval \u2014 publishes once verified",
      backToSite: "Back to Website",
      submitAnother: "Submit Another Review"
    },
    checkout: {
      kicker: "WhatsApp Direct Order",
      devicesLabel: "Number of Devices (Max 4)",
      extraOffTag: "20% OFF Every Extra Device",
      totalPrice: "Total Price",
      youSavePrefix: "You save",
      activationTime: "3-Min Activation",
      activeDevice: "Active Device",
      activeDevices: "Active Devices",
      selectDeviceLabel: "Select Your Primary Streaming Device",
      yourNameLabel: "Your Name",
      yourWhatsappLabel: "Your WhatsApp Number",
      orderViaWhatsappPrefix: "Order",
      whatsappOnlyNote: "All orders go directly to WhatsApp (+44-7418-378240) for instant 3-min activation.",
      supportFooter: "24/7 UK WhatsApp Support",
      paymentFooter: "PayPal \xB7 Bank Transfer \xB7 Crypto"
    },
    trialModal: {
      title: "Free 6-Hour UK IPTV Trial",
      sub: "Full access to 30,235 live channels & 4K sports \xB7 No card needed",
      instantSetup: "Instant Setup",
      channelsBadge: "30,235 Channels",
      noCard: "No Card Required",
      step1: "1. Choose Your Device",
      step2: "2. Preferred IPTV Player App",
      step3: "3. Where should we send your login?",
      whatsappBtn: "Activate Instantly on WhatsApp",
      generateCodeBtn: "Generate Trial Reference Code",
      readyTitle: "Your Trial Pass Is Ready",
      refCodeLabel: "Trial Reference Code",
      copy: "Copy",
      copied: "Copied",
      sendWhatsappBtn: "Send Code on WhatsApp",
      returnSite: "Return to Website"
    },
    footer: {
      desc: "Royal British IPTV UK delivers trusted United Kingdom IPTV & British IPTV Subscription Plans with 30,235 live UK & global channels across 232 countries and 15,739 movies & series on Smart TV, Firestick, and mobile.",
      liveChatBtn: "24/7 Live Chat",
      exploreTitle: "Explore Royal IPTV",
      linkPlans: "Subscription Plans (\xA340\u2013\xA3100)",
      linkChannels: "30,235 Live Channels Directory",
      linkReviews: "Customer TV Photo Reviews",
      linkDevices: "Compatible Devices & Apps",
      linkGuide: "4K Setup & Anti-Freeze Guide",
      supportTitle: "Support",
      linkTrial: "Free 6-Hour Trial UK",
      linkBlog: "Editorial Blog & Guides",
      linkFaq: "Frequently Asked Questions",
      linkContact: "24/7 UK Support Desk",
      trialCardTitle: "Try Free Before You Buy",
      trialCardSub: "Test all 30,235 live channels, 4K Premier League feeds, and EPG on your own TV for 6 hours\u2014no card required.",
      trialCardBtn: "Start Free 6-Hour Trial",
      paymentTitle: "Accepted Payment Options",
      bankTransfer: "UK Bank Transfer",
      rights: "All rights reserved.",
      encrypted: "Encrypted Streams",
      coverage: "London & UK-Wide Coverage",
      reviewsFeed: "Reviews Feed"
    },
    contact: {
      kicker: "24/7 United Kingdom Concierge Desk",
      h1Start: "Real Human Support,",
      h1Highlight: "Day & Matchday Night",
      sub: "Need instant Xtream Codes activation, Firestick or Smart TV setup guidance, or a free 6-hour test pass for all 30,235 live channels? Reach our London-based support engineers directly via WhatsApp.",
      sla1: "Avg WhatsApp Dispatch",
      sla2: "Live Tawk.to Chat Online",
      sla3: "Movies & Series On-Demand",
      sla4: "Dedicated Engineer Team",
      waBadge: "Fastest \xB7 Instant Activation",
      waTitle: "WhatsApp UK Support",
      waDesc: "Message us directly for instant 6-hour trial credentials, Firestick setup codes, or payment links (PayPal, UK Bank Transfer, or Crypto).",
      waBtn: "Open WhatsApp Instant Desk",
      chatBadge: "On-Site Live Agent",
      chatTitle: "24/7 Live Website Chat",
      chatSub: "Powered by Tawk.to Instant Desk",
      chatDesc: "Prefer staying inside your browser? Launch our live support window immediately for step-by-step TiviMate, IBO Player, or Smarters assistance.",
      chatBtn: "Start Live Chat Now",
      emailTitle: "Official UK WhatsApp Desk",
      location: "London, United Kingdom",
      hours: "Open 24 Hours Daily",
      paymentsLabel: "Payments:",
      formTitle: "Send a Priority Inquiry",
      formSub: "Select your topic & device below\u2014we respond with tailored setup steps.",
      privateBadge: "Private & Encrypted",
      quickTopic: "Quick Topic",
      nameLabel: "Your Name",
      emailLabel: "WhatsApp Number (Optional)",
      deviceLabel: "Streaming Device",
      messageLabel: "How can we help?",
      submitBtn: "Submit Priority Inquiry"
    },
    freeTrialPage: {
      breadcrumbTrial: "Free IPTV Trial UK",
      kicker: "United Kingdom \xB7 6-Hour Full Access \xB7 No Credit Card Required",
      h1: "Free IPTV Trial UK \u2014 Test 30,235 Live Channels & 4K Sports for 6 Hours",
      sub: "Test our UK anti-freeze servers directly on your own Firestick, Smart TV, Android TV, or Apple TV before spending a penny. Unlock all 30,235 live channels across 232 countries plus 15,739 movies & series with instant WhatsApp activation.",
      waBtn: "Start Free 6h UK Trial on WhatsApp",
      channelsBtn: "Explore 30,235 Channels",
      formTitle: "Instant 6-Hour Trial Request",
      formSub: "Select your device & app to generate a pass or activate directly on WhatsApp.",
      generateBtn: "Generate Free 6-Hour Trial Pass"
    },
    blog: {
      kicker: "Royal British IPTV Editorial Desk",
      title: "UK Sports, 4K Streaming & IPTV Guides",
      sub: "Matchday viewing guides, Firestick & Smart TV tutorials, and trending UK television updates.",
      searchPlaceholder: "Search Premier League, F1, Firestick...",
      allCategory: "All",
      coverStory: "Cover Story",
      readDispatch: "Read Dispatch",
      latestBriefings: "Latest Matchday Briefings",
      backToBlog: "Back to Royal Editorial",
      minRead: "min read",
      noResults: "No matching dispatches found",
      showAllBtn: "Show All Articles"
    }
  },
  fr: {
    nav: {
      reviews: "Avis",
      claimFreeTrial: "Essai Gratuit 6h Royaume-Uni",
      whatsappTooltip: "Support WhatsApp (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "D\xE9cembre \xB7 No\xEBl & Nouvel An :",
      ribbonBody: "Ho Ho Ho ! Profitez de -20% sur chaque appareil suppl\xE9mentaire (jusqu\u2019\xE0 4 \xE9crans) pour les f\xEAtes.",
      badge: "D\xE9cembre \xB7 No\xEBl & Nouvel An",
      eyebrow: "Ho Ho Ho ! Meilleurs v\u0153ux du P\xE8re No\xEBl",
      headline: "Joyeux No\xEBl & Bonne Ann\xE9e !",
      body: "Du tra\xEEneau du P\xE8re No\xEBl au-dessus de Londres jusqu\u2019\xE0 votre salon \u2014 nous vous souhaitons un merveilleux mois de d\xE9cembre, un No\xEBl magique et une excellente nouvelle ann\xE9e avec le football du Boxing Day et 15 739 films et s\xE9ries en 4K.",
      perk1Label: "Bonus Famille des F\xEAtes",
      perk1Title: "-20% sur Chaque Appareil Suppl\xE9mentaire",
      perk1Desc: "Ajoutez jusqu\u2019\xE0 4 \xE9crans pour toute la maison via WhatsApp.",
      perk2Label: "Cadeau No\xEBl & Nouvel An",
      perk2Title: "Pass d\u2019Essai Gratuit 6 Heures en 4K",
      perk2Desc: "30 235 cha\xEEnes en direct & 15 739 films et s\xE9ries \u2014 sans carte.",
      ctaPlans: "Voir les Offres Multi-Appareils",
      ctaTrial: "Essai Gratuit 6h"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 Streaming 4K & Full HD Anti-Freeze",
      h1Part1: "IPTV Royaume-Uni &",
      h1Highlight: "Abonnements IPTV Britanniques",
      heroDesc: "Regardez 30 235 cha\xEEnes TV britanniques et mondiales dans 232 pays, la Premier League et les sports PPV en 4K 60fps, plus 15 739 films et s\xE9ries \u2014 commande directe sur WhatsApp avec -20% par appareil suppl\xE9mentaire.",
      ctaPrimary: "Choisir Votre Abonnement IPTV",
      ctaTrial: "D\xE9marrer l\u2019Essai Gratuit 6h",
      statLiveChannels: "Cha\xEEnes TV en Direct",
      statCountries: "Pays Couverts",
      statMoviesSeries: "Films & S\xE9ries",
      whyKicker: "Con\xE7u pour la Qualit\xE9 4K",
      whyTitle: "Pourquoi Choisir Royal British IPTV UK ?",
      whySub: "Serveurs d\xE9di\xE9s au Royaume-Uni et en Europe pour un zapping instantan\xE9, une clart\xE9 sportive 4K et une stabilit\xE9 optimale chaque week-end.",
      whyCards: [
        {
          title: "Streaming Anti-Freeze",
          desc: "\xC9quilibrage multi-n\u0153uds UK & UE garantissant des soir\xE9es Premier League, Ligue des Champions et PPV sans coupure."
        },
        {
          title: "Full HD & Vraie 4K UHD",
          desc: "Regardez le divertissement britannique, Sky Sports, TNT Sports et le cin\xE9ma en 1080p Full HD et 4K 60fps."
        },
        {
          title: "Couverture UK & Mondiale",
          desc: "Acc\xE8s complet au Royaume-Uni, en Europe et partout dans le monde pour ne rien manquer de vos cha\xEEnes pr\xE9f\xE9r\xE9es."
        },
        {
          title: "Support WhatsApp 24/7",
          desc: "Activation humaine imm\xE9diate et assistance technique sur WhatsApp (+44-7418-378240) \xE0 tout moment."
        }
      ],
      banner1Title: "V\xE9rifiez Notre Qualit\xE9 Avant de Vous Abonner",
      banner1Sub: "Testez la stabilit\xE9 des flux, le guide EPG 7 jours et le d\xE9bit sportif 4K sur votre propre t\xE9l\xE9viseur gr\xE2ce \xE0 notre essai gratuit de 6 heures.",
      banner1BtnPlans: "Voir les Forfaits",
      banner1BtnChannels: "Parcourir les Cha\xEEnes",
      suiteKicker: "Divertissement Complet",
      suiteTitle: "Tous les Sports, Films & Cha\xEEnes TV au M\xEAme Endroit",
      suiteCards: [
        {
          title: "Tous les Sports en Direct",
          desc: "Premier League, Ligue des Champions, F1, UFC, Boxe PPV, Rugby, Cricket et Golf en 60fps fluides."
        },
        {
          title: "15 739 Films & S\xE9ries VOD",
          desc: "Vaste catalogue de films et s\xE9ries \xE0 la demande ainsi que 1 743 cha\xEEnes cin\xE9ma d\xE9di\xE9es."
        },
        {
          title: "EPG 7 Jours & Replay TV",
          desc: "Guide \xE9lectronique complet des programmes pour ne manquer aucun match ni aucune \xE9mission."
        },
        {
          title: "Disponibilit\xE9 99,9% Anti-Freeze",
          desc: "Clusters haute capacit\xE9 UK & Europe con\xE7us pour absorber les grands soirs de match."
        },
        {
          title: "Jusqu\u2019\xE0 4 Appareils \xB7 -20% Extra",
          desc: "Regardez sur Smart TV, Firestick et mobile avec -20% automatiques sur chaque appareil suppl\xE9mentaire."
        },
        {
          title: "Flux Chiffr\xE9s & Priv\xE9s",
          desc: "Connexions Xtream Codes & M3U rapides, s\xE9curis\xE9es et compatibles avec tous les VPN."
        }
      ],
      pricingKicker: "Tarifs Transparents \xB7 Commande WhatsApp",
      pricingTitleStart: "Choisissez Votre",
      pricingTitleHighlight: "Forfait Royal",
      pricingSub: "Sans engagement, sans parabole, sans frais cach\xE9s. Activation WhatsApp instantan\xE9e avec 30 235 cha\xEEnes dans 232 pays et 15 739 films & s\xE9ries.",
      bundleKicker: "Pack Multi-Appareils \xB7 Max 4 Appareils",
      bundleTitle: "S\xE9lectionnez le Nombre d\u2019Appareils",
      bundleDiscountBadge: "(-20% par Appareil Suppl\xE9mentaire)",
      bundleHintSingle: "Ajoutez un 2e, 3e ou 4e \xE9cran pour d\xE9bloquer automatiquement -20% sur chaque appareil suppl\xE9mentaire.",
      bundleHintMultiPrefix: "-20% appliqu\xE9s automatiquement sur vos",
      bundleHintMultiSuffixSingle: "appareil suppl\xE9mentaire !",
      bundleHintMultiSuffixPlural: "appareils suppl\xE9mentaires !",
      deviceSingular: "Appareil",
      devicePlural: "Appareils",
      devShortSingular: "App.",
      devShortPlural: "App.",
      savePrefix: "\xC9conomisez",
      offExtraTag: "-20% Extra",
      moEq: "/mois \xE9q.",
      activeDeviceSingle: "1 Appareil Actif \xB7 Jusqu\u2019\xE0 4 (-20% extra)",
      activeDevicesMulti: "Appareils Simultan\xE9s \xB7 Extra \xE0 -20%",
      orderOnWhatsapp: "sur WhatsApp",
      planDurations: {
        "6-months": {
          duration: "6 Mois",
          subtitle: "Id\xE9al pour suivre une saison compl\xE8te de football et de sports",
          periodLabel: "tous les 6 mois"
        },
        "12-months": {
          duration: "12 Mois",
          subtitle: "Notre abonnement IPTV le plus populaire pour toute l\u2019ann\xE9e",
          badge: "Meilleur Choix",
          periodLabel: "tous les 12 mois"
        },
        "24-months": {
          duration: "24 Mois",
          subtitle: "Le tarif mensuel le plus bas garanti pendant deux ann\xE9es compl\xE8tes",
          badge: "Prix Mensuel Mini",
          periodLabel: "tous les 24 mois"
        }
      },
      trialStripTitle: "Pas encore d\xE9cid\xE9 ? Essayez Royal British IPTV Gratuitement 6 Heures",
      trialStripSub: "Aucune carte bancaire requise. Testez le sport 4K, le cin\xE9ma et la VOD sur votre Firestick ou Smart TV.",
      trialStripBtn: "Demander l\u2019Essai 6h",
      categoriesKicker: "30 235 Cha\xEEnes en Direct \xB7 232 Pays",
      categoriesTitle: "Cat\xE9gories TV Con\xE7ues pour Toute la Famille",
      categoriesSub: "De BBC, ITV, Sky Sports et Sky Cinema aux bouquets europ\xE9ens, fran\xE7ais, am\xE9ricains et internationaux avec guide EPG 7 jours.",
      categoriesBtnExplore: "Explorer Toutes les Cha\xEEnes",
      categoriesBtnDevices: "Appareils Compatibles",
      channelsWord: "Cha\xEEnes",
      moviesSeriesWord: "Films & S\xE9ries",
      categoryNames: [
        "Cha\xEEnes UK en Direct",
        "Sports UK & Monde 4K",
        "Infos & Actualit\xE9s",
        "Divertissement & Prime",
        "Musique & Concerts",
        "Films & Cin\xE9ma",
        "Documentaires & Nature",
        "Culture & Lifestyle",
        "Enfants & Famille",
        "Films & S\xE9ries \xE0 la Demande"
      ],
      stepsKicker: "Installation Rapide en 3 Minutes",
      stepsTitle: "Comment Fonctionne Royal British IPTV",
      stepsSub: "Aucun technicien ni c\xE2ble n\xE9cessaire. Passez \xE0 la TV 4K en trois \xE9tapes simples.",
      steps: [
        {
          title: "Choisissez Votre Forfait",
          desc: "S\xE9lectionnez 6, 12 ou 24 mois \u2014 ou demandez d\u2019abord un essai gratuit de 6 heures."
        },
        {
          title: "Commandez sur WhatsApp",
          desc: "Confirmez votre forfait et le nombre d\u2019appareils (jusqu\u2019\xE0 4 avec -20% extra) sur WhatsApp (+44-7418-378240)."
        },
        {
          title: "Connectez-vous & Regardez",
          desc: "Entrez vos identifiants Xtream Codes ou M3U dans IPTV Smarters, TiviMate ou IBO Player."
        }
      ],
      chatWhatsappNow: "Discuter sur WhatsApp",
      banner2Title: "Pr\xEAt \xE0 Transformer Votre T\xE9l\xE9vision ?",
      banner2Sub: "Rejoignez nos abonn\xE9s profitant de 30 235 cha\xEEnes, de la Premier League en 4K et de 15 739 films & s\xE9ries.",
      banner2BtnFrom: "S\u2019abonner \u2014 D\xE8s",
      banner2BtnGuide: "Lire le Guide",
      faqKicker: "Questions Fr\xE9quentes",
      faqTitle: "Tout Ce Que Vous Devez Savoir",
      faqs: [
        {
          id: "faq-1",
          question: "Qu\u2019est-ce que Royal British IPTV UK et comment \xE7a fonctionne ?",
          answer: "Royal British IPTV UK fournit 30 235 cha\xEEnes TV en direct dans 232 pays et 15 739 films et s\xE9ries en Full HD et 4K UHD directement via Internet."
        },
        {
          id: "faq-2",
          question: "Combien co\xFBtent les abonnements Royal British IPTV ?",
          answer: "Nos forfaits co\xFBtent 40 \xA3 (6 mois), 60 \xA3 (12 mois) et 100 \xA3 (24 mois). Ajoutez jusqu\u2019\xE0 4 appareils avec -20% sur chaque appareil suppl\xE9mentaire via WhatsApp."
        },
        {
          id: "faq-3",
          question: "Puis-je tester le service gratuitement avant de m\u2019abonner ?",
          answer: "Oui ! Demandez votre essai gratuit de 6 heures sans carte bancaire pour tester tous nos flux 4K."
        },
        {
          id: "faq-4",
          question: "Quels appareils sont compatibles ?",
          answer: "Firestick 4K, Smart TV Samsung/LG, Android TV, Apple TV, iPhone, Android, PC, Mac et bo\xEEtiers MAG/Formuler."
        },
        {
          id: "faq-5",
          question: "Combien d\u2019appareils puis-je ajouter ?",
          answer: "Jusqu\u2019\xE0 4 appareils simultan\xE9s par forfait, avec -20% automatiques sur chaque \xE9cran suppl\xE9mentaire."
        },
        {
          id: "faq-6",
          question: "Quel est le d\xE9lai d\u2019activation sur WhatsApp ?",
          answer: "Votre acc\xE8s est livr\xE9 en 2 \xE0 3 minutes 24h/24 et 7j/7 sur WhatsApp (+44-7418-378240)."
        }
      ]
    },
    reviews: {
      kicker: "Installations TV V\xE9rifi\xE9es",
      titleStart: "Avis Clients &",
      titleHighlight: "Photos TV R\xE9elles",
      sub: "D\xE9couvrez Royal British IPTV dans les salons de nos clients. Chaque avis inclut une photo TV, le nom et la ville, valid\xE9s par notre \xE9quipe.",
      avgRating: "Note Moy.",
      approvedReviews: "Avis V\xE9rifi\xE9s",
      placeReviewBtn: "Laisser un Avis",
      viewTvPhoto: "Voir la Photo TV",
      verified: "V\xE9rifi\xE9",
      retryBtn: "R\xE9essayer",
      emptyTitle: "Soyez le premier \xE0 partager votre installation TV !",
      emptySub: "Envoyez une photo de votre \xE9cran avec votre nom et votre ville.",
      emptyBtn: "Publier le Premier Avis",
      bottomTitle: "Vous regardez d\xE9j\xE0 Royal British IPTV sur votre TV ?",
      bottomSub: "Prenez une photo de votre \xE9cran, ajoutez votre nom et ville et publiez en 30 secondes.",
      bottomBtn: "Envoyer Votre Avis TV",
      modalTitle: "Publier un Avis Client",
      modalSub: "Partagez votre photo TV, nom et ville avec Royal British IPTV UK",
      labelName: "Votre Nom",
      labelCity: "Votre Ville",
      labelRating: "Votre Note",
      labelDevice: "TV / Appareil Utilis\xE9",
      optionalTag: "(Optionnel)",
      labelPhoto: "Photo de Votre TV avec Royal British IPTV",
      labelComment: "Votre Avis",
      submitBtn: "Envoyer pour Validation",
      submittedTitle: "Avis Envoy\xE9 pour Validation",
      pendingBadge: "Statut : En attente d\u2019approbation administrateur",
      backToSite: "Retour au Site",
      submitAnother: "Envoyer un Autre Avis"
    },
    checkout: {
      kicker: "Commande Directe WhatsApp",
      devicesLabel: "Nombre d\u2019Appareils (Max 4)",
      extraOffTag: "-20% par Appareil Extra",
      totalPrice: "Prix Total",
      youSavePrefix: "Vous \xE9conomisez",
      activationTime: "Activation en 3 min",
      activeDevice: "Appareil Actif",
      activeDevices: "Appareils Actifs",
      selectDeviceLabel: "Choisissez Votre Appareil Principal",
      yourNameLabel: "Votre Nom",
      yourWhatsappLabel: "Votre Num\xE9ro WhatsApp",
      orderViaWhatsappPrefix: "Commander",
      whatsappOnlyNote: "Toutes les commandes passent directement par WhatsApp (+44-7418-378240).",
      supportFooter: "Support WhatsApp 24/7",
      paymentFooter: "PayPal \xB7 Virement \xB7 Crypto"
    },
    trialModal: {
      title: "Essai Gratuit IPTV 6 Heures",
      sub: "Acc\xE8s complet \xE0 30 235 cha\xEEnes & sports 4K \xB7 Sans carte",
      instantSetup: "Acc\xE8s Instantan\xE9",
      channelsBadge: "30 235 Cha\xEEnes",
      noCard: "Sans Carte Bancaire",
      step1: "1. Choisissez Votre Appareil",
      step2: "2. Application IPTV Pr\xE9f\xE9r\xE9e",
      step3: "3. O\xF9 envoyer vos identifiants ?",
      whatsappBtn: "Activer sur WhatsApp",
      generateCodeBtn: "G\xE9n\xE9rer un Code d\u2019Essai",
      readyTitle: "Votre Pass d\u2019Essai Est Pr\xEAt",
      refCodeLabel: "Code de R\xE9f\xE9rence",
      copy: "Copier",
      copied: "Copi\xE9",
      sendWhatsappBtn: "Envoyer le Code sur WhatsApp",
      returnSite: "Retour au Site"
    },
    footer: {
      desc: "Royal British IPTV UK offre 30 235 cha\xEEnes en direct dans 232 pays et 15 739 films & s\xE9ries sur Smart TV, Firestick et mobile.",
      liveChatBtn: "Chat en Direct 24/7",
      exploreTitle: "Explorer Royal IPTV",
      linkPlans: "Forfaits (\xA340\u2013\xA3100)",
      linkChannels: "Annuaire 30 235 Cha\xEEnes",
      linkReviews: "Avis Clients & Photos TV",
      linkDevices: "Appareils & Applications",
      linkGuide: "Guide 4K & Anti-Freeze",
      supportTitle: "Assistance",
      linkTrial: "Essai Gratuit 6 Heures",
      linkBlog: "Blog & Guides",
      linkFaq: "Questions Fr\xE9quentes",
      linkContact: "Support Client 24/7",
      trialCardTitle: "Essayez Avant d\u2019Acheter",
      trialCardSub: "Testez nos 30 235 cha\xEEnes et le sport 4K pendant 6 heures sans carte bancaire.",
      trialCardBtn: "D\xE9marrer l\u2019Essai 6h",
      paymentTitle: "Moyens de Paiement Accept\xE9s",
      bankTransfer: "Virement Bancaire UK",
      rights: "Tous droits r\xE9serv\xE9s.",
      encrypted: "Flux Chiffr\xE9s",
      coverage: "Londres & Couverture Mondiale",
      reviewsFeed: "Flux d\u2019Avis"
    },
    contact: {
      kicker: "Service Conciergerie 24/7",
      h1Start: "Support Humain R\xE9el,",
      h1Highlight: "Jour & Soirs de Match",
      sub: "Besoin d\u2019une activation Xtream Codes, d\u2019aide sur Firestick ou Smart TV, ou d\u2019un essai gratuit 6h ? Contactez notre \xE9quipe directement sur WhatsApp.",
      sla1: "R\xE9ponse WhatsApp Moy.",
      sla2: "Chat Tawk.to en Ligne",
      sla3: "Films & S\xE9ries VOD",
      sla4: "\xC9quipe Technique D\xE9di\xE9e",
      waBadge: "Le Plus Rapide \xB7 Activation Imm\xE9diate",
      waTitle: "Support WhatsApp UK",
      waDesc: "\xC9crivez-nous directement pour recevoir vos acc\xE8s d\u2019essai 6h, codes Firestick ou liens de paiement.",
      waBtn: "Ouvrir WhatsApp Maintenant",
      chatBadge: "Agent en Direct",
      chatTitle: "Chat en Direct 24/7",
      chatSub: "Propuls\xE9 par Tawk.to",
      chatDesc: "Lancez notre fen\xEAtre de chat imm\xE9diate pour une aide pas \xE0 pas sur TiviMate, IBO Player ou Smarters.",
      chatBtn: "D\xE9marrer le Chat en Direct",
      emailTitle: "Bureau WhatsApp Officiel UK",
      location: "Londres, Royaume-Uni",
      hours: "Ouvert 24h/24",
      paymentsLabel: "Paiements :",
      formTitle: "Envoyer une Demande Prioritaire",
      formSub: "S\xE9lectionnez votre sujet et votre appareil ci-dessous.",
      privateBadge: "Priv\xE9 & Chiffr\xE9",
      quickTopic: "Sujet Rapide",
      nameLabel: "Votre Nom",
      emailLabel: "Num\xE9ro WhatsApp (Optionnel)",
      deviceLabel: "Appareil de Streaming",
      messageLabel: "Comment pouvons-nous aider ?",
      submitBtn: "Envoyer la Demande"
    },
    freeTrialPage: {
      breadcrumbTrial: "Essai Gratuit IPTV 6h",
      kicker: "Acc\xE8s Complet 6 Heures \xB7 Sans Carte Bancaire",
      h1: "Essai Gratuit IPTV UK \u2014 Testez 30 235 Cha\xEEnes & Sports 4K pendant 6 Heures",
      sub: "Testez nos serveurs anti-freeze directement sur votre Firestick, Smart TV ou Apple TV avant de vous abonner.",
      waBtn: "Activer l\u2019Essai 6h sur WhatsApp",
      channelsBtn: "Explorer 30 235 Cha\xEEnes",
      formTitle: "Demande d\u2019Essai Instantan\xE9 6h",
      formSub: "Choisissez votre appareil et votre application pour recevoir votre acc\xE8s.",
      generateBtn: "G\xE9n\xE9rer Mon Pass d\u2019Essai 6h"
    },
    blog: {
      kicker: "R\xE9daction Royal British IPTV",
      title: "Guides Sports UK, Streaming 4K & IPTV",
      sub: "Guides des grands matchs, tutoriels Firestick & Smart TV et actualit\xE9s TV britanniques.",
      searchPlaceholder: "Rechercher Premier League, F1, Firestick...",
      allCategory: "Tous",
      coverStory: "\xC0 la Une",
      readDispatch: "Lire l\u2019Article",
      latestBriefings: "Derniers Briefings",
      backToBlog: "Retour au Blog",
      minRead: "min de lecture",
      noResults: "Aucun article trouv\xE9",
      showAllBtn: "Afficher Tous les Articles"
    }
  },
  es: {
    nav: {
      reviews: "Rese\xF1as",
      claimFreeTrial: "Prueba Gratis de 6 Horas",
      whatsappTooltip: "Soporte WhatsApp (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "Diciembre \xB7 Navidad y A\xF1o Nuevo:",
      ribbonBody: "\xA1Jo Jo Jo! Disfruta 20% DE DESCUENTO en cada dispositivo extra (hasta 4 pantallas) estas fiestas.",
      badge: "Diciembre \xB7 Navidad y A\xF1o Nuevo",
      eyebrow: "\xA1Jo Jo Jo! Saludos Navide\xF1os de Pap\xE1 Noel",
      headline: "\xA1Feliz Navidad y Pr\xF3spero A\xF1o Nuevo!",
      body: "Desde el trineo de Pap\xE1 Noel sobre Londres hasta tu televisor: te deseamos un diciembre feliz, una Navidad m\xE1gica y un A\xF1o Nuevo incre\xEDble con f\xFAtbol del Boxing Day y 15.739 pel\xEDculas y series en 4K.",
      perk1Label: "Bono Familiar Navide\xF1o",
      perk1Title: "20% Menos en Cada Pantalla Extra",
      perk1Desc: "A\xF1ade hasta 4 dispositivos para toda la casa por WhatsApp.",
      perk2Label: "Regalo de Navidad y A\xF1o Nuevo",
      perk2Title: "Prueba Gratuita 4K de 6 Horas",
      perk2Desc: "30.235 canales en vivo y 15.739 pel\xEDculas y series \u2014 sin tarjeta.",
      ctaPlans: "Ver Planes Multi-Dispositivo",
      ctaTrial: "Prueba Gratis 6h"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 Streaming 4K y Full HD Anti-Congelaci\xF3n",
      h1Part1: "IPTV Reino Unido y",
      h1Highlight: "Planes de Suscripci\xF3n British IPTV",
      heroDesc: "Disfruta 30.235 canales en vivo de Reino Unido y el mundo en 232 pa\xEDses, Premier League y deportes PPV en 4K 60fps, m\xE1s 15.739 pel\xEDculas y series \u2014 pedidos exclusivos por WhatsApp con 20% OFF en pantallas extra.",
      ctaPrimary: "Obtener Tu Suscripci\xF3n IPTV",
      ctaTrial: "Iniciar Prueba Gratis 6h",
      statLiveChannels: "Canales TV en Vivo",
      statCountries: "Pa\xEDses Cubiertos",
      statMoviesSeries: "Pel\xEDculas y Series",
      whyKicker: "Dise\xF1ado para M\xE1xima Estabilidad",
      whyTitle: "\xBFPor Qu\xE9 Elegir Royal British IPTV UK?",
      whySub: "Servidores dedicados en Reino Unido y Europa para cambio de canal instant\xE1neo, deportes en 4K real y estabilidad total en d\xEDas de partido.",
      whyCards: [
        {
          title: "Streaming Anti-Freeze",
          desc: "Servidores balanceados UK y UE para disfrutar Premier League, Champions League y PPV sin cortes."
        },
        {
          title: "Full HD y 4K UHD Real",
          desc: "Entretenimiento brit\xE1nico, Sky Sports, TNT Sports y cine en 1080p Full HD y 4K a 60fps."
        },
        {
          title: "Cobertura UK y Global",
          desc: "Acceso completo en Reino Unido, Europa, Am\xE9rica y expatriados viendo TV brit\xE1nica en cualquier pa\xEDs."
        },
        {
          title: "Soporte WhatsApp 24/7",
          desc: "Activaci\xF3n r\xE1pida y asistencia real por WhatsApp (+44-7418-378240) cuando lo necesites."
        }
      ],
      banner1Title: "Comprueba la Calidad Antes de Suscribirte",
      banner1Sub: "Prueba la estabilidad, la gu\xEDa EPG de 7 d\xEDas y el bitrate deportivo 4K en tu propio televisor con nuestro pase gratuito de 6 horas.",
      banner1BtnPlans: "Ver Planes Royal",
      banner1BtnChannels: "Explorar Canales",
      suiteKicker: "Entretenimiento Completo",
      suiteTitle: "Todos los Deportes, Pel\xEDculas y Canales en Un Solo Lugar",
      suiteCards: [
        {
          title: "Todos los Deportes en Vivo",
          desc: "Premier League, Champions, F1, UFC, Boxeo PPV, Rugby, Cricket y Golf en 60fps."
        },
        {
          title: "15.739 Pel\xEDculas y Series VOD",
          desc: "Enorme biblioteca bajo demanda junto con 1.743 canales dedicados de cine."
        },
        {
          title: "Gu\xEDa EPG 7 D\xEDas y Catch-Up",
          desc: "Gu\xEDa electr\xF3nica completa para no perderte ning\xFAn partido ni estreno."
        },
        {
          title: "99,9% Uptime Anti-Freeze",
          desc: "Infraestructura europea preparada para picos de audiencia deportiva."
        },
        {
          title: "Hasta 4 Dispositivos \xB7 20% OFF",
          desc: "Ve en Smart TV, Firestick y m\xF3vil con 20% de descuento autom\xE1tico por cada pantalla adicional."
        },
        {
          title: "Conexiones Cifradas y Privadas",
          desc: "Accesos Xtream Codes y M3U r\xE1pidos y compatibles con cualquier VPN."
        }
      ],
      pricingKicker: "Precios Transparentes \xB7 Pedidos por WhatsApp",
      pricingTitleStart: "Elige Tu",
      pricingTitleHighlight: "Plan Royal",
      pricingSub: "Sin contratos ni antenas. Activaci\xF3n inmediata por WhatsApp con 30.235 canales en 232 pa\xEDses y 15.739 pel\xEDculas y series.",
      bundleKicker: "Paquete Multi-Dispositivo \xB7 M\xE1x. 4 Pantallas",
      bundleTitle: "Selecciona el N\xFAmero de Dispositivos",
      bundleDiscountBadge: "(20% OFF en Cada Dispositivo Extra)",
      bundleHintSingle: "A\xF1ade un 2\xBA, 3\xBA o 4\xBA dispositivo para desbloquear un 20% de descuento autom\xE1tico en cada uno.",
      bundleHintMultiPrefix: "20% OFF aplicado autom\xE1ticamente a tus",
      bundleHintMultiSuffixSingle: "dispositivo extra!",
      bundleHintMultiSuffixPlural: "dispositivos extra!",
      deviceSingular: "Dispositivo",
      devicePlural: "Dispositivos",
      devShortSingular: "Disp.",
      devShortPlural: "Disp.",
      savePrefix: "Ahorra",
      offExtraTag: "20% OFF Extra",
      moEq: "/mes eq.",
      activeDeviceSingle: "1 Dispositivo Activo \xB7 Hasta 4 (20% OFF extra)",
      activeDevicesMulti: "Dispositivos Simult\xE1neos \xB7 Extra 20% OFF",
      orderOnWhatsapp: "por WhatsApp",
      planDurations: {
        "6-months": {
          duration: "6 Meses",
          subtitle: "Ideal para disfrutar media temporada deportiva en 4K",
          periodLabel: "cada 6 meses"
        },
        "12-months": {
          duration: "12 Meses",
          subtitle: "Nuestra suscripci\xF3n IPTV m\xE1s popular para todo el a\xF1o",
          badge: "Mejor Valor",
          periodLabel: "cada 12 meses"
        },
        "24-months": {
          duration: "24 Meses",
          subtitle: "El precio mensual m\xE1s bajo garantizado durante dos a\xF1os",
          badge: "Menor Precio Mensual",
          periodLabel: "cada 24 meses"
        }
      },
      trialStripTitle: "\xBFA\xFAn con dudas? Prueba Royal British IPTV Gratis 6 Horas",
      trialStripSub: "Sin tarjeta de cr\xE9dito. Comprueba el 4K en directo en tu Firestick o Smart TV.",
      trialStripBtn: "Solicitar Prueba 6h",
      categoriesKicker: "30.235 Canales en Vivo \xB7 232 Pa\xEDses",
      categoriesTitle: "Categor\xEDas de Televisi\xF3n Para Todo Hogar",
      categoriesSub: "Desde BBC, ITV, Sky Sports y Sky Cinema hasta paquetes europeos, espa\xF1oles, americanos e internacionales con EPG de 7 d\xEDas.",
      categoriesBtnExplore: "Explorar Todos los Canales",
      categoriesBtnDevices: "Dispositivos Compatibles",
      channelsWord: "Canales",
      moviesSeriesWord: "Pel\xEDculas y Series",
      categoryNames: [
        "Emisiones UK en Vivo",
        "Deportes UK y Mundo 4K",
        "Noticias y Econom\xEDa",
        "Entretenimiento y Prime",
        "M\xFAsica y Conciertos",
        "Pel\xEDculas y Cine",
        "Documentales y Naturaleza",
        "Cultura y Estilo de Vida",
        "Infantil y Familia",
        "Pel\xEDculas y Series VOD"
      ],
      stepsKicker: "Instalaci\xF3n en 3 Minutos",
      stepsTitle: "C\xF3mo Funciona Royal British IPTV",
      stepsSub: "Sin t\xE9cnicos ni cables. Empieza a ver TV 4K en tres pasos sencillos.",
      steps: [
        {
          title: "Elige Tu Plan",
          desc: "Selecciona 6, 12 o 24 meses, o solicita primero nuestra prueba gratis de 6 horas."
        },
        {
          title: "Pide Solo por WhatsApp",
          desc: "Confirma tu plan y pantallas (hasta 4 con 20% OFF extra) en WhatsApp (+44-7418-378240)."
        },
        {
          title: "Inicia Sesi\xF3n y Disfruta",
          desc: "Introduce tus datos Xtream Codes o M3U en IPTV Smarters, TiviMate o IBO Player."
        }
      ],
      chatWhatsappNow: "Chatear en WhatsApp",
      banner2Title: "\xBFListo para Mejorar la TV de Tu Sal\xF3n?",
      banner2Sub: "\xDAnete a hogares que disfrutan 30.235 canales, Premier League 4K, F1 y 15.739 pel\xEDculas y series.",
      banner2BtnFrom: "Suscribirse \u2014 Desde",
      banner2BtnGuide: "Ver Gu\xEDa de Instalaci\xF3n",
      faqKicker: "Preguntas Frecuentes",
      faqTitle: "Todo Lo Que Necesitas Saber",
      faqs: [
        {
          id: "faq-1",
          question: "\xBFQu\xE9 es Royal British IPTV UK y c\xF3mo funciona?",
          answer: "Royal British IPTV UK ofrece 30.235 canales en vivo de 232 pa\xEDses y 15.739 pel\xEDculas y series en Full HD y 4K por Internet."
        },
        {
          id: "faq-2",
          question: "\xBFCu\xE1nto cuestan los planes?",
          answer: "6 Meses (\xA340), 12 Meses (\xA360) y 24 Meses (\xA3100). A\xF1ade hasta 4 dispositivos con 20% de descuento en cada dispositivo adicional por WhatsApp."
        },
        {
          id: "faq-3",
          question: "\xBFPuedo solicitar una prueba gratuita?",
          answer: "S\xED, ofrecemos un pase gratuito de 6 horas sin tarjeta para probar todos los canales en tu televisor."
        },
        {
          id: "faq-4",
          question: "\xBFQu\xE9 dispositivos son compatibles?",
          answer: "Firestick 4K, Samsung Smart TV, LG webOS, Android TV, Apple TV, iOS, Android, PC, Mac y MAG/Formuler."
        },
        {
          id: "faq-5",
          question: "\xBFCu\xE1ntos dispositivos puedo incluir?",
          answer: "Entre 1 y 4 pantallas simult\xE1neas, con un 20% OFF autom\xE1tico en cada pantalla extra."
        },
        {
          id: "faq-6",
          question: "\xBFCu\xE1nto tarda la activaci\xF3n por WhatsApp?",
          answer: "Entre 2 y 3 minutos con nuestro equipo 24/7 en WhatsApp (+44-7418-378240)."
        }
      ]
    },
    reviews: {
      kicker: "Instalaciones Reales Verificadas",
      titleStart: "Rese\xF1as de Clientes y",
      titleHighlight: "Fotos Reales de TV",
      sub: "Mira Royal British IPTV funcionando en salones reales. Cada rese\xF1a incluye foto de TV, nombre y ciudad, verificadas antes de publicarse.",
      avgRating: "Nota Media",
      approvedReviews: "Rese\xF1as Aprobadas",
      placeReviewBtn: "Dejar Rese\xF1a",
      viewTvPhoto: "Ver Foto TV",
      verified: "Verificado",
      retryBtn: "Reintentar",
      emptyTitle: "\xA1S\xE9 el primero en compartir tu TV!",
      emptySub: "Sube una foto de tu pantalla con tu nombre y ciudad.",
      emptyBtn: "Enviar Primera Rese\xF1a",
      bottomTitle: "\xBFYa ves Royal British IPTV en tu televisor?",
      bottomSub: "Toma una foto de tu pantalla, a\xF1ade tu nombre y ciudad en 30 segundos.",
      bottomBtn: "Enviar Tu Rese\xF1a TV",
      modalTitle: "Enviar Rese\xF1a de Cliente",
      modalSub: "Comparte la foto de tu TV, tu nombre y ciudad",
      labelName: "Tu Nombre",
      labelCity: "Tu Ciudad",
      labelRating: "Tu Valoraci\xF3n",
      labelDevice: "TV / Dispositivo Usado",
      optionalTag: "(Opcional)",
      labelPhoto: "Foto de Tu TV con Royal British IPTV",
      labelComment: "Tu Comentario",
      submitBtn: "Enviar para Aprobaci\xF3n",
      submittedTitle: "Rese\xF1a Enviada para Aprobaci\xF3n",
      pendingBadge: "Estado: Pendiente de aprobaci\xF3n del administrador",
      backToSite: "Volver al Sitio",
      submitAnother: "Enviar Otra Rese\xF1a"
    },
    checkout: {
      kicker: "Pedido Directo por WhatsApp",
      devicesLabel: "N\xFAmero de Dispositivos (M\xE1x. 4)",
      extraOffTag: "20% OFF Cada Pantalla Extra",
      totalPrice: "Precio Total",
      youSavePrefix: "Ahorras",
      activationTime: "Activaci\xF3n en 3 min",
      activeDevice: "Dispositivo Activo",
      activeDevices: "Dispositivos Activos",
      selectDeviceLabel: "Selecciona Tu Dispositivo Principal",
      yourNameLabel: "Tu Nombre",
      yourWhatsappLabel: "Tu N\xFAmero de WhatsApp",
      orderViaWhatsappPrefix: "Pedir",
      whatsappOnlyNote: "Todos los pedidos se tramitan por WhatsApp (+44-7418-378240).",
      supportFooter: "Soporte WhatsApp 24/7",
      paymentFooter: "PayPal \xB7 Transferencia \xB7 Cripto"
    },
    trialModal: {
      title: "Prueba Gratis IPTV 6 Horas",
      sub: "Acceso total a 30.235 canales y deportes 4K \xB7 Sin tarjeta",
      instantSetup: "Configuraci\xF3n Instant\xE1nea",
      channelsBadge: "30.235 Canales",
      noCard: "Sin Tarjeta",
      step1: "1. Elige Tu Dispositivo",
      step2: "2. App IPTV Preferida",
      step3: "3. \xBFD\xF3nde enviamos tus datos?",
      whatsappBtn: "Activar al Instante por WhatsApp",
      generateCodeBtn: "Generar C\xF3digo de Prueba",
      readyTitle: "Tu Pase de Prueba Est\xE1 Listo",
      refCodeLabel: "C\xF3digo de Referencia",
      copy: "Copiar",
      copied: "Copiado",
      sendWhatsappBtn: "Enviar C\xF3digo por WhatsApp",
      returnSite: "Volver al Sitio"
    },
    footer: {
      desc: "Royal British IPTV UK ofrece 30.235 canales en vivo en 232 pa\xEDses y 15.739 pel\xEDculas y series en 4K para Smart TV, Firestick y m\xF3vil.",
      liveChatBtn: "Chat en Vivo 24/7",
      exploreTitle: "Explorar Royal IPTV",
      linkPlans: "Planes (\xA340\u2013\xA3100)",
      linkChannels: "Directorio de 30.235 Canales",
      linkReviews: "Rese\xF1as y Fotos TV",
      linkDevices: "Dispositivos y Apps",
      linkGuide: "Gu\xEDa 4K Anti-Freeze",
      supportTitle: "Soporte",
      linkTrial: "Prueba Gratis 6 Horas",
      linkBlog: "Blog y Gu\xEDas",
      linkFaq: "Preguntas Frecuentes",
      linkContact: "Soporte 24/7",
      trialCardTitle: "Prueba Gratis Antes de Comprar",
      trialCardSub: "Prueba 30.235 canales y Premier League en 4K durante 6 horas sin tarjeta.",
      trialCardBtn: "Iniciar Prueba Gratis 6h",
      paymentTitle: "M\xE9todos de Pago Aceptados",
      bankTransfer: "Transferencia Bancaria UK",
      rights: "Todos los derechos reservados.",
      encrypted: "Streams Cifrados",
      coverage: "Londres y Cobertura Mundial",
      reviewsFeed: "Feed de Rese\xF1as"
    },
    contact: {
      kicker: "Atenci\xF3n Personalizada 24/7",
      h1Start: "Soporte Humano Real,",
      h1Highlight: "D\xEDa y Noche de Partido",
      sub: "\xBFNecesitas activaci\xF3n Xtream Codes, ayuda en Firestick o Smart TV, o una prueba gratuita de 6 horas? Cont\xE1ctanos directamente por WhatsApp.",
      sla1: "Respuesta WhatsApp",
      sla2: "Chat Tawk.to Activo",
      sla3: "Pel\xEDculas y Series VOD",
      sla4: "Equipo T\xE9cnico Dedicado",
      waBadge: "M\xE1s R\xE1pido \xB7 Activaci\xF3n Inmediata",
      waTitle: "Soporte WhatsApp UK",
      waDesc: "Escr\xEDbenos para c\xF3digos de prueba de 6h, configuraci\xF3n Firestick o enlaces de pago.",
      waBtn: "Abrir Soporte WhatsApp",
      chatBadge: "Agente en L\xEDnea",
      chatTitle: "Chat en Vivo 24/7",
      chatSub: "Con tecnolog\xEDa Tawk.to",
      chatDesc: "Inicia el chat directamente en tu navegador para soporte paso a paso.",
      chatBtn: "Iniciar Chat Ahora",
      emailTitle: "Soporte Oficial WhatsApp UK",
      location: "Londres, Reino Unido",
      hours: "Abierto 24 Horas",
      paymentsLabel: "Pagos:",
      formTitle: "Enviar Consulta Prioritaria",
      formSub: "Elige tu tema y dispositivo para recibir ayuda personalizada.",
      privateBadge: "Privado y Cifrado",
      quickTopic: "Tema R\xE1pido",
      nameLabel: "Tu Nombre",
      emailLabel: "N\xFAmero de WhatsApp (Opcional)",
      deviceLabel: "Dispositivo de Streaming",
      messageLabel: "\xBFC\xF3mo podemos ayudarte?",
      submitBtn: "Enviar Consulta Prioritaria"
    },
    freeTrialPage: {
      breadcrumbTrial: "Prueba Gratis IPTV 6h",
      kicker: "Acceso Completo 6 Horas \xB7 Sin Tarjeta de Cr\xE9dito",
      h1: "Prueba Gratis IPTV UK \u2014 Prueba 30.235 Canales y Deportes 4K durante 6 Horas",
      sub: "Prueba nuestros servidores anti-freeze en tu Firestick, Smart TV o Apple TV antes de pagar.",
      waBtn: "Iniciar Prueba 6h en WhatsApp",
      channelsBtn: "Explorar 30.235 Canales",
      formTitle: "Solicitud de Prueba Instant\xE1nea 6h",
      formSub: "Elige tu dispositivo y app para activar tu prueba gratuita.",
      generateBtn: "Generar Pase de Prueba 6h"
    },
    blog: {
      kicker: "Editorial Royal British IPTV",
      title: "Gu\xEDas de Deportes UK, Streaming 4K e IPTV",
      sub: "Gu\xEDas de partidos, tutoriales para Firestick y Smart TV y tendencias de TV.",
      searchPlaceholder: "Buscar Premier League, F1, Firestick...",
      allCategory: "Todos",
      coverStory: "Destacado",
      readDispatch: "Leer Art\xEDculo",
      latestBriefings: "\xDAltimos Informes",
      backToBlog: "Volver al Blog",
      minRead: "min de lectura",
      noResults: "No se encontraron art\xEDculos",
      showAllBtn: "Ver Todos los Art\xEDculos"
    }
  },
  de: {
    nav: {
      reviews: "Bewertungen",
      claimFreeTrial: "Kostenloser 6h UK-Test",
      whatsappTooltip: "WhatsApp Support (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "Dezember \xB7 Weihnachten & Neujahr:",
      ribbonBody: "Ho Ho Ho! 20% RABATT auf jedes zus\xE4tzliche Ger\xE4t (bis zu 4 Bildschirme) in der Weihnachtszeit.",
      badge: "Dezember \xB7 Weihnachten & Neujahr",
      eyebrow: "Ho Ho Ho! Festtagsgr\xFC\xDFe vom Weihnachtsmann",
      headline: "Frohe Weihnachten & Ein Gutes Neues Jahr!",
      body: "Vom Schlitten \xFCber dem verschneiten London direkt in Ihr Wohnzimmer \u2014 wir w\xFCnschen Ihnen einen wundervollen Dezember, magische Weihnachten und ein gro\xDFartiges neues Jahr mit Boxing-Day-Fu\xDFball und 15.739 Filmen & Serien in 4K.",
      perk1Label: "Festtags-Familienbonus",
      perk1Title: "20% Rabatt auf Jedes Extra-Ger\xE4t",
      perk1Desc: "F\xFCgen Sie bis zu 4 Bildschirme per WhatsApp hinzu.",
      perk2Label: "Weihnachts- & Neujahrsgeschenk",
      perk2Title: "Kostenloser 6-Stunden 4K-Testpass",
      perk2Desc: "30.235 Live-Sender & 15.739 Filme & Serien \u2014 ohne Karte.",
      ctaPlans: "Festtags-Tarife Ansehen",
      ctaTrial: "6h Gratis-Test"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 Anti-Freeze 4K & Full-HD Streaming",
      h1Part1: "United Kingdom IPTV &",
      h1Highlight: "Britische IPTV-Abos in 4K",
      heroDesc: "Streamen Sie 30.235 britische & weltweite Live-Sender aus 232 L\xE4ndern, Premier League & PPV-Sport in 4K 60fps sowie 15.739 Filme & Serien \u2014 Bestellung direkt \xFCber WhatsApp mit 20% Rabatt auf Zusatzger\xE4te.",
      ctaPrimary: "IPTV-Abo Ausw\xE4hlen",
      ctaTrial: "6h Gratis-Test Starten",
      statLiveChannels: "Live-TV-Sender",
      statCountries: "Abgedeckte L\xE4nder",
      statMoviesSeries: "Filme & Serien",
      whyKicker: "Entwickelt f\xFCr H\xF6chste Stabilit\xE4t",
      whyTitle: "Warum Royal British IPTV UK?",
      whySub: "Dedizierte UK- & EU-Serverknoten f\xFCr sofortiges Umschalten, gestochen scharfen 4K-Sport und verl\xE4ssliche Spieltags-Stabilit\xE4t.",
      whyCards: [
        {
          title: "Anti-Freeze Streaming",
          desc: "UK- & EU-Lastverteilung sorgt f\xFCr ruckelfreie Premier-League-, Champions-League- und PPV-Abende."
        },
        {
          title: "Full HD & Echtes 4K UHD",
          desc: "Genie\xDFen Sie britische Unterhaltung, Sky Sports, TNT Sports und Kino in 1080p Full HD und 4K 60fps."
        },
        {
          title: "UK & Weltweit Verf\xFCgbar",
          desc: "Voller Empfang in Gro\xDFbritannien, Europa und weltweit ohne Satellitensch\xFCssel."
        },
        {
          title: "24/7 WhatsApp Support",
          desc: "Schnelle Aktivierung und pers\xF6nliche Hilfe per WhatsApp (+44-7418-378240) rund um die Uhr."
        }
      ],
      banner1Title: "Erst Testen, Dann \xDCberzeugt Abonnieren",
      banner1Sub: "Pr\xFCfen Sie Stream-Stabilit\xE4t, 7-Tage-EPG und 4K-Sportqualit\xE4t direkt auf Ihrem TV mit unserem kostenlosen 6-Stunden-Test.",
      banner1BtnPlans: "Tarife Ansehen",
      banner1BtnChannels: "Sender Durchsuchen",
      suiteKicker: "Komplettes Entertainment-Paket",
      suiteTitle: "Alle Live-Sportarten, Filme & TV-Sender an Einem Ort",
      suiteCards: [
        {
          title: "Alle Live-Sportarten",
          desc: "Premier League, Champions League, F1, UFC, Boxen PPV, Rugby, Cricket & Golf in 60fps."
        },
        {
          title: "15.739 Filme & Serien VOD",
          desc: "Riesige On-Demand-Bibliothek plus 1.743 dedizierte Film- und Kinosender."
        },
        {
          title: "7-Tage-EPG & Catch-Up",
          desc: "Vollst\xE4ndiger Programmf\xFChrer, damit Sie keinen Anpfiff verpassen."
        },
        {
          title: "99,9% Anti-Freeze Uptime",
          desc: "Hochleistungs-Cluster f\xFCr maximale Stabilit\xE4t an Spitzenspieltagen."
        },
        {
          title: "Bis zu 4 Ger\xE4te \xB7 20% Rabatt",
          desc: "Auf Smart TV, Firestick & Handy \u2014 automatisch 20% Rabatt auf jedes zus\xE4tzliche Ger\xE4t."
        },
        {
          title: "Verschl\xFCsselte Streams",
          desc: "Schnelle, sichere Xtream Codes & M3U-Zug\xE4nge, voll VPN-kompatibel."
        }
      ],
      pricingKicker: "Transparente Preise \xB7 WhatsApp Bestellung",
      pricingTitleStart: "W\xE4hlen Sie Ihren",
      pricingTitleHighlight: "Royal-Tarif",
      pricingSub: "Keine Vertr\xE4ge, keine versteckten Geb\xFChren. Sofortige WhatsApp-Aktivierung mit 30.235 Live-Sendern aus 232 L\xE4ndern und 15.739 Filmen & Serien.",
      bundleKicker: "Multi-Ger\xE4te-Paket \xB7 Max. 4 Ger\xE4te",
      bundleTitle: "Anzahl der Ger\xE4te W\xE4hlen",
      bundleDiscountBadge: "(20% RABATT je Zusatzger\xE4t)",
      bundleHintSingle: "F\xFCgen Sie ein 2., 3. oder 4. Ger\xE4t hinzu und erhalten Sie automatisch 20% Rabatt auf jedes Zusatzger\xE4t.",
      bundleHintMultiPrefix: "20% RABATT automatisch angewendet auf",
      bundleHintMultiSuffixSingle: "Zusatzger\xE4t!",
      bundleHintMultiSuffixPlural: "Zusatzger\xE4te!",
      deviceSingular: "Ger\xE4t",
      devicePlural: "Ger\xE4te",
      devShortSingular: "Ger.",
      devShortPlural: "Ger.",
      savePrefix: "Sparen Sie",
      offExtraTag: "20% Extra-Rabatt",
      moEq: "/Monat \xE4q.",
      activeDeviceSingle: "1 Aktives Ger\xE4t \xB7 Bis zu 4 (20% Extra-Rabatt)",
      activeDevicesMulti: "Simultane Ger\xE4te \xB7 Extra mit 20% Rabatt",
      orderOnWhatsapp: "per WhatsApp",
      planDurations: {
        "6-months": {
          duration: "6 Monate",
          subtitle: "Ideal f\xFCr eine halbe Fu\xDFball- & Sportsaison in 4K",
          periodLabel: "alle 6 Monate"
        },
        "12-months": {
          duration: "12 Monate",
          subtitle: "Unser beliebtestes IPTV-Abonnement f\xFCr das ganze Jahr",
          badge: "Bestes Angebot",
          periodLabel: "alle 12 Monate"
        },
        "24-months": {
          duration: "24 Monate",
          subtitle: "Niedrigster Monatspreis f\xFCr volle zwei Jahre gesichert",
          badge: "Tiefster Monatspreis",
          periodLabel: "alle 24 Monate"
        }
      },
      trialStripTitle: "Noch unsicher? Royal British IPTV 6 Stunden kostenlos testen",
      trialStripSub: "Keine Kreditkarte erforderlich. Testen Sie 4K-Sport & VOD direkt auf Ihrem Ger\xE4t.",
      trialStripBtn: "6h Test Anfordern",
      categoriesKicker: "30.235 Live-Sender \xB7 232 L\xE4nder",
      categoriesTitle: "TV-Kategorien f\xFCr Jeden Geschmack",
      categoriesSub: "Von BBC, ITV, Sky Sports & Sky Cinema bis hin zu deutschen, europ\xE4ischen und internationalen Paketen mit 7-Tage-EPG.",
      categoriesBtnExplore: "Alle Sender Entdecken",
      categoriesBtnDevices: "Unterst\xFCtzte Ger\xE4te",
      channelsWord: "Sender",
      moviesSeriesWord: "Filme & Serien",
      categoryNames: [
        "UK Live-Sender",
        "UK & Welt-Sport 4K",
        "Nachrichten & Wirtschaft",
        "Unterhaltung & Prime",
        "Musik & Konzerte",
        "Filme & Kino",
        "Dokus & Natur",
        "Kultur & Lifestyle",
        "Kinder & Familie",
        "Filme & Serien VOD"
      ],
      stepsKicker: "Schnelle 3-Minuten-Einrichtung",
      stepsTitle: "So Funktioniert Royal British IPTV",
      stepsSub: "Kein Techniker n\xF6tig \u2014 in drei einfachen Schritten zu Live-4K-TV.",
      steps: [
        {
          title: "Tarif W\xE4hlen",
          desc: "W\xE4hlen Sie 6, 12 oder 24 Monate oder starten Sie mit dem 6h Gratis-Test."
        },
        {
          title: "Nur per WhatsApp Bestellen",
          desc: "Best\xE4tigen Sie Tarif & Ger\xE4teanzahl (bis 4 mit 20% Extra-Rabatt) per WhatsApp (+44-7418-378240)."
        },
        {
          title: "Anmelden & Streamen",
          desc: "Xtream Codes oder M3U in IPTV Smarters, TiviMate oder IBO Player eingeben und 4K genie\xDFen."
        }
      ],
      chatWhatsappNow: "Jetzt auf WhatsApp Chatten",
      banner2Title: "Bereit f\xFCr ein Neues TV-Erlebnis?",
      banner2Sub: "Streamen Sie 30.235 Live-Sender, Premier League 4K, F1 und 15.739 Filme & Serien.",
      banner2BtnFrom: "Jetzt Abonnieren \u2014 Ab",
      banner2BtnGuide: "Einrichtungsguide Lesen",
      faqKicker: "H\xE4ufig Gestellte Fragen",
      faqTitle: "Alles Wichtige auf Einen Blick",
      faqs: [
        {
          id: "faq-1",
          question: "Was ist Royal British IPTV UK und wie funktioniert es?",
          answer: "Royal British IPTV UK bietet 30.235 Live-TV-Sender aus 232 L\xE4ndern sowie 15.739 Filme & Serien in Full HD und 4K direkt \xFCber Ihre Internetverbindung."
        },
        {
          id: "faq-2",
          question: "Was kosten die Abonnements?",
          answer: "6 Monate (\xA340), 12 Monate (\xA360) oder 24 Monate (\xA3100). Bis zu 4 Ger\xE4te m\xF6glich mit 20% Rabatt auf jedes Zusatzger\xE4t per WhatsApp."
        },
        {
          id: "faq-3",
          question: "Gibt es einen kostenlosen Test?",
          answer: "Ja! Testen Sie 6 Stunden kostenlos ohne Kreditkarte direkt auf Ihrem Smart TV oder Firestick."
        },
        {
          id: "faq-4",
          question: "Welche Ger\xE4te werden unterst\xFCtzt?",
          answer: "Firestick 4K, Samsung/LG Smart TV, Android TV, Apple TV, iOS, Android, PC, Mac sowie MAG/Formuler."
        },
        {
          id: "faq-5",
          question: "Wie viele Ger\xE4te kann ich hinzuf\xFCgen?",
          answer: "Bis zu 4 gleichzeitige Ger\xE4te mit automatisch 20% Rabatt auf jedes Zusatzger\xE4t."
        },
        {
          id: "faq-6",
          question: "Wie schnell erfolgt die Freischaltung?",
          answer: "In 2\u20133 Minuten \xFCber unseren 24/7 WhatsApp-Support (+44-7418-378240)."
        }
      ]
    },
    reviews: {
      kicker: "Verifizierte TV-Setups",
      titleStart: "Kundenbewertungen &",
      titleHighlight: "Echte TV-Fotos",
      sub: "Sehen Sie Royal British IPTV live in Wohnzimmern. Jede Bewertung enth\xE4lt TV-Foto, Name und Stadt und wird vorab gepr\xFCft.",
      avgRating: "\xD8 Bewertung",
      approvedReviews: "Gepr\xFCfte Bewertungen",
      placeReviewBtn: "Bewertung Abgeben",
      viewTvPhoto: "TV-Foto Ansehen",
      verified: "Verifiziert",
      retryBtn: "Erneut Laden",
      emptyTitle: "Teilen Sie als Erster Ihr TV-Setup!",
      emptySub: "Laden Sie ein Foto Ihres Bildschirms mit Name und Stadt hoch.",
      emptyBtn: "Erste Bewertung Schreiben",
      bottomTitle: "Schauen Sie bereits Royal British IPTV?",
      bottomSub: "Foto vom TV machen, Name & Stadt angeben und in 30 Sekunden absenden.",
      bottomBtn: "TV-Bewertung Absenden",
      modalTitle: "Kundenbewertung Abgeben",
      modalSub: "Teilen Sie Ihr TV-Foto, Ihren Namen und Ihre Stadt",
      labelName: "Ihr Name",
      labelCity: "Ihre Stadt",
      labelRating: "Ihre Bewertung",
      labelDevice: "TV / Ger\xE4t",
      optionalTag: "(Optional)",
      labelPhoto: "Foto Ihres Fernsehers mit Royal British IPTV",
      labelComment: "Ihre Bewertung",
      submitBtn: "Zur Freigabe Senden",
      submittedTitle: "Bewertung Eingereicht",
      pendingBadge: "Status: Wartet auf Admin-Freigabe",
      backToSite: "Zur\xFCck zur Website",
      submitAnother: "Weitere Bewertung Senden"
    },
    checkout: {
      kicker: "WhatsApp Direktbestellung",
      devicesLabel: "Anzahl Ger\xE4te (Max. 4)",
      extraOffTag: "20% Rabatt je Zusatzger\xE4t",
      totalPrice: "Gesamtpreis",
      youSavePrefix: "Sie sparen",
      activationTime: "Aktivierung in 3 Min.",
      activeDevice: "Aktives Ger\xE4t",
      activeDevices: "Aktive Ger\xE4te",
      selectDeviceLabel: "Hauptger\xE4t Ausw\xE4hlen",
      yourNameLabel: "Ihr Name",
      yourWhatsappLabel: "Ihre WhatsApp-Nummer",
      orderViaWhatsappPrefix: "Bestellen",
      whatsappOnlyNote: "Alle Bestellungen laufen direkt \xFCber WhatsApp (+44-7418-378240).",
      supportFooter: "24/7 WhatsApp Support",
      paymentFooter: "PayPal \xB7 \xDCberweisung \xB7 Krypto"
    },
    trialModal: {
      title: "Kostenloser 6-Stunden IPTV-Test",
      sub: "Voller Zugriff auf 30.235 Sender & 4K-Sport \xB7 Ohne Karte",
      instantSetup: "Sofort-Start",
      channelsBadge: "30.235 Sender",
      noCard: "Ohne Kreditkarte",
      step1: "1. Ger\xE4t Ausw\xE4hlen",
      step2: "2. Bevorzugte IPTV-App",
      step3: "3. Wohin sollen wir Ihre Daten senden?",
      whatsappBtn: "Sofort \xFCber WhatsApp Aktivieren",
      generateCodeBtn: "Test-Referenzcode Erstellen",
      readyTitle: "Ihr Testpass Ist Bereit",
      refCodeLabel: "Test-Referenzcode",
      copy: "Kopieren",
      copied: "Kopiert",
      sendWhatsappBtn: "Code per WhatsApp Senden",
      returnSite: "Zur\xFCck zur Website"
    },
    footer: {
      desc: "Royal British IPTV UK bietet 30.235 Live-Sender aus 232 L\xE4ndern und 15.739 Filme & Serien in 4K f\xFCr Smart TV, Firestick und Mobilger\xE4te.",
      liveChatBtn: "24/7 Live-Chat",
      exploreTitle: "Royal IPTV Entdecken",
      linkPlans: "Tarife (\xA340\u2013\xA3100)",
      linkChannels: "30.235 Live-Sender Verzeichnis",
      linkReviews: "Kundenbewertungen & Fotos",
      linkDevices: "Ger\xE4te & Apps",
      linkGuide: "4K- & Anti-Freeze-Guide",
      supportTitle: "Support",
      linkTrial: "6-Stunden Gratis-Test",
      linkBlog: "Blog & Anleitungen",
      linkFaq: "H\xE4ufige Fragen",
      linkContact: "24/7 Support-Desk",
      trialCardTitle: "Erst Kostenlos Testen",
      trialCardSub: "Testen Sie 30.235 Sender und 4K-Sport 6 Stunden lang ohne Karte.",
      trialCardBtn: "6h Gratis-Test Starten",
      paymentTitle: "Akzeptierte Zahlungsarten",
      bankTransfer: "UK-Bank\xFCberweisung",
      rights: "Alle Rechte vorbehalten.",
      encrypted: "Verschl\xFCsselte Streams",
      coverage: "London & Weltweiter Empfang",
      reviewsFeed: "Bewertungs-Feed"
    },
    contact: {
      kicker: "24/7 Pers\xF6nlicher Support",
      h1Start: "Echter Menschlicher Support,",
      h1Highlight: "Tag & Spieltags-Nacht",
      sub: "Brauchen Sie sofortige Xtream-Codes, Hilfe bei Firestick/Smart TV oder einen 6h-Test? Kontaktieren Sie uns direkt per WhatsApp.",
      sla1: "\xD8 WhatsApp Antwort",
      sla2: "Tawk.to Live-Chat Online",
      sla3: "Filme & Serien VOD",
      sla4: "Dediziertes Technikteam",
      waBadge: "Am Schnellsten \xB7 Sofortige Aktivierung",
      waTitle: "WhatsApp UK Support",
      waDesc: "Schreiben Sie uns direkt f\xFCr 6h-Testzug\xE4nge, Firestick-Codes oder Zahlungslinks.",
      waBtn: "WhatsApp Support \xD6ffnen",
      chatBadge: "Live-Mitarbeiter",
      chatTitle: "24/7 Live-Website-Chat",
      chatSub: "Betrieben mit Tawk.to",
      chatDesc: "Starten Sie den Live-Chat im Browser f\xFCr Schritt-f\xFCr-Schritt-Hilfe.",
      chatBtn: "Live-Chat Jetzt Starten",
      emailTitle: "Offizieller UK WhatsApp-Desk",
      location: "London, Vereinigtes K\xF6nigreich",
      hours: "T\xE4glich 24 Stunden Ge\xF6ffnet",
      paymentsLabel: "Zahlung:",
      formTitle: "Priorit\xE4tsanfrage Senden",
      formSub: "W\xE4hlen Sie Ihr Thema und Ger\xE4t f\xFCr schnelle Hilfe.",
      privateBadge: "Privat & Verschl\xFCsselt",
      quickTopic: "Schnellthema",
      nameLabel: "Ihr Name",
      emailLabel: "WhatsApp-Nummer (Optional)",
      deviceLabel: "Streaming-Ger\xE4t",
      messageLabel: "Wie k\xF6nnen wir helfen?",
      submitBtn: "Anfrage Absenden"
    },
    freeTrialPage: {
      breadcrumbTrial: "6h Gratis IPTV-Test",
      kicker: "6 Stunden Vollzugriff \xB7 Keine Kreditkarte",
      h1: "Kostenloser IPTV-Test UK \u2014 30.235 Live-Sender & 4K-Sport 6 Stunden Testen",
      sub: "Testen Sie unsere Anti-Freeze-Server direkt auf Ihrem Firestick, Smart TV oder Apple TV vor dem Kauf.",
      waBtn: "6h Test \xFCber WhatsApp Starten",
      channelsBtn: "30.235 Sender Entdecken",
      formTitle: "Sofortige 6h-Testanfrage",
      formSub: "W\xE4hlen Sie Ger\xE4t & App f\xFCr Ihren kostenlosen Testzugang.",
      generateBtn: "Kostenlosen 6h-Testpass Erstellen"
    },
    blog: {
      kicker: "Royal British IPTV Redaktion",
      title: "UK-Sport, 4K-Streaming & IPTV-Ratgeber",
      sub: "Spieltags-Guides, Firestick- & Smart-TV-Tutorials sowie aktuelle TV-Trends.",
      searchPlaceholder: "Premier League, F1, Firestick suchen...",
      allCategory: "Alle",
      coverStory: "Titelstory",
      readDispatch: "Artikel Lesen",
      latestBriefings: "Aktuelle Berichte",
      backToBlog: "Zur\xFCck zum Blog",
      minRead: "Min. Lesezeit",
      noResults: "Keine passenden Artikel gefunden",
      showAllBtn: "Alle Artikel Anzeigen"
    }
  },
  ar: {
    nav: {
      reviews: "\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",
      claimFreeTrial: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      whatsappTooltip: "\u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "\u062F\u064A\u0633\u0645\u0628\u0631 \xB7 \u0639\u064A\u062F \u0627\u0644\u0645\u064A\u0644\u0627\u062F \u0648\u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629:",
      ribbonBody: "\u0647\u0648\u0647\u0648\u0647\u0648! \u0627\u0633\u062A\u0645\u062A\u0639 \u0628\u062E\u0635\u0645 20% \u0639\u0644\u0649 \u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A (\u062D\u062A\u0649 4 \u0634\u0627\u0634\u0627\u062A) \u0644\u0628\u062B \u0627\u062D\u062A\u0641\u0627\u0644\u064A \u0641\u0627\u0626\u0642 \u0627\u0644\u062C\u0648\u062F\u0629.",
      badge: "\u062F\u064A\u0633\u0645\u0628\u0631 \xB7 \u0639\u064A\u062F \u0627\u0644\u0645\u064A\u0644\u0627\u062F \u0648\u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629",
      eyebrow: "\u0647\u0648\u0647\u0648\u0647\u0648! \u0623\u0637\u064A\u0628 \u0627\u0644\u062A\u0645\u0646\u064A\u0627\u062A \u0645\u0646 \u0633\u0627\u0646\u062A\u0627 \u0643\u0644\u0648\u0632",
      headline: "\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0645\u062C\u064A\u062F \u0648\u0639\u0627\u0645 \u062C\u062F\u064A\u062F \u0633\u0639\u064A\u062F!",
      body: "\u0645\u0646 \u0641\u0648\u0642 \u0644\u0646\u062F\u0646 \u0627\u0644\u0645\u062B\u0644\u062C\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0625\u0644\u0649 \u0634\u0627\u0634\u0629 \u0645\u0646\u0632\u0644\u0643 \u2014 \u0646\u062A\u0645\u0646\u0649 \u0644\u0643 \u0648\u0644\u0639\u0627\u0626\u0644\u062A\u0643 \u0634\u0647\u0631\u0627\u064B \u0633\u0639\u064A\u062F\u0627\u064B \u0648\u0639\u0627\u0645\u0627\u064B \u062C\u062F\u064A\u062F\u0627\u064B \u0631\u0627\u0626\u0639\u0627\u064B \u0645\u0639 \u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0628\u0648\u0643\u0633\u064A\u0646\u063A \u062F\u0627\u064A \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u0628\u062C\u0648\u062F\u0629 4K.",
      perk1Label: "\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0639\u0627\u0626\u0644\u0629 \u0644\u0644\u0623\u0639\u064A\u0627\u062F",
      perk1Title: "\u062E\u0635\u0645 20% \u0639\u0644\u0649 \u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A",
      perk1Desc: "\u0623\u0636\u0641 \u062D\u062A\u0649 4 \u0634\u0627\u0634\u0627\u062A \u0644\u062C\u0645\u064A\u0639 \u0623\u0641\u0631\u0627\u062F \u0627\u0644\u0645\u0646\u0632\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.",
      perk2Label: "\u0647\u062F\u064A\u0629 \u0627\u0644\u0639\u064A\u062F \u0648\u0631\u0623\u0633 \u0627\u0644\u0633\u0646\u0629",
      perk2Title: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 4K \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      perk2Desc: "30,235 \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629.",
      ctaPlans: "\u0639\u0631\u0636 \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062A\u0639\u062F\u062F\u0629",
      ctaTrial: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A"
    },
    home: {
      eyebrow: "\u0631\u0648\u064A\u0627\u0644 \u0628\u0631\u064A\u062A\u064A\u0634 IPTV \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629 \xB7 \u0628\u062B 4K \u0648 Full HD \u0628\u062F\u0648\u0646 \u062A\u0642\u0637\u064A\u0639",
      h1Part1: "\u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629 \u0648",
      h1Highlight: "\u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0628\u062B \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A 4K",
      heroDesc: "\u0634\u0627\u0647\u062F 30,235 \u0642\u0646\u0627\u0629 \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0648\u0639\u0627\u0644\u0645\u064A\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 232 \u062F\u0648\u0644\u0629\u060C \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u0627\u0644\u0631\u064A\u0627\u0636\u0627\u062A \u0627\u0644\u0639\u0627\u0644\u0645\u064A\u0629 \u0628\u062C\u0648\u062F\u0629 4K 60fps\u060C \u0628\u0627\u0644\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 15,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u2014 \u0627\u0644\u0637\u0644\u0628 \u062D\u0635\u0631\u064A\u0627\u064B \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0639 \u062E\u0635\u0645 20% \u0644\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0625\u0636\u0627\u0641\u064A\u0629.",
      ctaPrimary: "\u0627\u062D\u0635\u0644 \u0639\u0644\u0649 \u0627\u0634\u062A\u0631\u0627\u0643 IPTV \u0627\u0644\u0622\u0646",
      ctaTrial: "\u0627\u0628\u062F\u0623 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      statLiveChannels: "\u0642\u0646\u0627\u0629 \u062A\u0644\u0641\u0632\u064A\u0648\u0646\u064A\u0629 \u0645\u0628\u0627\u0634\u0631\u0629",
      statCountries: "\u062F\u0648\u0644\u0629 \u062D\u0648\u0644 \u0627\u0644\u0639\u0627\u0644\u0645",
      statMoviesSeries: "\u0641\u064A\u0644\u0645 \u0648\u0645\u0633\u0644\u0633\u0644",
      whyKicker: "\u0645\u0635\u0645\u0645 \u0644\u0623\u0639\u0644\u0649 \u062C\u0648\u062F\u0629 \u0628\u062B",
      whyTitle: "\u0644\u0645\u0627\u0630\u0627 \u062A\u062E\u062A\u0627\u0631 Royal British IPTV UK\u061F",
      whySub: "\u062E\u0648\u0627\u062F\u0645 \u0645\u062E\u0635\u0635\u0629 \u0641\u064A \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629 \u0648\u0623\u0648\u0631\u0648\u0628\u0627 \u0644\u062A\u0628\u062F\u064A\u0644 \u0641\u0648\u0631\u064A \u0644\u0644\u0642\u0646\u0648\u0627\u062A \u0648\u0648\u0636\u0648\u062D 4K \u0641\u0627\u0626\u0642 \u0648\u062B\u0628\u0627\u062A \u0643\u0627\u0645\u0644 \u0648\u0642\u062A \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A.",
      whyCards: [
        {
          title: "\u0628\u062B \u0636\u062F \u0627\u0644\u062A\u0642\u0637\u064A\u0639",
          desc: "\u062A\u0648\u0632\u064A\u0639 \u0623\u062D\u0645\u0627\u0644 \u0630\u0643\u064A \u0641\u064A \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0627 \u0648\u0623\u0648\u0631\u0648\u0628\u0627 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0648\u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644 \u0628\u062F\u0648\u0646 \u0623\u064A \u062A\u0642\u0637\u064A\u0639."
        },
        {
          title: "\u062C\u0648\u062F\u0629 Full HD \u0648 4K \u062D\u0642\u064A\u0642\u064A\u0629",
          desc: "\u0634\u0627\u0647\u062F \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0648 Sky Sports \u0648 TNT Sports \u0648\u0627\u0644\u0623\u0641\u0644\u0627\u0645 \u0628\u062F\u0642\u0629 4K \u064860 \u0625\u0637\u0627\u0631\u0627\u064B \u0641\u064A \u0627\u0644\u062B\u0627\u0646\u064A\u0629."
        },
        {
          title: "\u062A\u063A\u0637\u064A\u0629 \u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0648\u0639\u0627\u0644\u0645\u064A\u0629",
          desc: "\u064A\u0639\u0645\u0644 \u0641\u064A \u062C\u0645\u064A\u0639 \u0623\u0646\u062D\u0627\u0621 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629 \u0648\u0627\u0644\u0634\u0631\u0642 \u0627\u0644\u0623\u0648\u0633\u0637 \u0648\u0623\u0648\u0631\u0648\u0628\u0627 \u0648\u0627\u0644\u0639\u0627\u0644\u0645 \u0628\u0643\u0644 \u0633\u0644\u0627\u0633\u0629."
        },
        {
          title: "\u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 24/7",
          desc: "\u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0648\u0645\u0633\u0627\u0639\u062F\u0629 \u0628\u0634\u0631\u064A\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240) \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u0633\u0627\u0639\u0629."
        }
      ],
      banner1Title: "\u0627\u062E\u062A\u0628\u0631 \u062C\u0648\u062F\u0629 \u0627\u0644\u0628\u062B \u0642\u0628\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643",
      banner1Sub: "\u062C\u0631\u0628 \u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0648\u062F\u0644\u064A\u0644 EPG \u0644\u0640 7 \u0623\u064A\u0627\u0645 \u0648\u062C\u0648\u062F\u0629 4K \u0639\u0644\u0649 \u062A\u0644\u0641\u0627\u0632\u0643 \u0645\u062C\u0627\u0646\u0627\u064B \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0642\u0628\u0644 \u0627\u062E\u062A\u064A\u0627\u0631 \u0628\u0627\u0642\u062A\u0643.",
      banner1BtnPlans: "\u0639\u0631\u0636 \u0627\u0644\u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0644\u0643\u064A\u0629",
      banner1BtnChannels: "\u062A\u0635\u0641\u062D \u0627\u0644\u0642\u0646\u0648\u0627\u062A",
      suiteKicker: "\u0645\u0643\u062A\u0628\u0629 \u062A\u0631\u0641\u064A\u0647\u064A\u0629 \u0645\u062A\u0643\u0627\u0645\u0644\u0629",
      suiteTitle: "\u0643\u0644 \u0627\u0644\u0631\u064A\u0627\u0636\u0629 \u0648\u0627\u0644\u0623\u0641\u0644\u0627\u0645 \u0648\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F",
      suiteCards: [
        {
          title: "\u062C\u0645\u064A\u0639 \u0627\u0644\u0631\u064A\u0627\u0636\u0627\u062A \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",
          desc: "\u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u060C \u062F\u0648\u0631\u064A \u0627\u0644\u0623\u0628\u0637\u0627\u0644\u060C \u0641\u0648\u0631\u0645\u0648\u0644\u0627 1\u060C UFC \u0648\u0627\u0644\u0645\u0644\u0627\u0643\u0645\u0629 \u0648\u0627\u0644\u0643\u0631\u064A\u0643\u062A \u0648\u0627\u0644\u063A\u0648\u0644\u0641 \u0628\u062C\u0648\u062F\u0629 60fps."
        },
        {
          title: "15,739 \u0641\u064A\u0644\u0645 \u0648\u0645\u0633\u0644\u0633\u0644 VOD",
          desc: "\u0645\u0643\u062A\u0628\u0629 \u0636\u062E\u0645\u0629 \u0645\u0646 \u0623\u062D\u062F\u062B \u0627\u0644\u0623\u0641\u0644\u0627\u0645 \u0648\u0627\u0644\u0645\u0633\u0644\u0633\u0644\u0627\u062A \u0625\u0644\u0649 \u062C\u0627\u0646\u0628 1,743 \u0642\u0646\u0627\u0629 \u0633\u064A\u0646\u0645\u0627 \u0645\u062E\u0635\u0635\u0629."
        },
        {
          title: "\u062F\u0644\u064A\u0644 EPG \u0644\u0640 7 \u0623\u064A\u0627\u0645 \u0648\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0628\u062B",
          desc: "\u062F\u0644\u064A\u0644 \u0628\u0631\u0627\u0645\u062C \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A \u0645\u062A\u0643\u0627\u0645\u0644 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0648\u0627\u0644\u0628\u0631\u0627\u0645\u062C \u0628\u062F\u0642\u0629."
        },
        {
          title: "\u0627\u0633\u062A\u0642\u0631\u0627\u0631 99.9% \u0636\u062F \u0627\u0644\u062A\u062C\u0645\u064A\u062F",
          desc: "\u062E\u0648\u0627\u062F\u0645 \u0639\u0627\u0644\u064A\u0629 \u0627\u0644\u0633\u0639\u0629 \u0645\u0635\u0645\u0645\u0629 \u0644\u062A\u062D\u0645\u0644 \u0630\u0631\u0648\u0629 \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649."
        },
        {
          title: "\u062D\u062A\u0649 4 \u0623\u062C\u0647\u0632\u0629 \xB7 \u062E\u0635\u0645 20% \u0625\u0636\u0627\u0641\u064A",
          desc: "\u0634\u0627\u0647\u062F \u0639\u0644\u0649 \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0627\u0644\u0630\u0643\u064A \u0648 Firestick \u0648\u0627\u0644\u062C\u0648\u0627\u0644 \u0645\u0639 \u062E\u0635\u0645 20% \u062A\u0644\u0642\u0627\u0626\u064A \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A."
        },
        {
          title: "\u0627\u062A\u0635\u0627\u0644 \u0622\u0645\u0646 \u0648\u0645\u0634\u0641\u0631",
          desc: "\u0628\u064A\u0627\u0646\u0627\u062A Xtream Codes \u0648 M3U \u0633\u0631\u064A\u0639\u0629 \u0648\u0622\u0645\u0646\u0629 \u0648\u0645\u062A\u0648\u0627\u0641\u0642\u0629 \u0645\u0639 \u062C\u0645\u064A\u0639 \u0634\u0628\u0643\u0627\u062A VPN."
        }
      ],
      pricingKicker: "\u0623\u0633\u0639\u0627\u0631 \u0634\u0641\u0627\u0641\u0629 \xB7 \u0627\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
      pricingTitleStart: "\u0627\u062E\u062A\u0631",
      pricingTitleHighlight: "\u0628\u0627\u0642\u062A\u0643 \u0627\u0644\u0645\u0644\u0643\u064A\u0629",
      pricingSub: "\u0628\u062F\u0648\u0646 \u0639\u0642\u0648\u062F \u0623\u0648 \u0631\u0633\u0648\u0645 \u0645\u062E\u0641\u064A\u0629. \u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u064A\u0634\u0645\u0644 30,235 \u0642\u0646\u0627\u0629 \u0645\u0646 232 \u062F\u0648\u0644\u0629 \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B.",
      bundleKicker: "\u0628\u0627\u0642\u0629 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062A\u0639\u062F\u062F\u0629 \xB7 \u062D\u062F \u0623\u0642\u0635\u0649 4 \u0623\u062C\u0647\u0632\u0629",
      bundleTitle: "\u0627\u062E\u062A\u0631 \u0639\u062F\u062F \u0627\u0644\u0623\u062C\u0647\u0632\u0629",
      bundleDiscountBadge: "(\u062E\u0635\u0645 20% \u0639\u0644\u0649 \u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A)",
      bundleHintSingle: "\u0623\u0636\u0641 \u062C\u0647\u0627\u0632\u0627\u064B \u062B\u0627\u0646\u064A\u0627\u064B \u0623\u0648 \u062B\u0627\u0644\u062B\u0627\u064B \u0623\u0648 \u0631\u0627\u0628\u0639\u0627\u064B \u0644\u062A\u062D\u0635\u0644 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0639\u0644\u0649 \u062E\u0635\u0645 20% \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A.",
      bundleHintMultiPrefix: "\u062A\u0645 \u062A\u0637\u0628\u064A\u0642 \u062E\u0635\u0645 20% \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0639\u0644\u0649",
      bundleHintMultiSuffixSingle: "\u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A!",
      bundleHintMultiSuffixPlural: "\u0623\u062C\u0647\u0632\u0629 \u0625\u0636\u0627\u0641\u064A\u0629!",
      deviceSingular: "\u062C\u0647\u0627\u0632",
      devicePlural: "\u0623\u062C\u0647\u0632\u0629",
      devShortSingular: "\u062C\u0647\u0627\u0632",
      devShortPlural: "\u0623\u062C\u0647\u0632\u0629",
      savePrefix: "\u0648\u0641\u0631",
      offExtraTag: "\u062E\u0635\u0645 20% \u0625\u0636\u0627\u0641\u064A",
      moEq: "/\u0634\u0647\u0631\u064A\u0627\u064B",
      activeDeviceSingle: "\u062C\u0647\u0627\u0632 \u0648\u0627\u062D\u062F \u0646\u0634\u0637 \xB7 \u062D\u062A\u0649 4 \u0623\u062C\u0647\u0632\u0629 (\u062E\u0635\u0645 20%)",
      activeDevicesMulti: "\u0623\u062C\u0647\u0632\u0629 \u0645\u062A\u0632\u0627\u0645\u0646\u0629 \xB7 \u062E\u0635\u0645 20% \u0644\u0644\u0625\u0636\u0627\u0641\u064A",
      orderOnWhatsapp: "\u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
      planDurations: {
        "6-months": {
          duration: "6 \u0623\u0634\u0647\u0631",
          subtitle: "\u0645\u062B\u0627\u0644\u064A\u0629 \u0644\u062A\u062C\u0631\u0628\u0629 \u0645\u0648\u0633\u0645 \u0643\u0631\u0648\u064A \u0648\u0631\u064A\u0627\u0636\u064A \u0643\u0627\u0645\u0644 \u0628\u062C\u0648\u062F\u0629 4K",
          periodLabel: "\u0643\u0644 6 \u0623\u0634\u0647\u0631"
        },
        "12-months": {
          duration: "12 \u0634\u0647\u0631\u0627\u064B",
          subtitle: "\u0627\u0644\u0628\u0627\u0642\u0629 \u0627\u0644\u0623\u0643\u062B\u0631 \u0634\u0639\u0628\u064A\u0629 \u0644\u0644\u0645\u0634\u0627\u0647\u062F\u0629 \u0637\u0648\u0627\u0644 \u0627\u0644\u0639\u0627\u0645",
          badge: "\u0627\u0644\u0623\u0641\u0636\u0644 \u0642\u064A\u0645\u0629",
          periodLabel: "\u0643\u0644 12 \u0634\u0647\u0631\u0627\u064B"
        },
        "24-months": {
          duration: "24 \u0634\u0647\u0631\u0627\u064B",
          subtitle: "\u0623\u0642\u0644 \u062A\u0643\u0644\u0641\u0629 \u0634\u0647\u0631\u064A\u0629 \u0645\u0636\u0645\u0648\u0646\u0629 \u0644\u0645\u062F\u0629 \u0639\u0627\u0645\u064A\u0646 \u0643\u0627\u0645\u0644\u064A\u0646",
          badge: "\u0623\u0642\u0644 \u0633\u0639\u0631 \u0634\u0647\u0631\u064A",
          periodLabel: "\u0643\u0644 24 \u0634\u0647\u0631\u0627\u064B"
        }
      },
      trialStripTitle: "\u0644\u0633\u062A \u0645\u062A\u0623\u0643\u062F\u0627\u064B \u0628\u0639\u062F\u061F \u062C\u0631\u0628 Royal British IPTV \u0645\u062C\u0627\u0646\u0627\u064B \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      trialStripSub: "\u0644\u0627 \u062D\u0627\u062C\u0629 \u0644\u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646. \u0627\u062E\u062A\u0628\u0631 \u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629 4K \u0648\u0627\u0644\u0623\u0641\u0644\u0627\u0645 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u062A\u0644\u0641\u0627\u0632\u0643.",
      trialStripBtn: "\u0627\u0637\u0644\u0628 \u062A\u062C\u0631\u0628\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      categoriesKicker: "30,235 \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \xB7 232 \u062F\u0648\u0644\u0629",
      categoriesTitle: "\u062A\u0635\u0646\u064A\u0641\u0627\u062A \u062A\u0644\u0641\u0632\u064A\u0648\u0646\u064A\u0629 \u062A\u0646\u0627\u0633\u0628 \u0643\u0644 \u0623\u0641\u0631\u0627\u062F \u0627\u0644\u0639\u0627\u0626\u0644\u0629",
      categoriesSub: "\u0645\u0646 \u0642\u0646\u0648\u0627\u062A BBC \u0648 Sky Sports \u0648\u0627\u0644\u0633\u064A\u0646\u0645\u0627 \u0625\u0644\u0649 \u0627\u0644\u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0623\u0648\u0631\u0648\u0628\u064A\u0629 \u0648\u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629 \u0645\u0639 \u062F\u0644\u064A\u0644 \u0628\u0631\u0627\u0645\u062C 7 \u0623\u064A\u0627\u0645.",
      categoriesBtnExplore: "\u0627\u0633\u062A\u0643\u0634\u0641 \u0643\u0644 \u0627\u0644\u0642\u0646\u0648\u0627\u062A",
      categoriesBtnDevices: "\u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629",
      channelsWord: "\u0642\u0646\u0627\u0629",
      moviesSeriesWord: "\u0641\u064A\u0644\u0645 \u0648\u0645\u0633\u0644\u0633\u0644",
      categoryNames: [
        "\u0627\u0644\u0642\u0646\u0648\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",
        "\u0627\u0644\u0631\u064A\u0627\u0636\u0629 \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0648\u0627\u0644\u0639\u0627\u0644\u0645\u064A\u0629 4K",
        "\u0627\u0644\u0623\u062E\u0628\u0627\u0631 \u0648\u0627\u0644\u0623\u0639\u0645\u0627\u0644",
        "\u0627\u0644\u062A\u0631\u0641\u064A\u0647 \u0648\u0627\u0644\u0645\u0633\u0644\u0633\u0644\u0627\u062A",
        "\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u0627\u0644\u062D\u0641\u0644\u0627\u062A",
        "\u0627\u0644\u0623\u0641\u0644\u0627\u0645 \u0648\u0627\u0644\u0633\u064A\u0646\u0645\u0627",
        "\u0627\u0644\u0648\u062B\u0627\u0626\u0642\u064A\u0627\u062A \u0648\u0627\u0644\u0637\u0628\u064A\u0639\u0629",
        "\u0627\u0644\u062B\u0642\u0627\u0641\u0629 \u0648\u0646\u0645\u0637 \u0627\u0644\u062D\u064A\u0627\u0629",
        "\u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0648\u0627\u0644\u0639\u0627\u0626\u0644\u0629",
        "\u0623\u0641\u0644\u0627\u0645 \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u062A \u0639\u0646\u062F \u0627\u0644\u0637\u0644\u0628"
      ],
      stepsKicker: "\u062A\u062B\u0628\u064A\u062A \u0633\u0631\u064A\u0639 \u0641\u064A 3 \u062F\u0642\u0627\u0626\u0642",
      stepsTitle: "\u0643\u064A\u0641 \u064A\u0639\u0645\u0644 Royal British IPTV",
      stepsSub: "\u0628\u062F\u0648\u0646 \u0641\u0646\u064A \u0648\u0628\u062F\u0648\u0646 \u0623\u0633\u0644\u0627\u0643 \u2014 \u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629 \u0641\u064A 3 \u062E\u0637\u0648\u0627\u062A \u0633\u0647\u0644\u0629.",
      steps: [
        {
          title: "\u0627\u062E\u062A\u0631 \u0628\u0627\u0642\u062A\u0643",
          desc: "\u0627\u062E\u062A\u0631 6 \u0623\u0648 12 \u0623\u0648 24 \u0634\u0647\u0631\u0627\u064B \u0623\u0648 \u0627\u0637\u0644\u0628 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0623\u0648\u0644\u0627\u064B."
        },
        {
          title: "\u0627\u0644\u0637\u0644\u0628 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0642\u0637",
          desc: "\u0623\u0643\u062F \u0627\u0644\u0628\u0627\u0642\u0629 \u0648\u0639\u062F\u062F \u0627\u0644\u0623\u062C\u0647\u0632\u0629 (\u062D\u062A\u0649 4 \u0628\u062E\u0635\u0645 20% \u0644\u0644\u0625\u0636\u0627\u0641\u064A) \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240)."
        },
        {
          title: "\u0633\u062C\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0627\u0633\u062A\u0645\u062A\u0639",
          desc: "\u0623\u062F\u062E\u0644 \u0628\u064A\u0627\u0646\u0627\u062A Xtream Codes \u0623\u0648 M3U \u0641\u064A \u062A\u0637\u0628\u064A\u0642 Smarters \u0623\u0648 TiviMate \u0623\u0648 IBO Player."
        }
      ],
      chatWhatsappNow: "\u062A\u0648\u0627\u0635\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0622\u0646",
      banner2Title: "\u062C\u0627\u0647\u0632 \u0644\u062A\u0631\u0642\u064A\u0629 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0641\u064A \u0645\u0646\u0632\u0644\u0643\u061F",
      banner2Sub: "\u0627\u0646\u0636\u0645 \u0644\u0622\u0644\u0627\u0641 \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u064A\u0646 \u0645\u0639 30,235 \u0642\u0646\u0627\u0629 \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u0628\u062C\u0648\u062F\u0629 4K.",
      banner2BtnFrom: "\u0627\u0634\u062A\u0631\u0643 \u0627\u0644\u0622\u0646 \u2014 \u0627\u0628\u062A\u062F\u0627\u0621\u064B \u0645\u0646",
      banner2BtnGuide: "\u062F\u0644\u064A\u0644 \u0627\u0644\u062A\u062B\u0628\u064A\u062A",
      faqKicker: "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629",
      faqTitle: "\u0643\u0644 \u0645\u0627 \u062A\u062D\u062A\u0627\u062C \u0645\u0639\u0631\u0641\u062A\u0647",
      faqs: [
        {
          id: "faq-1",
          question: "\u0645\u0627 \u0647\u0648 Royal British IPTV UK \u0648\u0643\u064A\u0641 \u064A\u0639\u0645\u0644\u061F",
          answer: "\u064A\u0648\u0641\u0631 30,235 \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 232 \u062F\u0648\u0644\u0629 \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u0628\u062C\u0648\u062F\u0629 Full HD \u0648 4K \u0639\u0628\u0631 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643."
        },
        {
          id: "faq-2",
          question: "\u0645\u0627 \u0647\u064A \u0623\u0633\u0639\u0627\u0631 \u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u061F",
          answer: "6 \u0623\u0634\u0647\u0631 (40\xA3)\u060C 12 \u0634\u0647\u0631\u0627\u064B (60\xA3)\u060C 24 \u0634\u0647\u0631\u0627\u064B (100\xA3) \u0645\u0639 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0625\u0636\u0627\u0641\u0629 \u062D\u062A\u0649 4 \u0623\u062C\u0647\u0632\u0629 \u0628\u062E\u0635\u0645 20% \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628."
        },
        {
          id: "faq-3",
          question: "\u0647\u0644 \u062A\u062A\u0648\u0641\u0631 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0642\u0628\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u061F",
          answer: "\u0646\u0639\u0645\u060C \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0643\u0627\u0645\u0644\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0628\u062F\u0648\u0646 \u0627\u0644\u062D\u0627\u062C\u0629 \u0644\u0628\u0637\u0627\u0642\u0629 \u0628\u0646\u0643\u064A\u0629."
        },
        {
          id: "faq-4",
          question: "\u0645\u0627 \u0647\u064A \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u062A\u0648\u0627\u0641\u0642\u0629\u061F",
          answer: "Firestick 4K\u060C \u0634\u0627\u0634\u0627\u062A Samsung \u0648 LG\u060C Android TV\u060C Apple TV\u060C \u0627\u0644\u062C\u0648\u0627\u0644\u0627\u062A\u060C \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0648\u0623\u062C\u0647\u0632\u0629 MAG."
        },
        {
          id: "faq-5",
          question: "\u0643\u0645 \u062C\u0647\u0627\u0632\u0627\u064B \u064A\u0645\u0643\u0646\u0646\u064A \u0625\u0636\u0627\u0641\u062A\u0647\u061F",
          answer: "\u062D\u062A\u0649 4 \u0623\u062C\u0647\u0632\u0629 \u062A\u0639\u0645\u0644 \u0641\u064A \u0646\u0641\u0633 \u0627\u0644\u0648\u0642\u062A \u0645\u0639 \u062E\u0635\u0645 20% \u062A\u0644\u0642\u0627\u0626\u064A \u0639\u0644\u0649 \u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A."
        },
        {
          id: "faq-6",
          question: "\u0643\u0645 \u064A\u0633\u062A\u063A\u0631\u0642 \u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628\u061F",
          answer: "\u064A\u062A\u0645 \u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u062E\u0644\u0627\u0644 2 \u0625\u0644\u0649 3 \u062F\u0642\u0627\u0626\u0642 \u0639\u0644\u0649 \u0645\u062F\u0627\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240)."
        }
      ]
    },
    reviews: {
      kicker: "\u062A\u062C\u0647\u064A\u0632\u0627\u062A \u062A\u0644\u0641\u0627\u0632 \u0645\u0648\u062B\u0642\u0629",
      titleStart: "\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0648",
      titleHighlight: "\u0635\u0648\u0631 \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u062A\u0644\u0641\u0627\u0632",
      sub: "\u0634\u0627\u0647\u062F \u0627\u0644\u062E\u062F\u0645\u0629 \u062A\u0639\u0645\u0644 \u0641\u064A \u0645\u0646\u0627\u0632\u0644 \u0639\u0645\u0644\u0627\u0626\u0646\u0627 \u0645\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0644\u0641\u0627\u0632 \u0648\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0628\u0639\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629.",
      avgRating: "\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062A\u0642\u064A\u064A\u0645",
      approvedReviews: "\u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0645\u0639\u062A\u0645\u062F\u0629",
      placeReviewBtn: "\u0623\u0636\u0641 \u062A\u0642\u064A\u064A\u0645\u0643",
      viewTvPhoto: "\u0639\u0631\u0636 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u0644\u0641\u0627\u0632",
      verified: "\u0645\u0648\u062B\u0642",
      retryBtn: "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",
      emptyTitle: "\u0643\u0646 \u0623\u0648\u0644 \u0645\u0646 \u064A\u0634\u0627\u0631\u0643 \u0635\u0648\u0631\u0629 \u062A\u0644\u0641\u0627\u0632\u0647!",
      emptySub: "\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0644\u0634\u0627\u0634\u062A\u0643 \u0645\u0639 \u0627\u0633\u0645\u0643 \u0648\u0645\u062F\u064A\u0646\u062A\u0643.",
      emptyBtn: "\u0623\u0636\u0641 \u0623\u0648\u0644 \u0645\u0631\u0627\u062C\u0639\u0629",
      bottomTitle: "\u0647\u0644 \u062A\u0634\u0627\u0647\u062F Royal British IPTV \u0628\u0627\u0644\u0641\u0639\u0644 \u0639\u0644\u0649 \u062A\u0644\u0641\u0627\u0632\u0643\u061F",
      bottomSub: "\u0627\u0644\u062A\u0642\u0637 \u0635\u0648\u0631\u0629 \u0633\u0631\u064A\u0639\u0629 \u0644\u0634\u0627\u0634\u062A\u0643 \u0648\u0623\u0636\u0641 \u0627\u0633\u0645\u0643 \u0648\u0645\u062F\u064A\u0646\u062A\u0643 \u0641\u064A 30 \u062B\u0627\u0646\u064A\u0629.",
      bottomBtn: "\u0623\u0631\u0633\u0644 \u062A\u0642\u064A\u064A\u0645\u0643 \u0627\u0644\u0622\u0646",
      modalTitle: "\u0625\u0636\u0627\u0641\u0629 \u062A\u0642\u064A\u064A\u0645 \u0639\u0645\u064A\u0644",
      modalSub: "\u0634\u0627\u0631\u0643 \u0635\u0648\u0631\u0629 \u062A\u0644\u0641\u0627\u0632\u0643 \u0648\u0627\u0633\u0645\u0643 \u0648\u0645\u062F\u064A\u0646\u062A\u0643 \u0645\u0639 Royal British IPTV UK",
      labelName: "\u0627\u0644\u0627\u0633\u0645",
      labelCity: "\u0627\u0644\u0645\u062F\u064A\u0646\u0629",
      labelRating: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645",
      labelDevice: "\u0627\u0644\u062C\u0647\u0627\u0632 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645",
      optionalTag: "(\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",
      labelPhoto: "\u0635\u0648\u0631\u0629 \u062A\u0644\u0641\u0627\u0632\u0643 \u0623\u062B\u0646\u0627\u0621 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062E\u062F\u0645\u0629",
      labelComment: "\u0631\u0623\u064A\u0643 \u0641\u064A \u0627\u0644\u062E\u062F\u0645\u0629",
      submitBtn: "\u0625\u0631\u0633\u0627\u0644 \u0644\u0644\u0645\u0648\u0627\u0641\u0642\u0629",
      submittedTitle: "\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u062A\u0642\u064A\u064A\u0645\u0643 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629",
      pendingBadge: "\u0627\u0644\u062D\u0627\u0644\u0629: \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0645\u0648\u0627\u0641\u0642\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",
      backToSite: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u0648\u0642\u0639",
      submitAnother: "\u0625\u0631\u0633\u0627\u0644 \u062A\u0642\u064A\u064A\u0645 \u0622\u062E\u0631"
    },
    checkout: {
      kicker: "\u0637\u0644\u0628 \u0645\u0628\u0627\u0634\u0631 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
      devicesLabel: "\u0639\u062F\u062F \u0627\u0644\u0623\u062C\u0647\u0632\u0629 (\u062D\u062F \u0623\u0642\u0635\u0649 4)",
      extraOffTag: "\u062E\u0635\u0645 20% \u0644\u0643\u0644 \u062C\u0647\u0627\u0632 \u0625\u0636\u0627\u0641\u064A",
      totalPrice: "\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A",
      youSavePrefix: "\u062A\u0648\u0641\u0631",
      activationTime: "\u062A\u0641\u0639\u064A\u0644 \u062E\u0644\u0627\u0644 3 \u062F\u0642\u0627\u0626\u0642",
      activeDevice: "\u062C\u0647\u0627\u0632 \u0646\u0634\u0637",
      activeDevices: "\u0623\u062C\u0647\u0632\u0629 \u0646\u0634\u0637\u0629",
      selectDeviceLabel: "\u0627\u062E\u062A\u0631 \u062C\u0647\u0627\u0632 \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A",
      yourNameLabel: "\u0627\u0644\u0627\u0633\u0645",
      yourWhatsappLabel: "\u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628",
      orderViaWhatsappPrefix: "\u0627\u0637\u0644\u0628",
      whatsappOnlyNote: "\u062C\u0645\u064A\u0639 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u062A\u062A\u0645 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 (+44-7418-378240) \u0644\u0644\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0641\u0648\u0631\u064A.",
      supportFooter: "\u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 24/7",
      paymentFooter: "PayPal \xB7 \u062A\u062D\u0648\u064A\u0644 \u0628\u0646\u0643\u064A \xB7 \u0639\u0645\u0644\u0627\u062A \u0631\u0642\u0645\u064A\u0629"
    },
    trialModal: {
      title: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      sub: "\u0648\u0635\u0648\u0644 \u0643\u0627\u0645\u0644 \u0644\u0640 30,235 \u0642\u0646\u0627\u0629 \u0648\u0631\u064A\u0627\u0636\u0629 4K \xB7 \u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629",
      instantSetup: "\u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A",
      channelsBadge: "30,235 \u0642\u0646\u0627\u0629",
      noCard: "\u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629",
      step1: "1. \u0627\u062E\u062A\u0631 \u062C\u0647\u0627\u0632\u0643",
      step2: "2. \u062A\u0637\u0628\u064A\u0642 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0641\u0636\u0644",
      step3: "3. \u0623\u064A\u0646 \u0646\u0631\u0633\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644\u061F",
      whatsappBtn: "\u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
      generateCodeBtn: "\u0625\u0646\u0634\u0627\u0621 \u0631\u0645\u0632 \u0627\u0644\u062A\u062C\u0631\u0628\u0629",
      readyTitle: "\u0631\u0645\u0632 \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u062C\u0627\u0647\u0632",
      refCodeLabel: "\u0627\u0644\u0631\u0645\u0632 \u0627\u0644\u0645\u0631\u062C\u0639\u064A",
      copy: "\u0646\u0633\u062E",
      copied: "\u062A\u0645 \u0627\u0644\u0646\u0633\u062E",
      sendWhatsappBtn: "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0645\u0632 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",
      returnSite: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u0648\u0642\u0639"
    },
    footer: {
      desc: "\u064A\u0648\u0641\u0631 Royal British IPTV UK \u0623\u0643\u062B\u0631 \u0645\u0646 30,235 \u0642\u0646\u0627\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 232 \u062F\u0648\u0644\u0629 \u064815,739 \u0641\u064A\u0644\u0645\u0627\u064B \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u064B \u0628\u062C\u0648\u062F\u0629 4K \u0628\u062F\u0648\u0646 \u062A\u0642\u0637\u064A\u0639.",
      liveChatBtn: "\u062F\u0631\u062F\u0634\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 24/7",
      exploreTitle: "\u062A\u0635\u0641\u062D \u0627\u0644\u0631\u0648\u0627\u0628\u0637",
      linkPlans: "\u0628\u0627\u0642\u0627\u062A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 (\xA340\u2013\xA3100)",
      linkChannels: "\u062F\u0644\u064A\u0644 30,235 \u0642\u0646\u0627\u0629",
      linkReviews: "\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0648\u0635\u0648\u0631 \u0627\u0644\u062A\u0644\u0641\u0627\u0632",
      linkDevices: "\u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0648\u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A",
      linkGuide: "\u062F\u0644\u064A\u0644 \u0627\u0644\u062A\u062B\u0628\u064A\u062A 4K",
      supportTitle: "\u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A",
      linkTrial: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      linkBlog: "\u0627\u0644\u0645\u062F\u0648\u0646\u0629 \u0648\u0627\u0644\u0623\u062F\u0644\u0629",
      linkFaq: "\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629",
      linkContact: "\u0627\u062A\u0635\u0644 \u0628\u0627\u0644\u062F\u0639\u0645 24/7",
      trialCardTitle: "\u062C\u0631\u0628 \u0645\u062C\u0627\u0646\u0627\u064B \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0627\u0621",
      trialCardSub: "\u0627\u062E\u062A\u0628\u0631 30,235 \u0642\u0646\u0627\u0629 \u0648\u0631\u064A\u0627\u0636\u0629 4K \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A \u0645\u062C\u0627\u0646\u0627\u064B \u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629.",
      trialCardBtn: "\u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u062C\u0631\u0628\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      paymentTitle: "\u0637\u0631\u0642 \u0627\u0644\u062F\u0641\u0639 \u0627\u0644\u0645\u0642\u0628\u0648\u0644\u0629",
      bankTransfer: "\u062A\u062D\u0648\u064A\u0644 \u0628\u0646\u0643\u064A \u0628\u0631\u064A\u0637\u0627\u0646\u064A",
      rights: "\u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.",
      encrypted: "\u0628\u062B \u0645\u0634\u0641\u0631 \u0648\u0622\u0645\u0646",
      coverage: "\u0644\u0646\u062F\u0646 \u0648\u062A\u063A\u0637\u064A\u0629 \u0639\u0627\u0644\u0645\u064A\u0629",
      reviewsFeed: "\u062E\u0644\u0627\u0635\u0629 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A"
    },
    contact: {
      kicker: "\u0645\u0643\u062A\u0628 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A 24/7",
      h1Start: "\u062F\u0639\u0645 \u0628\u0634\u0631\u064A \u062D\u0642\u064A\u0642\u064A\u060C",
      h1Highlight: "\u0644\u064A\u0644\u0627\u064B \u0648\u0646\u0647\u0627\u0631\u0627\u064B",
      sub: "\u0647\u0644 \u062A\u062D\u062A\u0627\u062C \u0644\u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A \u0623\u0648 \u0645\u0633\u0627\u0639\u062F\u0629 \u0641\u064A \u0627\u0644\u062A\u062B\u0628\u064A\u062A \u0639\u0644\u0649 Firestick \u0623\u0648 Smart TV \u0623\u0648 \u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629\u061F \u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.",
      sla1: "\u0645\u062A\u0648\u0633\u0637 \u0631\u062F \u0648\u0627\u062A\u0633\u0627\u0628",
      sla2: "\u062F\u0631\u062F\u0634\u0629 Tawk.to \u0645\u062A\u0627\u062D\u0629",
      sla3: "\u0623\u0641\u0644\u0627\u0645 \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u062A VOD",
      sla4: "\u0641\u0631\u064A\u0642 \u062A\u0642\u0646\u064A \u0645\u062A\u062E\u0635\u0635",
      waBadge: "\u0627\u0644\u0623\u0633\u0631\u0639 \xB7 \u062A\u0641\u0639\u064A\u0644 \u0641\u0648\u0631\u064A",
      waTitle: "\u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u0628\u0627\u0634\u0631",
      waDesc: "\u0631\u0627\u0633\u0644\u0646\u0627 \u0645\u0628\u0627\u0634\u0631\u0629 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0623\u0648 \u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062F\u0641\u0639.",
      waBtn: "\u0641\u062A\u062D \u062F\u0639\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0622\u0646",
      chatBadge: "\u0645\u0648\u0638\u0641 \u0645\u0628\u0627\u0634\u0631",
      chatTitle: "\u0627\u0644\u062F\u0631\u062F\u0634\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629 24/7",
      chatSub: "\u0639\u0628\u0631 \u0646\u0638\u0627\u0645 Tawk.to",
      chatDesc: "\u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0645\u062A\u0635\u0641\u062D\u0643 \u0644\u0644\u0645\u0633\u0627\u0639\u062F\u0629 \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629.",
      chatBtn: "\u0627\u0628\u062F\u0623 \u0627\u0644\u062F\u0631\u062F\u0634\u0629 \u0627\u0644\u0622\u0646",
      emailTitle: "\u0645\u0643\u062A\u0628 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0631\u0633\u0645\u064A \u0628\u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629",
      location: "\u0644\u0646\u062F\u0646\u060C \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0645\u062A\u062D\u062F\u0629",
      hours: "\u0645\u0641\u062A\u0648\u062D 24 \u0633\u0627\u0639\u0629 \u064A\u0648\u0645\u064A\u0627\u064B",
      paymentsLabel: "\u0627\u0644\u062F\u0641\u0639:",
      formTitle: "\u0623\u0631\u0633\u0644 \u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0627\u064B \u0630\u0627 \u0623\u0648\u0644\u0648\u064A\u0629",
      formSub: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0648\u0636\u0648\u0639 \u0648\u0627\u0644\u062C\u0647\u0627\u0632 \u0648\u0633\u0646\u0631\u062F \u0639\u0644\u064A\u0643 \u0628\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062A\u062B\u0628\u064A\u062A.",
      privateBadge: "\u062E\u0627\u0635 \u0648\u0645\u0634\u0641\u0631",
      quickTopic: "\u0645\u0648\u0636\u0648\u0639 \u0633\u0631\u064A\u0639",
      nameLabel: "\u0627\u0644\u0627\u0633\u0645",
      emailLabel: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)",
      deviceLabel: "\u062C\u0647\u0627\u0632 \u0627\u0644\u0628\u062B",
      messageLabel: "\u0643\u064A\u0641 \u064A\u0645\u0643\u0646\u0646\u0627 \u0645\u0633\u0627\u0639\u062F\u062A\u0643\u061F",
      submitBtn: "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628"
    },
    freeTrialPage: {
      breadcrumbTrial: "\u062A\u062C\u0631\u0628\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      kicker: "\u0648\u0635\u0648\u0644 \u0643\u0627\u0645\u0644 6 \u0633\u0627\u0639\u0627\u062A \xB7 \u0628\u062F\u0648\u0646 \u0628\u0637\u0627\u0642\u0629 \u0627\u0626\u062A\u0645\u0627\u0646",
      h1: "\u062A\u062C\u0631\u0628\u0629 IPTV \u0645\u062C\u0627\u0646\u064A\u0629 \u2014 \u0627\u062E\u062A\u0628\u0631 30,235 \u0642\u0646\u0627\u0629 \u0648\u0631\u064A\u0627\u0636\u0629 4K \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      sub: "\u0627\u062E\u062A\u0628\u0631 \u062E\u0648\u0627\u062F\u0645\u0646\u0627 \u0636\u062F \u0627\u0644\u062A\u0642\u0637\u064A\u0639 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0642\u0628\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643.",
      waBtn: "\u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",
      channelsBtn: "\u0627\u0633\u062A\u0643\u0634\u0641 30,235 \u0642\u0646\u0627\u0629",
      formTitle: "\u0637\u0644\u0628 \u062A\u062C\u0631\u0628\u0629 \u0641\u0648\u0631\u064A\u0629 \u0644\u0645\u062F\u0629 6 \u0633\u0627\u0639\u0627\u062A",
      formSub: "\u0627\u062E\u062A\u0631 \u062C\u0647\u0627\u0632\u0643 \u0648\u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0644\u0625\u0646\u0634\u0627\u0621 \u0631\u0645\u0632 \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0623\u0648 \u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628.",
      generateBtn: "\u0625\u0646\u0634\u0627\u0621 \u062A\u0635\u0631\u064A\u062D \u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0645\u062C\u0627\u0646\u064A\u0629"
    },
    blog: {
      kicker: "\u0645\u062F\u0648\u0646\u0629 Royal British IPTV",
      title: "\u0623\u062F\u0644\u0629 \u0627\u0644\u0631\u064A\u0627\u0636\u0629 \u0627\u0644\u0628\u0631\u064A\u0637\u0627\u0646\u064A\u0629 \u0648\u0628\u062B 4K \u0648 IPTV",
      sub: "\u0645\u0642\u0627\u0644\u0627\u062A \u0627\u0644\u0645\u0628\u0627\u0631\u064A\u0627\u062A \u0648\u0634\u0631\u0648\u062D\u0627\u062A Firestick \u0648 Smart TV \u0648\u0622\u062E\u0631 \u0623\u062E\u0628\u0627\u0631 \u0627\u0644\u0628\u062B.",
      searchPlaceholder: "\u0627\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u062F\u0648\u0631\u064A \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u060C \u0641\u0648\u0631\u0645\u0648\u0644\u0627 1\u060C Firestick...",
      allCategory: "\u0627\u0644\u0643\u0644",
      coverStory: "\u0645\u0642\u0627\u0644 \u0645\u0645\u064A\u0632",
      readDispatch: "\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0642\u0627\u0644",
      latestBriefings: "\u0623\u062D\u062F\u062B \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A",
      backToBlog: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0644\u0644\u0645\u062F\u0648\u0646\u0629",
      minRead: "\u062F\u0642\u0627\u0626\u0642 \u0644\u0644\u0642\u0631\u0627\u0621\u0629",
      noResults: "\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0645\u0642\u0627\u0644\u0627\u062A \u0645\u0637\u0627\u0628\u0642\u0629",
      showAllBtn: "\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0642\u0627\u0644\u0627\u062A"
    }
  },
  zh: {
    nav: {
      reviews: "\u5BA2\u6237\u8BC4\u4EF7",
      claimFreeTrial: "\u9886\u53D6\u514D\u8D396\u5C0F\u65F6\u8BD5\u7528",
      whatsappTooltip: "WhatsApp \u5BA2\u670D (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "\u5341\u4E8C\u6708 \xB7 \u5723\u8BDE\u8282\u4E0E\u65B0\u5E74\u7279\u60E0\uFF1A",
      ribbonBody: "\u5723\u8BDE\u5FEB\u4E50\uFF01\u6BCF\u589E\u52A0\u4E00\u53F0\u989D\u5916\u8BBE\u5907\u7ACB\u4EAB 8 \u6298\u4F18\u60E0\uFF08\u6700\u591A 4 \u53F0\u5C4F\u5E55\uFF09\uFF0C\u7545\u4EAB\u8282\u65E5 4K \u76F4\u64AD\u3002",
      badge: "\u5341\u4E8C\u6708 \xB7 \u5723\u8BDE\u4E0E\u65B0\u5E74",
      eyebrow: "\u5723\u8BDE\u8001\u4EBA\u53D1\u6765\u8282\u65E5\u795D\u798F",
      headline: "\u5723\u8BDE\u5FEB\u4E50 \xB7 \u65B0\u5E74\u5927\u5409\uFF01",
      body: "\u4ECE\u96EA\u591C\u4F26\u6566\u5230\u60A8\u7684\u5BA2\u5385\u5927\u5C4F\u2014\u2014\u795D\u60A8\u4E0E\u5BB6\u4EBA\u5341\u4E8C\u6708\u6109\u5FEB\u3001\u5723\u8BDE\u6E29\u99A8\u3001\u65B0\u5E74\u987A\u9042\uFF01\u7545\u4EAB\u8282\u793C\u65E5\u82F1\u8D85\u8D5B\u4E8B\u4E0E 15,739 \u90E8 4K \u7535\u5F71\u5267\u96C6\u3002",
      perk1Label: "\u8282\u65E5\u5BB6\u5EAD\u4E13\u4EAB",
      perk1Title: "\u6BCF\u53F0\u989D\u5916\u8BBE\u5907\u4EAB 8 \u6298\u4F18\u60E0",
      perk1Desc: "\u901A\u8FC7 WhatsApp \u6700\u591A\u53EF\u4E3A\u5168\u5BB6\u5F00\u901A 4 \u53F0\u8BBE\u5907\u3002",
      perk2Label: "\u5723\u8BDE\u4E0E\u65B0\u5E74\u597D\u793C",
      perk2Title: "\u514D\u8D39 6 \u5C0F\u65F6 4K \u8BD5\u7528\u901A\u884C\u8BC1",
      perk2Desc: "30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E 15,739 \u90E8\u5F71\u89C6\u5267\u2014\u2014\u65E0\u9700\u94F6\u884C\u5361\u3002",
      ctaPlans: "\u67E5\u770B\u8282\u65E5\u591A\u8BBE\u5907\u5957\u9910",
      ctaTrial: "\u514D\u8D39 6 \u5C0F\u65F6\u8BD5\u7528"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 4K \u4E0E\u5168\u9AD8\u6E05\u9632\u5361\u987F\u76F4\u64AD",
      h1Part1: "\u82F1\u56FD\u9AD8\u7AEF IPTV \u4E0E",
      h1Highlight: "\u7687\u5BB6\u82F1\u4F26 4K \u8BA2\u9605\u5957\u9910",
      heroDesc: "\u7545\u4EAB 232 \u4E2A\u56FD\u5BB6\u548C\u5730\u533A\u7684 30,235 \u4E2A\u76F4\u64AD\u7535\u89C6\u9891\u9053\u30014K 60fps \u82F1\u8D85\u4E0E PPV \u8D5B\u4E8B\u4EE5\u53CA 15,739 \u90E8\u7535\u5F71\u5267\u96C6\u2014\u2014\u5168\u90E8\u8BA2\u5355\u76F4\u8FDE WhatsApp\uFF0C\u65B0\u589E\u8BBE\u5907\u4EAB 8 \u6298\u4F18\u60E0\u3002",
      ctaPrimary: "\u7ACB\u5373\u9009\u8D2D IPTV \u5957\u9910",
      ctaTrial: "\u5F00\u542F\u514D\u8D39 6 \u5C0F\u65F6\u8BD5\u7528",
      statLiveChannels: "\u76F4\u64AD\u7535\u89C6\u9891\u9053",
      statCountries: "\u8986\u76D6\u56FD\u5BB6/\u5730\u533A",
      statMoviesSeries: "\u7535\u5F71\u4E0E\u5267\u96C6",
      whyKicker: "\u4E13\u4E3A\u6781\u81F4\u7A33\u5B9A\u6253\u9020",
      whyTitle: "\u4E3A\u4EC0\u4E48\u9009\u62E9 Royal British IPTV UK\uFF1F",
      whySub: "\u90E8\u7F72\u82F1\u56FD\u53CA\u6B27\u6D32\u4E13\u7528\u9AD8\u901F\u8282\u70B9\uFF0C\u6362\u53F0\u79D2\u5F00\u3001\u4F53\u80B2\u8D5B\u4E8B 4K \u6E05\u6670\u6D41\u7545\u3001\u6BD4\u8D5B\u65E5\u5168\u5929\u7A33\u5B9A\u5728\u7EBF\u3002",
      whyCards: [
        { title: "\u9632\u5361\u987F\u9AD8\u901F\u76F4\u64AD", desc: "\u82F1\u6B27\u591A\u8282\u70B9\u8D1F\u8F7D\u5747\u8861\uFF0C\u4FDD\u969C\u82F1\u8D85\u3001\u6B27\u51A0\u548C PPV \u4E4B\u591C\u96F6\u7F13\u51B2\u3002" },
        { title: "\u5168\u9AD8\u6E05\u4E0E\u771F 4K \u8D85\u6E05", desc: "1080p \u4E0E 4K 60fps \u7545\u770B\u82F1\u56FD\u5A31\u4E50\u3001Sky Sports\u3001TNT Sports \u4E0E\u5F71\u9662\u9891\u9053\u3002" },
        { title: "\u82F1\u56FD\u53CA\u5168\u7403\u8986\u76D6", desc: "\u8986\u76D6\u82F1\u56FD\u5168\u5883\u3001\u6B27\u6D32\u53CA\u5168\u7403\u6D77\u5916\u534E\u4EBA\u548C\u82F1\u56FD\u7535\u89C6\u89C2\u4F17\u3002" },
        { title: "24/7 WhatsApp \u771F\u4EBA\u5BA2\u670D", desc: "\u968F\u65F6\u901A\u8FC7 WhatsApp (+44-7418-378240) \u83B7\u53D6\u5FEB\u901F\u5F00\u901A\u4E0E\u5B89\u88C5\u6307\u5BFC\u3002" }
      ],
      banner1Title: "\u5148\u514D\u8D39\u6D4B\u8BD5\uFF0C\u6EE1\u610F\u540E\u518D\u8BA2\u9605",
      banner1Sub: "\u4F7F\u7528\u514D\u8D39 6 \u5C0F\u65F6\u8BD5\u7528\u901A\u884C\u8BC1\uFF0C\u5728\u60A8\u7684\u7535\u89C6\u4E0A\u4EB2\u6D4B 4K \u6E05\u6670\u5EA6\u4E0E 7 \u5929\u8282\u76EE\u5355 EPG\u3002",
      banner1BtnPlans: "\u67E5\u770B\u8BA2\u9605\u5957\u9910",
      banner1BtnChannels: "\u6D4F\u89C8\u9891\u9053\u5217\u8868",
      suiteKicker: "\u5168\u80FD\u89C6\u542C\u4F53\u9A8C",
      suiteTitle: "\u76F4\u64AD\u4F53\u80B2\u3001\u9662\u7EBF\u5927\u7247\u4E0E\u82F1\u56FD\u9891\u9053\u4E00\u7AD9\u7545\u770B",
      suiteCards: [
        { title: "\u5168\u7403\u4F53\u80B2\u8D5B\u4E8B\u76F4\u64AD", desc: "\u82F1\u8D85\u3001\u6B27\u51A0\u3001F1\u3001UFC\u3001\u62F3\u51FB PPV\u3001\u6A44\u6984\u7403\u4E0E\u7F51\u7403 60fps \u6D41\u7545\u64AD\u653E\u3002" },
        { title: "15,739 \u90E8\u7535\u5F71\u4E0E\u5267\u96C6 VOD", desc: "\u6D77\u91CF\u70B9\u64AD\u7247\u5E93\u642D\u914D 1,743 \u4E2A\u4E13\u5C5E\u7535\u5F71\u5F71\u89C6\u9891\u9053\u3002" },
        { title: "7 \u5929 EPG \u4E0E\u56DE\u770B\u529F\u80FD", desc: "\u5B8C\u6574\u7535\u5B50\u8282\u76EE\u6307\u5357\uFF0C\u4E0D\u9519\u8FC7\u4EFB\u4F55\u7CBE\u5F69\u5F00\u7403\u4E0E\u70ED\u64AD\u5267\u3002" },
        { title: "99.9% \u9632\u5361\u987F\u5728\u7EBF\u7387", desc: "\u9AD8\u5BB9\u91CF\u82F1\u56FD\u53CA\u6B27\u6D32\u670D\u52A1\u5668\u96C6\u7FA4\uFF0C\u8F7B\u677E\u5E94\u5BF9\u6BD4\u8D5B\u9AD8\u5CF0\u3002" },
        { title: "\u6700\u591A 4 \u53F0\u8BBE\u5907 \xB7 \u989D\u5916 8 \u6298", desc: "\u5BA2\u5385\u7535\u89C6\u3001\u5367\u5BA4 Firestick \u4E0E\u624B\u673A\u540C\u6B65\u89C2\u770B\uFF0C\u6BCF\u589E\u4E00\u53F0\u7ACB\u51CF 20%\u3002" },
        { title: "\u52A0\u5BC6\u79C1\u5BC6\u8FDE\u63A5", desc: "\u652F\u6301 Xtream Codes \u4E0E M3U\uFF0C\u5168\u9762\u517C\u5BB9\u5404\u7C7B\u5BBD\u5E26\u4E0E VPN\u3002" }
      ],
      pricingKicker: "\u900F\u660E\u5B9A\u4EF7 \xB7 WhatsApp \u4E13\u5C5E\u4E0B\u5355",
      pricingTitleStart: "\u9009\u62E9\u60A8\u7684",
      pricingTitleHighlight: "\u7687\u5BB6\u8BA2\u9605\u5957\u9910",
      pricingSub: "\u65E0\u5408\u7EA6\u3001\u65E0\u9690\u85CF\u8D39\u7528\u3002\u901A\u8FC7 WhatsApp \u6781\u901F\u5F00\u901A 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E 15,739 \u90E8\u7535\u5F71\u5267\u96C6\u3002",
      bundleKicker: "\u591A\u8BBE\u5907\u7EC4\u5408 \xB7 \u6700\u591A 4 \u53F0\u8BBE\u5907",
      bundleTitle: "\u9009\u62E9\u8BBE\u5907\u6570\u91CF",
      bundleDiscountBadge: "\uFF08\u6BCF\u53F0\u989D\u5916\u8BBE\u5907\u7ACB\u51CF 20%\uFF09",
      bundleHintSingle: "\u6DFB\u52A0\u7B2C 2\u30013 \u6216 4 \u53F0\u8BBE\u5907\uFF0C\u6BCF\u53F0\u65B0\u589E\u8BBE\u5907\u81EA\u52A8\u4EAB 20% \u6298\u6263\u3002",
      bundleHintMultiPrefix: "\u5DF2\u81EA\u52A8\u4E3A\u60A8\u989D\u5916\u7684",
      bundleHintMultiSuffixSingle: "\u53F0\u8BBE\u5907\u7ACB\u51CF 20%\uFF01",
      bundleHintMultiSuffixPlural: "\u53F0\u8BBE\u5907\u7ACB\u51CF 20%\uFF01",
      deviceSingular: "\u53F0\u8BBE\u5907",
      devicePlural: "\u53F0\u8BBE\u5907",
      devShortSingular: "\u53F0",
      devShortPlural: "\u53F0",
      savePrefix: "\u7ACB\u7701",
      offExtraTag: "\u989D\u59168\u6298",
      moEq: "/\u6708\u6298\u5408",
      activeDeviceSingle: "1 \u53F0\u8BBE\u5907 \xB7 \u6700\u591A\u652F\u6301 4 \u53F0\uFF08\u989D\u5916\u4EAB 8 \u6298\uFF09",
      activeDevicesMulti: "\u53F0\u540C\u65F6\u5728\u7EBF \xB7 \u989D\u5916\u8BBE\u5907\u4EAB 8 \u6298",
      orderOnWhatsapp: "WhatsApp \u4E0B\u5355",
      planDurations: {
        "6-months": { duration: "6 \u4E2A\u6708", subtitle: "\u9002\u5408\u4F53\u9A8C\u5B8C\u6574\u8DB3\u7403\u4E0E\u4F53\u80B2\u8D5B\u5B63", periodLabel: "\u6BCF 6 \u4E2A\u6708" },
        "12-months": { duration: "12 \u4E2A\u6708", subtitle: "\u6700\u53D7\u6B22\u8FCE\u7684\u5168\u5E74 4K \u82F1\u56FD IPTV \u5957\u9910", badge: "\u8D85\u503C\u63A8\u8350", periodLabel: "\u6BCF 12 \u4E2A\u6708" },
        "24-months": { duration: "24 \u4E2A\u6708", subtitle: "\u9501\u5B9A\u4E24\u5E74\u8D85\u4F4E\u6708\u5747\u4EF7\u683C", badge: "\u6708\u5747\u6700\u4F4E", periodLabel: "\u6BCF 24 \u4E2A\u6708" }
      },
      trialStripTitle: "\u8FD8\u5728\u72B9\u8C6B\uFF1F\u514D\u8D39\u8BD5\u7528 Royal British IPTV 6 \u5C0F\u65F6",
      trialStripSub: "\u65E0\u9700\u4FE1\u7528\u5361\uFF0C\u76F4\u63A5\u5728\u60A8\u7684 Firestick \u6216\u667A\u80FD\u7535\u89C6\u4E0A\u6D4B\u8BD5 4K \u76F4\u64AD\u3002",
      trialStripBtn: "\u9886\u53D6 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528",
      categoriesKicker: "30,235 \u4E2A\u76F4\u64AD\u9891\u9053 \xB7 232 \u4E2A\u56FD\u5BB6",
      categoriesTitle: "\u4E30\u5BCC\u7684\u7535\u89C6\u9891\u9053\u5206\u7C7B",
      categoriesSub: "\u6DB5\u76D6 BBC\u3001ITV\u3001Sky Sports\u3001\u5F71\u9662\u9891\u9053\u53CA\u6B27\u6D32\u3001\u7F8E\u6D32\u3001\u4E9A\u6D32\u56FD\u9645\u9891\u9053\uFF0C\u914D 7 \u5929 EPG\u3002",
      categoriesBtnExplore: "\u63A2\u7D22\u5168\u90E8\u9891\u9053",
      categoriesBtnDevices: "\u67E5\u770B\u517C\u5BB9\u8BBE\u5907",
      channelsWord: "\u4E2A\u9891\u9053",
      moviesSeriesWord: "\u90E8\u7535\u5F71\u4E0E\u5267\u96C6",
      categoryNames: [
        "\u82F1\u56FD\u76F4\u64AD\u9891\u9053",
        "\u82F1\u56FD\u53CA\u5168\u7403 4K \u4F53\u80B2",
        "\u65B0\u95FB\u4E0E\u8D22\u7ECF\u9891\u9053",
        "\u7EFC\u5408\u5A31\u4E50\u9891\u9053",
        "\u97F3\u4E50\u4E0E\u6F14\u5531\u4F1A",
        "\u7535\u5F71\u4E0E\u9662\u7EBF\u9891\u9053",
        "\u7EAA\u5F55\u7247\u4E0E\u81EA\u7136",
        "\u6587\u5316\u4E0E\u751F\u6D3B",
        "\u5C11\u513F\u4E0E\u5BB6\u5EAD\u9891\u9053",
        "\u70B9\u64AD\u7535\u5F71\u4E0E\u5267\u96C6"
      ],
      stepsKicker: "3 \u5206\u949F\u5FEB\u901F\u5B89\u88C5",
      stepsTitle: "Royal British IPTV \u4F7F\u7528\u6D41\u7A0B",
      stepsSub: "\u65E0\u9700\u4E0A\u95E8\u5B89\u88C5\uFF0C\u4E09\u6B65\u5F00\u542F 4K \u76F4\u64AD\u7535\u89C6\u3002",
      steps: [
        { title: "\u9009\u62E9\u8BA2\u9605\u5957\u9910", desc: "\u9009\u62E9 6\u300112 \u6216 24 \u4E2A\u6708\u5957\u9910\uFF0C\u6216\u5148\u9886\u53D6\u514D\u8D39 6 \u5C0F\u65F6\u8BD5\u7528\u3002" },
        { title: "\u4EC5\u901A\u8FC7 WhatsApp \u4E0B\u5355", desc: "\u5728 WhatsApp (+44-7418-378240) \u786E\u8BA4\u5957\u9910\u4E0E\u8BBE\u5907\u6570\u91CF\uFF08\u6700\u591A 4 \u53F0\uFF0C\u989D\u5916 8 \u6298\uFF09\u3002" },
        { title: "\u767B\u5F55\u7ACB\u5373\u89C2\u770B", desc: "\u5728 IPTV Smarters\u3001TiviMate \u6216 IBO Player \u4E2D\u8F93\u5165\u8D26\u53F7\u5373\u53EF\u7545\u770B 4K\u3002" }
      ],
      chatWhatsappNow: "\u7ACB\u5373\u8054\u7CFB WhatsApp",
      banner2Title: "\u51C6\u5907\u597D\u5347\u7EA7\u60A8\u7684\u5BA2\u5385\u7535\u89C6\u4F53\u9A8C\u4E86\u5417\uFF1F",
      banner2Sub: "\u52A0\u5165\u4E07\u5343\u5BB6\u5EAD\uFF0C\u7545\u770B 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E 15,739 \u90E8\u7535\u5F71\u5267\u96C6\u3002",
      banner2BtnFrom: "\u7ACB\u5373\u8BA2\u9605 \u2014 \u4F4E\u81F3",
      banner2BtnGuide: "\u67E5\u770B\u5B89\u88C5\u6307\u5357",
      faqKicker: "\u5E38\u89C1\u95EE\u9898\u89E3\u7B54",
      faqTitle: "\u60A8\u9700\u8981\u4E86\u89E3\u7684\u4E00\u5207",
      faqs: [
        { id: "faq-1", question: "\u4EC0\u4E48\u662F Royal British IPTV UK\uFF1F", answer: "\u901A\u8FC7\u5BBD\u5E26\u7F51\u7EDC\u63D0\u4F9B 232 \u4E2A\u56FD\u5BB6 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u548C 15,739 \u90E8\u7535\u5F71\u5267\u96C6\uFF0C\u652F\u6301\u5168\u9AD8\u6E05\u4E0E 4K\u3002" },
        { id: "faq-2", question: "\u5957\u9910\u4EF7\u683C\u662F\u591A\u5C11\uFF1F", answer: "6 \u4E2A\u6708 \xA340\u300112 \u4E2A\u6708 \xA360\u300124 \u4E2A\u6708 \xA3100\uFF0C\u6700\u591A\u652F\u6301 4 \u53F0\u8BBE\u5907\uFF0C\u6BCF\u589E\u52A0\u4E00\u53F0\u7ACB\u51CF 20%\uFF0C\u5168\u90E8\u901A\u8FC7 WhatsApp \u4E0B\u5355\u3002" },
        { id: "faq-3", question: "\u53EF\u4EE5\u514D\u8D39\u8BD5\u7528\u5417\uFF1F", answer: "\u53EF\u4EE5\uFF01\u63D0\u4F9B 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528\uFF0C\u65E0\u9700\u4FE1\u7528\u5361\u3002" },
        { id: "faq-4", question: "\u652F\u6301\u54EA\u4E9B\u8BBE\u5907\uFF1F", answer: "\u652F\u6301 Firestick 4K\u3001\u4E09\u661F/LG \u667A\u80FD\u7535\u89C6\u3001Android TV\u3001Apple TV\u3001\u624B\u673A\u3001\u7535\u8111\u53CA MAG \u673A\u9876\u76D2\u3002" },
        { id: "faq-5", question: "\u6700\u591A\u652F\u6301\u51E0\u53F0\u8BBE\u5907\uFF1F", answer: "\u5355\u5957\u9910\u652F\u6301 1 \u81F3 4 \u53F0\u8BBE\u5907\u540C\u65F6\u89C2\u770B\uFF0C\u989D\u5916\u8BBE\u5907\u81EA\u52A8\u4EAB 8 \u6298\u3002" },
        { id: "faq-6", question: "WhatsApp \u4E0B\u5355\u540E\u591A\u4E45\u5F00\u901A\uFF1F", answer: "24/7 \u5BA2\u670D\u56E2\u961F\u901A\u5E38\u5728 2\u20133 \u5206\u949F\u5185\u4E3A\u60A8\u53D1\u9001\u767B\u5F55\u4FE1\u606F\u3002" }
      ]
    },
    reviews: {
      kicker: "\u771F\u5B9E\u7535\u89C6\u5B89\u88C5\u5B9E\u62CD",
      titleStart: "\u5BA2\u6237\u8BC4\u4EF7\u4E0E",
      titleHighlight: "\u771F\u5B9E\u7535\u89C6\u5B9E\u62CD\u56FE",
      sub: "\u67E5\u770B\u771F\u5B9E\u7528\u6237\u7684\u5BA2\u5385\u7535\u89C6\u8FD0\u884C\u5B9E\u62CD\uFF0C\u6BCF\u6761\u8BC4\u4EF7\u5747\u5305\u542B\u7535\u89C6\u7167\u7247\u3001\u59D3\u540D\u4E0E\u57CE\u5E02\u5E76\u7ECF\u5BA1\u6838\u53D1\u5E03\u3002",
      avgRating: "\u5E73\u5747\u8BC4\u5206",
      approvedReviews: "\u5DF2\u5BA1\u6838\u8BC4\u4EF7",
      placeReviewBtn: "\u53D1\u8868\u8BC4\u4EF7",
      viewTvPhoto: "\u67E5\u770B\u5B9E\u62CD\u56FE",
      verified: "\u5DF2\u8BA4\u8BC1",
      retryBtn: "\u91CD\u8BD5\u52A0\u8F7D",
      emptyTitle: "\u6210\u4E3A\u7B2C\u4E00\u4F4D\u5206\u4EAB\u7535\u89C6\u5B9E\u62CD\u7684\u7528\u6237\uFF01",
      emptySub: "\u4E0A\u4F20\u7535\u89C6\u5B9E\u62CD\u7167\u7247\u5E76\u586B\u5199\u59D3\u540D\u548C\u57CE\u5E02\uFF0C\u5BA1\u6838\u901A\u8FC7\u540E\u5373\u4F1A\u5C55\u793A\u3002",
      emptyBtn: "\u53D1\u5E03\u9996\u6761\u8BC4\u4EF7",
      bottomTitle: "\u5DF2\u7ECF\u5728\u7535\u89C6\u4E0A\u4F7F\u7528 Royal British IPTV\uFF1F",
      bottomSub: "\u62CD\u4E00\u5F20\u5C4F\u5E55\u7167\u7247\uFF0C\u586B\u597D\u59D3\u540D\u4E0E\u57CE\u5E02\uFF0C30 \u79D2\u5373\u53EF\u63D0\u4EA4\u3002",
      bottomBtn: "\u63D0\u4EA4\u60A8\u7684\u7535\u89C6\u8BC4\u4EF7",
      modalTitle: "\u63D0\u4EA4\u5BA2\u6237\u8BC4\u4EF7",
      modalSub: "\u5206\u4EAB\u60A8\u7684\u7535\u89C6\u7167\u7247\u3001\u59D3\u540D\u4E0E\u6240\u5728\u57CE\u5E02",
      labelName: "\u60A8\u7684\u59D3\u540D",
      labelCity: "\u6240\u5728\u57CE\u5E02",
      labelRating: "\u60A8\u7684\u8BC4\u5206",
      labelDevice: "\u4F7F\u7528\u7684\u7535\u89C6/\u8BBE\u5907",
      optionalTag: "\uFF08\u9009\u586B\uFF09",
      labelPhoto: "\u7535\u89C6\u64AD\u653E\u5B9E\u62CD\u7167\u7247",
      labelComment: "\u4F7F\u7528\u8BC4\u4EF7",
      submitBtn: "\u63D0\u4EA4\u5BA1\u6838",
      submittedTitle: "\u8BC4\u4EF7\u5DF2\u63D0\u4EA4\u7B49\u5F85\u5BA1\u6838",
      pendingBadge: "\u72B6\u6001\uFF1A\u5F85\u7BA1\u7406\u5458\u5BA1\u6838\u901A\u8FC7\u540E\u53D1\u5E03",
      backToSite: "\u8FD4\u56DE\u7F51\u7AD9",
      submitAnother: "\u518D\u63D0\u4EA4\u4E00\u6761"
    },
    checkout: {
      kicker: "WhatsApp \u76F4\u63A5\u4E0B\u5355",
      devicesLabel: "\u8BBE\u5907\u6570\u91CF\uFF08\u6700\u591A 4 \u53F0\uFF09",
      extraOffTag: "\u6BCF\u53F0\u989D\u5916\u8BBE\u5907\u4EAB 8 \u6298",
      totalPrice: "\u603B\u4EF7",
      youSavePrefix: "\u5DF2\u8282\u7701",
      activationTime: "3 \u5206\u949F\u6781\u901F\u5F00\u901A",
      activeDevice: "\u53F0\u6D3B\u8DC3\u8BBE\u5907",
      activeDevices: "\u53F0\u6D3B\u8DC3\u8BBE\u5907",
      selectDeviceLabel: "\u9009\u62E9\u60A8\u7684\u4E3B\u8981\u89C2\u770B\u8BBE\u5907",
      yourNameLabel: "\u60A8\u7684\u59D3\u540D",
      yourWhatsappLabel: "\u60A8\u7684 WhatsApp \u53F7\u7801",
      orderViaWhatsappPrefix: "WhatsApp \u8BA2\u8D2D",
      whatsappOnlyNote: "\u6240\u6709\u8BA2\u5355\u5747\u76F4\u8FDE WhatsApp (+44-7418-378240) \u6781\u901F\u5904\u7406\u3002",
      supportFooter: "24/7 WhatsApp \u5BA2\u670D",
      paymentFooter: "PayPal \xB7 \u94F6\u884C\u8F6C\u8D26 \xB7 \u52A0\u5BC6\u8D27\u5E01"
    },
    trialModal: {
      title: "\u514D\u8D39 6 \u5C0F\u65F6 UK IPTV \u8BD5\u7528",
      sub: "\u7545\u4EAB 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E 4K \u4F53\u80B2 \xB7 \u65E0\u9700\u4FE1\u7528\u5361",
      instantSetup: "\u6781\u901F\u5F00\u901A",
      channelsBadge: "30,235 \u4E2A\u9891\u9053",
      noCard: "\u65E0\u9700\u4FE1\u7528\u5361",
      step1: "1. \u9009\u62E9\u60A8\u7684\u8BBE\u5907",
      step2: "2. \u504F\u597D\u7684 IPTV \u64AD\u653E\u5668",
      step3: "3. \u63A5\u6536\u8D26\u53F7\u7684\u65B9\u5F0F",
      whatsappBtn: "\u901A\u8FC7 WhatsApp \u7ACB\u5373\u6FC0\u6D3B",
      generateCodeBtn: "\u751F\u6210\u8BD5\u7528\u53C2\u8003\u7801",
      readyTitle: "\u60A8\u7684\u8BD5\u7528\u901A\u884C\u8BC1\u5DF2\u5C31\u7EEA",
      refCodeLabel: "\u8BD5\u7528\u53C2\u8003\u7801",
      copy: "\u590D\u5236",
      copied: "\u5DF2\u590D\u5236",
      sendWhatsappBtn: "\u53D1\u9001\u81F3 WhatsApp",
      returnSite: "\u8FD4\u56DE\u7F51\u7AD9"
    },
    footer: {
      desc: "Royal British IPTV UK \u4E3A\u667A\u80FD\u7535\u89C6\u3001Firestick \u548C\u624B\u673A\u63D0\u4F9B 232 \u4E2A\u56FD\u5BB6 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E 15,739 \u90E8\u7535\u5F71\u5267\u96C6\u3002",
      liveChatBtn: "24/7 \u5728\u7EBF\u5BA2\u670D",
      exploreTitle: "\u63A2\u7D22 Royal IPTV",
      linkPlans: "\u8BA2\u9605\u5957\u9910 (\xA340\u2013\xA3100)",
      linkChannels: "30,235 \u76F4\u64AD\u9891\u9053\u76EE\u5F55",
      linkReviews: "\u5BA2\u6237\u7535\u89C6\u5B9E\u62CD\u8BC4\u4EF7",
      linkDevices: "\u517C\u5BB9\u8BBE\u5907\u4E0E\u8F6F\u4EF6",
      linkGuide: "4K \u5B89\u88C5\u4E0E\u9632\u5361\u987F\u6307\u5357",
      supportTitle: "\u5BA2\u6237\u652F\u6301",
      linkTrial: "\u514D\u8D39 6 \u5C0F\u65F6\u8BD5\u7528",
      linkBlog: "\u8D44\u8BAF\u535A\u5BA2\u4E0E\u6559\u7A0B",
      linkFaq: "\u5E38\u89C1\u95EE\u9898",
      linkContact: "24/7 \u5BA2\u670D\u4E2D\u5FC3",
      trialCardTitle: "\u5148\u514D\u8D39\u4F53\u9A8C\u518D\u8D2D\u4E70",
      trialCardSub: "\u514D\u8D39\u6D4B\u8BD5 30,235 \u4E2A\u9891\u9053\u4E0E 4K \u82F1\u8D85\u76F4\u64AD 6 \u5C0F\u65F6\uFF0C\u65E0\u9700\u94F6\u884C\u5361\u3002",
      trialCardBtn: "\u5F00\u542F 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528",
      paymentTitle: "\u652F\u6301\u7684\u652F\u4ED8\u65B9\u5F0F",
      bankTransfer: "\u82F1\u56FD\u94F6\u884C\u8F6C\u8D26",
      rights: "\u7248\u6743\u6240\u6709\u3002",
      encrypted: "\u52A0\u5BC6\u7A33\u5B9A\u4F20\u8F93",
      coverage: "\u4F26\u6566\u53CA\u5168\u7403\u8986\u76D6",
      reviewsFeed: "\u8BC4\u4EF7\u8BA2\u9605\u6E90"
    },
    contact: {
      kicker: "24/7 \u82F1\u56FD\u4E13\u5C5E\u5BA2\u670D\u4E2D\u5FC3",
      h1Start: "\u5168\u5929\u5019\u771F\u4EBA\u6280\u672F\u652F\u6301\uFF0C",
      h1Highlight: "\u6BD4\u8D5B\u65E5\u5168\u7A0B\u62A4\u822A",
      sub: "\u9700\u8981\u6781\u901F\u5F00\u901A Xtream Codes\u3001Firestick/\u667A\u80FD\u7535\u89C6\u5B89\u88C5\u534F\u52A9\u6216 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528\uFF1F\u8BF7\u76F4\u63A5\u901A\u8FC7 WhatsApp \u8054\u7CFB\u6211\u4EEC\u3002",
      sla1: "WhatsApp \u5E73\u5747\u54CD\u5E94",
      sla2: "Tawk.to \u5728\u7EBF\u5BA2\u670D",
      sla3: "\u70B9\u64AD\u7535\u5F71\u4E0E\u5267\u96C6",
      sla4: "\u4E13\u5C5E\u6280\u672F\u56E2\u961F",
      waBadge: "\u6700\u5FEB \xB7 \u6781\u901F\u6FC0\u6D3B",
      waTitle: "WhatsApp \u82F1\u56FD\u5BA2\u670D",
      waDesc: "\u76F4\u63A5\u53D1\u6D88\u606F\u83B7\u53D6 6 \u5C0F\u65F6\u8BD5\u7528\u8D26\u53F7\u3001\u5B89\u88C5\u6307\u5BFC\u6216\u652F\u4ED8\u94FE\u63A5\u3002",
      waBtn: "\u7ACB\u5373\u6253\u5F00 WhatsApp",
      chatBadge: "\u7F51\u7AD9\u5728\u7EBF\u5750\u5E2D",
      chatTitle: "24/7 \u7F51\u9875\u5728\u7EBF\u804A\u5929",
      chatSub: "\u7531 Tawk.to \u63D0\u4F9B\u652F\u6301",
      chatDesc: "\u5728\u6D4F\u89C8\u5668\u5185\u5373\u53EF\u5B9E\u65F6\u8054\u7CFB\u5BA2\u670D\u83B7\u53D6\u5206\u6B65\u5B89\u88C5\u5E2E\u52A9\u3002",
      chatBtn: "\u7ACB\u5373\u5F00\u59CB\u5728\u7EBF\u804A\u5929",
      emailTitle: "\u82F1\u56FD\u5B98\u65B9 WhatsApp \u5BA2\u670D",
      location: "\u82F1\u56FD \xB7 \u4F26\u6566",
      hours: "\u6BCF\u65E5 24 \u5C0F\u65F6\u8425\u4E1A",
      paymentsLabel: "\u652F\u4ED8\u65B9\u5F0F\uFF1A",
      formTitle: "\u63D0\u4EA4\u4F18\u5148\u54A8\u8BE2",
      formSub: "\u9009\u62E9\u54A8\u8BE2\u4E3B\u9898\u4E0E\u8BBE\u5907\uFF0C\u6211\u4EEC\u5C06\u5C3D\u5FEB\u56DE\u590D\u8BE6\u7EC6\u6307\u5BFC\u3002",
      privateBadge: "\u9690\u79C1\u52A0\u5BC6\u4FDD\u62A4",
      quickTopic: "\u5FEB\u6377\u4E3B\u9898",
      nameLabel: "\u60A8\u7684\u59D3\u540D",
      emailLabel: "WhatsApp \u53F7\u7801\uFF08\u53EF\u9009\uFF09",
      deviceLabel: "\u89C2\u770B\u8BBE\u5907",
      messageLabel: "\u8BF7\u63CF\u8FF0\u60A8\u7684\u9700\u6C42",
      submitBtn: "\u63D0\u4EA4\u4F18\u5148\u54A8\u8BE2"
    },
    freeTrialPage: {
      breadcrumbTrial: "\u514D\u8D39 6 \u5C0F\u65F6\u8BD5\u7528",
      kicker: "6 \u5C0F\u65F6\u5168\u529F\u80FD\u4F53\u9A8C \xB7 \u65E0\u9700\u4FE1\u7528\u5361",
      h1: "\u82F1\u56FD IPTV \u514D\u8D39\u8BD5\u7528 \u2014 6 \u5C0F\u65F6\u7545\u6D4B 30,235 \u4E2A\u76F4\u64AD\u9891\u9053\u4E0E 4K \u4F53\u80B2",
      sub: "\u4ED8\u8D39\u524D\u5148\u5728\u60A8\u7684 Firestick\u3001\u667A\u80FD\u7535\u89C6\u6216 Apple TV \u4E0A\u514D\u8D39\u5B9E\u6D4B\u9AD8\u901F\u9632\u5361\u987F\u670D\u52A1\u5668\u3002",
      waBtn: "\u901A\u8FC7 WhatsApp \u5F00\u542F 6 \u5C0F\u65F6\u8BD5\u7528",
      channelsBtn: "\u6D4F\u89C8 30,235 \u4E2A\u9891\u9053",
      formTitle: "\u6781\u901F\u7533\u8BF7 6 \u5C0F\u65F6\u514D\u8D39\u8BD5\u7528",
      formSub: "\u9009\u62E9\u60A8\u7684\u8BBE\u5907\u4E0E\u64AD\u653E\u5668\uFF0C\u4E00\u952E\u751F\u6210\u8BD5\u7528\u7801\u6216\u76F4\u8FDE WhatsApp\u3002",
      generateBtn: "\u751F\u6210\u514D\u8D39 6 \u5C0F\u65F6\u8BD5\u7528\u901A\u884C\u8BC1"
    },
    blog: {
      kicker: "Royal British IPTV \u7F16\u8F91\u90E8",
      title: "\u82F1\u56FD\u4F53\u80B2\u76F4\u64AD\u30014K \u5F71\u97F3\u4E0E IPTV \u6307\u5357",
      sub: "\u70ED\u95E8\u6BD4\u8D5B\u89C2\u8D5B\u6307\u5357\u3001Firestick/\u667A\u80FD\u7535\u89C6\u6559\u7A0B\u4E0E\u82F1\u56FD\u7535\u89C6\u8D8B\u52BF\u3002",
      searchPlaceholder: "\u641C\u7D22\u82F1\u8D85\u3001F1\u3001Firestick...",
      allCategory: "\u5168\u90E8",
      coverStory: "\u5C01\u9762\u63A8\u8350",
      readDispatch: "\u9605\u8BFB\u5168\u6587",
      latestBriefings: "\u6700\u65B0\u901F\u9012",
      backToBlog: "\u8FD4\u56DE\u535A\u5BA2\u5217\u8868",
      minRead: "\u5206\u949F\u9605\u8BFB",
      noResults: "\u672A\u627E\u5230\u76F8\u5173\u6587\u7AE0",
      showAllBtn: "\u663E\u793A\u5168\u90E8\u6587\u7AE0"
    }
  },
  pt: {
    nav: {
      reviews: "Avalia\xE7\xF5es",
      claimFreeTrial: "Teste Gr\xE1tis de 6 Horas",
      whatsappTooltip: "Suporte WhatsApp (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "Dezembro \xB7 Natal e Ano Novo:",
      ribbonBody: "Ho Ho Ho! Aproveite 20% OFF em cada dispositivo extra (at\xE9 4 telas) neste Natal.",
      badge: "Dezembro \xB7 Natal e Ano Novo",
      eyebrow: "Ho Ho Ho! Boas Festas do Papai Noel",
      headline: "Feliz Natal e Pr\xF3spero Ano Novo!",
      body: "De Londres nevada direto para a sua sala \u2014 desejamos um dezembro alegre, um Natal m\xE1gico e um Ano Novo brilhante com futebol de Boxing Day e 15.739 filmes e s\xE9ries em 4K.",
      perk1Label: "B\xF4nus Fam\xEDlia de Natal",
      perk1Title: "20% OFF em Cada Tela Extra",
      perk1Desc: "Adicione at\xE9 4 telas para toda a casa via WhatsApp.",
      perk2Label: "Presente de Natal e Ano Novo",
      perk2Title: "Passe Gr\xE1tis 4K de 6 Horas",
      perk2Desc: "30.235 canais ao vivo e 15.739 filmes e s\xE9ries \u2014 sem cart\xE3o.",
      ctaPlans: "Ver Planos Multi-Dispositivos",
      ctaTrial: "Teste Gr\xE1tis 6h"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 Streaming 4K e Full HD Anti-Freeze",
      h1Part1: "IPTV Reino Unido e",
      h1Highlight: "Planos British IPTV em 4K",
      heroDesc: "Assista a 30.235 canais ao vivo em 232 pa\xEDses, Premier League e esportes PPV em 4K 60fps, mais 15.739 filmes e s\xE9ries \u2014 pedidos exclusivos via WhatsApp com 20% OFF em telas extras.",
      ctaPrimary: "Escolher Plano IPTV",
      ctaTrial: "Iniciar Teste Gr\xE1tis 6h",
      statLiveChannels: "Canais ao Vivo",
      statCountries: "Pa\xEDses Cobertos",
      statMoviesSeries: "Filmes e S\xE9ries",
      whyKicker: "Qualidade 4K Premium",
      whyTitle: "Por Que Escolher a Royal British IPTV UK?",
      whySub: "Servidores dedicados no Reino Unido e Europa para zapping r\xE1pido e estabilidade total nos dias de jogo.",
      whyCards: [
        { title: "Streaming Anti-Freeze", desc: "Servidores UK e UE balanceados para Premier League, Champions e PPV sem travamentos." },
        { title: "Full HD e 4K UHD Real", desc: "Entretenimento brit\xE2nico, Sky Sports, TNT Sports e cinema em 1080p e 4K 60fps." },
        { title: "Cobertura UK e Global", desc: "Funciona perfeitamente no Reino Unido, Portugal, Brasil e no mundo todo." },
        { title: "Suporte WhatsApp 24/7", desc: "Ativa\xE7\xE3o humana imediata pelo WhatsApp (+44-7418-378240) a qualquer hora." }
      ],
      banner1Title: "Teste a Qualidade Antes de Assinar",
      banner1Sub: "Confira a estabilidade, guia EPG de 7 dias e esportes em 4K na sua TV com nosso teste gr\xE1tis de 6 horas.",
      banner1BtnPlans: "Ver Planos Royal",
      banner1BtnChannels: "Ver Canais",
      suiteKicker: "Entretenimento Completo",
      suiteTitle: "Todos os Esportes, Filmes e Canais em Um S\xF3 Lugar",
      suiteCards: [
        { title: "Todos os Esportes ao Vivo", desc: "Premier League, Champions, F1, UFC, Boxe PPV, Rugby e Golfe em 60fps." },
        { title: "15.739 Filmes e S\xE9ries VOD", desc: "Cat\xE1logo gigante sob demanda junto com 1.743 canais de cinema." },
        { title: "EPG 7 Dias e Catch-Up", desc: "Guia de programa\xE7\xE3o completo para nunca perder uma partida." },
        { title: "99,9% Uptime Anti-Freeze", desc: "Servidores de alta capacidade prontos para grandes eventos." },
        { title: "At\xE9 4 Telas \xB7 20% OFF Extra", desc: "Smart TV, Firestick e celular com 20% de desconto em cada dispositivo adicional." },
        { title: "Conex\xE3o Criptografada", desc: "Acesso seguro Xtream Codes e M3U compat\xEDvel com VPN." }
      ],
      pricingKicker: "Pre\xE7os Transparentes \xB7 Pedidos via WhatsApp",
      pricingTitleStart: "Escolha Seu",
      pricingTitleHighlight: "Plano Royal",
      pricingSub: "Sem contratos e sem taxas ocultas. Ativa\xE7\xE3o imediata no WhatsApp com 30.235 canais e 15.739 filmes e s\xE9ries.",
      bundleKicker: "Pacote Multi-Telas \xB7 M\xE1x. 4 Dispositivos",
      bundleTitle: "Selecione o N\xFAmero de Dispositivos",
      bundleDiscountBadge: "(20% OFF por Tela Extra)",
      bundleHintSingle: "Adicione 2\xAA, 3\xAA ou 4\xAA tela para desbloquear 20% de desconto autom\xE1tico em cada tela extra.",
      bundleHintMultiPrefix: "20% OFF aplicados automaticamente em",
      bundleHintMultiSuffixSingle: "dispositivo extra!",
      bundleHintMultiSuffixPlural: "dispositivos extras!",
      deviceSingular: "Dispositivo",
      devicePlural: "Dispositivos",
      devShortSingular: "Disp.",
      devShortPlural: "Disp.",
      savePrefix: "Economize",
      offExtraTag: "20% OFF Extra",
      moEq: "/m\xEAs eq.",
      activeDeviceSingle: "1 Tela Ativa \xB7 At\xE9 4 (20% OFF extra)",
      activeDevicesMulti: "Telas Simult\xE2neas \xB7 Extras 20% OFF",
      orderOnWhatsapp: "no WhatsApp",
      planDurations: {
        "6-months": { duration: "6 Meses", subtitle: "Ideal para uma temporada esportiva completa em 4K", periodLabel: "a cada 6 meses" },
        "12-months": { duration: "12 Meses", subtitle: "Nossa assinatura IPTV mais popular para o ano inteiro", badge: "Melhor Valor", periodLabel: "a cada 12 meses" },
        "24-months": { duration: "24 Meses", subtitle: "Menor pre\xE7o mensal garantido por dois anos inteiros", badge: "Menor Pre\xE7o Mensal", periodLabel: "a cada 24 meses" }
      },
      trialStripTitle: "Ainda em d\xFAvida? Teste Royal British IPTV Gr\xE1tis por 6 Horas",
      trialStripSub: "Sem cart\xE3o de cr\xE9dito. Teste esportes 4K e VOD no seu Firestick ou Smart TV.",
      trialStripBtn: "Pedir Teste Gr\xE1tis 6h",
      categoriesKicker: "30.235 Canais ao Vivo \xB7 232 Pa\xEDses",
      categoriesTitle: "Categorias de TV para Toda a Fam\xEDlia",
      categoriesSub: "De BBC, Sky Sports e cinema a canais portugueses, brasileiros, europeus e internacionais com EPG.",
      categoriesBtnExplore: "Explorar Todos os Canais",
      categoriesBtnDevices: "Dispositivos Compat\xEDveis",
      channelsWord: "Canais",
      moviesSeriesWord: "Filmes e S\xE9ries",
      categoryNames: [
        "Canais UK ao Vivo",
        "Esportes UK e Mundo 4K",
        "Not\xEDcias e Neg\xF3cios",
        "Entretenimento e Prime",
        "M\xFAsica e Shows",
        "Filmes e Cinema",
        "Document\xE1rios e Natureza",
        "Cultura e Estilo de Vida",
        "Infantil e Fam\xEDlia",
        "Filmes e S\xE9ries VOD"
      ],
      stepsKicker: "Instala\xE7\xE3o em 3 Minutos",
      stepsTitle: "Como Funciona a Royal British IPTV",
      stepsSub: "Sem t\xE9cnicos nem cabos \u2014 assista em 4K em tr\xEAs passos simples.",
      steps: [
        { title: "Escolha Seu Plano", desc: "Selecione 6, 12 ou 24 meses ou pe\xE7a primeiro o teste gr\xE1tis de 6 horas." },
        { title: "Pe\xE7a Apenas no WhatsApp", desc: "Confirme plano e dispositivos (at\xE9 4 com 20% OFF extra) no WhatsApp (+44-7418-378240)." },
        { title: "Entre e Assista", desc: "Insira Xtream Codes ou M3U no IPTV Smarters, TiviMate ou IBO Player." }
      ],
      chatWhatsappNow: "Falar no WhatsApp Agora",
      banner2Title: "Pronto para Transformar Sua TV?",
      banner2Sub: "Curta 30.235 canais, Premier League 4K, F1 e 15.739 filmes e s\xE9ries.",
      banner2BtnFrom: "Assinar Agora \u2014 A partir de",
      banner2BtnGuide: "Ler Guia de Instala\xE7\xE3o",
      faqKicker: "Perguntas Frequentes",
      faqTitle: "Tudo o Que Voc\xEA Precisa Saber",
      faqs: [
        { id: "faq-1", question: "O que \xE9 a Royal British IPTV UK?", answer: "Oferece 30.235 canais ao vivo de 232 pa\xEDses e 15.739 filmes e s\xE9ries em Full HD e 4K pela internet." },
        { id: "faq-2", question: "Quanto custam os planos?", answer: "6 Meses (\xA340), 12 Meses (\xA360) e 24 Meses (\xA3100), at\xE9 4 telas com 20% OFF em cada tela extra via WhatsApp." },
        { id: "faq-3", question: "Posso testar gr\xE1tis antes de assinar?", answer: "Sim! Teste gratuito de 6 horas sem cart\xE3o de cr\xE9dito." },
        { id: "faq-4", question: "Quais dispositivos funcionam?", answer: "Firestick 4K, Smart TV Samsung/LG, Android TV, Apple TV, celular, PC e MAG." },
        { id: "faq-5", question: "Quantas telas posso adicionar?", answer: "At\xE9 4 telas simult\xE2neas com 20% OFF autom\xE1tico em cada tela adicional." },
        { id: "faq-6", question: "Quanto tempo leva a ativa\xE7\xE3o?", answer: "2 a 3 minutos via WhatsApp 24/7 (+44-7418-378240)." }
      ]
    },
    reviews: {
      kicker: "Instala\xE7\xF5es Reais Verificadas",
      titleStart: "Avalia\xE7\xF5es de Clientes e",
      titleHighlight: "Fotos Reais de TV",
      sub: "Veja a Royal British IPTV funcionando em casas reais com foto da TV, nome e cidade verificados.",
      avgRating: "Nota M\xE9dia",
      approvedReviews: "Avalia\xE7\xF5es Aprovadas",
      placeReviewBtn: "Enviar Avalia\xE7\xE3o",
      viewTvPhoto: "Ver Foto da TV",
      verified: "Verificado",
      retryBtn: "Tentar Novamente",
      emptyTitle: "Seja o primeiro a enviar sua foto de TV!",
      emptySub: "Envie uma foto da tela com seu nome e cidade.",
      emptyBtn: "Enviar Primeira Avalia\xE7\xE3o",
      bottomTitle: "J\xE1 assiste \xE0 Royal British IPTV na sua TV?",
      bottomSub: "Tire uma foto da tela, informe nome e cidade e envie em 30 segundos.",
      bottomBtn: "Enviar Sua Avalia\xE7\xE3o",
      modalTitle: "Enviar Avalia\xE7\xE3o de Cliente",
      modalSub: "Compartilhe a foto da sua TV, nome e cidade",
      labelName: "Seu Nome",
      labelCity: "Sua Cidade",
      labelRating: "Sua Nota",
      labelDevice: "TV / Dispositivo Usado",
      optionalTag: "(Opcional)",
      labelPhoto: "Foto da Sua TV com Royal British IPTV",
      labelComment: "Sua Avalia\xE7\xE3o",
      submitBtn: "Enviar para Aprova\xE7\xE3o",
      submittedTitle: "Avalia\xE7\xE3o Enviada para Aprova\xE7\xE3o",
      pendingBadge: "Status: Aguardando aprova\xE7\xE3o do administrador",
      backToSite: "Voltar ao Site",
      submitAnother: "Enviar Outra Avalia\xE7\xE3o"
    },
    checkout: {
      kicker: "Pedido Direto no WhatsApp",
      devicesLabel: "N\xFAmero de Dispositivos (M\xE1x. 4)",
      extraOffTag: "20% OFF Cada Tela Extra",
      totalPrice: "Pre\xE7o Total",
      youSavePrefix: "Voc\xEA economiza",
      activationTime: "Ativa\xE7\xE3o em 3 min",
      activeDevice: "Tela Ativa",
      activeDevices: "Telas Ativas",
      selectDeviceLabel: "Selecione Seu Dispositivo Principal",
      yourNameLabel: "Seu Nome",
      yourWhatsappLabel: "Seu WhatsApp",
      orderViaWhatsappPrefix: "Pedir",
      whatsappOnlyNote: "Todos os pedidos s\xE3o finalizados diretamente no WhatsApp (+44-7418-378240).",
      supportFooter: "Suporte WhatsApp 24/7",
      paymentFooter: "PayPal \xB7 Transfer\xEAncia \xB7 Cripto"
    },
    trialModal: {
      title: "Teste Gr\xE1tis IPTV de 6 Horas",
      sub: "Acesso total a 30.235 canais e esportes 4K \xB7 Sem cart\xE3o",
      instantSetup: "Ativa\xE7\xE3o Imediata",
      channelsBadge: "30.235 Canais",
      noCard: "Sem Cart\xE3o",
      step1: "1. Escolha Seu Dispositivo",
      step2: "2. App IPTV Preferido",
      step3: "3. Onde enviar seu acesso?",
      whatsappBtn: "Ativar Agora no WhatsApp",
      generateCodeBtn: "Gerar C\xF3digo de Teste",
      readyTitle: "Seu Passe de Teste Est\xE1 Pronto",
      refCodeLabel: "C\xF3digo de Refer\xEAncia",
      copy: "Copiar",
      copied: "Copiado",
      sendWhatsappBtn: "Enviar C\xF3digo no WhatsApp",
      returnSite: "Voltar ao Site"
    },
    footer: {
      desc: "Royal British IPTV UK oferece 30.235 canais ao vivo em 232 pa\xEDses e 15.739 filmes e s\xE9ries em 4K para Smart TV, Firestick e celular.",
      liveChatBtn: "Chat ao Vivo 24/7",
      exploreTitle: "Explorar Royal IPTV",
      linkPlans: "Planos (\xA340\u2013\xA3100)",
      linkChannels: "Diret\xF3rio de 30.235 Canais",
      linkReviews: "Avalia\xE7\xF5es e Fotos TV",
      linkDevices: "Dispositivos e Apps",
      linkGuide: "Guia 4K Anti-Freeze",
      supportTitle: "Suporte",
      linkTrial: "Teste Gr\xE1tis 6 Horas",
      linkBlog: "Blog e Guias",
      linkFaq: "Perguntas Frequentes",
      linkContact: "Suporte 24/7",
      trialCardTitle: "Teste Gr\xE1tis Antes de Comprar",
      trialCardSub: "Teste 30.235 canais e Premier League em 4K por 6 horas sem cart\xE3o.",
      trialCardBtn: "Iniciar Teste Gr\xE1tis 6h",
      paymentTitle: "Pagamentos Aceitos",
      bankTransfer: "Transfer\xEAncia Banc\xE1ria UK",
      rights: "Todos os direitos reservados.",
      encrypted: "Streams Criptografados",
      coverage: "Londres e Cobertura Global",
      reviewsFeed: "Feed de Avalia\xE7\xF5es"
    },
    contact: {
      kicker: "Atendimento Especializado 24/7",
      h1Start: "Suporte Humano Real,",
      h1Highlight: "Dia e Noite de Jogo",
      sub: "Precisa de ativa\xE7\xE3o Xtream Codes, ajuda no Firestick/Smart TV ou teste gr\xE1tis de 6h? Fale conosco diretamente via WhatsApp.",
      sla1: "Resposta WhatsApp",
      sla2: "Chat Tawk.to Online",
      sla3: "Filmes e S\xE9ries VOD",
      sla4: "Equipe T\xE9cnica Dedicada",
      waBadge: "Mais R\xE1pido \xB7 Ativa\xE7\xE3o Imediata",
      waTitle: "Suporte WhatsApp UK",
      waDesc: "Envie mensagem para c\xF3digos de teste 6h, instala\xE7\xE3o ou pagamento.",
      waBtn: "Abrir WhatsApp Agora",
      chatBadge: "Atendente Online",
      chatTitle: "Chat ao Vivo 24/7",
      chatSub: "Via Tawk.to",
      chatDesc: "Inicie o chat no navegador para suporte passo a passo.",
      chatBtn: "Iniciar Chat Agora",
      emailTitle: "Atendimento Oficial WhatsApp UK",
      location: "Londres, Reino Unido",
      hours: "Aberto 24 Horas",
      paymentsLabel: "Pagamentos:",
      formTitle: "Enviar Consulta Priorit\xE1ria",
      formSub: "Selecione seu assunto e dispositivo para atendimento r\xE1pido.",
      privateBadge: "Privado e Criptografado",
      quickTopic: "Assunto R\xE1pido",
      nameLabel: "Seu Nome",
      emailLabel: "N\xFAmero do WhatsApp (Opcional)",
      deviceLabel: "Dispositivo",
      messageLabel: "Como podemos ajudar?",
      submitBtn: "Enviar Mensagem"
    },
    freeTrialPage: {
      breadcrumbTrial: "Teste Gr\xE1tis IPTV 6h",
      kicker: "Acesso Total 6 Horas \xB7 Sem Cart\xE3o",
      h1: "Teste Gr\xE1tis IPTV UK \u2014 Teste 30.235 Canais e Esportes 4K por 6 Horas",
      sub: "Teste nossos servidores anti-freeze no Firestick, Smart TV ou Apple TV antes de assinar.",
      waBtn: "Ativar Teste 6h no WhatsApp",
      channelsBtn: "Explorar 30.235 Canais",
      formTitle: "Solicita\xE7\xE3o de Teste 6h",
      formSub: "Selecione dispositivo e aplicativo para gerar seu passe gr\xE1tis.",
      generateBtn: "Gerar Passe de Teste 6h"
    },
    blog: {
      kicker: "Editorial Royal British IPTV",
      title: "Guias de Esportes UK, Streaming 4K e IPTV",
      sub: "Guias de jogos, tutoriais para Firestick e Smart TV e novidades de TV.",
      searchPlaceholder: "Pesquisar Premier League, F1, Firestick...",
      allCategory: "Todos",
      coverStory: "Destaque",
      readDispatch: "Ler Artigo",
      latestBriefings: "\xDAltimos Guias",
      backToBlog: "Voltar ao Blog",
      minRead: "min de leitura",
      noResults: "Nenhum artigo encontrado",
      showAllBtn: "Mostrar Todos"
    }
  },
  hu: {
    nav: {
      reviews: "V\xE9lem\xE9nyek",
      claimFreeTrial: "Ingyenes 6 \xD3r\xE1s Pr\xF3ba",
      whatsappTooltip: "WhatsApp \xDCgyf\xE9lszolg\xE1lat (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "December \xB7 Kar\xE1csony \xE9s \xDAj\xE9v:",
      ribbonBody: "Ho Ho Ho! 20% KEDVEZM\xC9NY minden tov\xE1bbi eszk\xF6zre (ak\xE1r 4 k\xE9perny\u0151ig) az \xFCnnepekre.",
      badge: "December \xB7 Kar\xE1csony \xE9s \xDAj\xE9v",
      eyebrow: "Ho Ho Ho! \xDCnnepi \xDCdv\xF6zlet a Mikul\xE1st\xF3l",
      headline: "Boldog Kar\xE1csonyt \xE9s \xDAj \xC9vet!",
      body: "A havas London feletti sz\xE1nr\xF3l egyenesen a nappalij\xE1ba \u2014 boldog decembert, var\xE1zslatos kar\xE1csonyt \xE9s sikeres \xFAj \xE9vet k\xEDv\xE1nunk 4K sporttal \xE9s 15 739 filmmel \xE9s sorozattal!",
      perk1Label: "\xDCnnepi Csal\xE1di B\xF3nusz",
      perk1Title: "20% Kedvezm\xE9ny Minden Extra Eszk\xF6zre",
      perk1Desc: "Adjon hozz\xE1 ak\xE1r 4 k\xE9perny\u0151t WhatsAppon kereszt\xFCl.",
      perk2Label: "Kar\xE1csonyi \xE9s \xDAj\xE9vi Aj\xE1nd\xE9k",
      perk2Title: "Ingyenes 6 \xD3r\xE1s 4K Pr\xF3bab\xE9rlet",
      perk2Desc: "30 235 \xE9l\u0151 csatorna \xE9s 15 739 film \xE9s sorozat \u2014 k\xE1rtya n\xE9lk\xFCl.",
      ctaPlans: "\xDCnnepi Csomagok Megtekint\xE9se",
      ctaTrial: "6 \xD3r\xE1s Pr\xF3ba"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 Anti-Freeze 4K \xE9s Full HD Streaming",
      h1Part1: "Egyes\xFClt Kir\xE1lys\xE1g IPTV \xE9s",
      h1Highlight: "Brit 4K IPTV El\u0151fizet\xE9sek",
      heroDesc: "Streameljen 30 235 \xE9l\u0151 brit \xE9s nemzetk\xF6zi csatorn\xE1t 232 orsz\xE1gb\xF3l, Premier League \xE9s PPV sportokat 4K 60fps min\u0151s\xE9gben, plusz 15 739 filmet \xE9s sorozatot \u2014 rendel\xE9s WhatsAppon, 20% kedvezm\xE9nnyel minden extra eszk\xF6zre.",
      ctaPrimary: "IPTV Csomag V\xE1laszt\xE1sa",
      ctaTrial: "Ingyenes 6 \xD3r\xE1s Pr\xF3ba",
      statLiveChannels: "\xC9l\u0151 TV Csatorna",
      statCountries: "El\xE9rhet\u0151 Orsz\xE1g",
      statMoviesSeries: "Film \xE9s Sorozat",
      whyKicker: "Pr\xE9mium 4K Stabilit\xE1s",
      whyTitle: "Mi\xE9rt V\xE1lassza a Royal British IPTV UK-t?",
      whySub: "Dedik\xE1lt UK \xE9s EU szerverek azonnali csatornav\xE1lt\xE1ssal \xE9s akad\xE1smentes meccsnapi teljes\xEDtm\xE9nnyel.",
      whyCards: [
        { title: "Anti-Freeze Streaming", desc: "UK \xE9s EU szerverh\xE1l\xF3zat akad\xE1smentes Premier League \xE9s BL est\xE9khez." },
        { title: "Full HD \xE9s Val\xF3di 4K UHD", desc: "\xC9lvezze a brit sportokat, filmeket \xE9s m\u0171sorokat 1080p \xE9s 4K 60fps min\u0151s\xE9gben." },
        { title: "UK \xE9s Glob\xE1lis El\xE9r\xE9s", desc: "Megb\xEDzhat\xF3 m\u0171k\xF6d\xE9s az Egyes\xFClt Kir\xE1lys\xE1gban, Magyarorsz\xE1gon \xE9s vil\xE1gszerte." },
        { title: "24/7 WhatsApp T\xE1mogat\xE1s", desc: "Azonnali aktiv\xE1l\xE1s \xE9s seg\xEDts\xE9g WhatsAppon (+44-7418-378240) a nap 24 \xF3r\xE1j\xE1ban." }
      ],
      banner1Title: "Tesztelje a Min\u0151s\xE9get El\u0151fizet\xE9s El\u0151tt",
      banner1Sub: "Pr\xF3b\xE1lja ki a 4K sportokat \xE9s a 7 napos EPG-t saj\xE1t t\xE9v\xE9j\xE9n 6 \xF3r\xE1s ingyenes teszt\xFCnkkel.",
      banner1BtnPlans: "Csomagok Megtekint\xE9se",
      banner1BtnChannels: "Csatorn\xE1k B\xF6ng\xE9sz\xE9se",
      suiteKicker: "Teljes Sz\xF3rakoztat\xE1s",
      suiteTitle: "Minden \xC9l\u0151 Sport, Film \xE9s TV Csatorna Egy Helyen",
      suiteCards: [
        { title: "Minden \xC9l\u0151 Sport", desc: "Premier League, BL, F1, UFC, Box PPV, R\xF6gbi \xE9s Golf 60fps-ben." },
        { title: "15 739 Film \xE9s Sorozat VOD", desc: "Hatalmas filmt\xE1r \xE9s 1 743 mozicsatorna egy csomagban." },
        { title: "7 Napos EPG \xE9s Visszan\xE9z\xE9s", desc: "Teljes m\u0171sor\xFAjs\xE1g, hogy egyetlen meccsr\u0151l se maradjon le." },
        { title: "99,9% Anti-Freeze \xDCzemid\u0151", desc: "Nagy kapacit\xE1s\xFA eur\xF3pai szerverek cs\xFAcsid\u0151ben is." },
        { title: "Ak\xE1r 4 Eszk\xF6z \xB7 20% Extra Kedvezm\xE9ny", desc: "Smart TV, Firestick \xE9s mobil \u2014 20% kedvezm\xE9ny minden tov\xE1bbi eszk\xF6zre." },
        { title: "Titkos\xEDtott Kapcsolat", desc: "Biztons\xE1gos Xtream Codes \xE9s M3U el\xE9r\xE9s VPN-t\xE1mogat\xE1ssal." }
      ],
      pricingKicker: "\xC1tl\xE1that\xF3 \xC1rak \xB7 WhatsApp Rendel\xE9s",
      pricingTitleStart: "V\xE1lassza Ki",
      pricingTitleHighlight: "Royal Csomagj\xE1t",
      pricingSub: "Szerz\u0151d\xE9s \xE9s rejtett k\xF6lts\xE9gek n\xE9lk\xFCl. Azonnali WhatsApp aktiv\xE1l\xE1s 30 235 csatorn\xE1val \xE9s 15 739 filmmel.",
      bundleKicker: "T\xF6bbeszk\xF6z\xF6s Csomag \xB7 Max. 4 Eszk\xF6z",
      bundleTitle: "V\xE1lassza Ki az Eszk\xF6z\xF6k Sz\xE1m\xE1t",
      bundleDiscountBadge: "(20% KEDVEZM\xC9NY Minden Extra Eszk\xF6zre)",
      bundleHintSingle: "Adjon hozz\xE1 2., 3. vagy 4. k\xE9perny\u0151t, \xE9s automatikusan 20% kedvezm\xE9nyt kap minden extra eszk\xF6zre.",
      bundleHintMultiPrefix: "20% kedvezm\xE9ny automatikusan alkalmazva:",
      bundleHintMultiSuffixSingle: "extra eszk\xF6z!",
      bundleHintMultiSuffixPlural: "extra eszk\xF6z!",
      deviceSingular: "Eszk\xF6z",
      devicePlural: "Eszk\xF6z",
      devShortSingular: "Eszk.",
      devShortPlural: "Eszk.",
      savePrefix: "Megtakar\xEDt\xE1s",
      offExtraTag: "20% Extra Kedv.",
      moEq: "/h\xF3 ekv.",
      activeDeviceSingle: "1 Akt\xEDv Eszk\xF6z \xB7 Ak\xE1r 4 (20% kedv.)",
      activeDevicesMulti: "Egyidej\u0171 Eszk\xF6z \xB7 Extra 20% Kedv.",
      orderOnWhatsapp: "WhatsAppon",
      planDurations: {
        "6-months": { duration: "6 H\xF3nap", subtitle: "Ide\xE1lis egy teljes sportszezon kipr\xF3b\xE1l\xE1s\xE1hoz", periodLabel: "6 havonta" },
        "12-months": { duration: "12 H\xF3nap", subtitle: "Legn\xE9pszer\u0171bb \xE9ves 4K IPTV csomagunk", badge: "Legjobb \xC9rt\xE9k", periodLabel: "12 havonta" },
        "24-months": { duration: "24 H\xF3nap", subtitle: "A legalacsonyabb havi d\xEDj k\xE9t teljes \xE9vre", badge: "Legalacsonyabb Havid\xEDj", periodLabel: "24 havonta" }
      },
      trialStripTitle: "M\xE9g bizonytalan? Pr\xF3b\xE1lja ki 6 \xF3r\xE1ig ingyen!",
      trialStripSub: "Bankk\xE1rtya n\xE9lk\xFCl tesztelheti a 4K sportokat \xE9s a VOD k\xEDn\xE1latot.",
      trialStripBtn: "6 \xD3r\xE1s Pr\xF3ba Ig\xE9nyl\xE9se",
      categoriesKicker: "30 235 \xC9l\u0151 Csatorna \xB7 232 Orsz\xE1g",
      categoriesTitle: "TV Kateg\xF3ri\xE1k Minden Otthonba",
      categoriesSub: "BBC, Sky Sports, mozicsatorn\xE1k, valamint magyar, eur\xF3pai \xE9s nemzetk\xF6zi csomagok 7 napos EPG-vel.",
      categoriesBtnExplore: "\xD6sszes Csatorna",
      categoriesBtnDevices: "T\xE1mogatott Eszk\xF6z\xF6k",
      channelsWord: "Csatorna",
      moviesSeriesWord: "Film \xE9s Sorozat",
      categoryNames: [
        "UK \xC9l\u0151 Ad\xE1sok",
        "UK \xE9s Vil\xE1g Sport 4K",
        "H\xEDrek \xE9s \xDCzlet",
        "Sz\xF3rakoz\xE1s \xE9s Prime",
        "Zene \xE9s Koncertek",
        "Filmek \xE9s Mozi",
        "Dokumentum \xE9s Term\xE9szet",
        "Kult\xFAra \xE9s \xC9letm\xF3d",
        "Gyerek \xE9s Csal\xE1d",
        "On-Demand Filmek \xE9s Sorozatok"
      ],
      stepsKicker: "Gyors 3 Perces Be\xE1ll\xEDt\xE1s",
      stepsTitle: "Hogyan M\u0171k\xF6dik a Royal British IPTV?",
      stepsSub: "Szerel\u0151 n\xE9lk\xFCl, h\xE1rom egyszer\u0171 l\xE9p\xE9sben indul a 4K TV.",
      steps: [
        { title: "V\xE1lasszon Csomagot", desc: "V\xE1lasszon 6, 12 vagy 24 h\xF3napot, vagy k\xE9rjen 6 \xF3r\xE1s pr\xF3b\xE1t." },
        { title: "Rendel\xE9s Csak WhatsAppon", desc: "Er\u0151s\xEDtse meg csomagj\xE1t \xE9s eszk\xF6zeit (max. 4, 20% extra kedv.) WhatsAppon (+44-7418-378240)." },
        { title: "Bejelentkez\xE9s \xE9s N\xE9z\u0151\xE9lm\xE9ny", desc: "Adja meg az Xtream Codes vagy M3U adatokat az IPTV Smarters, TiviMate vagy IBO Player appban." }
      ],
      chatWhatsappNow: "Cseveg\xE9s WhatsAppon",
      banner2Title: "K\xE9szen \xC1ll a 4K TV \xC9lm\xE9nyre?",
      banner2Sub: "Csatlakozzon \xE9s \xE9lvezze a 30 235 csatorn\xE1t \xE9s 15 739 filmet \xE9s sorozatot.",
      banner2BtnFrom: "El\u0151fizet\xE9s \u2014 M\xE1r",
      banner2BtnGuide: "Be\xE1ll\xEDt\xE1si \xDAtmutat\xF3",
      faqKicker: "Gyakori K\xE9rd\xE9sek",
      faqTitle: "Minden Fontos Tudnival\xF3",
      faqs: [
        { id: "faq-1", question: "Mi a Royal British IPTV UK?", answer: "30 235 \xE9l\u0151 TV csatorn\xE1t (232 orsz\xE1g) \xE9s 15 739 filmet \xE9s sorozatot k\xEDn\xE1l Full HD \xE9s 4K min\u0151s\xE9gben." },
        { id: "faq-2", question: "Mennyibe ker\xFClnek a csomagok?", answer: "6 h\xF3nap \xA340, 12 h\xF3nap \xA360, 24 h\xF3nap \xA3100 \u2014 ak\xE1r 4 eszk\xF6zzel, 20% kedvezm\xE9nnyel minden extra eszk\xF6zre WhatsAppon." },
        { id: "faq-3", question: "Van ingyenes pr\xF3baid\u0151szak?", answer: "Igen, 6 \xF3r\xE1s ingyenes teszt bankk\xE1rtya n\xE9lk\xFCl." },
        { id: "faq-4", question: "Mely eszk\xF6z\xF6k\xF6n m\u0171k\xF6dik?", answer: "Firestick 4K, Samsung/LG Smart TV, Android TV, Apple TV, telefon, PC \xE9s MAG." },
        { id: "faq-5", question: "H\xE1ny eszk\xF6zt adhatok hozz\xE1?", answer: "Ak\xE1r 4 egyidej\u0171 eszk\xF6zt, 20% kedvezm\xE9nnyel minden extra eszk\xF6zre." },
        { id: "faq-6", question: "Mennyi id\u0151 az aktiv\xE1l\xE1s?", answer: "2\u20133 perc alatt WhatsAppon (+44-7418-378240) a nap 24 \xF3r\xE1j\xE1ban." }
      ]
    },
    reviews: {
      kicker: "Ellen\u0151rz\xF6tt TV Fot\xF3k",
      titleStart: "\xDCgyf\xE9lv\xE9lem\xE9nyek \xE9s",
      titleHighlight: "Val\xF3di TV Fot\xF3k",
      sub: "N\xE9zze meg \xFCgyfeleink val\xF3di TV fot\xF3it n\xE9vvel \xE9s v\xE1rossal, adminisztr\xE1tori ellen\u0151rz\xE9ssel.",
      avgRating: "\xC1tlagos \xC9rt\xE9kel\xE9s",
      approvedReviews: "J\xF3v\xE1hagyott V\xE9lem\xE9ny",
      placeReviewBtn: "V\xE9lem\xE9ny \xCDr\xE1sa",
      viewTvPhoto: "TV Fot\xF3 Megtekint\xE9se",
      verified: "Ellen\u0151rz\xF6tt",
      retryBtn: "\xDAjrapr\xF3b\xE1l\xE1s",
      emptyTitle: "Ossza meg els\u0151k\xE9nt TV fot\xF3j\xE1t!",
      emptySub: "T\xF6lts\xF6n fel egy k\xE9pet t\xE9v\xE9j\xE9r\u0151l nev\xE9vel \xE9s v\xE1ros\xE1val.",
      emptyBtn: "Els\u0151 V\xE9lem\xE9ny K\xFCld\xE9se",
      bottomTitle: "M\xE1r haszn\xE1lja a Royal British IPTV-t?",
      bottomSub: "K\xE9sz\xEDtsen egy fot\xF3t a k\xE9perny\u0151r\u0151l \xE9s k\xFCldje be 30 m\xE1sodperc alatt.",
      bottomBtn: "TV V\xE9lem\xE9ny Bek\xFCld\xE9se",
      modalTitle: "\xDCgyf\xE9lv\xE9lem\xE9ny Bek\xFCld\xE9se",
      modalSub: "Ossza meg TV fot\xF3j\xE1t, nev\xE9t \xE9s v\xE1ros\xE1t",
      labelName: "Az \xD6n Neve",
      labelCity: "V\xE1ros",
      labelRating: "\xC9rt\xE9kel\xE9s",
      labelDevice: "Haszn\xE1lt TV / Eszk\xF6z",
      optionalTag: "(Opcion\xE1lis)",
      labelPhoto: "Fot\xF3 a TV-r\u0151l",
      labelComment: "V\xE9lem\xE9nye",
      submitBtn: "K\xFCld\xE9s J\xF3v\xE1hagy\xE1sra",
      submittedTitle: "V\xE9lem\xE9ny Bek\xFCldve",
      pendingBadge: "\xC1llapot: Adminisztr\xE1tori j\xF3v\xE1hagy\xE1sra v\xE1r",
      backToSite: "Vissza az Oldalra",
      submitAnother: "\xDAjabb V\xE9lem\xE9ny K\xFCld\xE9se"
    },
    checkout: {
      kicker: "K\xF6zvetlen WhatsApp Rendel\xE9s",
      devicesLabel: "Eszk\xF6z\xF6k Sz\xE1ma (Max. 4)",
      extraOffTag: "20% Kedv. Extra Eszk\xF6zre",
      totalPrice: "V\xE9g\xF6sszeg",
      youSavePrefix: "Megtakar\xEDt\xE1s",
      activationTime: "3 Perces Aktiv\xE1l\xE1s",
      activeDevice: "Akt\xEDv Eszk\xF6z",
      activeDevices: "Akt\xEDv Eszk\xF6z",
      selectDeviceLabel: "F\u0151 Eszk\xF6z Kiv\xE1laszt\xE1sa",
      yourNameLabel: "Az \xD6n Neve",
      yourWhatsappLabel: "WhatsApp Sz\xE1ma",
      orderViaWhatsappPrefix: "Rendel\xE9s",
      whatsappOnlyNote: "Minden rendel\xE9s k\xF6zvetlen\xFCl WhatsAppon (+44-7418-378240) t\xF6rt\xE9nik.",
      supportFooter: "24/7 WhatsApp T\xE1mogat\xE1s",
      paymentFooter: "PayPal \xB7 \xC1tutal\xE1s \xB7 Kripto"
    },
    trialModal: {
      title: "Ingyenes 6 \xD3r\xE1s IPTV Pr\xF3ba",
      sub: "30 235 \xE9l\u0151 csatorna \xE9s 4K sport \xB7 Bankk\xE1rtya n\xE9lk\xFCl",
      instantSetup: "Azonnali Be\xE1ll\xEDt\xE1s",
      channelsBadge: "30 235 Csatorna",
      noCard: "K\xE1rtya N\xE9lk\xFCl",
      step1: "1. V\xE1lasszon Eszk\xF6zt",
      step2: "2. Kedvelt IPTV Alkalmaz\xE1s",
      step3: "3. Hova k\xFCldj\xFCk a bel\xE9p\xE9st?",
      whatsappBtn: "Aktiv\xE1l\xE1s WhatsAppon",
      generateCodeBtn: "Pr\xF3bak\xF3d L\xE9trehoz\xE1sa",
      readyTitle: "Pr\xF3bab\xE9rlete Elk\xE9sz\xFClt",
      refCodeLabel: "Referenciak\xF3d",
      copy: "M\xE1sol\xE1s",
      copied: "M\xE1solva",
      sendWhatsappBtn: "K\xF3d K\xFCld\xE9se WhatsAppon",
      returnSite: "Vissza az Oldalra"
    },
    footer: {
      desc: "A Royal British IPTV UK 30 235 \xE9l\u0151 csatorn\xE1t (232 orsz\xE1g) \xE9s 15 739 filmet \xE9s sorozatot k\xEDn\xE1l 4K min\u0151s\xE9gben.",
      liveChatBtn: "24/7 \xC9l\u0151 Chat",
      exploreTitle: "Fedezze Fel",
      linkPlans: "Csomagok (\xA340\u2013\xA3100)",
      linkChannels: "30 235 \xC9l\u0151 Csatorna",
      linkReviews: "\xDCgyf\xE9lv\xE9lem\xE9nyek \xE9s Fot\xF3k",
      linkDevices: "Eszk\xF6z\xF6k \xE9s Appok",
      linkGuide: "4K Be\xE1ll\xEDt\xE1si \xDAtmutat\xF3",
      supportTitle: "T\xE1mogat\xE1s",
      linkTrial: "Ingyenes 6 \xD3r\xE1s Pr\xF3ba",
      linkBlog: "Blog \xE9s \xDAtmutat\xF3k",
      linkFaq: "Gyakori K\xE9rd\xE9sek",
      linkContact: "24/7 \xDCgyf\xE9lszolg\xE1lat",
      trialCardTitle: "Pr\xF3b\xE1lja Ki Ingyen",
      trialCardSub: "Tesztelje 6 \xF3r\xE1n \xE1t a 30 235 csatorn\xE1t bankk\xE1rtya n\xE9lk\xFCl.",
      trialCardBtn: "6 \xD3r\xE1s Pr\xF3ba Ind\xEDt\xE1sa",
      paymentTitle: "Elfogadott Fizet\xE9si M\xF3dok",
      bankTransfer: "UK Banki \xC1tutal\xE1s",
      rights: "Minden jog fenntartva.",
      encrypted: "Titkos\xEDtott Adatfolyam",
      coverage: "London \xE9s Glob\xE1lis Lefedetts\xE9g",
      reviewsFeed: "V\xE9lem\xE9nyek Feed"
    },
    contact: {
      kicker: "24/7 \xDCgyf\xE9lszolg\xE1lat",
      h1Start: "Val\xF3di Emberi Seg\xEDts\xE9g,",
      h1Highlight: "\xC9jjel-Nappal",
      sub: "Seg\xEDts\xE9gre van sz\xFCks\xE9ge aktiv\xE1l\xE1sban, Firestick/Smart TV be\xE1ll\xEDt\xE1sban vagy 6 \xF3r\xE1s pr\xF3b\xE1ban? \xCDrjon nek\xFCnk k\xF6zvetlen\xFCl WhatsAppon.",
      sla1: "\xC1tl. WhatsApp V\xE1lasz",
      sla2: "\xC9l\u0151 Tawk.to Chat",
      sla3: "VOD Filmek \xE9s Sorozatok",
      sla4: "Dedik\xE1lt M\xE9rn\xF6ki Csapat",
      waBadge: "Leggyorsabb \xB7 Azonnali Aktiv\xE1l\xE1s",
      waTitle: "WhatsApp UK T\xE1mogat\xE1s",
      waDesc: "\xCDrjon k\xF6zvetlen\xFCl 6 \xF3r\xE1s pr\xF3b\xE1\xE9rt vagy fizet\xE9si link\xE9rt.",
      waBtn: "WhatsApp Megnyit\xE1sa",
      chatBadge: "\xC9l\u0151 \xDCgyint\xE9z\u0151",
      chatTitle: "24/7 \xC9l\u0151 Weboldal Chat",
      chatSub: "Tawk.to rendszerrel",
      chatDesc: "Ind\xEDtson b\xF6ng\xE9sz\u0151s chatet azonnali be\xE1ll\xEDt\xE1si seg\xEDts\xE9g\xE9rt.",
      chatBtn: "\xC9l\u0151 Chat Ind\xEDt\xE1sa",
      emailTitle: "Hivatalos UK WhatsApp \xDCgyf\xE9lszolg\xE1lat",
      location: "London, Egyes\xFClt Kir\xE1lys\xE1g",
      hours: "Napi 24 \xD3r\xE1ban Nyitva",
      paymentsLabel: "Fizet\xE9s:",
      formTitle: "Els\u0151bbs\xE9gi \xDCzenet K\xFCld\xE9se",
      formSub: "V\xE1lassza ki a t\xE9m\xE1t \xE9s eszk\xF6z\xE9t a gyors v\xE1laszhoz.",
      privateBadge: "Priv\xE1t \xE9s Titkos\xEDtott",
      quickTopic: "Gyors T\xE9ma",
      nameLabel: "Neve",
      emailLabel: "WhatsApp Sz\xE1m (Opcion\xE1lis)",
      deviceLabel: "Eszk\xF6z",
      messageLabel: "Miben seg\xEDthet\xFCnk?",
      submitBtn: "\xDCzenet K\xFCld\xE9se"
    },
    freeTrialPage: {
      breadcrumbTrial: "Ingyenes 6 \xD3r\xE1s Pr\xF3ba",
      kicker: "6 \xD3r\xE1s Teljes Hozz\xE1f\xE9r\xE9s \xB7 Bankk\xE1rtya N\xE9lk\xFCl",
      h1: "Ingyenes IPTV Pr\xF3ba UK \u2014 Teszteljen 30 235 Csatorn\xE1t \xE9s 4K Sportot 6 \xD3r\xE1n \xC1t",
      sub: "Pr\xF3b\xE1lja ki szervereinket saj\xE1t Firestick, Smart TV vagy Apple TV eszk\xF6z\xE9n fizet\xE9s el\u0151tt.",
      waBtn: "6 \xD3r\xE1s Pr\xF3ba WhatsAppon",
      channelsBtn: "30 235 Csatorna B\xF6ng\xE9sz\xE9se",
      formTitle: "Azonnali 6 \xD3r\xE1s Pr\xF3baig\xE9nyl\xE9s",
      formSub: "V\xE1lassza ki eszk\xF6z\xE9t \xE9s alkalmaz\xE1s\xE1t az ingyenes k\xF3dhoz.",
      generateBtn: "Ingyenes 6 \xD3r\xE1s Pr\xF3bak\xF3d K\xE9r\xE9se"
    },
    blog: {
      kicker: "Royal British IPTV Szerkeszt\u0151s\xE9g",
      title: "UK Sport, 4K Streaming \xE9s IPTV \xDAtmutat\xF3k",
      sub: "Meccskalauzok, Firestick \xE9s Smart TV le\xEDr\xE1sok \xE9s legfrissebb TV trendek.",
      searchPlaceholder: "Keres\xE9s: Premier League, F1, Firestick...",
      allCategory: "Mind",
      coverStory: "Kiemelt Cikk",
      readDispatch: "Cikk Olvas\xE1sa",
      latestBriefings: "Legfrissebb Cikkek",
      backToBlog: "Vissza a Bloghoz",
      minRead: "perc olvas\xE1s",
      noResults: "Nincs tal\xE1lat",
      showAllBtn: "\xD6sszes Cikk"
    }
  },
  pl: {
    nav: {
      reviews: "Opinie",
      claimFreeTrial: "Darmowy Test 6 Godzin",
      whatsappTooltip: "Wsparcie WhatsApp (+44-7418-378240)"
    },
    festive: {
      ribbonPrefix: "Grudzie\u0144 \xB7 Bo\u017Ce Narodzenie i Nowy Rok:",
      ribbonBody: "Ho Ho Ho! Zyskaj 20% ZNI\u017BKI na ka\u017Cde dodatkowe urz\u0105dzenie (do 4 ekran\xF3w) na \u015Bwi\u0119ta.",
      badge: "Grudzie\u0144 \xB7 \u015Awi\u0119ta i Nowy Rok",
      eyebrow: "Ho Ho Ho! \u015Awi\u0105teczne \u017Byczenia od Miko\u0142aja",
      headline: "Weso\u0142ych \u015Awi\u0105t i Szcz\u0119\u015Bliwego Nowego Roku!",
      body: "Z za\u015Bnie\u017Conego Londynu prosto na ekran w Twoim salonie \u2014 \u017Cyczymy wspania\u0142ego grudnia, magicznych \u015Bwi\u0105t i udanego Nowego Roku z futbolem Boxing Day oraz 15 739 filmami i serialami w 4K.",
      perk1Label: "\u015Awi\u0105teczny Bonus Rodzinny",
      perk1Title: "20% Taniej za Ka\u017Cde Dodatkowe Urz\u0105dzenie",
      perk1Desc: "Dodaj do 4 ekran\xF3w dla ca\u0142ego domu przez WhatsApp.",
      perk2Label: "Prezent \u015Awi\u0105teczny i Noworoczny",
      perk2Title: "Darmowy 6-Godzinny Test 4K",
      perk2Desc: "30 235 kana\u0142\xF3w na \u017Cywo i 15 739 film\xF3w i seriali \u2014 bez karty.",
      ctaPlans: "Zobacz Plany Multi-Device",
      ctaTrial: "Darmowy Test 6h"
    },
    home: {
      eyebrow: "Royal British IPTV UK \xB7 Streaming 4K i Full HD Anti-Freeze",
      h1Part1: "Telewizja IPTV UK i",
      h1Highlight: "Plany British IPTV 4K",
      heroDesc: "Ogl\u0105daj 30 235 kana\u0142\xF3w na \u017Cywo z 232 kraj\xF3w, Premier League i sport PPV w 4K 60fps oraz 15 739 film\xF3w i seriali \u2014 zam\xF3wienia wy\u0142\u0105cznie przez WhatsApp z 20% rabatu na dodatkowe ekrany.",
      ctaPrimary: "Wybierz Plan IPTV",
      ctaTrial: "Rozpocznij Darmowy Test 6h",
      statLiveChannels: "Kana\u0142\xF3w TV na \u017Bywo",
      statCountries: "Obs\u0142ugiwanych Kraj\xF3w",
      statMoviesSeries: "Film\xF3w i Seriali",
      whyKicker: "Stworzone z My\u015Bl\u0105 o Jako\u015Bci 4K",
      whyTitle: "Dlaczego Royal British IPTV UK?",
      whySub: "Dedykowane serwery w UK i Europie zapewniaj\u0105 b\u0142yskawiczne prze\u0142\u0105czanie kana\u0142\xF3w i stabilno\u015B\u0107 w dni meczowe.",
      whyCards: [
        { title: "Streaming Anti-Freeze", desc: "Serwery UK i UE gwarantuj\u0105 p\u0142ynne transmisje Premier League, Ligi Mistrz\xF3w i PPV." },
        { title: "Full HD i Prawdziwe 4K UHD", desc: "Ogl\u0105daj Sky Sports, TNT Sports, rozrywk\u0119 i kino w 1080p i 4K 60fps." },
        { title: "Zasi\u0119g w UK i na \u015Awiecie", desc: "Pe\u0142ne dzia\u0142anie w Wielkiej Brytanii, Polsce, Europie i na ca\u0142ym \u015Bwiecie." },
        { title: "Wsparcie WhatsApp 24/7", desc: "Natychmiastowa aktywacja i pomoc przez WhatsApp (+44-7418-378240) przez ca\u0142\u0105 dob\u0119." }
      ],
      banner1Title: "Sprawd\u017A Jako\u015B\u0107 Przed Zakupem",
      banner1Sub: "Przetestuj stabilno\u015B\u0107, 7-dniowe EPG i sport 4K na w\u0142asnym TV dzi\u0119ki darmowemu testowi 6h.",
      banner1BtnPlans: "Zobacz Plany Royal",
      banner1BtnChannels: "Przegl\u0105daj Kana\u0142y",
      suiteKicker: "Pe\u0142ny Pakiet Rozrywki",
      suiteTitle: "Wszystkie Transmisje Sportowe, Filmy i Kana\u0142y w Jednym Miejscu",
      suiteCards: [
        { title: "Sport na \u017Bywo w 60fps", desc: "Premier League, Liga Mistrz\xF3w, F1, UFC, Boks PPV, Rugby i Golf." },
        { title: "15 739 Film\xF3w i Seriali VOD", desc: "Ogromna biblioteka VOD oraz 1 743 kana\u0142y filmowe." },
        { title: "7-Dniowe EPG i Catch-Up", desc: "Pe\u0142ny przewodnik telewizyjny dla najwa\u017Cniejszych kana\u0142\xF3w." },
        { title: "99,9% Stabilno\u015Bci Anti-Freeze", desc: "Wydajna infrastruktura gotowa na szczytowe obci\u0105\u017Cenia." },
        { title: "Do 4 Urz\u0105dze\u0144 \xB7 20% Rabatu", desc: "Smart TV, Firestick i telefon \u2014 automatycznie 20% taniej za ka\u017Cde kolejne urz\u0105dzenie." },
        { title: "Szyfrowane Po\u0142\u0105czenie", desc: "Bezpieczne dane Xtream Codes i M3U kompatybilne z VPN." }
      ],
      pricingKicker: "Przejrzyste Ceny \xB7 Zam\xF3wienia WhatsApp",
      pricingTitleStart: "Wybierz Sw\xF3j",
      pricingTitleHighlight: "Plan Royal",
      pricingSub: "Bez um\xF3w i ukrytych koszt\xF3w. Natychmiastowa aktywacja przez WhatsApp z 30 235 kana\u0142ami i 15 739 filmami.",
      bundleKicker: "Pakiet Multi-Device \xB7 Maks. 4 Urz\u0105dzenia",
      bundleTitle: "Wybierz Liczb\u0119 Urz\u0105dze\u0144",
      bundleDiscountBadge: "(20% ZNI\u017BKI na Ka\u017Cde Extra Urz\u0105dzenie)",
      bundleHintSingle: "Dodaj 2., 3. lub 4. ekran, aby automatycznie otrzyma\u0107 20% zni\u017Cki na ka\u017Cde dodatkowe urz\u0105dzenie.",
      bundleHintMultiPrefix: "Automatycznie naliczono 20% rabatu na",
      bundleHintMultiSuffixSingle: "dodatkowe urz\u0105dzenie!",
      bundleHintMultiSuffixPlural: "dodatkowe urz\u0105dzenia!",
      deviceSingular: "Urz\u0105dzenie",
      devicePlural: "Urz\u0105dzenia",
      devShortSingular: "Urz.",
      devShortPlural: "Urz.",
      savePrefix: "Oszcz\u0119dzasz",
      offExtraTag: "20% Rabatu Extra",
      moEq: "/mies. \u015Br.",
      activeDeviceSingle: "1 Aktywne Urz\u0105dzenie \xB7 Do 4 (20% taniej)",
      activeDevicesMulti: "Jednoczesne Ekrany \xB7 Extra 20% Taniej",
      orderOnWhatsapp: "przez WhatsApp",
      planDurations: {
        "6-months": { duration: "6 Miesi\u0119cy", subtitle: "Idealny pakiet na pe\u0142n\u0105 rund\u0119 rozgrywek 4K", periodLabel: "co 6 miesi\u0119cy" },
        "12-months": { duration: "12 Miesi\u0119cy", subtitle: "Najpopularniejszy roczny abonament British IPTV", badge: "Najlepszy Wyb\xF3r", periodLabel: "co 12 miesi\u0119cy" },
        "24-months": { duration: "24 Miesi\u0105ce", subtitle: "Najni\u017Csza cena miesi\u0119czna gwarantowana przez 2 lata", badge: "Najni\u017Csza Cena/Mies.", periodLabel: "co 24 miesi\u0105ce" }
      },
      trialStripTitle: "Nie jeste\u015B pewien? Przetestuj Royal British IPTV za darmo przez 6 godzin",
      trialStripSub: "Bez karty p\u0142atniczej. Sprawd\u017A sport 4K i VOD na Firestick lub Smart TV.",
      trialStripBtn: "Odbierz Darmowy Test 6h",
      categoriesKicker: "30 235 Kana\u0142\xF3w na \u017Bywo \xB7 232 Kraje",
      categoriesTitle: "Kategorie Telewizyjne dla Ca\u0142ej Rodziny",
      categoriesSub: "Od BBC, Sky Sports i kana\u0142\xF3w filmowych po pakiety polskie, europejskie i mi\u0119dzynarodowe z EPG.",
      categoriesBtnExplore: "Zobacz Wszystkie Kana\u0142y",
      categoriesBtnDevices: "Obs\u0142ugiwane Urz\u0105dzenia",
      channelsWord: "Kana\u0142\xF3w",
      moviesSeriesWord: "Film\xF3w i Seriali",
      categoryNames: [
        "Brytyjskie Kana\u0142y na \u017Bywo",
        "Sport UK i \u015Awiat 4K",
        "Wiadomo\u015Bci i Biznes",
        "Rozrywka i Prime",
        "Muzyka i Koncerty",
        "Filmy i Kino",
        "Dokumenty i Natura",
        "Kultura i Styl \u017Bycia",
        "Dla Dzieci i Rodziny",
        "Filmy i Seriale VOD"
      ],
      stepsKicker: "Szybka Konfiguracja w 3 Minuty",
      stepsTitle: "Jak Dzia\u0142a Royal British IPTV",
      stepsSub: "Bez instalatora i kabli \u2014 zacznij ogl\u0105da\u0107 w 4K w trzech krokach.",
      steps: [
        { title: "Wybierz Plan", desc: "Wybierz 6, 12 lub 24 miesi\u0105ce albo darmowy test 6-godzinny." },
        { title: "Zam\xF3w na WhatsApp", desc: "Potwierd\u017A plan i liczb\u0119 ekran\xF3w (do 4 z 20% rabatem) na WhatsApp (+44-7418-378240)." },
        { title: "Zaloguj si\u0119 i Ogl\u0105daj", desc: "Wpisz dane Xtream Codes lub M3U w IPTV Smarters, TiviMate lub IBO Player." }
      ],
      chatWhatsappNow: "Napisz na WhatsApp",
      banner2Title: "Gotowy na Now\u0105 Jako\u015B\u0107 Telewizji w Salonie?",
      banner2Sub: "Ogl\u0105daj 30 235 kana\u0142\xF3w, Premier League 4K, F1 i 15 739 film\xF3w i seriali.",
      banner2BtnFrom: "Subskrybuj \u2014 Od",
      banner2BtnGuide: "Przeczytaj Poradnik",
      faqKicker: "Najcz\u0119stsze Pytania",
      faqTitle: "Wszystko, Co Warto Wiedzie\u0107",
      faqs: [
        { id: "faq-1", question: "Czym jest Royal British IPTV UK?", answer: "Us\u0142uga dostarczaj\u0105ca 30 235 kana\u0142\xF3w z 232 kraj\xF3w oraz 15 739 film\xF3w i seriali w Full HD i 4K przez internet." },
        { id: "faq-2", question: "Ile kosztuj\u0105 pakiety?", answer: "6 miesi\u0119cy \xA340, 12 miesi\u0119cy \xA360, 24 miesi\u0105ce \xA3100 \u2014 do 4 urz\u0105dze\u0144 z 20% rabatu na ka\u017Cde dodatkowe przez WhatsApp." },
        { id: "faq-3", question: "Czy mog\u0119 otrzyma\u0107 darmowy test?", answer: "Tak, oferujemy 6-godzinny bezp\u0142atny test bez karty p\u0142atniczej." },
        { id: "faq-4", question: "Jakie urz\u0105dzenia s\u0105 obs\u0142ugiwane?", answer: "Firestick 4K, Samsung/LG Smart TV, Android TV, Apple TV, telefony, PC, Mac oraz MAG." },
        { id: "faq-5", question: "Ile urz\u0105dze\u0144 mog\u0119 doda\u0107?", answer: "Od 1 do 4 ekran\xF3w jednocze\u015Bnie z automatyczn\u0105 zni\u017Ck\u0105 20% na ka\u017Cde dodatkowe urz\u0105dzenie." },
        { id: "faq-6", question: "Jak szybko nast\u0119puje aktywacja?", answer: "W 2\u20133 minuty przez nasz ca\u0142odobowy WhatsApp (+44-7418-378240)." }
      ]
    },
    reviews: {
      kicker: "Zweryfikowane Instalacje TV",
      titleStart: "Opinie Klient\xF3w i",
      titleHighlight: "Prawdziwe Zdj\u0119cia TV",
      sub: "Zobacz Royal British IPTV na ekranach naszych klient\xF3w. Ka\u017Cda opinia zawiera zdj\u0119cie TV, imi\u0119 i miasto po weryfikacji.",
      avgRating: "\u015Arednia Ocena",
      approvedReviews: "Zatwierdzone Opinie",
      placeReviewBtn: "Dodaj Opini\u0119",
      viewTvPhoto: "Zobacz Zdj\u0119cie TV",
      verified: "Zweryfikowano",
      retryBtn: "Spr\xF3buj Ponownie",
      emptyTitle: "Podziel si\u0119 jako pierwszy zdj\u0119ciem swojego TV!",
      emptySub: "Prze\u015Blij zdj\u0119cie ekranu z imieniem i miastem.",
      emptyBtn: "Dodaj Pierwsz\u0105 Opini\u0119",
      bottomTitle: "Ogl\u0105dasz ju\u017C Royal British IPTV na swoim TV?",
      bottomSub: "Zr\xF3b zdj\u0119cie ekranu, wpisz imi\u0119 i miasto i wy\u015Blij w 30 sekund.",
      bottomBtn: "Wy\u015Blij Swoj\u0105 Opini\u0119",
      modalTitle: "Dodaj Opini\u0119 Klienta",
      modalSub: "Udost\u0119pnij zdj\u0119cie TV, imi\u0119 i miasto",
      labelName: "Twoje Imi\u0119",
      labelCity: "Twoje Miasto",
      labelRating: "Twoja Ocena",
      labelDevice: "U\u017Cywane Urz\u0105dzenie / TV",
      optionalTag: "(Opcjonalnie)",
      labelPhoto: "Zdj\u0119cie Twojego TV z Royal British IPTV",
      labelComment: "Twoja Opinia",
      submitBtn: "Wy\u015Blij do Akceptacji",
      submittedTitle: "Opinia Wys\u0142ana do Akceptacji",
      pendingBadge: "Status: Oczekuje na akceptacj\u0119 administratora",
      backToSite: "Wr\xF3\u0107 na Stron\u0119",
      submitAnother: "Dodaj Kolejn\u0105 Opini\u0119"
    },
    checkout: {
      kicker: "Zam\xF3wienie Przez WhatsApp",
      devicesLabel: "Liczba Urz\u0105dze\u0144 (Maks. 4)",
      extraOffTag: "20% Taniej za Extra Ekran",
      totalPrice: "Cena Ca\u0142kowita",
      youSavePrefix: "Oszcz\u0119dzasz",
      activationTime: "Aktywacja w 3 min",
      activeDevice: "Aktywne Urz\u0105dzenie",
      activeDevices: "Aktywne Urz\u0105dzenia",
      selectDeviceLabel: "Wybierz G\u0142\xF3wne Urz\u0105dzenie",
      yourNameLabel: "Twoje Imi\u0119",
      yourWhatsappLabel: "Tw\xF3j Numer WhatsApp",
      orderViaWhatsappPrefix: "Zam\xF3w",
      whatsappOnlyNote: "Wszystkie zam\xF3wienia realizujemy bezpo\u015Brednio przez WhatsApp (+44-7418-378240).",
      supportFooter: "Wsparcie WhatsApp 24/7",
      paymentFooter: "PayPal \xB7 Przelew \xB7 Krypto"
    },
    trialModal: {
      title: "Darmowy 6-Godzinny Test IPTV",
      sub: "Pe\u0142ny dost\u0119p do 30 235 kana\u0142\xF3w i sportu 4K \xB7 Bez karty",
      instantSetup: "Natychmiastowy Start",
      channelsBadge: "30 235 Kana\u0142\xF3w",
      noCard: "Bez Karty",
      step1: "1. Wybierz Urz\u0105dzenie",
      step2: "2. Preferowana Aplikacja IPTV",
      step3: "3. Gdzie wys\u0142a\u0107 dane logowania?",
      whatsappBtn: "Aktywuj Natychmiast na WhatsApp",
      generateCodeBtn: "Wygeneruj Kod Testowy",
      readyTitle: "Tw\xF3j Kod Testowy Jest Gotowy",
      refCodeLabel: "Kod Referencyjny",
      copy: "Kopiuj",
      copied: "Skopiowano",
      sendWhatsappBtn: "Wy\u015Blij Kod na WhatsApp",
      returnSite: "Wr\xF3\u0107 na Stron\u0119"
    },
    footer: {
      desc: "Royal British IPTV UK dostarcza 30 235 kana\u0142\xF3w z 232 kraj\xF3w i 15 739 film\xF3w i seriali w 4K na Smart TV, Firestick i telefon.",
      liveChatBtn: "Czat na \u017Bywo 24/7",
      exploreTitle: "Odkryj Royal IPTV",
      linkPlans: "Plany (\xA340\u2013\xA3100)",
      linkChannels: "Lista 30 235 Kana\u0142\xF3w",
      linkReviews: "Opinie i Zdj\u0119cia TV",
      linkDevices: "Urz\u0105dzenia i Aplikacje",
      linkGuide: "Poradnik 4K Anti-Freeze",
      supportTitle: "Wsparcie",
      linkTrial: "Darmowy Test 6 Godzin",
      linkBlog: "Blog i Poradniki",
      linkFaq: "Najcz\u0119stsze Pytania",
      linkContact: "Kontakt 24/7",
      trialCardTitle: "Przetestuj Za Darmo",
      trialCardSub: "Sprawd\u017A 30 235 kana\u0142\xF3w i sport 4K przez 6 godzin bez karty.",
      trialCardBtn: "Rozpocznij Test 6h",
      paymentTitle: "Akceptowane Metody P\u0142atno\u015Bci",
      bankTransfer: "Przelew Bankowy UK",
      rights: "Wszelkie prawa zastrze\u017Cone.",
      encrypted: "Szyfrowane Strumienie",
      coverage: "Londyn i Zasi\u0119g Globalny",
      reviewsFeed: "Kana\u0142 Opinii"
    },
    contact: {
      kicker: "Ca\u0142odobowe Wsparcie 24/7",
      h1Start: "Prawdziwe Wsparcie Ludzi,",
      h1Highlight: "W Dzie\u0144 i w Wieczory Meczowe",
      sub: "Potrzebujesz aktywacji Xtream Codes, pomocy z Firestick/Smart TV lub 6-godzinnego testu? Napisz do nas bezpo\u015Brednio na WhatsApp.",
      sla1: "\u015Ar. Czas Odp. WhatsApp",
      sla2: "Czat Tawk.to Online",
      sla3: "Filmy i Seriale VOD",
      sla4: "Zesp\xF3\u0142 Techniczny",
      waBadge: "Najszybsze \xB7 Natychmiastowa Aktywacja",
      waTitle: "Wsparcie WhatsApp UK",
      waDesc: "Napisz po dane testowe 6h, konfiguracj\u0119 lub link do p\u0142atno\u015Bci.",
      waBtn: "Otw\xF3rz WhatsApp",
      chatBadge: "Konsultant Online",
      chatTitle: "Czat na \u017Bywo 24/7",
      chatSub: "Obs\u0142ugiwany przez Tawk.to",
      chatDesc: "Rozpocznij czat w przegl\u0105darce i uzyskaj pomoc krok po kroku.",
      chatBtn: "Uruchom Czat Teraz",
      emailTitle: "Oficjalne Wsparcie WhatsApp UK",
      location: "Londyn, Wielka Brytania",
      hours: "Czynne 24h na Dob\u0119",
      paymentsLabel: "P\u0142atno\u015Bci:",
      formTitle: "Wy\u015Blij Wiadomo\u015B\u0107 Priorytetow\u0105",
      formSub: "Wybierz temat i urz\u0105dzenie, a odpowiemy ze wskaz\xF3wkami.",
      privateBadge: "Prywatne i Szyfrowane",
      quickTopic: "Szybki Temat",
      nameLabel: "Twoje Imi\u0119",
      emailLabel: "Numer WhatsApp (Opcjonalnie)",
      deviceLabel: "Urz\u0105dzenie",
      messageLabel: "W czym mo\u017Cemy pom\xF3c?",
      submitBtn: "Wy\u015Blij Zapytanie"
    },
    freeTrialPage: {
      breadcrumbTrial: "Darmowy Test IPTV 6h",
      kicker: "Pe\u0142ny Dost\u0119p na 6 Godzin \xB7 Bez Karty",
      h1: "Darmowy Test IPTV UK \u2014 Przetestuj 30 235 Kana\u0142\xF3w i Sport 4K przez 6 Godzin",
      sub: "Sprawd\u017A serwery anti-freeze na Firestick, Smart TV lub Apple TV zanim zap\u0142acisz.",
      waBtn: "Rozpocznij Test 6h na WhatsApp",
      channelsBtn: "Przegl\u0105daj 30 235 Kana\u0142\xF3w",
      formTitle: "Natychmiastowy Wniosek o Test 6h",
      formSub: "Wybierz urz\u0105dzenie i aplikacj\u0119, aby uzyska\u0107 darmowy dost\u0119p.",
      generateBtn: "Wygeneruj Darmowy Test 6h"
    },
    blog: {
      kicker: "Redakcja Royal British IPTV",
      title: "Poradniki Sportu UK, 4K i IPTV",
      sub: "Przewodniki meczowe, poradniki Firestick i Smart TV oraz nowo\u015Bci telewizyjne.",
      searchPlaceholder: "Szukaj Premier League, F1, Firestick...",
      allCategory: "Wszystkie",
      coverStory: "Temat Numeru",
      readDispatch: "Czytaj Artyku\u0142",
      latestBriefings: "Najnowsze Wpisy",
      backToBlog: "Powr\xF3t do Bloga",
      minRead: "min czytania",
      noResults: "Brak pasuj\u0105cych artyku\u0142\xF3w",
      showAllBtn: "Poka\u017C Wszystkie"
    }
  }
};
function getGlobalStrings(code) {
  return GLOBAL_STRINGS[code] || GLOBAL_STRINGS.en;
}

// src/seo/catalogSeo.ts
function slugifyCatalogName(input) {
  return String(input || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/-{2,}/g, "-");
}
function buildCountrySlug(country, allCountries) {
  const base = slugifyCatalogName(country.name) || slugifyCatalogName(country.code) || "country";
  let slug = base;
  if (allCountries) {
    const duplicate = allCountries.some(
      (c) => c.code !== country.code && slugifyCatalogName(c.name) === base
    );
    if (duplicate) {
      slug = `${base}-${slugifyCatalogName(country.code)}`;
    }
  }
  return slug.endsWith("-iptv") ? slug : `${slug}-iptv`;
}
function stripCountryIptvSuffix(slug) {
  return String(slug || "").trim().toLowerCase().replace(/-iptv$/i, "");
}
function buildCategorySlug(categoryName) {
  return slugifyCatalogName(categoryName) || "general";
}
function buildMovieSlug(movie, allMovies) {
  const base = slugifyCatalogName(movie.year ? `${movie.title}-${movie.year}` : movie.title);
  if (allMovies) {
    const duplicate = allMovies.some(
      (m) => m.id !== movie.id && slugifyCatalogName(m.year ? `${m.title}-${m.year}` : m.title) === base
    );
    if (duplicate) {
      return `${base}-${slugifyCatalogName(movie.id)}`;
    }
  }
  return base || slugifyCatalogName(movie.id);
}
function buildSeriesSlug(seriesItem, allSeries) {
  const base = slugifyCatalogName(seriesItem.title);
  if (allSeries) {
    const duplicate = allSeries.some(
      (s) => s.id !== seriesItem.id && slugifyCatalogName(s.title) === base
    );
    if (duplicate) {
      return `${base}-${slugifyCatalogName(seriesItem.id)}`;
    }
  }
  return base || slugifyCatalogName(seriesItem.id);
}
function parseCatalogPath(pathname) {
  const clean = stripBasePath(pathname);
  if (clean.startsWith("/channel-list/country/")) {
    const slug = decodeURIComponent(clean.slice("/channel-list/country/".length)).replace(/\/+$/, "").trim();
    return slug && !slug.includes("/") ? { kind: "country", slug } : null;
  }
  if (clean.startsWith("/channel-list/category/")) {
    const slug = decodeURIComponent(clean.slice("/channel-list/category/".length)).replace(/\/+$/, "").trim();
    return slug && !slug.includes("/") ? { kind: "category", slug } : null;
  }
  if (clean === "/movies") {
    return { kind: "movies-hub" };
  }
  if (clean.startsWith("/movies/title/")) {
    const slug = decodeURIComponent(clean.slice("/movies/title/".length)).replace(/\/+$/, "").trim();
    return slug && !slug.includes("/") ? { kind: "movie-detail", slug } : null;
  }
  if (clean.startsWith("/movies/")) {
    const slug = decodeURIComponent(clean.slice("/movies/".length)).replace(/\/+$/, "").trim();
    return slug && !slug.includes("/") ? { kind: "movies-genre", slug } : null;
  }
  if (clean === "/series") {
    return { kind: "series-hub" };
  }
  if (clean.startsWith("/series/title/")) {
    const slug = decodeURIComponent(clean.slice("/series/title/".length)).replace(/\/+$/, "").trim();
    return slug && !slug.includes("/") ? { kind: "series-detail", slug } : null;
  }
  if (clean.startsWith("/series/")) {
    const slug = decodeURIComponent(clean.slice("/series/".length)).replace(/\/+$/, "").trim();
    return slug && !slug.includes("/") ? { kind: "series-genre", slug } : null;
  }
  return null;
}
function escapeXml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function normalizeOriginSafe(rawOrigin) {
  const value = (rawOrigin || "").trim().replace(/\/+$/, "");
  if (/^https?:\/\/[^/\s]+$/i.test(value)) {
    return value;
  }
  return "https://royalbritishiptv.com";
}
function getSiteRoot(originInput) {
  return `${normalizeOriginSafe(originInput)}${SITE_BASE_PATH}`;
}
function toAbsImage(originInput, pathOrUrl) {
  const origin = normalizeOriginSafe(originInput);
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalized = pathOrUrl.startsWith("/src/assets/images/") ? `/assets/images/${pathOrUrl.slice("/src/assets/images/".length)}` : pathOrUrl;
  return `${origin}${withBasePath(normalized)}`;
}
var SITEMAP_HREFLANG_MAP = {
  en: "en-GB",
  zh: "zh-CN",
  pt: "pt-PT",
  hu: "hu-HU",
  pl: "pl-PL",
  ar: "ar",
  fr: "fr-FR",
  es: "es-ES",
  de: "de-DE"
};
function buildSitemapHreflangLinks(originInput, internalPath) {
  const origin = normalizeOriginSafe(originInput);
  const items = ALL_SITE_LANGUAGES.map((code) => ({
    hreflang: SITEMAP_HREFLANG_MAP[code],
    href: `${origin}${withLangBasePath(internalPath, code)}`
  }));
  items.push({
    hreflang: "x-default",
    href: `${origin}${withLangBasePath(internalPath, "en")}`
  });
  return items;
}
function buildUrlSetXml(entries) {
  const seen = /* @__PURE__ */ new Set();
  const urlNodes = [];
  let hasAlternates = false;
  for (const entry of entries) {
    if (seen.has(entry.loc)) continue;
    seen.add(entry.loc);
    if (entry.alternates && entry.alternates.length > 0) {
      hasAlternates = true;
    }
    const alts = (entry.alternates || []).map(
      (alt) => `
    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
    ).join("");
    const imgs = (entry.images || []).map(
      (img) => `
    <image:image>
      <image:loc>${escapeXml(img.url)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>${img.caption ? `
      <image:caption>${escapeXml(img.caption)}</image:caption>` : ""}
    </image:image>`
    ).join("");
    urlNodes.push(`  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${escapeXml(entry.changefreq)}</changefreq>
    <priority>${escapeXml(entry.priority)}</priority>${alts}${imgs}
  </url>`);
  }
  const xhtmlNs = hasAlternates ? '\n        xmlns:xhtml="http://www.w3.org/1999/xhtml"' : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"${xhtmlNs}>
${urlNodes.join("\n")}
</urlset>
`;
}
function getAllChildSitemapPaths() {
  return [
    "/sitemap-pages.xml",
    "/sitemap-languages.xml",
    "/sitemap-blogs.xml",
    "/sitemap-blogs-languages.xml",
    "/sitemap-channels.xml",
    ...NON_DEFAULT_LANG_DIRS.map((lang) => `/sitemap-channels-${lang}.xml`),
    "/sitemap-movies.xml",
    "/sitemap-movies-languages.xml",
    "/sitemap-series.xml",
    "/sitemap-series-languages.xml"
  ];
}
function generateSitemapIndexXml(originInput, lastmod) {
  const siteRoot = getSiteRoot(originInput);
  const dateStr = (lastmod || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)).slice(0, 10);
  const childSitemaps = getAllChildSitemapPaths().map((p) => `${siteRoot}${p}`);
  const nodes = childSitemaps.map(
    (loc) => `  <sitemap>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${escapeXml(dateStr)}</lastmod>
  </sitemap>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${nodes}
</sitemapindex>
`;
}
var CORE_MULTILINGUAL_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0", dateSource: "blog" },
  { path: "/reviews", changefreq: "daily", priority: "0.95", dateSource: "review" },
  { path: "/community-reviews", changefreq: "daily", priority: "0.85", dateSource: "review" },
  { path: "/free-iptv-trial-uk", changefreq: "weekly", priority: "0.95" },
  { path: "/pricing", changefreq: "weekly", priority: "0.9" },
  { path: "/channel-list", changefreq: "weekly", priority: "0.95" },
  { path: "/devices", changefreq: "monthly", priority: "0.8" },
  { path: "/iptv-guide", changefreq: "monthly", priority: "0.8" },
  { path: "/blog", changefreq: "daily", priority: "0.9", dateSource: "blog" },
  { path: "/iptv-subscription-12-months-english-premier-league", changefreq: "weekly", priority: "0.95" },
  { path: "/subscription-epl-iptv", changefreq: "weekly", priority: "0.95" },
  { path: "/faq", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" }
];
function generatePagesSitemapXml(originInput, posts = [], approvedReviews = []) {
  const siteRoot = getSiteRoot(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const latestBlogDate = posts[0]?.publishedAt ? new Date(posts[0].publishedAt).toISOString().slice(0, 10) : today;
  const latestReviewDate = approvedReviews[0]?.createdAt ? new Date(approvedReviews[0].createdAt).toISOString().slice(0, 10) : today;
  const reviewImages = approvedReviews.slice(0, 30).map((r) => ({
    url: toAbsImage(originInput, r.tvPhotoUrl),
    title: `${r.customerName} (${r.city}, UK) \u2014 ${r.rating}/5 Royal British IPTV TV Review`
  }));
  return buildUrlSetXml([
    {
      loc: `${siteRoot}/`,
      lastmod: latestBlogDate,
      changefreq: "daily",
      priority: "1.0",
      alternates: buildSitemapHreflangLinks(originInput, "/"),
      images: [
        { url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: "Royal British IPTV UK Brand Icon" },
        { url: `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`, title: "Royal British IPTV UK Main Logo" }
      ]
    },
    {
      loc: `${siteRoot}/reviews`,
      lastmod: latestReviewDate,
      changefreq: "daily",
      priority: "0.95",
      alternates: buildSitemapHreflangLinks(originInput, "/reviews"),
      images: reviewImages.length > 0 ? reviewImages : [{ url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: "Royal British IPTV UK Customer Reviews" }]
    },
    {
      loc: `${siteRoot}/community-reviews`,
      lastmod: latestReviewDate,
      changefreq: "daily",
      priority: "0.85",
      alternates: buildSitemapHreflangLinks(originInput, "/community-reviews")
    },
    {
      loc: `${siteRoot}/free-iptv-trial-uk`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.95",
      alternates: buildSitemapHreflangLinks(originInput, "/free-iptv-trial-uk"),
      images: [
        { url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: "Free IPTV Trial UK 6-Hour 4K Sports Test Pass" }
      ]
    },
    {
      loc: `${siteRoot}/pricing`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.9",
      alternates: buildSitemapHreflangLinks(originInput, "/pricing")
    },
    {
      loc: `${siteRoot}/channel-list`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.95",
      alternates: buildSitemapHreflangLinks(originInput, "/channel-list"),
      images: [
        {
          url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
          title: `${CATALOG_STATS.formatted.liveChannels} UK & Global IPTV Channel Directory`
        }
      ]
    },
    {
      loc: `${siteRoot}/devices`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.8",
      alternates: buildSitemapHreflangLinks(originInput, "/devices")
    },
    {
      loc: `${siteRoot}/iptv-guide`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.8",
      alternates: buildSitemapHreflangLinks(originInput, "/iptv-guide")
    },
    {
      loc: `${siteRoot}/blog`,
      lastmod: latestBlogDate,
      changefreq: "daily",
      priority: "0.9",
      alternates: buildSitemapHreflangLinks(originInput, "/blog"),
      images: posts[0]?.imageUrl ? [{ url: toAbsImage(originInput, posts[0].imageUrl), title: posts[0].title }] : [{ url: `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`, title: "Royal British IPTV UK Editorial Blog" }]
    },
    {
      loc: `${siteRoot}/iptv-subscription-12-months-english-premier-league`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.95",
      alternates: buildSitemapHreflangLinks(
        originInput,
        "/iptv-subscription-12-months-english-premier-league"
      )
    },
    {
      loc: `${siteRoot}/subscription-epl-iptv`,
      lastmod: today,
      changefreq: "weekly",
      priority: "0.95",
      alternates: buildSitemapHreflangLinks(originInput, "/subscription-epl-iptv")
    },
    {
      loc: `${siteRoot}/faq`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.7",
      alternates: buildSitemapHreflangLinks(originInput, "/faq")
    },
    {
      loc: `${siteRoot}/contact`,
      lastmod: today,
      changefreq: "monthly",
      priority: "0.7",
      alternates: buildSitemapHreflangLinks(originInput, "/contact")
    }
  ]);
}
function generateLanguagesSitemapXml(originInput, posts = [], approvedReviews = []) {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const latestBlogDate = posts[0]?.publishedAt ? new Date(posts[0].publishedAt).toISOString().slice(0, 10) : today;
  const latestReviewDate = approvedReviews[0]?.createdAt ? new Date(approvedReviews[0].createdAt).toISOString().slice(0, 10) : today;
  const entries = [];
  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const route of CORE_MULTILINGUAL_ROUTES) {
      const lastmod = route.dateSource === "blog" ? latestBlogDate : route.dateSource === "review" ? latestReviewDate : today;
      entries.push({
        loc: `${origin}${withLangBasePath(route.path, lang)}`,
        lastmod,
        changefreq: route.changefreq,
        priority: route.path === "/" ? "0.95" : route.priority,
        alternates: buildSitemapHreflangLinks(originInput, route.path)
      });
    }
  }
  return buildUrlSetXml(entries);
}
function generateBlogsSitemapXml(originInput, posts = []) {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  return buildUrlSetXml(
    posts.map((post) => {
      const internalPath = `/blog/${encodeURIComponent(post.slug)}`;
      const lastmod = (() => {
        try {
          return new Date(post.publishedAt).toISOString().slice(0, 10);
        } catch {
          return today;
        }
      })();
      return {
        loc: `${origin}${withLangBasePath(internalPath, "en")}`,
        lastmod,
        changefreq: "weekly",
        priority: "0.85",
        alternates: buildSitemapHreflangLinks(originInput, internalPath),
        images: post.imageUrl ? [
          {
            url: toAbsImage(originInput, post.imageUrl),
            title: post.title,
            caption: post.imageAlt || post.title
          }
        ] : void 0
      };
    })
  );
}
function generateBlogsLanguagesSitemapXml(originInput, posts = []) {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const entries = [];
  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const post of posts) {
      const internalPath = `/blog/${encodeURIComponent(post.slug)}`;
      const lastmod = (() => {
        try {
          return new Date(post.publishedAt).toISOString().slice(0, 10);
        } catch {
          return today;
        }
      })();
      entries.push({
        loc: `${origin}${withLangBasePath(internalPath, lang)}`,
        lastmod,
        changefreq: "weekly",
        priority: "0.8",
        alternates: buildSitemapHreflangLinks(originInput, internalPath)
      });
    }
  }
  return buildUrlSetXml(entries);
}
function generateChannelsSitemapXml(originInput, manifest, lang = "en") {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const entries = [];
  for (const country of manifest.countries) {
    const slug = buildCountrySlug(country, manifest.countries);
    const internalPath = `/channel-list/country/${encodeURIComponent(slug)}`;
    const priority = country.code === "UK" ? "0.95" : country.counts.live >= 300 ? "0.85" : country.counts.live >= 50 ? "0.75" : "0.65";
    entries.push({
      loc: `${origin}${withLangBasePath(internalPath, lang)}`,
      lastmod: today,
      changefreq: "weekly",
      priority,
      alternates: buildSitemapHreflangLinks(originInput, internalPath)
    });
  }
  for (const category of manifest.categories) {
    const slug = buildCategorySlug(category.name);
    const internalPath = `/channel-list/category/${encodeURIComponent(slug)}`;
    entries.push({
      loc: `${origin}${withLangBasePath(internalPath, lang)}`,
      lastmod: today,
      changefreq: "weekly",
      priority: category.name === "Sports" ? "0.9" : "0.8",
      alternates: buildSitemapHreflangLinks(originInput, internalPath)
    });
  }
  return buildUrlSetXml(entries);
}
function collectMovieInternalRoutes(movies) {
  const routes = [
    { path: "/movies", changefreq: "weekly", priority: "0.9" }
  ];
  const genreSlugs = /* @__PURE__ */ new Set();
  for (const movie of movies) {
    const gSlug = buildCategorySlug(movie.category);
    if (!genreSlugs.has(gSlug)) {
      genreSlugs.add(gSlug);
      routes.push({
        path: `/movies/${encodeURIComponent(gSlug)}`,
        changefreq: "weekly",
        priority: "0.8"
      });
    }
  }
  for (const movie of movies) {
    const mSlug = buildMovieSlug(movie, movies);
    routes.push({
      path: `/movies/title/${encodeURIComponent(mSlug)}`,
      changefreq: "monthly",
      priority: "0.75"
    });
  }
  return routes;
}
function generateMoviesSitemapXml(originInput, movies) {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const routes = collectMovieInternalRoutes(movies);
  return buildUrlSetXml(
    routes.map((r) => ({
      loc: `${origin}${withLangBasePath(r.path, "en")}`,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
      alternates: buildSitemapHreflangLinks(originInput, r.path)
    }))
  );
}
function generateMoviesLanguagesSitemapXml(originInput, movies) {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const routes = collectMovieInternalRoutes(movies);
  const entries = [];
  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const r of routes) {
      entries.push({
        loc: `${origin}${withLangBasePath(r.path, lang)}`,
        lastmod: today,
        changefreq: r.changefreq,
        priority: r.priority,
        alternates: buildSitemapHreflangLinks(originInput, r.path)
      });
    }
  }
  return buildUrlSetXml(entries);
}
function collectSeriesInternalRoutes(seriesList) {
  const routes = [
    { path: "/series", changefreq: "weekly", priority: "0.9" }
  ];
  const genreSlugs = /* @__PURE__ */ new Set();
  for (const item of seriesList) {
    const gSlug = buildCategorySlug(item.category);
    if (!genreSlugs.has(gSlug)) {
      genreSlugs.add(gSlug);
      routes.push({
        path: `/series/${encodeURIComponent(gSlug)}`,
        changefreq: "weekly",
        priority: "0.8"
      });
    }
  }
  for (const item of seriesList) {
    const sSlug = buildSeriesSlug(item, seriesList);
    routes.push({
      path: `/series/title/${encodeURIComponent(sSlug)}`,
      changefreq: "monthly",
      priority: "0.75"
    });
  }
  return routes;
}
function generateSeriesSitemapXml(originInput, seriesList) {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const routes = collectSeriesInternalRoutes(seriesList);
  return buildUrlSetXml(
    routes.map((r) => ({
      loc: `${origin}${withLangBasePath(r.path, "en")}`,
      lastmod: today,
      changefreq: r.changefreq,
      priority: r.priority,
      alternates: buildSitemapHreflangLinks(originInput, r.path)
    }))
  );
}
function generateSeriesLanguagesSitemapXml(originInput, seriesList) {
  const origin = normalizeOriginSafe(originInput);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const routes = collectSeriesInternalRoutes(seriesList);
  const entries = [];
  for (const lang of NON_DEFAULT_LANG_DIRS) {
    for (const r of routes) {
      entries.push({
        loc: `${origin}${withLangBasePath(r.path, lang)}`,
        lastmod: today,
        changefreq: r.changefreq,
        priority: r.priority,
        alternates: buildSitemapHreflangLinks(originInput, r.path)
      });
    }
  }
  return buildUrlSetXml(entries);
}
function buildSsrSemanticHtml(params) {
  const pageLang = extractLangFromPath(params.pathname);
  const locPack = getLocalizedPagesAndSeo(pageLang);
  const g = getGlobalStrings(pageLang);
  const langUrl = (internalPath) => withLangBasePath(internalPath, pageLang);
  const cleanPath = stripBasePath(params.pathname);
  const parsed = parseCatalogPath(params.pathname);
  const catalog = params.catalog;
  const manifest = catalog?.manifest;
  const navLinks = [
    { href: langUrl("/"), label: pageLang === "en" ? "Home" : g.footer.exploreTitle },
    { href: langUrl("/pricing"), label: g.footer.linkPlans },
    { href: langUrl("/channel-list"), label: g.footer.linkChannels },
    { href: langUrl("/devices"), label: g.footer.linkDevices },
    { href: langUrl("/iptv-guide"), label: g.footer.linkGuide },
    { href: langUrl("/reviews"), label: g.footer.linkReviews },
    { href: langUrl("/blog"), label: g.footer.linkBlog },
    { href: langUrl("/free-iptv-trial-uk"), label: g.footer.linkTrial },
    { href: langUrl("/contact"), label: g.footer.linkContact }
  ].map((l) => `<a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`).join("");
  const langDirectoryLinks = LANGUAGES.map(
    (l) => `<li><a href="${escapeHtml(withLangBasePath(cleanPath, l.code))}" hreflang="${escapeHtml(
      SITEMAP_HREFLANG_MAP[l.code]
    )}">${escapeHtml(l.nativeLabel)} (${escapeHtml(l.label)})</a></li>`
  ).join("");
  let heroBadge = locPack.seo.homeHeroBadge;
  let heroHeading = params.title;
  let heroLead = params.description;
  let bodySections = "";
  if (parsed?.kind === "country" && catalog?.country) {
    const c = catalog.country;
    const channels = catalog.countryChannels || [];
    const movies = catalog.countryMovies || [];
    const series = catalog.countrySeries || [];
    const countryCopy = buildLocalizedCountryIptvCopy({
      lang: pageLang,
      countryName: c.name,
      regionName: c.region,
      liveCount: c.counts.live || channels.length,
      sampleChannelNames: channels.slice(0, 4).map((ch) => ch.name)
    });
    const countryLinks = (manifest?.countries || []).filter((other) => other.code !== c.code).slice(0, 24).map((other) => {
      const slug = buildCountrySlug(other, manifest?.countries);
      return `<li><a href="${escapeHtml(langUrl(`/channel-list/country/${slug}`))}">${escapeHtml(other.name)} IPTV (${other.counts.live})</a></li>`;
    }).join("");
    const channelItems = channels.map(
      (ch) => `<li><strong>${escapeHtml(ch.name)}</strong> \u2014 ${escapeHtml(ch.category)} (${escapeHtml(ch.format)}${ch.network ? `, ${escapeHtml(ch.network)}` : ""})</li>`
    ).join("");
    const movieItems = movies.map((m) => {
      const slug = buildMovieSlug(m, catalog.movies);
      return `<li><a href="${escapeHtml(langUrl(`/movies/title/${slug}`))}">${escapeHtml(m.title)} (${escapeHtml(m.year)}) \u2014 ${escapeHtml(m.format)}</a></li>`;
    }).join("");
    const seriesItems = series.map((s) => {
      const slug = buildSeriesSlug(s, catalog.series);
      return `<li><a href="${escapeHtml(langUrl(`/series/title/${slug}`))}">${escapeHtml(s.title)} \u2014 ${escapeHtml(s.seasons)}</a></li>`;
    }).join("");
    const tagsHtml = countryCopy.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("");
    const faqsHtml = countryCopy.faqs.map((faq) => `<li><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></li>`).join("");
    heroBadge = countryCopy.badge;
    heroHeading = countryCopy.h1;
    heroLead = countryCopy.subtitle;
    bodySections = `
      <section>
        <h2>${escapeHtml(countryCopy.overviewHeading)}</h2>
        ${countryCopy.overviewParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        <h3>${escapeHtml(countryCopy.tagsHeading)}</h3>
        <ul>${tagsHtml}</ul>
      </section>
      <section>
        <h2>${escapeHtml(countryCopy.liveChannelsHeading)} (${channels.length.toLocaleString()})</h2>
        <ul>${channelItems}</ul>
      </section>
      ${movies.length > 0 ? `<section><h2>${escapeHtml(countryCopy.moviesHeading)}</h2><ul>${movieItems}</ul></section>` : ""}
      ${series.length > 0 ? `<section><h2>${escapeHtml(countryCopy.seriesHeading)}</h2><ul>${seriesItems}</ul></section>` : ""}
      <section>
        <h2>${escapeHtml(countryCopy.faqHeading)}</h2>
        <ul>${faqsHtml}</ul>
      </section>
      <section><h2>${escapeHtml(countryCopy.moreCountriesHeading)}</h2><ul>${countryLinks}</ul></section>
    `;
  } else if (parsed?.kind === "category" && catalog?.categoryName) {
    const catName = catalog.categoryName;
    const channels = (catalog.categoryChannels || []).slice(0, 400);
    const catLinks = (manifest?.categories || []).map(
      (cat) => `<li><a href="${escapeHtml(withBasePath(`/channel-list/category/${buildCategorySlug(cat.name)}`))}">${escapeHtml(cat.name)} (${cat.count.toLocaleString()} channels)</a></li>`
    ).join("");
    const channelItems = channels.map(
      (ch) => `<li><strong>${escapeHtml(ch.name)}</strong> (${escapeHtml(ch.countryCode)}) \u2014 ${escapeHtml(ch.format)}</li>`
    ).join("");
    heroBadge = `${catName} IPTV Bouquet \xB7 Royal British IPTV UK`;
    heroHeading = `${catName} Live IPTV Channels (${(catalog.categoryTotalCount || channels.length).toLocaleString()} Feeds)`;
    bodySections = `
      <section><h2>Featured ${escapeHtml(catName)} Channels</h2><ul>${channelItems}</ul></section>
      <section><h2>All IPTV Channel Categories</h2><ul>${catLinks}</ul></section>
    `;
  } else if (parsed?.kind === "movie-detail" && catalog?.movie) {
    const m = catalog.movie;
    const genreSlug = buildCategorySlug(m.category);
    const countryObj = manifest?.countries.find((c) => c.code === m.countryCode);
    const countrySlug = countryObj ? buildCountrySlug(countryObj, manifest?.countries) : null;
    const related = (catalog.movies || []).filter((other) => other.id !== m.id && other.category === m.category).slice(0, 12).map((other) => {
      const slug = buildMovieSlug(other, catalog.movies);
      return `<li><a href="${escapeHtml(withBasePath(`/movies/title/${slug}`))}">${escapeHtml(other.title)} (${escapeHtml(other.year)})</a></li>`;
    }).join("");
    heroBadge = `${m.category} \xB7 ${m.format} On-Demand`;
    heroHeading = `Watch ${m.title} (${m.year}) in ${m.format} \u2014 Royal British IPTV UK`;
    bodySections = `
      <section>
        <h2>Movie Details</h2>
        <ul>
          <li>Title: ${escapeHtml(m.title)}</li>
          <li>Release Year: ${escapeHtml(m.year)}</li>
          <li>Genre: <a href="${escapeHtml(withBasePath(`/movies/${genreSlug}`))}">${escapeHtml(m.category)}</a></li>
          <li>Video Quality: ${escapeHtml(m.format)}</li>
          <li>IMDb Rating: ${escapeHtml(m.rating)}/10</li>
          <li>Country: ${countrySlug ? `<a href="${escapeHtml(withBasePath(`/channel-list/country/${countrySlug}`))}">${escapeHtml(m.country)}</a>` : escapeHtml(m.country)}</li>
        </ul>
      </section>
      <section><h2>Related ${escapeHtml(m.category)} Movies</h2><ul>${related}</ul></section>
    `;
  } else if (parsed?.kind === "movies-hub" || parsed?.kind === "movies-genre") {
    const list = catalog?.movies || [];
    const genreName = catalog?.genreName || null;
    const filtered = genreName ? list.filter((m) => m.category === genreName) : list;
    const genres = Array.from(new Set(list.map((m) => m.category)));
    const genreLinks = genres.map(
      (g2) => `<li><a href="${escapeHtml(withBasePath(`/movies/${buildCategorySlug(g2)}`))}">${escapeHtml(g2)} Movies</a></li>`
    ).join("");
    const movieLinks = filtered.map((m) => {
      const slug = buildMovieSlug(m, list);
      return `<li><a href="${escapeHtml(withBasePath(`/movies/title/${slug}`))}">${escapeHtml(m.title)} (${escapeHtml(m.year)})</a> \u2014 ${escapeHtml(m.category)} \xB7 ${escapeHtml(m.format)} \xB7 IMDb ${escapeHtml(m.rating)}/10</li>`;
    }).join("");
    heroBadge = "4K & Full HD Movies On-Demand";
    heroHeading = genreName ? `${genreName} 4K Movies Catalog` : `4K & Full HD Movies On-Demand Directory (${CATALOG_STATS.formatted.moviesAndSeries} Movies & Series)`;
    bodySections = `
      <section><h2>Browse Movies by Genre</h2><ul>${genreLinks}</ul></section>
      <section><h2>${genreName ? `${escapeHtml(genreName)} Titles` : "Featured On-Demand Movies"} (${filtered.length})</h2><ul>${movieLinks}</ul></section>
    `;
  } else if (parsed?.kind === "series-detail" && catalog?.seriesItem) {
    const s = catalog.seriesItem;
    const genreSlug = buildCategorySlug(s.category);
    const countryObj = manifest?.countries.find((c) => c.code === s.countryCode);
    const countrySlug = countryObj ? buildCountrySlug(countryObj, manifest?.countries) : null;
    const related = (catalog.series || []).filter((other) => other.id !== s.id && other.category === s.category).slice(0, 12).map((other) => {
      const slug = buildSeriesSlug(other, catalog.series);
      return `<li><a href="${escapeHtml(withBasePath(`/series/title/${slug}`))}">${escapeHtml(other.title)} (${escapeHtml(other.seasons)})</a></li>`;
    }).join("");
    heroBadge = `${s.category} TV Series Boxset`;
    heroHeading = `Watch ${s.title} Online in 4K/HD \u2014 Royal British IPTV UK`;
    bodySections = `
      <section>
        <h2>Series Details</h2>
        <ul>
          <li>Series: ${escapeHtml(s.title)}</li>
          <li>Seasons Available: ${escapeHtml(s.seasons)}</li>
          <li>Genre: <a href="${escapeHtml(withBasePath(`/series/${genreSlug}`))}">${escapeHtml(s.category)}</a> (${escapeHtml(s.genre)})</li>
          <li>Years: ${escapeHtml(s.releaseDate)}</li>
          <li>Country: ${countrySlug ? `<a href="${escapeHtml(withBasePath(`/channel-list/country/${countrySlug}`))}">${escapeHtml(s.country)}</a>` : escapeHtml(s.country)}</li>
        </ul>
      </section>
      <section><h2>Related ${escapeHtml(s.category)} TV Series</h2><ul>${related}</ul></section>
    `;
  } else if (parsed?.kind === "series-hub" || parsed?.kind === "series-genre") {
    const list = catalog?.series || [];
    const genreName = catalog?.genreName || null;
    const filtered = genreName ? list.filter((s) => s.category === genreName) : list;
    const genres = Array.from(new Set(list.map((s) => s.category)));
    const genreLinks = genres.map(
      (g2) => `<li><a href="${escapeHtml(withBasePath(`/series/${buildCategorySlug(g2)}`))}">${escapeHtml(g2)} TV Series</a></li>`
    ).join("");
    const seriesLinks = filtered.map((s) => {
      const slug = buildSeriesSlug(s, list);
      return `<li><a href="${escapeHtml(withBasePath(`/series/title/${slug}`))}">${escapeHtml(s.title)}</a> \u2014 ${escapeHtml(s.seasons)} \xB7 ${escapeHtml(s.genre)} (${escapeHtml(s.releaseDate)})</li>`;
    }).join("");
    heroBadge = "4K & Full HD TV Series Boxsets";
    heroHeading = genreName ? `${genreName} TV Series Boxsets` : `4K & Full HD TV Series Boxsets Directory (${CATALOG_STATS.formatted.moviesAndSeries} Movies & Series)`;
    bodySections = `
      <section><h2>Browse TV Series by Genre</h2><ul>${genreLinks}</ul></section>
      <section><h2>${genreName ? `${escapeHtml(genreName)} Series` : "Featured TV Series Boxsets"} (${filtered.length})</h2><ul>${seriesLinks}</ul></section>
    `;
  } else if (params.activePost) {
    const p = params.activePost;
    const sectionsHtml = (p.sections || []).map(
      (sec) => `
      <section>
        <h2>${escapeHtml(sec.heading)}</h2>
        ${(sec.paragraphs || []).map((para) => `<p>${escapeHtml(para)}</p>`).join("")}
        ${sec.bullets && sec.bullets.length > 0 ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      </section>`
    ).join("");
    heroBadge = `${p.category} \xB7 Royal British IPTV UK Blog`;
    heroHeading = p.title;
    heroLead = p.subtitle;
    bodySections = `<article>${sectionsHtml}</article>`;
  } else if (cleanPath === "/iptv-subscription-12-months-english-premier-league") {
    heroBadge = locPack.epl.badge12m;
    heroHeading = pageLang === "en" ? "IPTV Subscription 12 Months English Premier League (4K UHD UK)" : `${locPack.epl.h1Start12m} ${locPack.epl.h1Highlight12m}`;
    bodySections = `
      <section>
        <h2>${escapeHtml(locPack.epl.pricingTitle12m)}</h2>
        <ul>
          <li>All 380 English Premier League matches in 4K UHD &amp; 60fps</li>
          <li>Sky Sports Main Event 4K UHD, Sky Sports Premier League FHD &amp; TNT Sports Ultimate 4K</li>
          <li>Saturday 3pm English-commentary international Premier League feeds</li>
          <li>20% off every extra device up to 4 screens \u2014 United Kingdom IPTV &amp; British IPTV Subscription Plans</li>
          <li><a href="${escapeHtml(langUrl("/subscription-epl-iptv"))}">${escapeHtml(locPack.epl.crossBtnSub)}</a></li>
          <li><a href="${escapeHtml(langUrl("/free-iptv-trial-uk"))}">${escapeHtml(locPack.epl.ctaTrial)}</a></li>
        </ul>
      </section>
    `;
  } else if (cleanPath === "/subscription-epl-iptv") {
    heroBadge = locPack.epl.badgeSub;
    heroHeading = pageLang === "en" ? "Subscription EPL IPTV UK \u2014 Live 4K English Premier League Plans" : `${locPack.epl.h1StartSub} ${locPack.epl.h1HighlightSub}`;
    bodySections = `
      <section>
        <h2>${escapeHtml(locPack.epl.pricingTitleSub)}</h2>
        <ul>
          <li>6-Month EPL Pass (\xA340) \xB7 12-Month Full Season Royal Pass (\xA360) \xB7 24-Month VIP Pass (\xA3100)</li>
          <li>Multi-node UK anti-freeze servers engineered for Super Sunday &amp; Champions League nights</li>
          <li>Works on Amazon Firestick 4K, Samsung &amp; LG Smart TVs, TiviMate, Apple TV &amp; IPTV Smarters</li>
          <li>Part of Royal British IPTV UK \u2014 United Kingdom IPTV &amp; British IPTV Subscription Plans</li>
          <li><a href="${escapeHtml(langUrl("/iptv-subscription-12-months-english-premier-league"))}">${escapeHtml(locPack.epl.crossBtn12m)}</a></li>
          <li><a href="${escapeHtml(langUrl("/free-iptv-trial-uk"))}">${escapeHtml(locPack.epl.ctaTrial)}</a></li>
        </ul>
      </section>
    `;
  } else if (cleanPath === "/community-reviews") {
    const allApproved = (params.reviews || []).filter((r) => r.status === "approved");
    const forumReviewsHtml = allApproved.map((r) => {
      const approvedReplies = (r.replies || []).filter((rep) => rep.status === "approved");
      const repliesListHtml = approvedReplies.length > 0 ? `<ul>${approvedReplies.map(
        (rep) => `<li><strong>${escapeHtml(rep.authorName)}${rep.authorLocation ? ` (${escapeHtml(rep.authorLocation)})` : ""}</strong>: ${escapeHtml(rep.body)}</li>`
      ).join("")}</ul>` : "";
      return `<li id="review-${escapeHtml(r.id)}"><strong>${escapeHtml(r.customerName)} (${escapeHtml(
        r.city
      )}) \u2014 ${r.rating}/5</strong>${r.sourcePlatform ? ` <em>via ${escapeHtml(r.sourcePlatform)}</em>` : ""}: ${escapeHtml(r.comment)}${repliesListHtml}</li>`;
    }).join("");
    heroBadge = locPack.communityReviews.h1;
    heroHeading = pageLang === "en" ? "Verified Community & Forum Reviews \u2014 Royal British IPTV UK" : locPack.communityReviews.h1;
    bodySections = `
      <section>
        <h2>${escapeHtml(locPack.communityReviews.h1)} (${allApproved.length})</h2>
        <ul>${forumReviewsHtml}</ul>
      </section>
      <section>
        <h2>Explore United Kingdom IPTV &amp; British IPTV Subscription Plans</h2>
        <ul>
          <li><a href="${escapeHtml(langUrl("/"))}">Royal British IPTV UK Home</a></li>
          <li><a href="${escapeHtml(langUrl("/pricing"))}">${escapeHtml(g.footer.linkPlans)}</a></li>
          <li><a href="${escapeHtml(langUrl("/free-iptv-trial-uk"))}">${escapeHtml(g.footer.linkTrial)}</a></li>
        </ul>
      </section>
    `;
  } else {
    const topCountriesHtml = (manifest?.countries || []).slice(0, 36).map((c) => {
      const slug = buildCountrySlug(c, manifest?.countries);
      return `<li><a href="${escapeHtml(langUrl(`/channel-list/country/${slug}`))}">${escapeHtml(c.name)} IPTV (${c.counts.live.toLocaleString()} live channels)</a></li>`;
    }).join("");
    const topCategoriesHtml = (manifest?.categories || []).map(
      (cat) => `<li><a href="${escapeHtml(langUrl(`/channel-list/category/${buildCategorySlug(cat.name)}`))}">${escapeHtml(cat.name)} Channels (${cat.count.toLocaleString()})</a></li>`
    ).join("");
    const recentBlogsHtml = (params.posts || []).slice(0, 15).map(
      (post) => `<li><a href="${escapeHtml(langUrl(`/blog/${encodeURIComponent(post.slug)}`))}">${escapeHtml(post.title)}</a></li>`
    ).join("");
    const reviewsHtml = (params.reviews || []).filter((r) => r.status === "approved").slice(0, 10).map(
      (r) => `<li><strong>${escapeHtml(r.customerName)} (${escapeHtml(r.city)}) \u2014 ${r.rating}/5</strong>: ${escapeHtml(r.comment)}</li>`
    ).join("");
    heroBadge = locPack.seo.homeHeroBadge;
    if (cleanPath === "/") {
      heroHeading = pageLang === "en" ? "British IPTV Subscription \u2013 Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers" : locPack.seo.homeHeroH1;
    }
    bodySections = `
      <section>
        <h2>British IPTV Subscription &amp; UK IPTV Subscription Guides for British Viewers</h2>
        <ul>
          <li><a href="${escapeHtml(langUrl("/iptv-subscription-12-months-english-premier-league"))}">${escapeHtml(locPack.epl.homeCard1Title)}</a></li>
          <li><a href="${escapeHtml(langUrl("/subscription-epl-iptv"))}">${escapeHtml(locPack.epl.homeCard2Title)}</a></li>
          <li><a href="${escapeHtml(langUrl("/pricing"))}">${escapeHtml(g.footer.linkPlans)}</a></li>
          <li><a href="${escapeHtml(langUrl("/free-iptv-trial-uk"))}">${escapeHtml(g.footer.linkTrial)}</a></li>
        </ul>
      </section>
      ${topCountriesHtml ? `<section><h2>Live United Kingdom IPTV &amp; Global Channels (${CATALOG_STATS.formatted.countries} Countries)</h2><ul>${topCountriesHtml}</ul></section>` : ""}
      ${topCategoriesHtml ? `<section><h2>Browse Channels by Category</h2><ul>${topCategoriesHtml}</ul></section>` : ""}
      ${recentBlogsHtml ? `<section><h2>Latest UK Sports &amp; Streaming Guides</h2><ul>${recentBlogsHtml}</ul></section>` : ""}
      ${reviewsHtml ? `<section><h2>Verified UK Customer Reviews</h2><ul>${reviewsHtml}</ul></section>` : ""}
    `;
  }
  return `<div class="ssr-seo-shell">
      <header class="ssr-seo-header">
        <div class="ssr-seo-header-inner">
          <a class="ssr-seo-brand" href="${escapeHtml(langUrl("/"))}">
            <img src="${escapeHtml(withBasePath("/assets/aistudio/Main_Logo_2_997422bf.png"))}" alt="Royal British IPTV UK" height="36" />
          </a>
          <nav class="ssr-seo-nav" aria-label="Primary Directory Navigation">${navLinks}</nav>
        </div>
      </header>
      <main>
        <section class="ssr-seo-hero">
          <div class="ssr-seo-badge">${escapeHtml(heroBadge)}</div>
          <h1>${escapeHtml(heroHeading)}</h1>
          <p>${escapeHtml(heroLead)}</p>
          <div class="ssr-seo-cta-row">
            <a class="ssr-seo-cta-primary" href="${escapeHtml(langUrl("/free-iptv-trial-uk"))}">${escapeHtml(locPack.seo.ssrCtaPrimary)}</a>
            <a class="ssr-seo-cta-secondary" href="${escapeHtml(langUrl("/pricing"))}">${escapeHtml(locPack.seo.ssrCtaSecondary)}</a>
          </div>
          <div class="ssr-seo-stats">
            <div class="ssr-seo-stat"><strong>${escapeHtml(CATALOG_STATS.formatted.liveChannels)}</strong><span>${escapeHtml(locPack.seo.ssrStatChannels)}</span></div>
            <div class="ssr-seo-stat"><strong>${escapeHtml(CATALOG_STATS.formatted.moviesAndSeries)}</strong><span>${escapeHtml(locPack.seo.ssrStatMovies)}</span></div>
            <div class="ssr-seo-stat"><strong>99.9%</strong><span>${escapeHtml(locPack.seo.ssrStatUptime)}</span></div>
          </div>
        </section>
        <div class="ssr-seo-body">
          ${bodySections}
          <nav aria-label="${escapeHtml(locPack.seo.ssrLangSwitcherTitle)}">
            <h2>${escapeHtml(locPack.seo.ssrLangSwitcherTitle)}</h2>
            <ul>${langDirectoryLinks}</ul>
          </nav>
        </div>
      </main>
      <footer class="ssr-seo-footer">
        <p>${escapeHtml(CONTACT_INFO.brandName)} \xB7 United Kingdom IPTV &amp; British IPTV Subscription Plans \xB7 London, United Kingdom \xB7 WhatsApp Support: ${escapeHtml(CONTACT_INFO.whatsappDisplay)} \xB7 <a href="${escapeHtml(withBasePath("/llms.txt"))}">LLMs.txt</a> \xB7 <a href="${escapeHtml(withBasePath("/ai-index.json"))}">AI Index</a></p>
      </footer>
    </div>`;
}

// src/seo/aiOptimization.ts
function normalizeOriginSafe2(rawOrigin) {
  const value = (rawOrigin || "").trim().replace(/\/+$/, "");
  if (/^https?:\/\/[^/\s]+$/i.test(value)) {
    return value;
  }
  return "https://royalbritishiptv.com";
}
function getSiteRoot2(originInput) {
  return `${normalizeOriginSafe2(originInput)}${SITE_BASE_PATH}`;
}
var AI_CRAWLER_USER_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot"
];
function generateLlmsTxt(params) {
  const origin = normalizeOriginSafe2(params.origin);
  const siteRoot = getSiteRoot2(origin);
  const posts = params.posts || [];
  const summary = params.summary;
  const ratingText = summary && summary.totalApproved > 0 ? `${summary.averageRating.toFixed(1)}/5 from ${summary.totalApproved} verified UK customer reviews` : "5.0/5 verified UK customer satisfaction";
  const langLines = LANGUAGES.map((l) => {
    const url = `${origin}${withLangBasePath("/", l.code)}`;
    const dirNote = l.dir === "rtl" ? " (RTL)" : "";
    return `- [${l.label} \u2014 ${l.nativeLabel}${dirNote}](${url}): Complete translated British IPTV Subscription site (${l.code === "en" ? "en-GB" : l.code})`;
  }).join("\n");
  const recentBlogLines = posts.slice(0, 12).map(
    (p) => `- [${p.title}](${siteRoot}/blog/${encodeURIComponent(p.slug)}): ${p.metaDescription || p.excerpt}`
  ).join("\n");
  return `# ${CONTACT_INFO.brandName} \u2014 British IPTV Subscription & United Kingdom IPTV

> Official AI & LLM knowledge index for ${CONTACT_INFO.brandName} (${siteRoot}/). British IPTV Subscription \u2013 Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers. Offers ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries, ${CATALOG_STATS.formatted.ukLiveChannels} UK channels, ${CATALOG_STATS.formatted.sports} global sports feeds (4K 60fps Premier League, Sky Sports UHD, TNT Sports, Saturday 3pm kick-offs), and ${CATALOG_STATS.formatted.moviesAndSeries} on-demand movies & series with 24/7 UK WhatsApp support (${CONTACT_INFO.whatsappDisplay}).

## Key Facts
- **Brand**: ${CONTACT_INFO.brandName} (${CONTACT_INFO.shortName})
- **Primary Canonical Directory**: ${siteRoot}/ (all site pages and language directories live strictly under ${SITE_BASE_PATH}/)
- **Subscription Plans**: 6 Months (\xA340 GBP) \xB7 12 Months Royal Pass (\xA360 GBP, Best Value) \xB7 24 Months VIP Pass (\xA3100 GBP)
- **Multi-Device Pricing**: Up to 4 simultaneous devices with automatic 20% discount on every extra device
- **Free Trial**: Free 6-hour full-access 4K UK IPTV trial with no credit card required
- **Catalog**: ${CATALOG_STATS.formatted.liveChannels} live channels, ${CATALOG_STATS.formatted.countries} countries, ${CATALOG_STATS.formatted.moviesAndSeries} VOD movies & series, 7-day EPG & UK Catch-Up
- **Supported Devices**: Amazon Firestick 4K/Max, Samsung & LG Smart TVs, Android TV / Nvidia Shield, Apple TV 4K, iOS, Android, Windows & macOS (TiviMate, IPTV Smarters Pro, IBO Player)
- **Customer Rating**: ${ratingText}
- **Official Support & Ordering (WhatsApp Only)**: ${CONTACT_INFO.whatsappDisplay} (${CONTACT_INFO.whatsappUrl})
- **Accepted Payments**: PayPal, UK Bank Transfer, Bitcoin (BTC), USDT (Tether), Ethereum (ETH)

## Core Pages
- [Home \u2014 British IPTV Subscription & UK Plans](${siteRoot}/): Overview, United Kingdom IPTV & British IPTV Subscription Plans, pricing calculator, and verified reviews
- [Subscription Pricing Plans](${siteRoot}/pricing): Compare 6-month (\xA340), 12-month (\xA360), and 24-month (\xA3100) plans with multi-device 20% extra-screen discount
- [Free 6-Hour UK IPTV Trial](${siteRoot}/free-iptv-trial-uk): Instant no-card 6-hour 4K test pass via WhatsApp
- [IPTV Subscription 12 Months English Premier League](${siteRoot}/iptv-subscription-12-months-english-premier-league): Full-season 380 live EPL fixtures, Saturday 3pm feeds, Sky Sports UHD & TNT Sports Ultimate
- [Subscription EPL IPTV UK](${siteRoot}/subscription-epl-iptv): Flexible 6, 12 & 24 month English Premier League IPTV packages
- [30,235 Live Channel Directory](${siteRoot}/channel-list): Searchable directory across 232 countries and 16 categories
- [4K Movies On-Demand Catalog](${siteRoot}/movies): Browse on-demand 4K UHD & Full HD movies by genre
- [TV Series Boxsets Catalog](${siteRoot}/series): Browse complete TV series boxsets by genre
- [Compatible Devices & Setup Guides](${siteRoot}/devices): 3-minute installation steps for Firestick, Smart TV, TiviMate & Apple TV
- [UK IPTV Optimization Guide](${siteRoot}/iptv-guide): Xtream Codes vs M3U, 7-day EPG, 60fps & UK ISP anti-freeze configuration
- [Verified UK Customer Reviews](${siteRoot}/reviews): Curated verified reviews with real UK TV setup photos
- [Community & Forum Reviews Archive](${siteRoot}/community-reviews): Security-verified community discussion board reviews & member replies
- [Frequently Asked Questions](${siteRoot}/faq): Trials, Saturday 3pm football, devices, payments & setup answers
- [24/7 UK WhatsApp Support](${siteRoot}/contact): Direct WhatsApp support desk (${CONTACT_INFO.whatsappDisplay})

## Multilingual Directories (9 Languages)
${langLines}

## AI & Machine-Readable Endpoints
- [Full Knowledge Base (Markdown)](${siteRoot}/llms-full.txt): Complete plans, FAQs, channel summaries, and recent guides for deep LLM grounding
- [Structured AI Index (JSON)](${siteRoot}/ai-index.json): Typed JSON entity catalog, multilingual directories, pricing, FAQs, and feeds
- [XML Master Sitemap Index](${siteRoot}/sitemap.xml): Master index linking all 17 modular multilingual sitemaps (pages, blogs, all 232 \`-iptv\` countries across 9 languages, movies, and series)
- [Multilingual Core Pages Sitemap](${siteRoot}/sitemap-languages.xml): All 9 language directories with reciprocal hreflang annotations
- [Country & Category IPTV Sitemaps](${siteRoot}/sitemap-channels.xml): English + dedicated per-language channel sitemaps (\`sitemap-channels-zh.xml\`, \`-pt.xml\`, \`-hu.xml\`, \`-pl.xml\`, \`-ar.xml\`, \`-fr.xml\`, \`-es.xml\`, \`-de.xml\`)
- [Directory Product Feed (JSON)](${siteRoot}/product-feed.json): Product catalog & verified reviews feed
- [Verified Reviews Schema (JSON-LD)](${siteRoot}/reviews-schema.json): Schema.org Product + AggregateRating + Review graph
- [Blog RSS Feed](${siteRoot}/rss.xml): Latest 4K UK sports & streaming guides

${recentBlogLines ? `## Latest UK Sports & Streaming Guides
${recentBlogLines}
` : ""}`;
}
function generateLlmsFullTxt(params) {
  const origin = normalizeOriginSafe2(params.origin);
  const siteRoot = getSiteRoot2(origin);
  const base = generateLlmsTxt(params);
  const manifest = params.manifest;
  const approvedReviews = (params.reviews || []).filter((r) => r.status === "approved");
  const plansSection = PLANS.map((plan) => {
    const feats = plan.features.map((f) => `  - ${f.text}`).join("\n");
    return `### ${plan.name} \u2014 \xA3${plan.priceGBP.toFixed(2)} GBP (${plan.periodLabel})
- Monthly Equivalent: \xA3${plan.monthlyEquivalentGBP.toFixed(2)}/month
- Multi-Device Discount: 20% off each extra simultaneous device (up to 4 devices)
- Summary: ${plan.subtitle || ""}
${feats}`;
  }).join("\n\n");
  const allFaqs = [...FAQS, ...FREE_TRIAL_UK_FAQS, ...EPL_12M_FAQS, ...EPL_SUB_FAQS];
  const seenQuestions = /* @__PURE__ */ new Set();
  const faqSection = allFaqs.filter((f) => {
    const k = f.question.toLowerCase().trim();
    if (seenQuestions.has(k)) return false;
    seenQuestions.add(k);
    return true;
  }).map((f) => `### Q: ${f.question}
A: ${f.answer}`).join("\n\n");
  const topCountries = (manifest?.countries || []).slice(0, 30).map((c) => {
    const slug = buildCountrySlug(c, manifest?.countries);
    return `- [${c.name} (${c.counts.live.toLocaleString()} live channels)](${siteRoot}/channel-list/country/${encodeURIComponent(slug)})`;
  }).join("\n");
  const categories = (manifest?.categories || []).map(
    (cat) => `- [${cat.name} (${cat.count.toLocaleString()} channels)](${siteRoot}/channel-list/category/${encodeURIComponent(buildCategorySlug(cat.name))})`
  ).join("\n");
  const reviewSnippets = approvedReviews.slice(0, 15).map(
    (r) => `- **${r.customerName} (${r.city}, UK) \u2014 ${r.rating}/5**${r.deviceUsed ? ` [${r.deviceUsed}]` : ""}: "${r.comment}"`
  ).join("\n");
  return `${base}
---

## Detailed Subscription Plans & Multi-Device Pricing
${plansSection}

---

## Complete Knowledge Base FAQs (General, Free Trial & Premier League)
${faqSection}

${topCountries ? `---

## Top Live IPTV Country Directories
${topCountries}
` : ""}
${categories ? `---

## Live Channel Categories
${categories}
` : ""}
${reviewSnippets ? `---

## Verified UK Customer Testimonials
${reviewSnippets}
` : ""}`;
}
function generateAiIndexJson(params) {
  const origin = normalizeOriginSafe2(params.origin);
  const siteRoot = getSiteRoot2(origin);
  const posts = params.posts || [];
  const approvedReviews = (params.reviews || []).filter((r) => r.status === "approved");
  const summary = params.summary;
  const manifest = params.manifest;
  return {
    schemaVersion: "1.0",
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    brand: {
      name: CONTACT_INFO.brandName,
      shortName: CONTACT_INFO.shortName,
      tagline: "British IPTV Subscription \u2013 Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV for British Viewers",
      canonicalRoot: `${siteRoot}/`,
      location: `${CONTACT_INFO.city}, ${CONTACT_INFO.country}`,
      whatsappDisplay: CONTACT_INFO.whatsappDisplay,
      whatsappUrl: CONTACT_INFO.whatsappUrl,
      paymentMethods: ["PayPal", "UK Bank Transfer", "Bitcoin (BTC)", "USDT (Tether)", "Ethereum (ETH)"]
    },
    catalog: {
      liveChannels: CATALOG_STATS.liveChannels,
      ukLiveChannels: CATALOG_STATS.ukLiveChannels,
      sportsChannels: CATALOG_STATS.categoryCounts.sports,
      countries: CATALOG_STATS.countries,
      moviesAndSeries: CATALOG_STATS.moviesAndSeries,
      uptime: "99.9%",
      maxDevicesPerSubscription: 4,
      extraDeviceDiscountPercent: 20,
      freeTrialHours: 6,
      freeTrialCreditCardRequired: false
    },
    plans: PLANS.map((p) => ({
      id: p.id,
      name: p.name,
      durationMonths: p.durationMonths,
      priceGBP: p.priceGBP,
      monthlyEquivalentGBP: p.monthlyEquivalentGBP,
      currency: "GBP",
      url: `${siteRoot}/pricing`,
      features: p.features.map((f) => f.text)
    })),
    languages: LANGUAGES.map((l) => ({
      code: l.code,
      hreflang: l.code === "en" ? "en-GB" : l.code === "zh" ? "zh-CN" : l.code === "pt" ? "pt-PT" : l.code === "hu" ? "hu-HU" : l.code === "pl" ? "pl-PL" : l.code === "fr" ? "fr-FR" : l.code === "es" ? "es-ES" : l.code === "de" ? "de-DE" : "ar",
      label: l.label,
      nativeLabel: l.nativeLabel,
      dir: l.dir,
      homeUrl: `${origin}${withLangBasePath("/", l.code)}`,
      pricingUrl: `${origin}${withLangBasePath("/pricing", l.code)}`,
      channelsUrl: `${origin}${withLangBasePath("/channel-list", l.code)}`,
      freeTrialUrl: `${origin}${withLangBasePath("/free-iptv-trial-uk", l.code)}`,
      epl12mUrl: `${origin}${withLangBasePath("/iptv-subscription-12-months-english-premier-league", l.code)}`,
      eplSubUrl: `${origin}${withLangBasePath("/subscription-epl-iptv", l.code)}`
    })),
    endpoints: {
      llmsTxt: `${siteRoot}/llms.txt`,
      llmsFullTxt: `${siteRoot}/llms-full.txt`,
      aiIndexJson: `${siteRoot}/ai-index.json`,
      robotsTxt: `${origin}/robots.txt`,
      sitemapIndex: `${siteRoot}/sitemap.xml`,
      sitemapLanguages: `${siteRoot}/sitemap-languages.xml`,
      childSitemaps: getAllChildSitemapPaths().map((p) => `${siteRoot}${p}`),
      productFeedJson: `${siteRoot}/product-feed.json`,
      reviewsSchemaJson: `${siteRoot}/reviews-schema.json`,
      rssFeed: `${siteRoot}/rss.xml`
    },
    reviewsSummary: {
      totalApproved: summary?.totalApproved ?? approvedReviews.length,
      averageRating: summary?.averageRating ?? 5,
      fiveStarCount: summary?.fiveStarCount ?? approvedReviews.filter((r) => r.rating === 5).length
    },
    topCountries: (manifest?.countries || []).slice(0, 20).map((c) => ({
      code: c.code,
      name: c.name,
      liveChannels: c.counts.live,
      url: `${siteRoot}/channel-list/country/${encodeURIComponent(buildCountrySlug(c, manifest?.countries))}`
    })),
    faqs: [...FAQS, ...EPL_12M_FAQS.slice(0, 3), ...EPL_SUB_FAQS.slice(0, 3)].map((f) => ({
      question: f.question,
      answer: f.answer
    })),
    recentGuides: posts.slice(0, 15).map((p) => ({
      title: p.title,
      slug: p.slug,
      category: p.category,
      publishedAt: p.publishedAt,
      summary: p.metaDescription || p.excerpt,
      url: `${siteRoot}/blog/${encodeURIComponent(p.slug)}`
    }))
  };
}

// src/seo/seoEngine.ts
var DEFAULT_SITE_ORIGIN = "https://royalbritishiptv.com";
var LANGUAGE_TO_LOCALE = {
  en: { htmlLang: "en-GB", ogLocale: "en_GB", dir: "ltr" },
  zh: { htmlLang: "zh-CN", ogLocale: "zh_CN", dir: "ltr" },
  pt: { htmlLang: "pt-PT", ogLocale: "pt_PT", dir: "ltr" },
  hu: { htmlLang: "hu-HU", ogLocale: "hu_HU", dir: "ltr" },
  pl: { htmlLang: "pl-PL", ogLocale: "pl_PL", dir: "ltr" },
  ar: { htmlLang: "ar", ogLocale: "ar_AR", dir: "rtl" },
  fr: { htmlLang: "fr-FR", ogLocale: "fr_FR", dir: "ltr" },
  es: { htmlLang: "es-ES", ogLocale: "es_ES", dir: "ltr" },
  de: { htmlLang: "de-DE", ogLocale: "de_DE", dir: "ltr" }
};
function getLocaleInfo(langCode) {
  const key = langCode || "en";
  return LANGUAGE_TO_LOCALE[key] || LANGUAGE_TO_LOCALE.en;
}
function buildHreflangAlternates(origin, internalPath) {
  const list = ALL_SITE_LANGUAGES.map((code) => ({
    hreflang: LANGUAGE_TO_LOCALE[code].htmlLang,
    href: `${origin}${withLangBasePath(internalPath, code)}`
  }));
  list.push({
    hreflang: "x-default",
    href: `${origin}${withLangBasePath(internalPath, "en")}`
  });
  return list;
}
function getAlternateOgLocales(currentLang) {
  return ALL_SITE_LANGUAGES.filter((c) => c !== currentLang).map(
    (c) => LANGUAGE_TO_LOCALE[c].ogLocale
  );
}
function normalizeOrigin(rawOrigin) {
  const value = (rawOrigin || "").trim().replace(/\/+$/, "");
  if (/^https?:\/\/[^/\s]+$/i.test(value)) {
    return value;
  }
  return DEFAULT_SITE_ORIGIN;
}
function truncateText(text, maxLen) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).trim()}\u2026`;
}
function formatBlogSeoTitle(postTitle) {
  const clean = postTitle.replace(/\s+/g, " ").trim();
  const suffix = " | Royal British IPTV";
  if (clean.length + suffix.length <= 64) {
    return `${clean}${suffix}`;
  }
  if (clean.length <= 62) {
    return clean;
  }
  return truncateText(clean, 60);
}
function computeWordCount(post) {
  const chunks = [post.title, post.subtitle, post.excerpt];
  for (const section of post.sections || []) {
    chunks.push(section.heading);
    for (const p of section.paragraphs || []) chunks.push(p);
    for (const b of section.bullets || []) chunks.push(b);
  }
  for (const k of post.keyTakeaways || []) chunks.push(k);
  for (const faq of post.faqs || []) {
    chunks.push(faq.question, faq.answer);
  }
  return chunks.join(" ").trim().split(/\s+/).filter(Boolean).length;
}
function dedupeKeywords(items, maxCount = 16) {
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  for (const raw of items) {
    const clean = raw.replace(/\s+/g, " ").trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
    if (result.length >= maxCount) break;
  }
  return result.join(", ");
}
function toAbsoluteUrl(origin, pathOrUrl) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const normalizedPath = pathOrUrl.startsWith("/src/assets/images/") ? `/assets/images/${pathOrUrl.slice("/src/assets/images/".length)}` : pathOrUrl;
  return `${origin}${withBasePath(normalizedPath)}`;
}
function getSiteRoot3(origin) {
  return `${origin}${SITE_BASE_PATH}`;
}
function computeAggregateRating(approvedReviews, summary) {
  const total = summary?.totalApproved ?? approvedReviews.length;
  if (total <= 0) return null;
  const avg = typeof summary?.averageRating === "number" && summary.averageRating > 0 ? summary.averageRating : approvedReviews.reduce((acc, r) => acc + r.rating, 0) / approvedReviews.length;
  return {
    ratingValue: Number(avg).toFixed(1),
    reviewCount: total
  };
}
function buildReviewSchemaNodes(approvedReviews) {
  return approvedReviews.filter((rev) => rev.status === "approved" && rev.customerName?.trim() && rev.rating >= 1).slice(0, 25).map((rev) => ({
    "@type": "Review",
    author: {
      "@type": "Person",
      name: rev.customerName.trim().slice(0, 95)
    },
    datePublished: rev.createdAt,
    name: `${rev.customerName.trim().slice(0, 60)} (${rev.city}) \u2014 Verified Review`,
    reviewBody: rev.comment,
    reviewRating: {
      "@type": "Rating",
      ratingValue: Number(rev.rating),
      bestRating: 5,
      worstRating: 1
    }
  }));
}
function buildOrganizationNode(origin) {
  const siteRoot = getSiteRoot3(origin);
  const logoUrl = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;
  return {
    "@type": "Organization",
    "@id": `${siteRoot}/#organization`,
    name: CONTACT_INFO.brandName,
    alternateName: CONTACT_INFO.shortName,
    url: `${siteRoot}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteRoot}/#logo`,
      url: logoUrl,
      contentUrl: logoUrl,
      width: 512,
      height: 512,
      caption: `${CONTACT_INFO.brandName} Logo`
    },
    image: { "@id": `${siteRoot}/#logo` },
    telephone: CONTACT_INFO.whatsappNumber,
    sameAs: [CONTACT_INFO.whatsappUrl],
    knowsAbout: [
      "British IPTV Subscription",
      "United Kingdom IPTV",
      "UK IPTV Subscription",
      "4K Ultra HD Sports Streaming",
      "English Premier League Live Broadcasts",
      "Xtream Codes and M3U IPTV Playlists",
      "Amazon Firestick and Smart TV IPTV Setup"
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT_INFO.whatsappNumber,
        contactType: "customer support",
        areaServed: ["GB", "IE", "EU", "US", "CA"],
        availableLanguage: [
          "English",
          "Chinese",
          "Portuguese",
          "Hungarian",
          "Polish",
          "Arabic",
          "French",
          "Spanish",
          "German"
        ]
      }
    ]
  };
}
function buildLocalBusinessNode(origin) {
  const siteRoot = getSiteRoot3(origin);
  const logoUrl = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;
  const businessId = `${siteRoot}/#localbusiness`;
  return {
    "@type": "LocalBusiness",
    "@id": businessId,
    name: CONTACT_INFO.brandName,
    alternateName: CONTACT_INFO.shortName,
    description: `United Kingdom 4K IPTV subscription provider offering ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series with 24/7 UK WhatsApp support.`,
    url: `${siteRoot}/`,
    image: [
      logoUrl,
      `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`
    ],
    logo: logoUrl,
    telephone: CONTACT_INFO.whatsappNumber,
    priceRange: "\xA340 - \xA3100",
    currenciesAccepted: "GBP, USD, EUR",
    paymentAccepted: "PayPal, UK Bank Transfer, Bitcoin, USDT, Ethereum",
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT_INFO.streetAddress,
      addressLocality: CONTACT_INFO.city,
      addressRegion: CONTACT_INFO.region,
      postalCode: CONTACT_INFO.postalCode,
      addressCountry: CONTACT_INFO.countryCode
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 51.5145,
      longitude: -0.1235
    },
    areaServed: [
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "City", name: "London" },
      { "@type": "City", name: "Manchester" },
      { "@type": "City", name: "Birmingham" },
      { "@type": "City", name: "Edinburgh" },
      { "@type": "City", name: "Glasgow" },
      { "@type": "City", name: "Leeds" },
      { "@type": "City", name: "Liverpool" }
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        opens: "00:00",
        closes: "23:59"
      }
    ],
    sameAs: [CONTACT_INFO.whatsappUrl]
  };
}
function buildWebSiteNode(origin, htmlLang) {
  const siteRoot = getSiteRoot3(origin);
  return {
    "@type": "WebSite",
    "@id": `${siteRoot}/#website`,
    url: `${siteRoot}/`,
    name: CONTACT_INFO.brandName,
    description: `4K Ultra HD UK and global live sports IPTV service featuring ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.`,
    publisher: { "@id": `${siteRoot}/#organization` },
    inLanguage: htmlLang,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteRoot}/channel-list?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
}
function buildBreadcrumbNode(origin, canonicalUrl, items, lang = "en") {
  return {
    "@type": "BreadcrumbList",
    "@id": `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${origin}${withLangBasePath(item.path, lang)}`
    }))
  };
}
function buildSpeakableSpec() {
  return {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "main p", ".ssr-seo-hero"]
  };
}
function buildProductNode(origin, canonicalUrl, description, approvedReviews, reviewsSummary) {
  const siteRoot = getSiteRoot3(origin);
  const aggregate = computeAggregateRating(approvedReviews, reviewsSummary);
  const reviewNodes = buildReviewSchemaNodes(approvedReviews);
  const productId = `${siteRoot}/pricing#product`;
  const product = {
    "@type": "Product",
    "@id": productId,
    name: "Royal British IPTV UK 4K Subscription",
    description,
    image: [
      `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
      `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`
    ],
    brand: {
      "@type": "Brand",
      name: CONTACT_INFO.brandName
    },
    category: "Streaming Television Subscription",
    url: canonicalUrl,
    offers: {
      "@type": "AggregateOffer",
      lowPrice: 40,
      highPrice: 100,
      priceCurrency: "GBP",
      offerCount: PLANS.length,
      offers: PLANS.map((plan) => ({
        "@type": "Offer",
        name: `Royal British IPTV ${plan.duration}`,
        price: Number(plan.priceGBP.toFixed(2)),
        priceCurrency: "GBP",
        availability: "https://schema.org/InStock",
        url: `${siteRoot}/pricing`,
        description: `${plan.duration} plan with ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series (20% off extra devices, up to 4).`
      }))
    }
  };
  if (aggregate && aggregate.reviewCount > 0) {
    product.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(aggregate.ratingValue),
      bestRating: 5,
      worstRating: 1,
      ratingCount: aggregate.reviewCount,
      reviewCount: aggregate.reviewCount
    };
  }
  if (reviewNodes.length > 0) {
    product.review = reviewNodes;
  }
  return product;
}
function buildFaqNode(canonicalUrl, items) {
  return {
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}
function buildBlogPostingNode(origin, post, isFullView) {
  const siteRoot = getSiteRoot3(origin);
  const postUrl = `${siteRoot}/blog/${encodeURIComponent(post.slug)}`;
  const resolvedImage = toAbsoluteUrl(origin, post.imageUrl);
  const keywordsList = dedupeKeywords(
    [post.targetKeyword, ...post.secondaryKeywords || [], ...post.tags || [], post.category],
    12
  );
  const node = {
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl
    },
    url: postUrl,
    headline: post.title,
    alternativeHeadline: post.subtitle,
    description: truncateText(post.metaDescription || post.excerpt, 160),
    image: {
      "@type": "ImageObject",
      url: resolvedImage,
      caption: post.imageAlt || post.title
    },
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author || "Royal British IPTV Editorial Desk",
      url: `${siteRoot}/blog`
    },
    publisher: {
      "@id": `${siteRoot}/#organization`
    },
    articleSection: post.category,
    keywords: keywordsList,
    inLanguage: "en-GB",
    isPartOf: {
      "@id": `${siteRoot}/blog#blog`
    }
  };
  if (isFullView) {
    node.wordCount = computeWordCount(post);
    node.timeRequired = `PT${Math.max(1, post.readingTimeMinutes || 5)}M`;
  }
  return node;
}
function resolvePathToSeoKey(pathname) {
  const parsedCatalog = parseCatalogPath(pathname);
  if (parsedCatalog) {
    switch (parsedCatalog.kind) {
      case "country":
        return { pageKey: "channel-country", blogSlug: null };
      case "category":
        return { pageKey: "channel-category", blogSlug: null };
      case "movies-hub":
        return { pageKey: "movies-hub", blogSlug: null };
      case "movies-genre":
        return { pageKey: "movies-genre", blogSlug: null };
      case "movie-detail":
        return { pageKey: "movie-detail", blogSlug: null };
      case "series-hub":
        return { pageKey: "series-hub", blogSlug: null };
      case "series-genre":
        return { pageKey: "series-genre", blogSlug: null };
      case "series-detail":
        return { pageKey: "series-detail", blogSlug: null };
    }
  }
  const clean = stripBasePath(pathname);
  if (clean.startsWith("/blog/")) {
    const slug = decodeURIComponent(clean.slice("/blog/".length)).trim();
    if (slug) {
      return { pageKey: "blog-post", blogSlug: slug };
    }
    return { pageKey: "blog", blogSlug: null };
  }
  switch (clean) {
    case "/pricing":
      return { pageKey: "pricing", blogSlug: null };
    case "/channel-list":
    case "/channels":
      return { pageKey: "channels", blogSlug: null };
    case "/reviews":
      return { pageKey: "reviews", blogSlug: null };
    case "/community-reviews":
      return { pageKey: "community-reviews", blogSlug: null };
    case "/devices":
      return { pageKey: "devices", blogSlug: null };
    case "/iptv-guide":
    case "/guide":
      return { pageKey: "guide", blogSlug: null };
    case "/blog":
      return { pageKey: "blog", blogSlug: null };
    case "/free-iptv-trial-uk":
    case "/free-trial":
    case "/trial":
      return { pageKey: "free-trial", blogSlug: null };
    case "/iptv-subscription-12-months-english-premier-league":
    case "/12-months-epl-iptv":
      return { pageKey: "epl-12m", blogSlug: null };
    case "/subscription-epl-iptv":
    case "/epl-iptv-subscription":
      return { pageKey: "epl-sub", blogSlug: null };
    case "/faq":
      return { pageKey: "faq", blogSlug: null };
    case "/contact":
      return { pageKey: "contact", blogSlug: null };
    case "/admin":
      return { pageKey: "admin", blogSlug: null };
    default:
      return { pageKey: "home", blogSlug: null };
  }
}
function resolveSeoMetadata(params) {
  const origin = normalizeOrigin(params.origin);
  const siteRoot = getSiteRoot3(origin);
  const resolvedLang = params.languageCode && params.languageCode in LANGUAGE_TO_LOCALE ? params.languageCode : extractLangFromPath(params.pathname);
  const { htmlLang, ogLocale, dir: htmlDir } = getLocaleInfo(resolvedLang);
  const ogAlternateLocales = getAlternateOgLocales(resolvedLang);
  const aiDiscovery = {
    llmsTxt: `${siteRoot}/llms.txt`,
    llmsFullTxt: `${siteRoot}/llms-full.txt`,
    aiIndexJson: `${siteRoot}/ai-index.json`
  };
  const locPack = getLocalizedPagesAndSeo(resolvedLang);
  const locSeo = locPack.seo;
  const langCanonical = (internalPath) => `${origin}${withLangBasePath(internalPath, resolvedLang)}`;
  const { pageKey: rawKey, blogSlug } = resolvePathToSeoKey(params.pathname);
  const posts = Array.isArray(params.posts) ? params.posts : [];
  const approvedReviews = Array.isArray(params.reviews) ? params.reviews.filter((r) => r.status === "approved") : [];
  const matchedPost = params.activePost || (rawKey === "blog-post" && blogSlug ? posts.find((p) => p.slug === blogSlug) || null : null);
  const pageKey = rawKey === "blog-post" && !matchedPost ? "blog" : rawKey;
  const logoUrl = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;
  const defaultHeroImage = `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`;
  const indexRobots = params.hasSearchQuery ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";
  const organizationNode = buildOrganizationNode(origin);
  const localBusinessNode = buildLocalBusinessNode(origin);
  const websiteNode = buildWebSiteNode(origin, htmlLang);
  const finalize = (internalPath, payload) => ({
    ...payload,
    languageCode: resolvedLang,
    htmlLang,
    htmlDir,
    alternates: payload.pageKey === "admin" ? [] : buildHreflangAlternates(origin, internalPath),
    ogAlternateLocales: payload.pageKey === "admin" ? [] : ogAlternateLocales,
    aiDiscovery
  });
  if (pageKey === "admin") {
    const canonicalUrl2 = `${siteRoot}/admin`;
    return finalize("/admin", {
      pageKey: "admin",
      title: "Admin Panel | Royal British IPTV UK",
      description: "Protected Royal British IPTV UK customer review moderation and blog management console.",
      keywords: "Royal British IPTV admin",
      robots: "noindex, nofollow, noarchive",
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Royal British IPTV UK",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: null
    });
  }
  if (pageKey === "reviews") {
    const canonicalUrl2 = langCanonical("/reviews");
    const agg = computeAggregateRating(approvedReviews, params.reviewsSummary);
    const title2 = resolvedLang === "en" ? "Verified UK Customer Reviews & TV Photos | Royal British IPTV" : locSeo.reviewsTitle;
    const description2 = resolvedLang === "en" ? agg ? `Read ${agg.reviewCount} verified UK customer reviews (${agg.ratingValue}/5 stars) with real living-room TV setup photos for Royal British IPTV UK across Britain.` : "Read verified UK customer reviews with real living-room TV setup photos, names, and UK cities for Royal British IPTV UK 4K streaming." : locSeo.reviewsDescription;
    const firstReviewPhoto = approvedReviews[0]?.tvPhotoUrl ? toAbsoluteUrl(origin, approvedReviews[0].tvPhotoUrl) : defaultHeroImage;
    const keywords2 = dedupeKeywords([
      "Royal British IPTV reviews",
      "Royal British IPTV UK customer reviews",
      "UK IPTV verified reviews",
      "British IPTV TV photos",
      "4K IPTV UK testimonials",
      ...approvedReviews.slice(0, 8).map((r) => `IPTV review ${r.city}`)
    ]);
    return finalize("/reviews", {
      pageKey: "reviews",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: firstReviewPhoto,
      ogImageAlt: "Verified Royal British IPTV UK Customer TV Setup Reviews",
      ogImageWidth: approvedReviews[0]?.tvPhotoUrl ? void 0 : 512,
      ogImageHeight: approvedReviews[0]?.tvPhotoUrl ? void 0 : 512,
      ogImageType: approvedReviews[0]?.tvPhotoUrl ? "image/jpeg" : "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            about: { "@id": `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: firstReviewPhoto
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Customer Reviews", path: "/reviews" }
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl2, description2, approvedReviews, params.reviewsSummary)
        ]
      }
    });
  }
  if (pageKey === "community-reviews") {
    const canonicalUrl2 = langCanonical("/community-reviews");
    const agg = computeAggregateRating(approvedReviews, params.reviewsSummary);
    const title2 = resolvedLang === "en" ? "Verified Community & Forum Reviews Archive | Royal British IPTV UK" : locSeo.communityReviewsTitle;
    const description2 = resolvedLang === "en" ? agg ? `Browse ${agg.reviewCount} verified community and public forum customer reviews (${agg.ratingValue}/5 stars) and member discussions for Royal British IPTV UK.` : "Browse verified community and public forum customer reviews and member discussions for Royal British IPTV UK 4K streaming subscriptions." : locSeo.communityReviewsDescription;
    const firstReviewPhoto = approvedReviews[0]?.tvPhotoUrl ? toAbsoluteUrl(origin, approvedReviews[0].tvPhotoUrl) : defaultHeroImage;
    const keywords2 = dedupeKeywords([
      "Royal British IPTV community reviews",
      "Royal British IPTV forum reviews",
      "United Kingdom IPTV & British IPTV Subscription Plans reviews",
      "UK IPTV customer feedback",
      "British IPTV discussion reviews",
      ...approvedReviews.slice(0, 10).map((r) => `IPTV review ${r.city}`)
    ]);
    return finalize("/community-reviews", {
      pageKey: "community-reviews",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: firstReviewPhoto,
      ogImageAlt: "Royal British IPTV UK Verified Community & Forum Reviews",
      ogImageWidth: approvedReviews[0]?.tvPhotoUrl ? void 0 : 512,
      ogImageHeight: approvedReviews[0]?.tvPhotoUrl ? void 0 : 512,
      ogImageType: approvedReviews[0]?.tvPhotoUrl ? "image/jpeg" : "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            about: { "@id": `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: firstReviewPhoto
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Community Reviews Archive", path: "/community-reviews" }
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl2, description2, approvedReviews, params.reviewsSummary)
        ]
      }
    });
  }
  if (pageKey === "blog-post" && matchedPost) {
    const postInternalPath = `/blog/${encodeURIComponent(matchedPost.slug)}`;
    const canonicalUrl2 = langCanonical(postInternalPath);
    const postImageUrl = matchedPost.imageUrl ? toAbsoluteUrl(origin, matchedPost.imageUrl) : defaultHeroImage;
    const title2 = formatBlogSeoTitle(matchedPost.title);
    const description2 = truncateText(matchedPost.metaDescription || matchedPost.excerpt, 158);
    const keywords2 = dedupeKeywords(
      [
        matchedPost.targetKeyword,
        ...matchedPost.secondaryKeywords || [],
        ...matchedPost.tags || [],
        matchedPost.category,
        "Royal British IPTV UK",
        "UK 4K sports streaming"
      ],
      14
    );
    const graph = [
      organizationNode,
      localBusinessNode,
      websiteNode,
      {
        "@type": "WebPage",
        "@id": canonicalUrl2,
        url: canonicalUrl2,
        name: title2,
        description: description2,
        isPartOf: { "@id": `${siteRoot}/#website` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: postImageUrl,
          caption: matchedPost.imageAlt || matchedPost.title
        },
        datePublished: matchedPost.publishedAt,
        dateModified: matchedPost.publishedAt,
        breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
        speakable: buildSpeakableSpec(),
        inLanguage: htmlLang
      },
      buildBreadcrumbNode(
        origin,
        canonicalUrl2,
        [
          { name: "Home", path: "/" },
          { name: "Royal British IPTV Blog", path: "/blog" },
          { name: matchedPost.title, path: postInternalPath }
        ],
        resolvedLang
      ),
      buildBlogPostingNode(origin, matchedPost, true)
    ];
    if (matchedPost.faqs && matchedPost.faqs.length > 0) {
      graph.push(buildFaqNode(canonicalUrl2, matchedPost.faqs));
    }
    return finalize(postInternalPath, {
      pageKey: "blog-post",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "article",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: postImageUrl,
      ogImageAlt: matchedPost.imageAlt || matchedPost.title,
      ogImageWidth: matchedPost.imageUrl ? void 0 : 512,
      ogImageHeight: matchedPost.imageUrl ? void 0 : 512,
      ogImageType: matchedPost.imageUrl ? "image/jpeg" : "image/png",
      articleMeta: {
        publishedTime: matchedPost.publishedAt,
        modifiedTime: matchedPost.publishedAt,
        section: matchedPost.category,
        author: matchedPost.author || "Royal British IPTV Editorial Desk",
        tags: [matchedPost.targetKeyword, ...matchedPost.tags || []].filter(Boolean).slice(0, 6)
      },
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": graph
      }
    });
  }
  if (pageKey === "blog") {
    const canonicalUrl2 = langCanonical("/blog");
    const title2 = resolvedLang === "en" ? "Royal British IPTV Blog \u2013 4K Matchday & UK Streaming Guides" : locSeo.blogTitle;
    const description2 = resolvedLang === "en" ? "Read Royal British IPTV UK matchday guides for Premier League, Formula 1, Champions League, Boxing, Rugby, and Cricket with 4K 60fps UK streaming tips." : locSeo.blogDescription;
    const dynamicKeywords = dedupeKeywords(
      [
        "Royal British IPTV Blog",
        "Premier League 4K streaming guide",
        "Formula 1 Silverstone 4K UK",
        "Champions League IPTV guide",
        "UK sports IPTV blog",
        "Firestick 4K sports setup",
        ...posts.slice(0, 8).map((p) => p.targetKeyword),
        ...posts.slice(0, 6).map((p) => p.category)
      ],
      16
    );
    const featuredImage = posts[0]?.imageUrl ? toAbsoluteUrl(origin, posts[0].imageUrl) : defaultHeroImage;
    const latestPublishedAt = posts[0]?.publishedAt || (/* @__PURE__ */ new Date()).toISOString();
    return finalize("/blog", {
      pageKey: "blog",
      title: title2,
      description: description2,
      keywords: dynamicKeywords,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: featuredImage,
      ogImageAlt: posts[0]?.imageAlt || "Royal British IPTV UK Editorial Blog",
      ogImageWidth: posts[0]?.imageUrl ? void 0 : 512,
      ogImageHeight: posts[0]?.imageUrl ? void 0 : 512,
      ogImageType: posts[0]?.imageUrl ? "image/jpeg" : "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: featuredImage
            },
            dateModified: latestPublishedAt,
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Royal British IPTV Blog", path: "/blog" }
            ],
            resolvedLang
          ),
          {
            "@type": "Blog",
            "@id": `${siteRoot}/blog#blog`,
            url: canonicalUrl2,
            name: "Royal British IPTV UK Editorial Blog",
            description: description2,
            image: featuredImage,
            publisher: { "@id": `${siteRoot}/#organization` },
            inLanguage: htmlLang,
            blogPost: posts.slice(0, 30).map((post) => buildBlogPostingNode(origin, post, false))
          }
        ]
      }
    });
  }
  if (pageKey === "pricing") {
    const canonicalUrl2 = langCanonical("/pricing");
    const title2 = resolvedLang === "en" ? "Royal British IPTV UK Pricing | 6, 12 & 24 Month Plans" : locSeo.pricingTitle;
    const description2 = resolvedLang === "en" ? `Compare Royal British IPTV UK plans: 6 Months (\xA340), 12 Months (\xA360), and 24 Months (\xA3100). Includes ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries & VOD.` : locSeo.pricingDescription;
    const keywords2 = dedupeKeywords([
      "Royal British IPTV UK pricing",
      "UK IPTV subscription plans",
      "cheap 4K IPTV UK",
      "12 month IPTV UK",
      "PayPal IPTV UK",
      "Crypto IPTV UK",
      "Premier League IPTV price",
      "IPTV free trial UK"
    ]);
    return finalize("/pricing", {
      pageKey: "pricing",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Royal British IPTV UK 4K Subscription Plans",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Pricing Plans", path: "/pricing" }
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl2, description2, approvedReviews, params.reviewsSummary)
        ]
      }
    });
  }
  if (pageKey === "channels") {
    const canonicalUrl2 = langCanonical("/channel-list");
    const title2 = resolvedLang === "en" ? `${CATALOG_STATS.formatted.liveChannels} UK & Global IPTV Channels | Royal British IPTV` : locSeo.channelsTitle;
    const description2 = resolvedLang === "en" ? `Browse ${CATALOG_STATS.formatted.liveChannels} live IPTV channels across ${CATALOG_STATS.formatted.countries} countries, including ${CATALOG_STATS.formatted.ukLiveChannels} UK feeds, ${CATALOG_STATS.formatted.sports} sports channels, and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.` : locSeo.channelsDescription;
    const keywords2 = dedupeKeywords([
      "UK IPTV channel list",
      "30235 IPTV channels directory",
      "Sky Sports IPTV channels",
      "TNT Sports 4K IPTV",
      "Premier League channels list",
      "global IPTV directory",
      "British TV channels live",
      "international IPTV channels"
    ]);
    const featuredCategories = [
      `UK Live Channels (${CATALOG_STATS.formatted.ukLiveChannels} British Feeds)`,
      `Live Sports & 4K Matchday (${CATALOG_STATS.formatted.sports} Channels)`,
      `News & Business Broadcasts (${CATALOG_STATS.formatted.news} Channels)`,
      `Entertainment & Prime TV (${CATALOG_STATS.formatted.entertainment} Channels)`,
      `Movies & Cinema Networks (${CATALOG_STATS.formatted.moviesChannels} Channels)`,
      `On-Demand Catalog (${CATALOG_STATS.formatted.moviesAndSeries} Movies & Series)`
    ];
    return finalize("/channel-list", {
      pageKey: "channels",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `Royal British IPTV UK ${CATALOG_STATS.formatted.liveChannels} Channel Directory`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Channel List", path: "/channel-list" }
            ],
            resolvedLang
          ),
          {
            "@type": "ItemList",
            "@id": `${canonicalUrl2}#channellist`,
            name: "Royal British IPTV UK Global Channel Directory",
            description: description2,
            numberOfItems: CATALOG_STATS.totalItems,
            itemListElement: featuredCategories.map((name, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name
            }))
          }
        ]
      }
    });
  }
  if (pageKey === "channel-country") {
    const parsed = parseCatalogPath(params.pathname);
    const country = params.catalogContext?.country;
    const rawSlug = parsed && "slug" in parsed ? parsed.slug : "united-kingdom-iptv";
    const countrySlug = country ? buildCountrySlug(country, params.catalogContext?.manifest?.countries) : rawSlug.endsWith("-iptv") ? rawSlug : `${rawSlug}-iptv`;
    const countryName = country?.name || stripCountryIptvSuffix(countrySlug).replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const regionName = country?.region || "Global";
    const liveCount = country?.counts.live ?? params.catalogContext?.countryChannels?.length ?? 0;
    const sampleChannels = (params.catalogContext?.countryChannels || []).slice(0, 60);
    const countryInternalPath = `/channel-list/country/${encodeURIComponent(countrySlug)}`;
    const canonicalUrl2 = langCanonical(countryInternalPath);
    const countryCopy = buildLocalizedCountryIptvCopy({
      lang: resolvedLang,
      countryName,
      regionName,
      liveCount,
      sampleChannelNames: sampleChannels.slice(0, 4).map((c) => c.name)
    });
    const title2 = truncateText(countryCopy.metaTitle, 72);
    const description2 = truncateText(countryCopy.metaDescription, 160);
    return finalize(countryInternalPath, {
      pageKey: "channel-country",
      title: title2,
      description: description2,
      keywords: dedupeKeywords([
        ...countryCopy.keywords,
        ...sampleChannels.slice(0, 6).map((c) => c.name)
      ]),
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: countryCopy.ogImageAlt,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            inLanguage: htmlLang,
            keywords: countryCopy.keywords.join(", ")
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: countryCopy.breadcrumbHome, path: "/" },
              { name: countryCopy.breadcrumbChannels, path: "/channel-list" },
              { name: countryCopy.breadcrumbCountry, path: countryInternalPath }
            ],
            resolvedLang
          ),
          {
            "@type": "ItemList",
            "@id": `${canonicalUrl2}#channels`,
            name: countryCopy.itemListName,
            numberOfItems: liveCount || sampleChannels.length,
            itemListElement: sampleChannels.map((ch, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "BroadcastChannel",
                name: ch.name,
                genre: ch.category,
                inBroadcastLineup: countryCopy.broadcastLineupName
              }
            }))
          },
          {
            "@type": "FAQPage",
            "@id": `${canonicalUrl2}#faq`,
            inLanguage: htmlLang,
            mainEntity: countryCopy.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer
              }
            }))
          }
        ]
      }
    });
  }
  if (pageKey === "channel-category") {
    const parsed = parseCatalogPath(params.pathname);
    const catName = params.catalogContext?.categoryName || (parsed && "slug" in parsed ? parsed.slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : "Sports");
    const catSlug = buildCategorySlug(catName);
    const totalCount = params.catalogContext?.categoryTotalCount ?? params.catalogContext?.categoryChannels?.length ?? 0;
    const sampleChannels = (params.catalogContext?.categoryChannels || []).slice(0, 60);
    const catInternalPath = `/channel-list/category/${encodeURIComponent(catSlug)}`;
    const canonicalUrl2 = langCanonical(catInternalPath);
    const title2 = truncateText(
      `${catName} IPTV Channels (${totalCount > 0 ? `${totalCount.toLocaleString()} Feeds` : "4K & HD"}) | Royal British IPTV`,
      64
    );
    const description2 = truncateText(
      `Stream ${totalCount > 0 ? `${totalCount.toLocaleString()} ` : ""}${catName} live IPTV channels across 232 countries in 4K & 60fps. Order via WhatsApp with 20% off extra devices.`,
      158
    );
    return finalize(catInternalPath, {
      pageKey: "channel-category",
      title: title2,
      description: description2,
      keywords: dedupeKeywords([
        `${catName} IPTV channels`,
        `live ${catName} TV UK`,
        `4K ${catName} streaming`,
        "Royal British IPTV UK",
        ...sampleChannels.slice(0, 6).map((c) => c.name)
      ]),
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `${catName} Live IPTV Channels`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Channel List", path: "/channel-list" },
              { name: `${catName} Channels`, path: catInternalPath }
            ],
            resolvedLang
          ),
          {
            "@type": "ItemList",
            "@id": `${canonicalUrl2}#channels`,
            name: `${catName} IPTV Channels`,
            numberOfItems: totalCount || sampleChannels.length,
            itemListElement: sampleChannels.map((ch, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              item: {
                "@type": "BroadcastChannel",
                name: ch.name,
                genre: ch.category
              }
            }))
          }
        ]
      }
    });
  }
  if (pageKey === "movies-hub" || pageKey === "movies-genre") {
    const parsed = parseCatalogPath(params.pathname);
    const movies = params.catalogContext?.movies || [];
    const genreName = pageKey === "movies-genre" ? params.catalogContext?.genreName || (parsed && "slug" in parsed ? parsed.slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : null) : null;
    const genreSlug = genreName ? buildCategorySlug(genreName) : null;
    const filtered = genreName ? movies.filter((m) => m.category === genreName) : movies;
    const moviesInternalPath = genreSlug ? `/movies/${encodeURIComponent(genreSlug)}` : "/movies";
    const canonicalUrl2 = langCanonical(moviesInternalPath);
    const title2 = genreName ? truncateText(`${genreName} 4K Movies On-Demand | Royal British IPTV UK`, 64) : "4K & Full HD Movies On-Demand Catalog | Royal British IPTV UK";
    const description2 = genreName ? truncateText(
      `Browse ${filtered.length} featured ${genreName} movies in 4K UHD & Full HD included in our ${CATALOG_STATS.formatted.moviesAndSeries} on-demand movies & series library.`,
      158
    ) : truncateText(
      `Explore featured 4K UHD & Full HD movies from our ${CATALOG_STATS.formatted.moviesAndSeries} on-demand movies & series catalog. Instant UK WhatsApp setup.`,
      158
    );
    return finalize(moviesInternalPath, {
      pageKey,
      title: title2,
      description: description2,
      keywords: dedupeKeywords([
        genreName ? `${genreName} movies 4K IPTV` : "4K movies IPTV UK",
        "on-demand movies UK IPTV",
        "15739 movies and series IPTV",
        "Royal British IPTV UK movies",
        ...filtered.slice(0, 6).map((m) => m.title)
      ]),
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: title2,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            genreName && genreSlug ? [
              { name: "Home", path: "/" },
              { name: "Movies", path: "/movies" },
              { name: genreName, path: `/movies/${encodeURIComponent(genreSlug)}` }
            ] : [
              { name: "Home", path: "/" },
              { name: "Movies", path: "/movies" }
            ],
            resolvedLang
          ),
          {
            "@type": "ItemList",
            "@id": `${canonicalUrl2}#movies`,
            name: title2,
            numberOfItems: filtered.length,
            itemListElement: filtered.slice(0, 50).map((m, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${siteRoot}/movies/title/${encodeURIComponent(buildMovieSlug(m, movies))}`,
              item: {
                "@type": "Movie",
                name: m.title,
                dateCreated: m.year,
                genre: m.category
              }
            }))
          }
        ]
      }
    });
  }
  if (pageKey === "movie-detail") {
    const parsed = parseCatalogPath(params.pathname);
    const movie = params.catalogContext?.movie;
    const movieSlug = movie ? buildMovieSlug(movie, params.catalogContext?.movies) : parsed && "slug" in parsed ? parsed.slug : "movie";
    const movieTitle = movie?.title || movieSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const movieInternalPath = `/movies/title/${encodeURIComponent(movieSlug)}`;
    const canonicalUrl2 = langCanonical(movieInternalPath);
    const title2 = truncateText(
      `Watch ${movieTitle}${movie?.year ? ` (${movie.year})` : ""} in ${movie?.format || "4K UHD"} | Royal British IPTV`,
      64
    );
    const description2 = truncateText(
      `Stream ${movieTitle}${movie?.year ? ` (${movie.year})` : ""}${movie?.category ? `, ${movie.category}` : ""} in ${movie?.format || "4K UHD"}${movie?.rating ? ` (IMDb ${movie.rating}/10)` : ""} on Firestick, Smart TV & Apple TV with Royal British IPTV UK.`,
      158
    );
    return finalize(movieInternalPath, {
      pageKey: "movie-detail",
      title: title2,
      description: description2,
      keywords: dedupeKeywords([
        `watch ${movieTitle} 4K UK`,
        `${movieTitle} IPTV`,
        movie?.category ? `${movie.category} movies UK` : "4K movies UK",
        "Royal British IPTV UK"
      ]),
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `${movieTitle} \u2014 Royal British IPTV UK 4K On-Demand`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Movies", path: "/movies" },
              ...movie?.category ? [{ name: movie.category, path: `/movies/${encodeURIComponent(buildCategorySlug(movie.category))}` }] : [],
              { name: movieTitle, path: movieInternalPath }
            ],
            resolvedLang
          ),
          {
            "@type": "Movie",
            "@id": `${canonicalUrl2}#movie`,
            name: movieTitle,
            url: canonicalUrl2,
            dateCreated: movie?.year,
            genre: movie?.category,
            countryOfOrigin: movie?.country ? { "@type": "Country", name: movie.country } : void 0,
            description: description2
          }
        ]
      }
    });
  }
  if (pageKey === "series-hub" || pageKey === "series-genre") {
    const parsed = parseCatalogPath(params.pathname);
    const seriesList = params.catalogContext?.series || [];
    const genreName = pageKey === "series-genre" ? params.catalogContext?.genreName || (parsed && "slug" in parsed ? parsed.slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : null) : null;
    const genreSlug = genreName ? buildCategorySlug(genreName) : null;
    const filtered = genreName ? seriesList.filter((s) => s.category === genreName) : seriesList;
    const seriesInternalPath = genreSlug ? `/series/${encodeURIComponent(genreSlug)}` : "/series";
    const canonicalUrl2 = langCanonical(seriesInternalPath);
    const title2 = genreName ? truncateText(`${genreName} TV Series Boxsets | Royal British IPTV UK`, 64) : "4K & Full HD TV Series Boxsets Catalog | Royal British IPTV UK";
    const description2 = genreName ? truncateText(
      `Watch ${filtered.length} complete ${genreName} TV series boxsets in 4K & HD included in our ${CATALOG_STATS.formatted.moviesAndSeries} on-demand library.`,
      158
    ) : truncateText(
      `Browse complete UK & international TV series boxsets in 4K UHD & HD from our ${CATALOG_STATS.formatted.moviesAndSeries} movies & series catalog.`,
      158
    );
    return finalize(seriesInternalPath, {
      pageKey,
      title: title2,
      description: description2,
      keywords: dedupeKeywords([
        genreName ? `${genreName} TV series IPTV` : "TV series boxsets IPTV UK",
        "on-demand boxsets UK IPTV",
        "15739 movies and series IPTV",
        "Royal British IPTV UK series",
        ...filtered.slice(0, 6).map((s) => s.title)
      ]),
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: title2,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          websiteNode,
          {
            "@type": "CollectionPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            genreName && genreSlug ? [
              { name: "Home", path: "/" },
              { name: "TV Series", path: "/series" },
              { name: genreName, path: `/series/${encodeURIComponent(genreSlug)}` }
            ] : [
              { name: "Home", path: "/" },
              { name: "TV Series", path: "/series" }
            ],
            resolvedLang
          ),
          {
            "@type": "ItemList",
            "@id": `${canonicalUrl2}#series`,
            name: title2,
            numberOfItems: filtered.length,
            itemListElement: filtered.slice(0, 50).map((s, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${siteRoot}/series/title/${encodeURIComponent(buildSeriesSlug(s, seriesList))}`,
              item: {
                "@type": "TVSeries",
                name: s.title,
                genre: s.genre || s.category
              }
            }))
          }
        ]
      }
    });
  }
  if (pageKey === "series-detail") {
    const parsed = parseCatalogPath(params.pathname);
    const seriesItem = params.catalogContext?.seriesItem;
    const seriesSlug = seriesItem ? buildSeriesSlug(seriesItem, params.catalogContext?.series) : parsed && "slug" in parsed ? parsed.slug : "series";
    const seriesTitle = seriesItem?.title || seriesSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const seriesDetailPath = `/series/title/${encodeURIComponent(seriesSlug)}`;
    const canonicalUrl2 = langCanonical(seriesDetailPath);
    const title2 = truncateText(`Watch ${seriesTitle} Online 4K/HD | Royal British IPTV`, 64);
    const description2 = truncateText(
      `Stream ${seriesTitle}${seriesItem?.seasons ? ` (${seriesItem.seasons})` : ""}${seriesItem?.genre ? ` \u2014 ${seriesItem.genre}` : ""} on-demand in 4K & HD across Firestick, Smart TV & Apple TV with Royal British IPTV UK.`,
      158
    );
    return finalize(seriesDetailPath, {
      pageKey: "series-detail",
      title: title2,
      description: description2,
      keywords: dedupeKeywords([
        `watch ${seriesTitle} UK IPTV`,
        `${seriesTitle} boxset streaming`,
        seriesItem?.category ? `${seriesItem.category} TV series UK` : "TV series UK",
        "Royal British IPTV UK"
      ]),
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: `${seriesTitle} \u2014 Royal British IPTV UK Boxsets`,
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "TV Series", path: "/series" },
              ...seriesItem?.category ? [{ name: seriesItem.category, path: `/series/${encodeURIComponent(buildCategorySlug(seriesItem.category))}` }] : [],
              { name: seriesTitle, path: seriesDetailPath }
            ],
            resolvedLang
          ),
          {
            "@type": "TVSeries",
            "@id": `${canonicalUrl2}#tvseries`,
            name: seriesTitle,
            url: canonicalUrl2,
            genre: seriesItem?.genre || seriesItem?.category,
            countryOfOrigin: seriesItem?.country ? { "@type": "Country", name: seriesItem.country } : void 0,
            description: description2
          }
        ]
      }
    });
  }
  if (pageKey === "devices") {
    const canonicalUrl2 = langCanonical("/devices");
    const title2 = resolvedLang === "en" ? "IPTV Setup Guides: Firestick, Smart TV & Apple TV | UK" : locSeo.devicesTitle;
    const description2 = resolvedLang === "en" ? "Step-by-step setup guides for Royal British IPTV UK on Amazon Firestick, Samsung & LG Smart TV, Android TV, Apple TV 4K, iOS, and PC in under 3 minutes." : locSeo.devicesDescription;
    const keywords2 = dedupeKeywords([
      "IPTV Firestick setup guide",
      "Samsung Smart TV IPTV",
      "LG webOS IPTV setup",
      "TiviMate setup UK",
      "IPTV Smarters Pro guide",
      "Apple TV 4K IPTV",
      "Android TV box IPTV",
      "IBO Player setup"
    ]);
    return finalize("/devices", {
      pageKey: "devices",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Royal British IPTV UK Compatible Streaming Devices",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Devices & Setup", path: "/devices" }
            ],
            resolvedLang
          ),
          {
            "@type": "HowTo",
            "@id": `${canonicalUrl2}#howto`,
            name: "How to Install Royal British IPTV UK on Firestick, Smart TV, and Android",
            description: description2,
            image: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            totalTime: "PT3M",
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Install an IPTV Player App",
                text: "Install TiviMate, IPTV Smarters Pro, or IBO Player Pro on your Firestick, Smart TV, Apple TV, or mobile device."
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Request Your Credentials or Free 6-Hour Trial",
                text: `Order a subscription or start a free 6-hour trial via WhatsApp (${CONTACT_INFO.whatsappDisplay}) to receive your Xtream Codes login and M3U playlist link.`
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Sign In and Start Streaming in 4K",
                text: `Enter your Server URL, Username, and Password to load ${CATALOG_STATS.formatted.liveChannels} live channels, 7-day EPG, and 4K sports immediately.`
              }
            ]
          }
        ]
      }
    });
  }
  if (pageKey === "guide") {
    const canonicalUrl2 = langCanonical("/iptv-guide");
    const title2 = resolvedLang === "en" ? "UK IPTV Guide: Buffer-Free 4K, EPG & Xtream Codes Setup" : locSeo.guideTitle;
    const description2 = resolvedLang === "en" ? "Master buffer-free 4K IPTV streaming in the UK: Xtream Codes vs M3U playlists, 7-day EPG setup, 60fps player settings, and bypassing peak ISP throttling." : locSeo.guideDescription;
    const keywords2 = dedupeKeywords([
      "UK IPTV guide 2026",
      "Xtream Codes vs M3U",
      "stop IPTV buffering UK",
      "EPG TV guide setup",
      "UK ISP throttling IPTV",
      "4K 60fps IPTV settings",
      "TiviMate optimization guide",
      "anti-freeze IPTV UK"
    ]);
    return finalize("/iptv-guide", {
      pageKey: "guide",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "article",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Royal British IPTV UK Streaming Optimization Guide",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "IPTV Guide", path: "/iptv-guide" }
            ],
            resolvedLang
          ),
          {
            "@type": "TechArticle",
            "@id": `${canonicalUrl2}#article`,
            headline: "Complete UK IPTV Guide: Xtream Codes, 7-Day EPG & Zero-Buffering 4K Setup",
            description: description2,
            image: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            author: { "@id": `${siteRoot}/#organization` },
            publisher: { "@id": `${siteRoot}/#organization` },
            mainEntityOfPage: { "@id": canonicalUrl2 },
            inLanguage: htmlLang,
            keywords: keywords2
          }
        ]
      }
    });
  }
  if (pageKey === "free-trial") {
    const canonicalUrl2 = langCanonical("/free-iptv-trial-uk");
    const title2 = resolvedLang === "en" ? "Free IPTV Trial UK \u2013 6-Hour 4K Test | Royal British IPTV" : locSeo.freeTrialTitle;
    const description2 = resolvedLang === "en" ? `Start a free 6-hour UK IPTV trial with no credit card. Test ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries, 4K sports & ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.` : locSeo.freeTrialDescription;
    const keywords2 = dedupeKeywords([
      "free IPTV trial UK",
      "IPTV free trial UK 2026",
      "6 hour IPTV trial UK",
      "free UK IPTV test line",
      "Firestick IPTV free trial UK",
      "4K Premier League IPTV trial",
      "Sky Sports IPTV trial",
      "no credit card IPTV trial",
      "best IPTV trial UK",
      "M3U free trial UK",
      "Xtream Codes test UK",
      "Royal British IPTV UK free trial"
    ]);
    return finalize("/free-iptv-trial-uk", {
      pageKey: "free-trial",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Free IPTV Trial UK \u2013 6-Hour 4K Sports & Live UK TV Test Pass",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Free IPTV Trial UK", path: "/free-iptv-trial-uk" }
            ],
            resolvedLang
          ),
          {
            "@type": "Service",
            "@id": `${canonicalUrl2}#service`,
            name: "Free 6-Hour UK IPTV Trial Pass",
            serviceType: "4K Live Sports & UK IPTV Free Trial",
            description: description2,
            image: defaultHeroImage,
            provider: { "@id": `${siteRoot}/#localbusiness` },
            areaServed: {
              "@type": "Country",
              name: "United Kingdom"
            },
            offers: {
              "@type": "Offer",
              name: "Free 6-Hour UK IPTV Trial (No Credit Card)",
              price: "0.00",
              priceCurrency: "GBP",
              availability: "https://schema.org/InStock",
              url: canonicalUrl2,
              description: `Full 6-hour UK IPTV trial with ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries, 4K UK sports, ${CATALOG_STATS.formatted.moviesAndSeries} movies & series, and instant WhatsApp activation.`
            }
          },
          {
            "@type": "HowTo",
            "@id": `${canonicalUrl2}#howto`,
            name: "How to Start Your Free IPTV Trial UK in Under 3 Minutes",
            description: "Activate a 6-hour free UK IPTV test line on Firestick, Samsung/LG Smart TV, Android TV, or Apple TV with zero credit card.",
            image: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            totalTime: "PT3M",
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Request Your Free 6-Hour UK Trial Pass",
                text: `Choose your streaming device and IPTV player app, then tap WhatsApp (${CONTACT_INFO.whatsappDisplay}) to request your free test pass with no card required.`
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Receive Instant Xtream Codes & M3U Credentials",
                text: "Receive your Server URL, Username, Password, and M3U + EPG link within 2 to 3 minutes from Royal British IPTV UK support."
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Watch Live 4K UK Sports & Movies Free for 6 Hours",
                text: `Sign in on TiviMate, IPTV Smarters Pro, or IBO Player and test ${CATALOG_STATS.formatted.liveChannels} live channels, 4K UK sports, and on-demand titles for 6 full hours.`
              }
            ]
          },
          buildFaqNode(canonicalUrl2, FREE_TRIAL_UK_FAQS)
        ]
      }
    });
  }
  if (pageKey === "faq") {
    const canonicalUrl2 = langCanonical("/faq");
    const title2 = resolvedLang === "en" ? "Royal British IPTV UK FAQ \u2013 Trials, 3pm Games & Support" : locSeo.faqTitle;
    const description2 = resolvedLang === "en" ? "Find answers on Royal British IPTV UK free 6-hour trials, Saturday 3pm Premier League matches, compatible devices, PayPal, Bank Transfer & Crypto payments." : locSeo.faqDescription;
    const keywords2 = dedupeKeywords([
      "Royal British IPTV UK FAQ",
      "UK IPTV questions",
      "3pm Premier League IPTV",
      "IPTV free trial FAQ",
      "do I need VPN for IPTV UK",
      "IPTV PayPal UK",
      "IPTV Crypto payment UK",
      "Royal British IPTV reviews"
    ]);
    return finalize("/faq", {
      pageKey: "faq",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Royal British IPTV UK Frequently Asked Questions",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "FAQ", path: "/faq" }
            ],
            resolvedLang
          ),
          buildFaqNode(canonicalUrl2, FAQS)
        ]
      }
    });
  }
  if (pageKey === "contact") {
    const canonicalUrl2 = langCanonical("/contact");
    const title2 = resolvedLang === "en" ? "24/7 UK WhatsApp Support Desk | Royal British IPTV" : locSeo.contactTitle;
    const description2 = resolvedLang === "en" ? `Contact Royal British IPTV UK 24/7 directly via WhatsApp (${CONTACT_INFO.whatsappDisplay}) for instant 6-hour trials, subscriptions, and Firestick/Smart TV setup help.` : locSeo.contactDescription;
    const keywords2 = dedupeKeywords([
      "Royal British IPTV UK contact",
      "UK IPTV WhatsApp support",
      "IPTV live chat support UK",
      "instant IPTV activation UK",
      "24/7 IPTV customer service",
      "free 6 hour IPTV trial UK"
    ]);
    return finalize("/contact", {
      pageKey: "contact",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Contact Royal British IPTV UK 24/7 Support",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "ContactPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            mainEntity: { "@id": `${siteRoot}/#localbusiness` },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Contact Support", path: "/contact" }
            ],
            resolvedLang
          )
        ]
      }
    });
  }
  if (pageKey === "epl-12m") {
    const canonicalUrl2 = langCanonical("/iptv-subscription-12-months-english-premier-league");
    const title2 = resolvedLang === "en" ? "IPTV Subscription 12 Months English Premier League 4K | Royal British IPTV UK" : locSeo.epl12mTitle;
    const description2 = resolvedLang === "en" ? "Order your IPTV Subscription 12 Months English Premier League plan (\xA360/yr) with all 380 EPL fixtures in 4K 60fps, Saturday 3pm feeds, Sky Sports UHD, and TNT Sports via United Kingdom IPTV & British IPTV Subscription Plans." : locSeo.epl12mDescription;
    const keywords2 = dedupeKeywords([
      "iptv subscription 12 months english premier league",
      "i p t v subscription 12 months english premier league",
      "12 months english premier league iptv",
      "subscription epl iptv",
      "United Kingdom IPTV & British IPTV Subscription Plans",
      "Premier League 4K IPTV UK",
      "Sky Sports UHD IPTV 12 months",
      "TNT Sports 4K IPTV UK",
      "Saturday 3pm Premier League IPTV",
      "Royal British IPTV UK"
    ]);
    return finalize("/iptv-subscription-12-months-english-premier-league", {
      pageKey: "epl-12m",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "IPTV Subscription 12 Months English Premier League 4K \u2014 Royal British IPTV UK",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            about: { "@id": `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Subscription EPL IPTV", path: "/subscription-epl-iptv" },
              {
                name: "IPTV Subscription 12 Months English Premier League",
                path: "/iptv-subscription-12-months-english-premier-league"
              }
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl2, description2, [], void 0),
          buildFaqNode(
            canonicalUrl2,
            resolvedLang === "en" ? EPL_12M_FAQS : locPack.epl.faqs12m
          )
        ]
      }
    });
  }
  if (pageKey === "epl-sub") {
    const canonicalUrl2 = langCanonical("/subscription-epl-iptv");
    const title2 = resolvedLang === "en" ? "Subscription EPL IPTV UK \u2014 Live 4K Premier League Plans | Royal British IPTV" : locSeo.eplSubTitle;
    const description2 = resolvedLang === "en" ? "Get the #1 Subscription EPL IPTV service in the UK with zero-buffer 4K 60fps English Premier League matches, Sky Sports UHD, TNT Sports, 30,235 live channels, and instant WhatsApp activation." : locSeo.eplSubDescription;
    const keywords2 = dedupeKeywords([
      "subscription epl iptv",
      "subription epl i p t v",
      "epl iptv subscription uk",
      "iptv subscription 12 months english premier league",
      "United Kingdom IPTV & British IPTV Subscription Plans",
      "watch English Premier League IPTV UK",
      "4K EPL streaming UK",
      "Royal British IPTV UK"
    ]);
    return finalize("/subscription-epl-iptv", {
      pageKey: "epl-sub",
      title: title2,
      description: description2,
      keywords: keywords2,
      robots: indexRobots,
      canonicalUrl: canonicalUrl2,
      ogType: "website",
      ogLocale,
      ogLogo: logoUrl,
      ogImage: defaultHeroImage,
      ogImageAlt: "Subscription EPL IPTV UK \u2014 Royal British IPTV UK",
      ogImageWidth: 512,
      ogImageHeight: 512,
      ogImageType: "image/png",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          organizationNode,
          localBusinessNode,
          websiteNode,
          {
            "@type": "WebPage",
            "@id": canonicalUrl2,
            url: canonicalUrl2,
            name: title2,
            description: description2,
            isPartOf: { "@id": `${siteRoot}/#website` },
            about: { "@id": `${siteRoot}/pricing#product` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: defaultHeroImage,
              width: 512,
              height: 512
            },
            breadcrumb: { "@id": `${canonicalUrl2}#breadcrumb` },
            speakable: buildSpeakableSpec(),
            inLanguage: htmlLang
          },
          buildBreadcrumbNode(
            origin,
            canonicalUrl2,
            [
              { name: "Home", path: "/" },
              { name: "Subscription EPL IPTV", path: "/subscription-epl-iptv" }
            ],
            resolvedLang
          ),
          buildProductNode(origin, canonicalUrl2, description2, [], void 0),
          buildFaqNode(
            canonicalUrl2,
            resolvedLang === "en" ? EPL_SUB_FAQS : locPack.epl.faqsSub
          )
        ]
      }
    });
  }
  const canonicalUrl = langCanonical("/");
  const title = resolvedLang === "en" ? "British IPTV Subscription \u2013 Best IPTV Provider in the UK | UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans" : locSeo.homeTitle;
  const description = resolvedLang === "en" ? `Get a British IPTV Subscription from the Best IPTV Provider in the UK. Explore UK IPTV Subscription & United Kingdom IPTV & British IPTV Subscription Plans for British Viewers with ${CATALOG_STATS.formatted.liveChannels} live channels across ${CATALOG_STATS.formatted.countries} countries and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series.` : locSeo.homeDescription;
  const keywords = dedupeKeywords([
    ...resolvedLang !== "en" ? locSeo.homeKeywords : [],
    "British IPTV Subscription",
    "Best IPTV Provider in the UK",
    "UK IPTV Subscription",
    "United Kingdom IPTV",
    "United Kingdom IPTV for British Viewers",
    "British Viewers IPTV",
    "United Kingdom IPTV & British IPTV Subscription Plans",
    "British IPTV Subscription Plans",
    "Royal British IPTV",
    "Royal British IPTV UK",
    "4K IPTV UK",
    "Sky Sports IPTV",
    "Premier League 4K IPTV",
    "iptv subscription 12 months english premier league",
    "subscription epl iptv",
    "IPTV free trial UK"
  ]);
  const homeGraph = [
    organizationNode,
    localBusinessNode,
    websiteNode,
    {
      "@type": "WebPage",
      "@id": canonicalUrl,
      url: canonicalUrl,
      name: title,
      description,
      isPartOf: { "@id": `${siteRoot}/#website` },
      about: { "@id": `${siteRoot}/#localbusiness` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: defaultHeroImage,
        width: 512,
        height: 512
      },
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
      speakable: buildSpeakableSpec(),
      inLanguage: htmlLang
    },
    buildBreadcrumbNode(origin, canonicalUrl, [{ name: "Home", path: "/" }], resolvedLang),
    buildProductNode(origin, canonicalUrl, description, approvedReviews, params.reviewsSummary),
    buildFaqNode(canonicalUrl, FAQS)
  ];
  if (posts.length > 0) {
    homeGraph.push({
      "@type": "Blog",
      "@id": `${siteRoot}/blog#blog`,
      url: `${siteRoot}/blog`,
      name: "Royal British IPTV UK Editorial Blog",
      image: posts[0]?.imageUrl ? toAbsoluteUrl(origin, posts[0].imageUrl) : defaultHeroImage,
      publisher: { "@id": `${siteRoot}/#organization` },
      blogPost: posts.slice(0, 6).map((post) => buildBlogPostingNode(origin, post, false))
    });
  }
  return finalize("/", {
    pageKey: "home",
    title,
    description,
    keywords,
    robots: indexRobots,
    canonicalUrl,
    ogType: "website",
    ogLocale,
    ogLogo: logoUrl,
    ogImage: defaultHeroImage,
    ogImageAlt: "Royal British IPTV UK 4K Live Sports & TV Streaming",
    ogImageWidth: 512,
    ogImageHeight: 512,
    ogImageType: "image/png",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": homeGraph
    }
  });
}
function escapeXml2(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function generateRobotsTxt(originInput) {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot3(origin);
  const aiCrawlerBlocks = AI_CRAWLER_USER_AGENTS.map(
    (bot) => `User-agent: ${bot}
Disallow: /
Allow: ${SITE_BASE_PATH}/
Allow: ${SITE_BASE_PATH}/llms.txt
Allow: ${SITE_BASE_PATH}/llms-full.txt
Allow: ${SITE_BASE_PATH}/ai-index.json
Disallow: ${SITE_BASE_PATH}/admin
Disallow: ${SITE_BASE_PATH}/api/admin`
  ).join("\n\n");
  return `User-agent: *
Disallow: /
Allow: ${SITE_BASE_PATH}/
Allow: ${SITE_BASE_PATH}/llms.txt
Allow: ${SITE_BASE_PATH}/llms-full.txt
Allow: ${SITE_BASE_PATH}/ai-index.json
Allow: ${SITE_BASE_PATH}/api/review-uploads/
Disallow: ${SITE_BASE_PATH}/admin
Disallow: ${SITE_BASE_PATH}/api/admin
Disallow: ${SITE_BASE_PATH}/api/blogs/

# AI & LLM Search / Answer Engine Crawlers (Allowed strictly inside ${SITE_BASE_PATH}/)
${aiCrawlerBlocks}

Sitemap: ${siteRoot}/sitemap.xml
# LLMs.txt: ${siteRoot}/llms.txt
# LLMs-Full: ${siteRoot}/llms-full.txt
# AI-Index: ${siteRoot}/ai-index.json
`;
}
function generateRssXml(originInput, posts) {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot3(origin);
  const itemsXml = posts.slice(0, 30).map((post) => {
    const link = `${siteRoot}/blog/${encodeURIComponent(post.slug)}`;
    const pubDate = (() => {
      try {
        return new Date(post.publishedAt).toUTCString();
      } catch {
        return (/* @__PURE__ */ new Date()).toUTCString();
      }
    })();
    return `    <item>
      <title>${escapeXml2(post.title)}</title>
      <link>${escapeXml2(link)}</link>
      <guid isPermaLink="true">${escapeXml2(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml2(post.category)}</category>
      <description>${escapeXml2(post.metaDescription || post.excerpt)}</description>
    </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Royal British IPTV UK Blog \u2013 4K Matchday &amp; Streaming Guides</title>
    <link>${escapeXml2(`${siteRoot}/blog`)}</link>
    <description>Premier League, Formula 1, Champions League, Boxing, Rugby, and UK TV streaming guides from Royal British IPTV UK.</description>
    <language>en-gb</language>
    <atom:link href="${escapeXml2(`${siteRoot}/rss.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
function generateReviewsRssXml(originInput, approvedReviews) {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot3(origin);
  const itemsXml = approvedReviews.slice(0, 50).map((rev) => {
    const isLandingCurated = rev.showOnLanding !== void 0 ? Boolean(rev.showOnLanding) : rev.source !== "discussion-board";
    const link = isLandingCurated ? `${siteRoot}/reviews#review-${encodeURIComponent(rev.id)}` : `${siteRoot}/community-reviews#review-${encodeURIComponent(rev.id)}`;
    const pubDate = (() => {
      try {
        return new Date(rev.createdAt).toUTCString();
      } catch {
        return (/* @__PURE__ */ new Date()).toUTCString();
      }
    })();
    const photoUrl = toAbsoluteUrl(origin, rev.tvPhotoUrl);
    const approvedReplies = (rev.replies || []).filter((r) => r.status === "approved");
    const replySummary = approvedReplies.length > 0 ? ` | Community Replies: ${approvedReplies.slice(0, 3).map((rep) => `${rep.authorName}: ${rep.body}`).join(" ; ")}` : "";
    return `    <item>
      <title>${escapeXml2(`${rev.rating}/5 \u2605 \u2014 ${rev.customerName} from ${rev.city}, UK`)}</title>
      <link>${escapeXml2(link)}</link>
      <guid isPermaLink="true">${escapeXml2(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml2(rev.city)}</category>
      <description>${escapeXml2(`${rev.comment}${replySummary} (TV Setup Photo: ${photoUrl})`)}</description>
    </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Royal British IPTV UK \u2014 Verified Customer &amp; Community Reviews</title>
    <link>${escapeXml2(`${siteRoot}/community-reviews`)}</link>
    <description>Verified UK customer and community forum reviews for Royal British IPTV UK.</description>
    <language>en-gb</language>
    <atom:link href="${escapeXml2(`${siteRoot}/reviews-feed.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;
}
function generatePublicReviewsSchemaPayload(originInput, approvedReviews, reviewsSummary) {
  const origin = normalizeOrigin(originInput);
  const siteRoot = getSiteRoot3(origin);
  const description = `Verified UK customer and community forum reviews for Royal British IPTV UK 4K streaming subscriptions (${CATALOG_STATS.formatted.liveChannels} live channels and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series).`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(origin),
      buildProductNode(
        origin,
        `${siteRoot}/community-reviews`,
        description,
        approvedReviews,
        reviewsSummary
      )
    ]
  };
}
function escapeHtmlAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeHtmlText(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}
function injectSeoIntoHtml(html, seo, ssrBodyHtml) {
  const articleTagsHtml = seo.articleMeta ? [
    `<meta property="article:published_time" content="${escapeHtmlAttr(seo.articleMeta.publishedTime)}" />`,
    `<meta property="article:modified_time" content="${escapeHtmlAttr(seo.articleMeta.modifiedTime)}" />`,
    `<meta property="article:section" content="${escapeHtmlAttr(seo.articleMeta.section)}" />`,
    ...seo.articleMeta.tags.map(
      (tag) => `<meta property="article:tag" content="${escapeHtmlAttr(tag)}" />`
    )
  ].join("\n    ") : "";
  const hreflangTagsHtml = (seo.alternates || []).map(
    (alt) => `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`
  ).join("\n    ");
  const ogAlternateLocalesHtml = (seo.ogAlternateLocales || []).map(
    (loc) => `<meta property="og:locale:alternate" content="${escapeHtmlAttr(loc)}" />`
  ).join("\n    ");
  const sitemapUrl = seo.aiDiscovery?.llmsTxt ? seo.aiDiscovery.llmsTxt.replace(/\/llms\.txt$/i, "/sitemap.xml") : "";
  const aiDiscoveryTagsHtml = seo.pageKey !== "admin" && seo.aiDiscovery ? [
    ...sitemapUrl ? [`<link rel="sitemap" type="application/xml" title="XML Sitemap Index" href="${escapeHtmlAttr(sitemapUrl)}" />`] : [],
    `<link rel="alternate" type="text/markdown" title="LLMs.txt AI Knowledge Index" href="${escapeHtmlAttr(seo.aiDiscovery.llmsTxt)}" />`,
    `<link rel="alternate" type="text/markdown" title="LLMs Full Knowledge Corpus" href="${escapeHtmlAttr(seo.aiDiscovery.llmsFullTxt)}" />`,
    `<link rel="alternate" type="application/json" title="Structured AI Knowledge Index" href="${escapeHtmlAttr(seo.aiDiscovery.aiIndexJson)}" />`
  ].join("\n    ") : "";
  const schemaScriptHtml = seo.jsonLd ? `<script id="site-schema" type="application/ld+json">${escapeJsonLd(seo.jsonLd)}</script>` : "";
  const imageMetaTags = [
    `<meta property="og:logo" content="${escapeHtmlAttr(seo.ogLogo)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:image:secure_url" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    ...seo.ogImageType ? [`<meta property="og:image:type" content="${escapeHtmlAttr(seo.ogImageType)}" />`] : [],
    ...seo.ogImageWidth ? [`<meta property="og:image:width" content="${seo.ogImageWidth}" />`] : [],
    ...seo.ogImageHeight ? [`<meta property="og:image:height" content="${seo.ogImageHeight}" />`] : [],
    `<meta property="og:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />`
  ].join("\n    ");
  const seoBlock = `<!-- SEO:START -->
    <title>${escapeHtmlText(seo.title)}</title>
    <meta name="description" content="${escapeHtmlAttr(seo.description)}" />
    <meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />
    <meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />
    <meta http-equiv="content-language" content="${escapeHtmlAttr(seo.htmlLang)}" />
    <link rel="canonical" href="${escapeHtmlAttr(seo.canonicalUrl)}" />
    ${hreflangTagsHtml}
    ${aiDiscoveryTagsHtml}
    <meta property="og:locale" content="${escapeHtmlAttr(seo.ogLocale)}" />
    ${ogAlternateLocalesHtml}
    <meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />
    <meta property="og:site_name" content="Royal British IPTV UK" />
    <meta property="og:url" content="${escapeHtmlAttr(seo.canonicalUrl)}" />
    <meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />
    <meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />
    ${imageMetaTags}
    ${articleTagsHtml}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />
    <meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />
    <meta name="twitter:image:alt" content="${escapeHtmlAttr(seo.ogImageAlt)}" />
    ${schemaScriptHtml}
    <!-- SEO:END -->`;
  let output = html.replace(
    /<html\b[^>]*>/i,
    `<html lang="${escapeHtmlAttr(seo.htmlLang)}" dir="${seo.htmlDir}">`
  );
  output = output.includes("<!-- SEO:START -->") && output.includes("<!-- SEO:END -->") ? output.replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, seoBlock) : output.replace("</head>", `    ${seoBlock}
  </head>`);
  if (ssrBodyHtml) {
    output = output.replace(
      /<div id="root"><\/div>/,
      `<div id="root">${ssrBodyHtml}</div>`
    );
  }
  return output;
}

// server/catalogStore.ts
import fs3 from "fs";
import path3 from "path";
var cachedIndex = null;
var cachedSearchIndex = null;
var countryChannelsCache = /* @__PURE__ */ new Map();
function resolveCatalogDir() {
  const candidates = [
    path3.resolve(process.cwd(), "public", "data", "catalog"),
    path3.resolve(process.cwd(), "dist", "data", "catalog"),
    path3.resolve(process.cwd(), "frontend-dist", "data", "catalog")
  ];
  for (const dir of candidates) {
    if (fs3.existsSync(path3.join(dir, "manifest.json"))) {
      return dir;
    }
  }
  return candidates[0];
}
function readJsonFile(filePath, fallback) {
  try {
    if (!fs3.existsSync(filePath)) return fallback;
    return JSON.parse(fs3.readFileSync(filePath, "utf8"));
  } catch (err) {
    console.error(`Failed to read catalog file ${filePath}:`, err);
    return fallback;
  }
}
function getCatalogIndex() {
  if (cachedIndex) return cachedIndex;
  const catalogDir = resolveCatalogDir();
  const manifest = readJsonFile(path3.join(catalogDir, "manifest.json"), {
    totals: { countries: 0, liveChannels: 0, movies: 0, series: 0, totalItems: 0, categories: 0 },
    regions: [],
    categories: [],
    countries: []
  });
  const movies = readJsonFile(path3.join(catalogDir, "movies.json"), []);
  const series = readJsonFile(path3.join(catalogDir, "series.json"), []);
  const countryBySlug = /* @__PURE__ */ new Map();
  const countryByCode = /* @__PURE__ */ new Map();
  for (const country of manifest.countries) {
    const slug = buildCountrySlug(country, manifest.countries);
    countryBySlug.set(slug, country);
    const bareSlug = stripCountryIptvSuffix(slug);
    if (bareSlug && !countryBySlug.has(bareSlug)) {
      countryBySlug.set(bareSlug, country);
    }
    countryByCode.set(country.code.toUpperCase(), country);
  }
  const categoryBySlug = /* @__PURE__ */ new Map();
  for (const cat of manifest.categories) {
    categoryBySlug.set(buildCategorySlug(cat.name), cat);
  }
  const movieBySlug = /* @__PURE__ */ new Map();
  const movieGenreBySlug = /* @__PURE__ */ new Map();
  for (const mv of movies) {
    movieBySlug.set(buildMovieSlug(mv, movies), mv);
    movieGenreBySlug.set(buildCategorySlug(mv.category), mv.category);
  }
  const seriesBySlug = /* @__PURE__ */ new Map();
  const seriesGenreBySlug = /* @__PURE__ */ new Map();
  for (const sr of series) {
    seriesBySlug.set(buildSeriesSlug(sr, series), sr);
    seriesGenreBySlug.set(buildCategorySlug(sr.category), sr.category);
  }
  cachedIndex = {
    manifest,
    movies,
    series,
    countryBySlug,
    countryByCode,
    categoryBySlug,
    movieBySlug,
    seriesBySlug,
    movieGenreBySlug,
    seriesGenreBySlug
  };
  return cachedIndex;
}
function getCountryLiveChannels(countryCode) {
  const normalized = countryCode.toUpperCase().replace(/[^A-Z0-9_-]/g, "");
  if (!normalized) return [];
  if (countryChannelsCache.has(normalized)) {
    return countryChannelsCache.get(normalized);
  }
  const catalogDir = resolveCatalogDir();
  const filePath = path3.join(catalogDir, "live-by-country", `${normalized}.json`);
  const channels = readJsonFile(filePath, []);
  countryChannelsCache.set(normalized, channels);
  return channels;
}
function getCategoryLiveChannels(categoryName, limit = 500) {
  if (!cachedSearchIndex) {
    const catalogDir = resolveCatalogDir();
    cachedSearchIndex = readJsonFile(
      path3.join(catalogDir, "live-search-index.json"),
      []
    );
  }
  const targetLower = categoryName.toLowerCase();
  const results = [];
  for (const tuple of cachedSearchIndex) {
    if (tuple[3]?.toLowerCase() === targetLower) {
      results.push({
        id: tuple[0],
        name: tuple[1],
        countryCode: tuple[2],
        category: tuple[3],
        format: tuple[4],
        network: tuple[5] || void 0
      });
      if (results.length >= limit) break;
    }
  }
  return results;
}
function resolveServerCatalogContext(pathname) {
  const index = getCatalogIndex();
  const parsed = parseCatalogPath(pathname);
  if (!parsed) {
    return {
      manifest: index.manifest,
      movies: index.movies,
      series: index.series
    };
  }
  switch (parsed.kind) {
    case "country": {
      const normalizedSlug = parsed.slug.toLowerCase();
      const country = index.countryBySlug.get(normalizedSlug) || index.countryBySlug.get(stripCountryIptvSuffix(normalizedSlug)) || index.countryByCode.get(stripCountryIptvSuffix(normalizedSlug).toUpperCase()) || null;
      if (!country) return { manifest: index.manifest };
      return {
        manifest: index.manifest,
        country,
        countryChannels: getCountryLiveChannels(country.code),
        countryMovies: index.movies.filter((m) => m.countryCode === country.code),
        countrySeries: index.series.filter((s) => s.countryCode === country.code),
        movies: index.movies,
        series: index.series
      };
    }
    case "category": {
      const cat = index.categoryBySlug.get(parsed.slug) || null;
      if (!cat) return { manifest: index.manifest };
      return {
        manifest: index.manifest,
        categoryName: cat.name,
        categoryTotalCount: cat.count,
        categoryChannels: getCategoryLiveChannels(cat.name, 450)
      };
    }
    case "movies-hub":
      return {
        manifest: index.manifest,
        movies: index.movies
      };
    case "movies-genre": {
      const genreName = index.movieGenreBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        movies: index.movies,
        genreName
      };
    }
    case "movie-detail": {
      const movie = index.movieBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        movies: index.movies,
        movie
      };
    }
    case "series-hub":
      return {
        manifest: index.manifest,
        series: index.series
      };
    case "series-genre": {
      const genreName = index.seriesGenreBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        series: index.series,
        genreName
      };
    }
    case "series-detail": {
      const seriesItem = index.seriesBySlug.get(parsed.slug) || null;
      return {
        manifest: index.manifest,
        series: index.series,
        seriesItem
      };
    }
    default:
      return { manifest: index.manifest };
  }
}
function resolveCanonicalCountryRedirect(pathname, rawSearch = "") {
  const parsed = parseCatalogPath(pathname);
  if (parsed?.kind !== "country") return null;
  const index = getCatalogIndex();
  const normalized = parsed.slug.toLowerCase();
  const country = index.countryBySlug.get(normalized) || index.countryBySlug.get(stripCountryIptvSuffix(normalized)) || index.countryByCode.get(stripCountryIptvSuffix(normalized).toUpperCase()) || null;
  if (!country) return null;
  const canonicalSlug = buildCountrySlug(country, index.manifest.countries);
  if (parsed.slug === canonicalSlug) return null;
  const lang = extractLangFromPath(pathname);
  const targetPath = withLangBasePath(`/channel-list/country/${canonicalSlug}`, lang);
  return `${targetPath}${rawSearch}`;
}

// server/reviewsEngine.ts
import crypto3 from "crypto";
import fs4 from "fs";
import path4 from "path";

// server/discussionSecurity.ts
import crypto2 from "crypto";
import net from "net";
var MAX_SIGNATURE_AGE_MS = 5 * 60 * 1e3;
var MAX_NONCE_CACHE = 2e3;
var seenNonces = /* @__PURE__ */ new Map();
var XSS_PATTERNS = [
  { label: "html_script_tag", pattern: /<\s*\/?\s*script\b/i },
  { label: "html_dangerous_tag", pattern: /<\s*\/?\s*(iframe|object|embed|applet|svg|math|style|link|meta|base|form|input|textarea|button|video|audio|source)\b/i },
  { label: "html_event_handler", pattern: /\bon(?:load|error|click|mouseover|mouseenter|focus|blur|submit|change|input|keydown|keyup|animationstart|toggle|pointerenter)\s*=/i },
  { label: "js_protocol_uri", pattern: /(?:javascript|vbscript|livescript|mocha)\s*:/i },
  { label: "data_html_uri", pattern: /data\s*:\s*(?:text\/html|image\/svg\+xml|application\/javascript)/i },
  { label: "dom_sink_code", pattern: /\b(?:document\s*\.\s*(?:cookie|write|domain|location)|window\s*\.\s*(?:location|open|eval)|eval\s*\(|Function\s*\(|setTimeout\s*\(\s*['"]|innerHTML\s*=|outerHTML\s*=|srcdoc\s*=)/i },
  { label: "raw_html_markup", pattern: /<\/?[a-z][a-z0-9]*(?:\s+[^<>]*)?>/i }
];
var INJECTION_PATTERNS = [
  { label: "sqli_union_select", pattern: /\bunion\s+(?:all\s+)?select\b/i },
  { label: "sqli_tautology", pattern: /(?:'|")\s*(?:or|and)\s*(?:'1'\s*=\s*'1'|1\s*=\s*1|true)\b/i },
  { label: "sqli_ddl_drop", pattern: /;\s*(?:drop|truncate|alter|delete|insert|update|exec|execute)\s+(?:table|database|from|into)\b/i },
  { label: "template_injection", pattern: /(?:\{\{[\s\S]{1,120}\}\}|\$\{[\s\S]{1,120}\}|<%[\s\S]{1,120}%>)/ },
  { label: "prototype_pollution_token", pattern: /\b(?:__proto__|constructor\.prototype)\b/i },
  { label: "shell_command_injection", pattern: /(?:`[^`]{2,}`|\$\([^)]{2,}\)|;\s*(?:curl|wget|bash|sh|nc|python|perl|php|rm\s+-rf)\b)/i }
];
var URL_AND_SPAM_PATTERNS = [
  { label: "external_url", pattern: /\b(?:https?:\/\/|ftp:\/\/|www\.)[^\s]{3,}/i },
  { label: "telegram_or_shortlink", pattern: /\b(?:t\.me\/|bit\.ly\/|tinyurl\.com\/|linktr\.ee\/|rb\.gy\/|wa\.me\/)/i },
  { label: "crypto_phishing_spam", pattern: /\b(?:free\s+bitcoin|airdrop\s+claim|seed\s+phrase|wallet\s+connect|viagra|cialis|casino\s+bonus|buy\s+followers|hacked\s+account)\b/i }
];
function hasUnsafeObjectKeys(value, depth = 0) {
  if (depth > 8 || value === null || typeof value !== "object") return false;
  if (Array.isArray(value)) {
    return value.some((item) => hasUnsafeObjectKeys(item, depth + 1));
  }
  const obj = value;
  for (const key of Object.keys(obj)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype" || key.startsWith("$")) {
      return true;
    }
    if (hasUnsafeObjectKeys(obj[key], depth + 1)) {
      return true;
    }
  }
  return false;
}
function sanitizePlainText(raw, maxLen) {
  if (typeof raw !== "string") return "";
  return raw.normalize("NFKC").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "").replace(/\s+/g, " ").trim().slice(0, maxLen);
}
function computeContentFingerprint(parts) {
  return crypto2.createHash("sha256").update(parts.map((p) => p.toLowerCase().trim()).join("|")).digest("hex").slice(0, 24);
}
function scanTextForThreats(text, primaryBody) {
  const hardBlocks = [];
  const softFlags = [];
  let riskScore = 0;
  for (const { label, pattern } of XSS_PATTERNS) {
    if (pattern.test(text)) {
      hardBlocks.push(label);
      riskScore += 50;
    }
  }
  for (const { label, pattern } of INJECTION_PATTERNS) {
    if (pattern.test(text)) {
      hardBlocks.push(label);
      riskScore += 50;
    }
  }
  for (const { label, pattern } of URL_AND_SPAM_PATTERNS) {
    if (pattern.test(text)) {
      hardBlocks.push(label);
      riskScore += 45;
    }
  }
  if (/(.)\1{9,}/.test(text)) {
    softFlags.push("repeated_character_spam");
    riskScore += 30;
  }
  const shoutTarget = primaryBody ?? text;
  const letters = shoutTarget.replace(/[^a-zA-Z]/g, "");
  if (letters.length >= 30) {
    const upperCount = (letters.match(/[A-Z]/g) || []).length;
    if (upperCount / letters.length > 0.85) {
      softFlags.push("excessive_uppercase");
      riskScore += 20;
    }
  }
  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text)) {
    softFlags.push("embedded_email_address");
    riskScore += 30;
  }
  return {
    hardBlocks,
    softFlags,
    riskScore: Math.min(100, riskScore)
  };
}
function normalizeIsoDate(raw) {
  if (typeof raw === "string" && raw.trim()) {
    const parsed = new Date(raw.trim());
    if (!Number.isNaN(parsed.getTime())) {
      const now = Date.now();
      if (parsed.getTime() <= now + 24 * 60 * 60 * 1e3 && parsed.getFullYear() >= 2020) {
        return parsed.toISOString();
      }
    }
  }
  return (/* @__PURE__ */ new Date()).toISOString();
}
function normalizeExternalId(raw, prefix, fingerprint) {
  if (typeof raw === "string") {
    const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 80);
    if (cleaned.length >= 3) return cleaned;
  }
  return `${prefix}-${fingerprint.slice(0, 14)}`;
}
function inspectDiscussionReview(payload) {
  const checkedAt = (/* @__PURE__ */ new Date()).toISOString();
  const checksPassed = [];
  if (!payload || typeof payload !== "object" || hasUnsafeObjectKeys(payload)) {
    return {
      allowed: false,
      rejectReason: "Malformed payload or unsafe object keys detected.",
      audit: {
        verdict: "blocked",
        riskScore: 100,
        checksPassed,
        flags: ["unsafe_object_structure"],
        checkedAt
      }
    };
  }
  checksPassed.push("schema_structure");
  const customerName = sanitizePlainText(payload.customerName, 80);
  const city = sanitizePlainText(payload.city, 80) || "United Kingdom";
  const comment = sanitizePlainText(payload.comment, 900);
  const deviceUsed = sanitizePlainText(payload.deviceUsed, 80) || void 0;
  const sourcePlatform = sanitizePlainText(payload.sourcePlatform, 80) || "Discussion Board";
  const ratingNum = Number(payload.rating);
  if (customerName.length < 2) {
    return {
      allowed: false,
      rejectReason: "Reviewer name must be at least 2 characters.",
      audit: {
        verdict: "blocked",
        riskScore: 60,
        checksPassed,
        flags: ["invalid_author_name"],
        checkedAt
      }
    };
  }
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return {
      allowed: false,
      rejectReason: "Rating must be an integer between 1 and 5.",
      audit: {
        verdict: "blocked",
        riskScore: 60,
        checksPassed,
        flags: ["invalid_rating"],
        checkedAt
      }
    };
  }
  if (comment.length < 10) {
    return {
      allowed: false,
      rejectReason: "Review comment must be at least 10 characters.",
      audit: {
        verdict: "blocked",
        riskScore: 60,
        checksPassed,
        flags: ["comment_too_short"],
        checkedAt
      }
    };
  }
  checksPassed.push("field_validation");
  const combinedText = [customerName, city, deviceUsed || "", comment, sourcePlatform].join(" ");
  const scan = scanTextForThreats(combinedText, comment);
  if (scan.hardBlocks.length > 0) {
    return {
      allowed: false,
      rejectReason: `Blocked by security filter (${scan.hardBlocks.join(", ")}).`,
      audit: {
        verdict: "blocked",
        riskScore: Math.max(80, scan.riskScore),
        checksPassed,
        flags: [...scan.hardBlocks, ...scan.softFlags],
        checkedAt
      }
    };
  }
  checksPassed.push("xss_and_html_shield", "injection_shield", "link_and_spam_shield");
  let tvPhotoDataUrl;
  if (typeof payload.tvPhotoDataUrl === "string" && payload.tvPhotoDataUrl.trim()) {
    const trimmedPhoto = payload.tvPhotoDataUrl.trim();
    if (!/^data:image\/(?:jpeg|jpg|png|webp);base64,/i.test(trimmedPhoto)) {
      return {
        allowed: false,
        rejectReason: "External hotlinked or non-image photo URLs are blocked for security.",
        audit: {
          verdict: "blocked",
          riskScore: 90,
          checksPassed,
          flags: ["disallowed_external_image_url"],
          checkedAt
        }
      };
    }
    tvPhotoDataUrl = trimmedPhoto;
    checksPassed.push("image_data_uri_scheme");
  }
  const contentHash = computeContentFingerprint([customerName, city, String(ratingNum), comment]);
  const externalId = normalizeExternalId(payload.externalId, "ext-rev", contentHash);
  const verdict = scan.softFlags.length > 0 ? "quarantined" : "clean";
  return {
    allowed: true,
    audit: {
      verdict,
      riskScore: scan.riskScore,
      checksPassed,
      flags: scan.softFlags,
      checkedAt
    },
    sanitized: {
      externalId,
      customerName,
      city,
      rating: ratingNum,
      comment,
      deviceUsed,
      tvPhotoDataUrl,
      createdAt: normalizeIsoDate(payload.createdAt),
      sourcePlatform,
      contentHash
    }
  };
}
function inspectDiscussionReply(payload) {
  const checkedAt = (/* @__PURE__ */ new Date()).toISOString();
  const checksPassed = [];
  if (!payload || typeof payload !== "object" || hasUnsafeObjectKeys(payload)) {
    return {
      allowed: false,
      rejectReason: "Malformed reply payload or unsafe object keys detected.",
      audit: {
        verdict: "blocked",
        riskScore: 100,
        checksPassed,
        flags: ["unsafe_object_structure"],
        checkedAt
      }
    };
  }
  checksPassed.push("schema_structure");
  const reviewId = typeof payload.reviewId === "string" ? payload.reviewId.trim() : "";
  if (!/^[a-zA-Z0-9_-]{2,128}$/.test(reviewId)) {
    return {
      allowed: false,
      rejectReason: "Invalid target reviewId format.",
      audit: {
        verdict: "blocked",
        riskScore: 70,
        checksPassed,
        flags: ["invalid_review_id"],
        checkedAt
      }
    };
  }
  const authorName = sanitizePlainText(payload.authorName, 80);
  const authorLocation = sanitizePlainText(payload.authorLocation, 80) || void 0;
  const body = sanitizePlainText(payload.body, 750);
  const sourcePlatform = sanitizePlainText(payload.sourcePlatform, 80) || "Discussion Board";
  if (authorName.length < 2) {
    return {
      allowed: false,
      rejectReason: "Reply author name must be at least 2 characters.",
      audit: {
        verdict: "blocked",
        riskScore: 60,
        checksPassed,
        flags: ["invalid_author_name"],
        checkedAt
      }
    };
  }
  if (body.length < 4) {
    return {
      allowed: false,
      rejectReason: "Reply body must be at least 4 characters.",
      audit: {
        verdict: "blocked",
        riskScore: 60,
        checksPassed,
        flags: ["reply_too_short"],
        checkedAt
      }
    };
  }
  checksPassed.push("field_validation");
  const combinedText = [authorName, authorLocation || "", body, sourcePlatform].join(" ");
  const scan = scanTextForThreats(combinedText, body);
  if (scan.hardBlocks.length > 0) {
    return {
      allowed: false,
      rejectReason: `Reply blocked by security filter (${scan.hardBlocks.join(", ")}).`,
      audit: {
        verdict: "blocked",
        riskScore: Math.max(85, scan.riskScore),
        checksPassed,
        flags: [...scan.hardBlocks, ...scan.softFlags],
        checkedAt
      }
    };
  }
  checksPassed.push("xss_and_html_shield", "injection_shield", "link_and_spam_shield");
  const contentHash = computeContentFingerprint([reviewId, authorName, body]);
  const externalId = normalizeExternalId(payload.externalId, "ext-rep", contentHash);
  const verdict = scan.softFlags.length > 0 ? "quarantined" : "clean";
  return {
    allowed: true,
    audit: {
      verdict,
      riskScore: scan.riskScore,
      checksPassed,
      flags: scan.softFlags,
      checkedAt
    },
    sanitized: {
      externalId,
      reviewId,
      authorName,
      authorLocation,
      body,
      createdAt: normalizeIsoDate(payload.createdAt),
      sourcePlatform,
      contentHash
    }
  };
}
function signDiscussionPayload(rawBody, timestampMs, secret) {
  const digest = crypto2.createHmac("sha256", secret).update(`${timestampMs}.${rawBody}`).digest("hex");
  return `sha256=${digest}`;
}
function verifyDiscussionWebhookSignature(params) {
  const { rawBody, signatureHeader, timestampHeader, nonceHeader, secret } = params;
  const now = params.nowMs ?? Date.now();
  if (!secret || secret.trim().length < 16) {
    return {
      ok: false,
      error: "Discussion bridge secret is not configured on the server."
    };
  }
  if (!signatureHeader || !timestampHeader) {
    return {
      ok: false,
      error: "Missing required X-Discussion-Signature or X-Discussion-Timestamp headers."
    };
  }
  const tsNum = Number(timestampHeader.trim());
  if (!Number.isFinite(tsNum) || Math.abs(now - tsNum) > MAX_SIGNATURE_AGE_MS) {
    return {
      ok: false,
      error: "Request timestamp expired or outside the 5-minute replay protection window."
    };
  }
  const providedSig = signatureHeader.trim();
  const expectedSig = signDiscussionPayload(rawBody, timestampHeader.trim(), secret.trim());
  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length || !crypto2.timingSafeEqual(providedBuf, expectedBuf)) {
    return {
      ok: false,
      error: "Invalid HMAC-SHA256 signature."
    };
  }
  for (const [k, expiry] of seenNonces.entries()) {
    if (expiry <= now) seenNonces.delete(k);
  }
  const replayKey = nonceHeader?.trim() ? `nonce:${nonceHeader.trim()}` : `sig:${providedSig}:${timestampHeader.trim()}`;
  if (seenNonces.has(replayKey)) {
    return {
      ok: false,
      error: "Duplicate signed request rejected by replay protection."
    };
  }
  if (seenNonces.size >= MAX_NONCE_CACHE) {
    const oldestKey = seenNonces.keys().next().value;
    if (oldestKey) seenNonces.delete(oldestKey);
  }
  seenNonces.set(replayKey, now + MAX_SIGNATURE_AGE_MS);
  return { ok: true };
}
function isPrivateOrLocalIp(host) {
  const cleaned = host.replace(/^\[|\]$/g, "").toLowerCase();
  if (cleaned === "localhost" || cleaned === "0.0.0.0" || cleaned === "::1" || cleaned.endsWith(".local") || cleaned.endsWith(".internal") || cleaned.endsWith(".localhost")) {
    return true;
  }
  const ipType = net.isIP(cleaned);
  if (ipType === 4) {
    const parts = cleaned.split(".").map((p) => Number.parseInt(p, 10));
    if (parts.length !== 4) return true;
    const [a, b] = parts;
    if (a === 10) return true;
    if (a === 127) return true;
    if (a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    return false;
  }
  if (ipType === 6) {
    if (cleaned === "::" || cleaned === "::1" || cleaned.startsWith("fc") || cleaned.startsWith("fd") || cleaned.startsWith("fe80") || cleaned.startsWith("::ffff:127.") || cleaned.startsWith("::ffff:10.") || cleaned.startsWith("::ffff:192.168.") || cleaned.startsWith("::ffff:169.254.")) {
      return true;
    }
    return false;
  }
  return false;
}
function validateSafeExternalFeedUrl(rawUrl, allowedHostsEnv) {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) {
    return { ok: false, error: "External discussion board feed URL is empty." };
  }
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    return { ok: false, error: "External discussion board URL is not a valid URL." };
  }
  if (parsed.protocol !== "https:") {
    return {
      ok: false,
      error: "Only HTTPS URLs are permitted for external discussion board feeds."
    };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, error: "Credentials inside feed URLs are not permitted." };
  }
  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || isPrivateOrLocalIp(hostname)) {
    return {
      ok: false,
      error: "Loopback, private network, and internal metadata hosts are blocked."
    };
  }
  const allowedHosts = (allowedHostsEnv || "").split(/[\s,;]+/).map((h) => h.trim().toLowerCase()).filter(Boolean);
  if (allowedHosts.length > 0) {
    const matched = allowedHosts.some(
      (allowed) => hostname === allowed || hostname.endsWith(`.${allowed}`)
    );
    if (!matched) {
      return {
        ok: false,
        error: `Host "${hostname}" is not in the configured DISCUSSION_ALLOWED_HOSTS allowlist.`
      };
    }
  }
  return { ok: true, url: parsed };
}

// server/reviewsEngine.ts
var MAX_TV_PHOTO_BYTES = 3 * 1024 * 1024;
var REVIEW_UPLOAD_PREFIX = "/api/review-uploads/";
var DEFAULT_DATA_DIR = process.env.PERSISTENT_DATA_DIR ? path4.resolve(process.env.PERSISTENT_DATA_DIR) : path4.resolve(process.cwd(), "data");
var DEFAULT_STORE_PATH = path4.join(DEFAULT_DATA_DIR, "reviews-store.json");
var DEFAULT_UPLOADS_DIR = path4.join(DEFAULT_DATA_DIR, "review-uploads");
var VALID_STATUSES = /* @__PURE__ */ new Set(["pending", "approved", "rejected"]);
var SEEDED_REVIEWS = [
  {
    id: "rev-tamas-onodi",
    customerName: "Tamas Onodi",
    city: "Wokingham",
    rating: 5,
    comment: "I like this. Is working. If I have some problems or some questions,  they always very helpful and i get very quickly my answers or they fast fixed.",
    deviceUsed: "TV",
    tvPhotoUrl: "/iptv-uk-1/assets/images/hero_premier_league_1792306503169.jpg",
    status: "approved",
    createdAt: "2026-12-14T01:05:00.000Z",
    reviewedAt: "2026-12-14T01:10:00.000Z"
  },
  {
    id: "rev-seed-1",
    customerName: "James Thornton",
    city: "London",
    rating: 5,
    comment: "Set up Royal British IPTV on my 65-inch Samsung Smart TV in three minutes. Premier League weekend matches and Sky Sports UHD run smoothly with crisp picture quality and instant channel zapping.",
    deviceUsed: 'Samsung 65" 4K Smart TV',
    tvPhotoUrl: "/iptv-uk-1/assets/images/friends_sports_viewing_1792306503581.jpg",
    status: "approved",
    createdAt: "2026-11-18T19:30:00.000Z",
    reviewedAt: "2026-11-18T20:00:00.000Z"
  },
  {
    id: "rev-seed-2",
    customerName: "Hannah Gallagher",
    city: "Manchester",
    rating: 5,
    comment: "The 12-Month Royal Plan at \xA360 is unbeatable value. Family film nights on our lounge OLED TV look cinema sharp, the EPG TV guide is neatly organised, and WhatsApp support replied in two minutes.",
    deviceUsed: "LG OLED + Firestick 4K Max",
    tvPhotoUrl: "/iptv-uk-1/assets/images/family_movie_night_1792306504453.jpg",
    status: "approved",
    createdAt: "2026-11-24T21:15:00.000Z",
    reviewedAt: "2026-11-24T21:40:00.000Z"
  },
  {
    id: "rev-seed-3",
    customerName: "Callum Fraser",
    city: "Edinburgh",
    rating: 5,
    comment: "Tested on my Apple TV 4K and bedroom Firestick. UK entertainment, live football, and boxsets all load right away with zero fuss. Very pleased with the stability on evening matches.",
    deviceUsed: "Apple TV 4K & Firestick",
    tvPhotoUrl: "/iptv-uk-1/assets/images/devices_streaming_setup_1792306504547.jpg",
    status: "approved",
    createdAt: "2026-12-01T18:05:00.000Z",
    reviewedAt: "2026-12-01T18:30:00.000Z"
  },
  {
    id: "rev-seed-pending-1",
    customerName: "Priya Patel",
    city: "Birmingham",
    rating: 5,
    comment: "Just finished setting up Royal British IPTV on our living room Android TV. Picture quality on live cricket and Sunday football is brilliant \u2014 awaiting approval to share our living room setup!",
    deviceUsed: "Sony Bravia Android TV",
    tvPhotoUrl: "/iptv-uk-1/assets/images/hero_premier_league_1792306503169.jpg",
    status: "pending",
    createdAt: "2026-12-09T14:20:00.000Z",
    reviewedAt: null
  }
];
function cleanReviewText(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLen);
}
function detectImageMagicBytes(buffer) {
  if (!buffer || buffer.length < 12) return null;
  if (buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255) {
    return { mimeType: "image/jpeg", extension: "jpg" };
  }
  if (buffer[0] === 137 && buffer[1] === 80 && buffer[2] === 78 && buffer[3] === 71 && buffer[4] === 13 && buffer[5] === 10 && buffer[6] === 26 && buffer[7] === 10) {
    return { mimeType: "image/png", extension: "png" };
  }
  if (buffer[0] === 82 && buffer[1] === 73 && buffer[2] === 70 && buffer[3] === 70 && buffer[8] === 87 && buffer[9] === 69 && buffer[10] === 66 && buffer[11] === 80) {
    return { mimeType: "image/webp", extension: "webp" };
  }
  return null;
}
function parseAndValidateTvPhotoDataUrl(dataUrl) {
  if (typeof dataUrl !== "string" || !dataUrl.trim()) {
    return { ok: false, error: "Please attach a photo of your TV setup (JPG, PNG, or WebP)." };
  }
  const match = /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
    dataUrl.trim()
  );
  if (!match) {
    return {
      ok: false,
      error: "Unsupported image format. Only JPG, PNG, and WebP TV photos are accepted."
    };
  }
  const base64Payload = match[2].replace(/\s+/g, "");
  let buffer;
  try {
    buffer = Buffer.from(base64Payload, "base64");
  } catch {
    return { ok: false, error: "Could not decode uploaded TV photo." };
  }
  if (buffer.length < 32) {
    return { ok: false, error: "Uploaded TV photo appears empty or corrupted." };
  }
  if (buffer.length > MAX_TV_PHOTO_BYTES) {
    return { ok: false, error: "TV photo exceeds the 3 MB size limit. Please choose a smaller image." };
  }
  const detected = detectImageMagicBytes(buffer);
  if (!detected) {
    return {
      ok: false,
      error: "Invalid image file signature. Please upload a genuine JPG, PNG, or WebP photo."
    };
  }
  return {
    ok: true,
    data: {
      mimeType: detected.mimeType,
      extension: detected.extension,
      buffer
    }
  };
}
function validateReviewSubmission(input) {
  const customerName = cleanReviewText(input.customerName, 80);
  if (customerName.length < 2) {
    return { ok: false, error: "Please enter your name (at least 2 characters)." };
  }
  const city = cleanReviewText(input.city, 80);
  if (city.length < 2) {
    return { ok: false, error: "Please enter your city (e.g. London, Manchester, Birmingham)." };
  }
  const ratingNum = Number(input.rating);
  if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return { ok: false, error: "Please choose a star rating between 1 and 5." };
  }
  const comment = cleanReviewText(input.comment, 900);
  if (comment.length < 10) {
    return { ok: false, error: "Please share a short review (at least 10 characters)." };
  }
  const deviceUsed = cleanReviewText(input.deviceUsed, 80) || void 0;
  const photoResult = parseAndValidateTvPhotoDataUrl(input.tvPhotoDataUrl);
  if (!photoResult.ok) {
    return { ok: false, error: photoResult.error };
  }
  return {
    ok: true,
    normalized: {
      customerName,
      city,
      rating: ratingNum,
      comment,
      deviceUsed,
      photo: photoResult.data
    }
  };
}
function validateReviewUpdate(input) {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid review update payload." };
  }
  const normalized = {};
  let changedCount = 0;
  if (input.customerName !== void 0) {
    const customerName = cleanReviewText(input.customerName, 80);
    if (customerName.length < 2) {
      return { ok: false, error: "Customer name must be at least 2 characters." };
    }
    normalized.customerName = customerName;
    changedCount += 1;
  }
  if (input.city !== void 0) {
    const city = cleanReviewText(input.city, 80);
    if (city.length < 2) {
      return { ok: false, error: "City must be at least 2 characters." };
    }
    normalized.city = city;
    changedCount += 1;
  }
  if (input.rating !== void 0) {
    const ratingNum = Number(input.rating);
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return { ok: false, error: "Rating must be a whole number between 1 and 5." };
    }
    normalized.rating = ratingNum;
    changedCount += 1;
  }
  if (input.comment !== void 0) {
    const comment = cleanReviewText(input.comment, 900);
    if (comment.length < 10) {
      return { ok: false, error: "Review text must be at least 10 characters." };
    }
    normalized.comment = comment;
    changedCount += 1;
  }
  if (input.deviceUsed !== void 0) {
    const deviceUsed = cleanReviewText(input.deviceUsed, 80);
    normalized.deviceUsed = deviceUsed || void 0;
    normalized.hasDeviceUsed = true;
    changedCount += 1;
  }
  if (input.status !== void 0) {
    if (typeof input.status !== "string" || !VALID_STATUSES.has(input.status)) {
      return { ok: false, error: "Status must be one of: pending, approved, rejected." };
    }
    normalized.status = input.status;
    changedCount += 1;
  }
  if (input.showOnLanding !== void 0) {
    if (typeof input.showOnLanding !== "boolean") {
      return { ok: false, error: "showOnLanding must be a boolean." };
    }
    normalized.showOnLanding = input.showOnLanding;
    changedCount += 1;
  }
  if (typeof input.tvPhotoDataUrl === "string" && input.tvPhotoDataUrl.trim().length > 0) {
    const photoResult = parseAndValidateTvPhotoDataUrl(input.tvPhotoDataUrl);
    if (!photoResult.ok) {
      return { ok: false, error: photoResult.error };
    }
    normalized.photo = photoResult.data;
    changedCount += 1;
  }
  if (changedCount === 0) {
    return { ok: false, error: "Provide at least one field or a replacement photo to update." };
  }
  return { ok: true, normalized };
}
function computeReviewsSummary(reviews) {
  const approved = reviews.filter((r) => r.status === "approved");
  if (approved.length === 0) {
    return {
      totalApproved: 0,
      averageRating: 0,
      fiveStarCount: 0
    };
  }
  const sum = approved.reduce((acc, r) => acc + Math.min(5, Math.max(1, r.rating)), 0);
  const fiveStarCount = approved.filter((r) => r.rating === 5).length;
  return {
    totalApproved: approved.length,
    averageRating: Number((sum / approved.length).toFixed(1)),
    fiveStarCount
  };
}
function isSafeReviewUploadFilename(filename) {
  return /^tv-[a-f0-9-]{8,64}\.(?:jpg|png|webp)$/i.test(filename);
}
function resolveConfinedUploadPath(filename, uploadsDir = DEFAULT_UPLOADS_DIR) {
  if (!isSafeReviewUploadFilename(filename)) return null;
  const resolvedRoot = path4.resolve(uploadsDir);
  const candidate = path4.resolve(resolvedRoot, filename);
  if (!candidate.startsWith(resolvedRoot + path4.sep)) {
    return null;
  }
  return candidate;
}
function mimeTypeFromFilename(filename) {
  const ext = path4.extname(filename).toLowerCase();
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  return "image/jpeg";
}
var REVIEW_RATE_WINDOW_MS = 15 * 60 * 1e3;
var MAX_REVIEWS_PER_WINDOW = 8;
var reviewSubmissionTracker = /* @__PURE__ */ new Map();
function checkReviewSubmitRateLimit(clientIp, nowMs = Date.now()) {
  const key = clientIp || "unknown";
  const existing = reviewSubmissionTracker.get(key) || [];
  const recent = existing.filter((ts) => nowMs - ts < REVIEW_RATE_WINDOW_MS);
  if (recent.length >= MAX_REVIEWS_PER_WINDOW) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + REVIEW_RATE_WINDOW_MS - nowMs) / 1e3));
    reviewSubmissionTracker.set(key, recent);
    return { allowed: false, retryAfterSec };
  }
  reviewSubmissionTracker.set(key, recent);
  return { allowed: true };
}
function recordReviewSubmissionAttempt(clientIp, nowMs = Date.now()) {
  const key = clientIp || "unknown";
  const existing = reviewSubmissionTracker.get(key) || [];
  const recent = existing.filter((ts) => nowMs - ts < REVIEW_RATE_WINDOW_MS);
  recent.push(nowMs);
  reviewSubmissionTracker.set(key, recent);
}
function ensureStorageDirs(storePath, uploadsDir) {
  const storeDir = path4.dirname(storePath);
  if (!fs4.existsSync(storeDir)) {
    fs4.mkdirSync(storeDir, { recursive: true });
  }
  if (!fs4.existsSync(uploadsDir)) {
    fs4.mkdirSync(uploadsDir, { recursive: true });
  }
}
function migratePhotoUrl(url) {
  if (typeof url !== "string") return "";
  if (url.startsWith("/src/assets/images/")) {
    return `/iptv-uk-1/assets/images/${url.slice("/src/assets/images/".length)}`;
  }
  if (url.startsWith("/iptv-uk/assets/")) {
    return `/iptv-uk-1/assets/${url.slice("/iptv-uk/assets/".length)}`;
  }
  return url;
}
function loadReviewsStore(options = {}) {
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  ensureStorageDirs(storePath, uploadsDir);
  if (fs4.existsSync(storePath)) {
    try {
      const raw = fs4.readFileSync(storePath, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.reviews)) {
        const deletedIds = Array.isArray(parsed.deletedIds) ? parsed.deletedIds.filter((id) => typeof id === "string") : [];
        const deletedSet = new Set(deletedIds);
        let needsSave = (parsed.version ?? 1) < 2;
        const normalizedReviews = parsed.reviews.map((review) => {
          const nextPhoto = migratePhotoUrl(review.tvPhotoUrl);
          if (nextPhoto !== review.tvPhotoUrl) {
            needsSave = true;
            return { ...review, tvPhotoUrl: nextPhoto };
          }
          return review;
        });
        if ((parsed.version ?? 1) < 2) {
          const tamasSeed = SEEDED_REVIEWS.find((r) => r.id === "rev-tamas-onodi");
          if (tamasSeed && !deletedSet.has(tamasSeed.id) && !normalizedReviews.some((r) => r.id === tamasSeed.id)) {
            normalizedReviews.unshift({ ...tamasSeed });
          }
        }
        const deletedExternalIds = Array.isArray(parsed.deletedExternalIds) ? parsed.deletedExternalIds.filter((id) => typeof id === "string") : [];
        const contentHashes = Array.isArray(parsed.contentHashes) ? parsed.contentHashes.filter((h) => typeof h === "string").slice(-5e3) : [];
        const result = {
          version: 2,
          reviews: normalizedReviews,
          deletedIds,
          deletedExternalIds,
          contentHashes,
          discussionBridge: parsed.discussionBridge || {
            lastSyncAt: null,
            lastSyncStatus: "idle",
            lastSyncMessage: null,
            stats: {
              totalScanned: 0,
              totalAccepted: 0,
              totalQuarantined: 0,
              totalBlocked: 0
            }
          }
        };
        if (needsSave) {
          saveReviewsStore(result, options);
        }
        return result;
      }
    } catch {
    }
  }
  const initial = {
    version: 2,
    reviews: SEEDED_REVIEWS.map((r) => ({ ...r })),
    deletedIds: [],
    deletedExternalIds: [],
    contentHashes: [],
    discussionBridge: {
      lastSyncAt: null,
      lastSyncStatus: "idle",
      lastSyncMessage: null,
      stats: {
        totalScanned: 0,
        totalAccepted: 0,
        totalQuarantined: 0,
        totalBlocked: 0
      }
    }
  };
  saveReviewsStore(initial, options);
  return initial;
}
function saveReviewsStore(store, options = {}) {
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  ensureStorageDirs(storePath, uploadsDir);
  const tmpPath = `${storePath}.${crypto3.randomBytes(4).toString("hex")}.tmp`;
  fs4.writeFileSync(tmpPath, JSON.stringify(store, null, 2), "utf-8");
  fs4.renameSync(tmpPath, storePath);
}
function isReviewVisibleOnLanding(review) {
  if (review.status !== "approved") return false;
  if (typeof review.showOnLanding === "boolean") return review.showOnLanding;
  return review.source !== "discussion-board";
}
function getPublicReviewsPayload(options = {}) {
  const store = loadReviewsStore(options);
  const landingApproved = store.reviews.filter((r) => isReviewVisibleOnLanding(r)).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((r) => ({
    id: r.id,
    customerName: r.customerName,
    city: r.city,
    rating: r.rating,
    comment: r.comment,
    deviceUsed: r.deviceUsed,
    tvPhotoUrl: r.tvPhotoUrl,
    status: r.status,
    showOnLanding: true,
    createdAt: r.createdAt,
    reviewedAt: r.reviewedAt,
    source: r.source,
    sourcePlatform: r.sourcePlatform,
    replies: []
  }));
  return {
    reviews: landingApproved,
    summary: computeReviewsSummary(landingApproved)
  };
}
function getSeoReviewsPayload(options = {}) {
  const store = loadReviewsStore(options);
  const allApproved = store.reviews.filter((r) => r.status === "approved").sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((r) => ({
    id: r.id,
    customerName: r.customerName,
    city: r.city,
    rating: r.rating,
    comment: r.comment,
    deviceUsed: r.deviceUsed,
    tvPhotoUrl: r.tvPhotoUrl,
    status: r.status,
    showOnLanding: isReviewVisibleOnLanding(r),
    createdAt: r.createdAt,
    reviewedAt: r.reviewedAt,
    source: r.source,
    sourcePlatform: r.sourcePlatform,
    replies: (r.replies || []).filter((rep) => rep.status === "approved").sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()).map((rep) => ({
      id: rep.id,
      reviewId: rep.reviewId,
      authorName: rep.authorName,
      authorLocation: rep.authorLocation,
      body: rep.body,
      status: rep.status,
      source: rep.source,
      sourcePlatform: rep.sourcePlatform,
      createdAt: rep.createdAt,
      reviewedAt: rep.reviewedAt
    }))
  }));
  return {
    reviews: allApproved,
    summary: computeReviewsSummary(allApproved)
  };
}
function getAdminReviewsPayload(options = {}) {
  const store = loadReviewsStore(options);
  const sorted = [...store.reviews].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  let pending = 0;
  let approved = 0;
  let rejected = 0;
  let pendingReplies = 0;
  let landingVisible = 0;
  let seoOnly = 0;
  for (const r of sorted) {
    if (r.status === "pending") pending += 1;
    else if (r.status === "approved") {
      approved += 1;
      if (isReviewVisibleOnLanding(r)) landingVisible += 1;
      else seoOnly += 1;
    } else if (r.status === "rejected") rejected += 1;
    for (const rep of r.replies || []) {
      if (rep.status === "pending") pendingReplies += 1;
    }
  }
  return {
    reviews: sorted,
    counts: {
      all: sorted.length,
      pending,
      approved,
      rejected,
      pendingReplies,
      landingVisible,
      seoOnly
    },
    summary: computeReviewsSummary(sorted)
  };
}
function submitCustomerReview(input, options = {}) {
  const validation = validateReviewSubmission(input);
  if (!validation.ok || !validation.normalized) {
    return { ok: false, error: validation.error || "Invalid review submission." };
  }
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  ensureStorageDirs(storePath, uploadsDir);
  const fileId = crypto3.randomUUID();
  const filename = `tv-${fileId}.${validation.normalized.photo.extension}`;
  const targetPath = resolveConfinedUploadPath(filename, uploadsDir);
  if (!targetPath) {
    return { ok: false, error: "Could not securely store uploaded TV photo." };
  }
  fs4.writeFileSync(targetPath, validation.normalized.photo.buffer);
  const review = {
    id: `rev-${fileId}`,
    customerName: validation.normalized.customerName,
    city: validation.normalized.city,
    rating: validation.normalized.rating,
    comment: validation.normalized.comment,
    deviceUsed: validation.normalized.deviceUsed,
    tvPhotoUrl: `${REVIEW_UPLOAD_PREFIX}${filename}`,
    status: "pending",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    reviewedAt: null
  };
  const store = loadReviewsStore(options);
  store.reviews.unshift(review);
  saveReviewsStore(store, options);
  return { ok: true, review };
}
function updateReviewStatus(reviewId, status, options = {}) {
  if (typeof status !== "string" || !VALID_STATUSES.has(status)) {
    return { ok: false, error: "Status must be one of: pending, approved, rejected." };
  }
  const store = loadReviewsStore(options);
  const idx = store.reviews.findIndex((r) => r.id === reviewId);
  if (idx === -1) {
    return { ok: false, error: "Customer review not found.", notFound: true };
  }
  const updated = {
    ...store.reviews[idx],
    status,
    reviewedAt: status === "pending" ? null : (/* @__PURE__ */ new Date()).toISOString()
  };
  store.reviews[idx] = updated;
  saveReviewsStore(store, options);
  return { ok: true, review: updated };
}
function updateReviewById(reviewId, input, options = {}) {
  const validation = validateReviewUpdate(input);
  if (!validation.ok || !validation.normalized) {
    return { ok: false, error: validation.error || "Invalid review update payload." };
  }
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  ensureStorageDirs(storePath, uploadsDir);
  const store = loadReviewsStore(options);
  const idx = store.reviews.findIndex((r) => r.id === reviewId);
  if (idx === -1) {
    return { ok: false, error: "Customer review not found.", notFound: true };
  }
  const existing = store.reviews[idx];
  const changes = validation.normalized;
  let nextPhotoUrl = existing.tvPhotoUrl;
  let previousUploadedFilename = null;
  if (changes.photo) {
    const fileId = crypto3.randomUUID();
    const filename = `tv-${fileId}.${changes.photo.extension}`;
    const targetPath = resolveConfinedUploadPath(filename, uploadsDir);
    if (!targetPath) {
      return { ok: false, error: "Could not securely store replacement TV photo." };
    }
    fs4.writeFileSync(targetPath, changes.photo.buffer);
    nextPhotoUrl = `${REVIEW_UPLOAD_PREFIX}${filename}`;
    if (existing.tvPhotoUrl.startsWith(REVIEW_UPLOAD_PREFIX)) {
      previousUploadedFilename = existing.tvPhotoUrl.slice(REVIEW_UPLOAD_PREFIX.length);
    }
  }
  const nextStatus = changes.status ?? existing.status;
  const nextReviewedAt = changes.status !== void 0 ? changes.status === "pending" ? null : (/* @__PURE__ */ new Date()).toISOString() : existing.reviewedAt;
  const updated = {
    ...existing,
    customerName: changes.customerName ?? existing.customerName,
    city: changes.city ?? existing.city,
    rating: changes.rating ?? existing.rating,
    comment: changes.comment ?? existing.comment,
    deviceUsed: changes.hasDeviceUsed ? changes.deviceUsed : existing.deviceUsed,
    tvPhotoUrl: nextPhotoUrl,
    status: nextStatus,
    showOnLanding: changes.showOnLanding !== void 0 ? changes.showOnLanding : existing.showOnLanding,
    reviewedAt: nextReviewedAt
  };
  store.reviews[idx] = updated;
  saveReviewsStore(store, options);
  if (previousUploadedFilename) {
    const confinedOld = resolveConfinedUploadPath(previousUploadedFilename, uploadsDir);
    if (confinedOld && fs4.existsSync(confinedOld)) {
      try {
        fs4.unlinkSync(confinedOld);
      } catch {
      }
    }
  }
  return { ok: true, review: updated };
}
function deleteReviewById(reviewId, options = {}) {
  const store = loadReviewsStore(options);
  const idx = store.reviews.findIndex((r) => r.id === reviewId);
  if (idx === -1) {
    return { ok: false, notFound: true };
  }
  const [removed] = store.reviews.splice(idx, 1);
  const deletedSet = new Set(store.deletedIds || []);
  deletedSet.add(reviewId);
  store.deletedIds = Array.from(deletedSet);
  if (removed.externalId) {
    const extSet = new Set(store.deletedExternalIds || []);
    extSet.add(removed.externalId);
    store.deletedExternalIds = Array.from(extSet);
  }
  saveReviewsStore(store, options);
  if (removed.tvPhotoUrl.startsWith(REVIEW_UPLOAD_PREFIX)) {
    const filename = removed.tvPhotoUrl.slice(REVIEW_UPLOAD_PREFIX.length);
    const confined = resolveConfinedUploadPath(filename, options.uploadsDir || DEFAULT_UPLOADS_DIR);
    if (confined && fs4.existsSync(confined)) {
      try {
        fs4.unlinkSync(confined);
      } catch {
      }
    }
  }
  return { ok: true };
}
var DEFAULT_DISCUSSION_TV_IMAGE = `${SITE_BASE_PATH}/assets/images/hero_premier_league_1792306503169.jpg`;
var MAX_INGEST_BATCH_ITEMS = 50;
var MAX_EXTERNAL_FEED_BYTES = 2 * 1024 * 1024;
var discussionSyncTimer = null;
var isDiscussionSyncRunning = false;
function ingestDiscussionBatch(batch, options = {}) {
  const store = loadReviewsStore(options);
  const uploadsDir = options.uploadsDir || DEFAULT_UPLOADS_DIR;
  const storePath = options.storePath || DEFAULT_STORE_PATH;
  ensureStorageDirs(storePath, uploadsDir);
  if (!store.discussionBridge) {
    store.discussionBridge = {
      lastSyncAt: null,
      lastSyncStatus: "idle",
      lastSyncMessage: null,
      stats: { totalScanned: 0, totalAccepted: 0, totalQuarantined: 0, totalBlocked: 0 }
    };
  }
  const autoApproveClean = options.autoApproveClean ?? String(process.env.DISCUSSION_AUTO_APPROVE_CLEAN || "").toLowerCase() === "true";
  const existingExternalIds = new Set(store.deletedExternalIds || []);
  for (const r of store.reviews) {
    if (r.externalId) existingExternalIds.add(r.externalId);
    for (const rep of r.replies || []) {
      if (rep.externalId) existingExternalIds.add(rep.externalId);
    }
  }
  const seenHashes = new Set(store.contentHashes || []);
  const acceptedReviews = [];
  const acceptedReplies = [];
  const blocked = [];
  let duplicatesSkipped = 0;
  let scanned = 0;
  const incomingReviews = Array.isArray(batch.reviews) ? batch.reviews.slice(0, MAX_INGEST_BATCH_ITEMS) : [];
  const incomingReplies = Array.isArray(batch.replies) ? batch.replies.slice(0, MAX_INGEST_BATCH_ITEMS) : [];
  for (const rawReview of incomingReviews) {
    scanned += 1;
    store.discussionBridge.stats.totalScanned += 1;
    const check = inspectDiscussionReview(rawReview);
    if (!check.allowed || !check.sanitized) {
      store.discussionBridge.stats.totalBlocked += 1;
      blocked.push({
        kind: "review",
        reason: check.rejectReason || "Blocked by security scanner.",
        flags: check.audit.flags
      });
      continue;
    }
    const item = check.sanitized;
    if (existingExternalIds.has(item.externalId) || seenHashes.has(item.contentHash)) {
      duplicatesSkipped += 1;
      continue;
    }
    let tvPhotoUrl = DEFAULT_DISCUSSION_TV_IMAGE;
    if (item.tvPhotoDataUrl) {
      const photoRes = parseAndValidateTvPhotoDataUrl(item.tvPhotoDataUrl);
      if (!photoRes.ok) {
        store.discussionBridge.stats.totalBlocked += 1;
        blocked.push({
          kind: "review",
          reason: photoRes.error,
          flags: ["invalid_tv_photo_magic_bytes"]
        });
        continue;
      }
      const fileId = crypto3.randomUUID();
      const filename = `tv-${fileId}.${photoRes.data.extension}`;
      const targetPath = resolveConfinedUploadPath(filename, uploadsDir);
      if (!targetPath) {
        store.discussionBridge.stats.totalBlocked += 1;
        blocked.push({
          kind: "review",
          reason: "Could not confine uploaded image path.",
          flags: ["path_confinement_error"]
        });
        continue;
      }
      fs4.writeFileSync(targetPath, photoRes.data.buffer);
      tvPhotoUrl = `${REVIEW_UPLOAD_PREFIX}${filename}`;
    }
    const shouldApprove = autoApproveClean && check.audit.verdict === "clean";
    const createdReview = {
      id: `rev-ext-${crypto3.randomUUID().slice(0, 12)}`,
      externalId: item.externalId,
      customerName: item.customerName,
      city: item.city,
      rating: item.rating,
      comment: item.comment,
      deviceUsed: item.deviceUsed,
      tvPhotoUrl,
      status: shouldApprove ? "approved" : "pending",
      showOnLanding: false,
      // Public forum reviews feed SEO only by default; never shown on landing page unless admin enables
      createdAt: item.createdAt,
      reviewedAt: shouldApprove ? (/* @__PURE__ */ new Date()).toISOString() : null,
      source: "discussion-board",
      sourcePlatform: item.sourcePlatform,
      securityAudit: check.audit,
      replies: []
    };
    store.reviews.unshift(createdReview);
    existingExternalIds.add(item.externalId);
    seenHashes.add(item.contentHash);
    acceptedReviews.push(createdReview);
    store.discussionBridge.stats.totalAccepted += 1;
    if (check.audit.verdict === "quarantined") {
      store.discussionBridge.stats.totalQuarantined += 1;
    }
  }
  for (const rawReply of incomingReplies) {
    scanned += 1;
    store.discussionBridge.stats.totalScanned += 1;
    const check = inspectDiscussionReply(rawReply);
    if (!check.allowed || !check.sanitized) {
      store.discussionBridge.stats.totalBlocked += 1;
      blocked.push({
        kind: "reply",
        reason: check.rejectReason || "Blocked by security scanner.",
        flags: check.audit.flags
      });
      continue;
    }
    const item = check.sanitized;
    if (existingExternalIds.has(item.externalId) || seenHashes.has(item.contentHash)) {
      duplicatesSkipped += 1;
      continue;
    }
    const targetReview = store.reviews.find(
      (r) => r.id === item.reviewId || r.externalId === item.reviewId
    );
    if (!targetReview) {
      store.discussionBridge.stats.totalBlocked += 1;
      blocked.push({
        kind: "reply",
        reason: `Target review "${item.reviewId}" does not exist.`,
        flags: ["unknown_target_review"]
      });
      continue;
    }
    const shouldApprove = autoApproveClean && check.audit.verdict === "clean";
    const createdReply = {
      id: `rep-${crypto3.randomUUID().slice(0, 12)}`,
      externalId: item.externalId,
      reviewId: targetReview.id,
      authorName: item.authorName,
      authorLocation: item.authorLocation,
      body: item.body,
      status: shouldApprove ? "approved" : "pending",
      source: "discussion-board",
      sourcePlatform: item.sourcePlatform,
      createdAt: item.createdAt,
      reviewedAt: shouldApprove ? (/* @__PURE__ */ new Date()).toISOString() : null,
      securityAudit: check.audit
    };
    if (!Array.isArray(targetReview.replies)) {
      targetReview.replies = [];
    }
    targetReview.replies.push(createdReply);
    existingExternalIds.add(item.externalId);
    seenHashes.add(item.contentHash);
    acceptedReplies.push(createdReply);
    store.discussionBridge.stats.totalAccepted += 1;
    if (check.audit.verdict === "quarantined") {
      store.discussionBridge.stats.totalQuarantined += 1;
    }
  }
  store.contentHashes = Array.from(seenHashes).slice(-5e3);
  saveReviewsStore(store, options);
  return {
    scanned,
    acceptedReviews,
    acceptedReplies,
    duplicatesSkipped,
    blocked
  };
}
function updateReviewReplyStatus(reviewId, replyId, status, options = {}) {
  if (typeof status !== "string" || !VALID_STATUSES.has(status)) {
    return { ok: false, error: "Status must be one of: pending, approved, rejected." };
  }
  const store = loadReviewsStore(options);
  const review = store.reviews.find((r) => r.id === reviewId);
  if (!review || !Array.isArray(review.replies)) {
    return { ok: false, error: "Review or reply not found.", notFound: true };
  }
  const idx = review.replies.findIndex((rep) => rep.id === replyId);
  if (idx === -1) {
    return { ok: false, error: "Reply not found.", notFound: true };
  }
  const updated = {
    ...review.replies[idx],
    status,
    reviewedAt: status === "pending" ? null : (/* @__PURE__ */ new Date()).toISOString()
  };
  review.replies[idx] = updated;
  saveReviewsStore(store, options);
  return { ok: true, reply: updated };
}
function deleteReviewReplyById(reviewId, replyId, options = {}) {
  const store = loadReviewsStore(options);
  const review = store.reviews.find((r) => r.id === reviewId);
  if (!review || !Array.isArray(review.replies)) {
    return { ok: false, notFound: true };
  }
  const idx = review.replies.findIndex((rep) => rep.id === replyId);
  if (idx === -1) {
    return { ok: false, notFound: true };
  }
  const [removed] = review.replies.splice(idx, 1);
  if (removed.externalId) {
    const extSet = new Set(store.deletedExternalIds || []);
    extSet.add(removed.externalId);
    store.deletedExternalIds = Array.from(extSet);
  }
  saveReviewsStore(store, options);
  return { ok: true };
}
function getDiscussionBridgeStatus(originInput, options = {}) {
  const origin = (originInput || "https://royalbritishiptv.com").replace(/\/+$/, "");
  const siteRoot = `${origin}${SITE_BASE_PATH}`;
  const store = loadReviewsStore(options);
  const bridge = store.discussionBridge || {
    lastSyncAt: null,
    lastSyncStatus: "idle",
    lastSyncMessage: null,
    stats: { totalScanned: 0, totalAccepted: 0, totalQuarantined: 0, totalBlocked: 0 }
  };
  const allowedOrigins = (process.env.DISCUSSION_ALLOWED_ORIGINS || "").split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean);
  return {
    productFeedJsonUrl: `${siteRoot}/product-feed.json`,
    productFeedXmlUrl: `${siteRoot}/product-feed.xml`,
    ingestWebhookUrl: `${siteRoot}/api/discussion/ingest`,
    bridgeSecretConfigured: (process.env.DISCUSSION_BRIDGE_SECRET || "").trim().length >= 16,
    externalFeedConfigured: Boolean((process.env.DISCUSSION_BOARD_FEED_URL || "").trim()),
    allowedOriginsCount: allowedOrigins.length,
    autoApproveClean: String(process.env.DISCUSSION_AUTO_APPROVE_CLEAN || "").toLowerCase() === "true",
    lastSyncAt: bridge.lastSyncAt,
    lastSyncStatus: bridge.lastSyncStatus,
    lastSyncMessage: bridge.lastSyncMessage,
    stats: bridge.stats
  };
}
async function syncFromExternalDiscussionBoard(options = {}) {
  const rawUrl = (options.feedUrlOverride ?? process.env.DISCUSSION_BOARD_FEED_URL ?? "").trim();
  const allowedHosts = options.allowedHostsEnv ?? process.env.DISCUSSION_ALLOWED_HOSTS;
  const validated = validateSafeExternalFeedUrl(rawUrl, allowedHosts);
  const recordStatus = (status, message) => {
    const store = loadReviewsStore(options);
    if (!store.discussionBridge) {
      store.discussionBridge = {
        lastSyncAt: null,
        lastSyncStatus: "idle",
        lastSyncMessage: null,
        stats: { totalScanned: 0, totalAccepted: 0, totalQuarantined: 0, totalBlocked: 0 }
      };
    }
    store.discussionBridge.lastSyncAt = (/* @__PURE__ */ new Date()).toISOString();
    store.discussionBridge.lastSyncStatus = status;
    store.discussionBridge.lastSyncMessage = message.slice(0, 260);
    saveReviewsStore(store, options);
  };
  if (!validated.ok) {
    recordStatus("error", validated.error);
    return { ok: false, error: validated.error };
  }
  const doFetch = options.fetchImpl ?? fetch;
  try {
    const headers = {
      Accept: "application/json",
      "User-Agent": "RoyalBritishIPTVDiscussionBridge/1.0 (https://royalbritishiptv.com)"
    };
    const bearer = (process.env.DISCUSSION_BOARD_FETCH_TOKEN || "").trim();
    if (bearer) {
      headers.Authorization = `Bearer ${bearer}`;
    }
    const res = await doFetch(validated.url.toString(), {
      method: "GET",
      headers,
      redirect: "error",
      // Prevent redirect-based SSRF to private/internal hosts
      signal: AbortSignal.timeout(8e3)
    });
    if (!res.ok) {
      const errMsg = `External discussion board returned HTTP ${res.status}.`;
      recordStatus("error", errMsg);
      return { ok: false, error: errMsg };
    }
    const rawText = await res.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_EXTERNAL_FEED_BYTES) {
      const errMsg = "External discussion feed exceeded the 2 MB security size cap.";
      recordStatus("error", errMsg);
      return { ok: false, error: errMsg };
    }
    const parsed = JSON.parse(rawText);
    const ingestResult = ingestDiscussionBatch(
      {
        reviews: Array.isArray(parsed?.reviews) ? parsed.reviews : [],
        replies: Array.isArray(parsed?.replies) ? parsed.replies : []
      },
      options
    );
    const summaryMsg = `Scanned ${ingestResult.scanned} item(s): accepted ${ingestResult.acceptedReviews.length} review(s) & ${ingestResult.acceptedReplies.length} reply/replies, blocked ${ingestResult.blocked.length} threat(s), skipped ${ingestResult.duplicatesSkipped} duplicate(s).`;
    recordStatus("ok", summaryMsg);
    return { ok: true, result: ingestResult };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to fetch from external discussion board feed.";
    recordStatus("error", msg);
    return { ok: false, error: msg };
  }
}
function syncDiscussionBridgeTimer() {
  if (discussionSyncTimer) {
    clearInterval(discussionSyncTimer);
    discussionSyncTimer = null;
  }
  if (!(process.env.DISCUSSION_BOARD_FEED_URL || "").trim()) return;
  const intervalMs = 10 * 60 * 1e3;
  discussionSyncTimer = setInterval(async () => {
    if (isDiscussionSyncRunning) return;
    isDiscussionSyncRunning = true;
    try {
      await syncFromExternalDiscussionBoard();
    } catch (err) {
      console.error("[DiscussionBridge] Background sync error:", err);
    } finally {
      isDiscussionSyncRunning = false;
    }
  }, intervalMs);
}

// server/productFeed.ts
function normalizeOrigin2(originInput) {
  const cleaned = (originInput || "https://royalbritishiptv.com").trim().replace(/\/+$/, "");
  return /^https?:\/\/[^/\s]+$/i.test(cleaned) ? cleaned : "https://royalbritishiptv.com";
}
function toAbsolute(origin, rawPath) {
  if (!rawPath) return `${origin}${SITE_BASE_PATH}/assets/aistudio/App_Icon_5c137d99.png`;
  if (/^https?:\/\//i.test(rawPath)) return rawPath;
  if (rawPath.startsWith("data:image/")) return `${origin}${SITE_BASE_PATH}/assets/aistudio/App_Icon_5c137d99.png`;
  return `${origin}${withBasePath(rawPath)}`;
}
function escapeXml3(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function buildDirectoryProductFeedJson(params) {
  const origin = normalizeOrigin2(params.origin);
  const siteRoot = `${origin}${SITE_BASE_PATH}`;
  const threads = params.approvedReviews.filter((r) => r.status === "approved").map((r) => {
    const approvedReplies = (r.replies || []).filter((rep) => rep.status === "approved").map((rep) => ({
      id: rep.id,
      authorName: rep.authorName,
      authorLocation: rep.authorLocation || null,
      body: rep.body,
      createdAt: rep.createdAt,
      sourcePlatform: rep.sourcePlatform || "Royal British IPTV Community"
    }));
    return {
      reviewId: r.id,
      customerName: r.customerName,
      city: r.city,
      rating: r.rating,
      comment: r.comment,
      deviceUsed: r.deviceUsed || null,
      tvPhotoUrl: toAbsolute(origin, r.tvPhotoUrl),
      createdAt: r.createdAt,
      source: r.source || "direct",
      replyCount: approvedReplies.length,
      replies: approvedReplies
    };
  });
  return {
    schemaVersion: "1.0",
    feedType: "product-directory-discussion-feed",
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    product: {
      id: "royal-british-iptv-uk-directory",
      sku: "RB-IPTV-UK-1",
      brand: "Royal British IPTV UK",
      name: "United Kingdom IPTV & British IPTV Subscription Plans \u2014 Royal British IPTV UK",
      shortName: "Royal British IPTV UK",
      category: "Television & 4K Sports Streaming Subscription",
      directoryPath: SITE_BASE_PREFIX,
      canonicalUrl: `${siteRoot}/`,
      description: `United Kingdom IPTV & British IPTV Subscription Plans featuring ${CATALOG_STATS.formatted.liveChannels} live UK & international TV channels across ${CATALOG_STATS.formatted.countries} countries, 4K 60fps English Premier League sports, and ${CATALOG_STATS.formatted.moviesAndSeries} movies & series with instant WhatsApp activation.`,
      images: [
        `${siteRoot}/assets/aistudio/App_Icon_5c137d99.png`,
        `${siteRoot}/assets/aistudio/Main_Logo_2_997422bf.png`,
        `${siteRoot}/assets/images/hero_premier_league_1792306503169.jpg`
      ],
      whatsappSupport: CONTACT_INFO.whatsappDisplay,
      catalogStats: {
        liveChannels: CATALOG_STATS.liveChannels,
        countries: CATALOG_STATS.countries,
        moviesAndSeries: CATALOG_STATS.moviesAndSeries,
        sportsChannels: CATALOG_STATS.categoryCounts.sports
      },
      plans: PLANS.map((plan) => ({
        id: plan.id,
        name: `${plan.name} \u2014 United Kingdom IPTV & British IPTV Subscription Plan`,
        durationMonths: plan.durationMonths,
        priceGbp: plan.priceGBP,
        currency: "GBP",
        multiDeviceDiscountPercent: 20,
        maxDevices: 4,
        popular: Boolean(plan.isPopular),
        url: `${siteRoot}/pricing`
      })),
      ratingSummary: {
        averageRating: params.summary.averageRating,
        totalApprovedReviews: params.summary.totalApproved,
        fiveStarCount: params.summary.fiveStarCount,
        bestRating: 5,
        worstRating: 1
      }
    },
    discussionThreads: threads,
    federation: {
      purpose: "External discussion board product feed & heavy-security review/reply bridge",
      endpoints: {
        productFeedJson: `${siteRoot}/product-feed.json`,
        productFeedXml: `${siteRoot}/product-feed.xml`,
        publicReviewsJson: `${siteRoot}/api/reviews`,
        communityReviewsSeoPage: `${siteRoot}/community-reviews`,
        reviewsSchemaJson: `${siteRoot}/reviews-schema.json`,
        ingestWebhookPost: `${siteRoot}/api/discussion/ingest`
      },
      security: {
        requiredHeaders: ["X-Discussion-Signature", "X-Discussion-Timestamp"],
        optionalHeaders: ["X-Discussion-Nonce"],
        signatureAlgorithm: "HMAC-SHA256",
        signatureFormat: 'sha256=<hex(HMAC_SHA256(secret, timestamp + "." + rawJsonBody))>',
        replayWindowSeconds: 300,
        contentPolicy: "Plain text only; HTML/scripts, external URLs, SQL/NoSQL/template injection, and spoofed media are automatically blocked."
      },
      supportedIngestPayload: {
        reviews: "Array<{ externalId?, customerName, city?, rating (1-5), comment, deviceUsed?, tvPhotoDataUrl?, createdAt?, sourcePlatform? }>",
        replies: "Array<{ externalId?, reviewId, authorName, authorLocation?, body, createdAt?, sourcePlatform? }>"
      }
    }
  };
}
function buildDirectoryProductFeedXml(params) {
  const feed = buildDirectoryProductFeedJson(params);
  const { product, discussionThreads, federation } = feed;
  const planItemsXml = product.plans.map(
    (plan) => `    <item>
      <g:id>${escapeXml3(plan.id)}</g:id>
      <title>${escapeXml3(plan.name)}</title>
      <link>${escapeXml3(plan.url)}</link>
      <guid isPermaLink="false">${escapeXml3(`product:${product.id}:${plan.id}`)}</guid>
      <description>${escapeXml3(product.description)}</description>
      <g:brand>${escapeXml3(product.brand)}</g:brand>
      <g:availability>in stock</g:availability>
      <g:condition>new</g:condition>
      <g:price>${plan.priceGbp.toFixed(2)} GBP</g:price>
      <g:image_link>${escapeXml3(product.images[0])}</g:image_link>
      <g:product_type>${escapeXml3(product.category)}</g:product_type>
    </item>`
  ).join("\n");
  const threadsXml = discussionThreads.map((thread) => {
    const repliesXml = thread.replies.map(
      (rep) => `        <reply id="${escapeXml3(rep.id)}" author="${escapeXml3(rep.authorName)}" createdAt="${escapeXml3(rep.createdAt)}" platform="${escapeXml3(rep.sourcePlatform)}">${escapeXml3(rep.body)}</reply>`
    ).join("\n");
    return `    <review id="${escapeXml3(thread.reviewId)}" rating="${thread.rating}" city="${escapeXml3(thread.city)}" createdAt="${escapeXml3(thread.createdAt)}">
      <author>${escapeXml3(thread.customerName)}</author>
      <comment>${escapeXml3(thread.comment)}</comment>
      <photo>${escapeXml3(thread.tvPhotoUrl)}</photo>
      <replies count="${thread.replyCount}">
${repliesXml}
      </replies>
    </review>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml3(product.name)}</title>
    <link>${escapeXml3(product.canonicalUrl)}</link>
    <description>${escapeXml3(product.description)}</description>
    <language>en-GB</language>
    <lastBuildDate>${new Date(feed.generatedAt).toUTCString()}</lastBuildDate>
    <productId>${escapeXml3(product.id)}</productId>
    <sku>${escapeXml3(product.sku)}</sku>
    <averageRating>${product.ratingSummary.averageRating}</averageRating>
    <reviewCount>${product.ratingSummary.totalApprovedReviews}</reviewCount>
    <ingestWebhook>${escapeXml3(federation.endpoints.ingestWebhookPost)}</ingestWebhook>
${planItemsXml}
    <discussionThreads>
${threadsXml}
    </discussionThreads>
  </channel>
</rss>`;
}

// server/distResolver.ts
import fs5 from "node:fs";
import path5 from "node:path";
function extractBuiltAssetRefs(indexHtml) {
  const refs = /* @__PURE__ */ new Set();
  const attrRegex = /<(?:script|link)\b[^>]*(?:src|href)=["']((?:\/iptv-uk(?:-1)?)?\/assets\/[^"']+)["'][^>]*>/gi;
  let match;
  while ((match = attrRegex.exec(indexHtml)) !== null) {
    const clean = match[1].split(/[?#]/)[0];
    if (clean) {
      refs.add(clean);
    }
  }
  return Array.from(refs);
}
function inspectCompiledFrontendDir(dir) {
  const indexHtmlPath = path5.join(dir, "index.html");
  if (!fs5.existsSync(indexHtmlPath)) {
    return {
      valid: false,
      indexHtmlPath,
      missingAssets: ["index.html"],
      referencedAssets: []
    };
  }
  const html = fs5.readFileSync(indexHtmlPath, "utf-8");
  const referencedAssets = extractBuiltAssetRefs(html);
  const missingAssets = [];
  for (const assetUrl of referencedAssets) {
    const relPath = assetUrl.replace(/^\/iptv-uk(?:-1)?(?=\/)/i, "").replace(/^\/+/, "");
    const fullPath = path5.join(dir, relPath);
    if (!fs5.existsSync(fullPath)) {
      missingAssets.push(assetUrl);
    }
  }
  return {
    valid: missingAssets.length === 0,
    indexHtmlPath,
    missingAssets,
    referencedAssets
  };
}
function resolveHealthyFrontendDir(candidateDirs) {
  let firstWithIndex = null;
  for (const dir of candidateDirs) {
    const report = inspectCompiledFrontendDir(dir);
    if (report.valid) {
      return { dir, healthy: true, missingAssets: [] };
    }
    if (!firstWithIndex && fs5.existsSync(report.indexHtmlPath)) {
      firstWithIndex = { dir, missingAssets: report.missingAssets };
    }
  }
  if (firstWithIndex) {
    return {
      dir: firstWithIndex.dir,
      healthy: false,
      missingAssets: firstWithIndex.missingAssets
    };
  }
  return {
    dir: candidateDirs[0] || "",
    healthy: false,
    missingAssets: ["index.html"]
  };
}

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path6.dirname(__filename);
function resolveRequestOrigin(req) {
  const host = (req.get("x-forwarded-host") || req.get("host") || "").split(",")[0].trim();
  const isLocalHost = /^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(host);
  if (host && !isLocalHost) {
    const protoHeader = (req.get("x-forwarded-proto") || req.protocol || "https").split(",")[0].trim();
    const proto = protoHeader === "http" || protoHeader === "https" ? protoHeader : "https";
    return normalizeOrigin(`${proto}://${host}`);
  }
  const configured = (process.env.APP_URL || "").trim();
  if (/^https?:\/\/[^/\s]+$/i.test(configured.replace(/\/+$/, ""))) {
    return normalizeOrigin(configured);
  }
  if (host) {
    const protoHeader = (req.get("x-forwarded-proto") || req.protocol || "https").split(",")[0].trim();
    const proto = protoHeader === "http" || protoHeader === "https" ? protoHeader : "https";
    return normalizeOrigin(`${proto}://${host}`);
  }
  return normalizeOrigin(void 0);
}
async function startServer() {
  const app = express();
  const isProduction = process.env.NODE_ENV === "production";
  const PORT = Number(process.env.PORT || 3e3);
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(
    express.json({
      limit: "6mb",
      verify: (req, _res, buf) => {
        req.rawBody = buf.toString("utf8");
      }
    })
  );
  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      next();
      return;
    }
    const qIndex = req.originalUrl.indexOf("?");
    const rawSearch = qIndex >= 0 ? req.originalUrl.slice(qIndex) : "";
    const redirectTarget = resolveRootRedirectTarget(req.path, rawSearch) || resolveCanonicalCountryRedirect(req.path, rawSearch);
    if (redirectTarget) {
      res.setHeader("X-Robots-Tag", "noindex, noarchive, follow");
      res.setHeader("Cache-Control", "public, max-age=3600");
      res.redirect(301, redirectTarget);
      return;
    }
    next();
  });
  app.get(["/robots.txt", `${SITE_BASE_PATH}/robots.txt`], (req, res) => {
    const origin = resolveRequestOrigin(req);
    res.status(200).setHeader("Cache-Control", "public, max-age=3600").type("text/plain; charset=utf-8").send(generateRobotsTxt(origin));
  });
  app.get(`${SITE_BASE_PATH}/sitemap_index.xml`, (_req, res) => {
    res.setHeader("Cache-Control", "no-cache, must-revalidate");
    res.redirect(301, `${SITE_BASE_PATH}/sitemap.xml`);
  });
  app.get(`${SITE_BASE_PATH}/sitemap.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews } = getSeoReviewsPayload();
    const candidateDates = [
      (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      posts[0]?.publishedAt ? new Date(posts[0].publishedAt).toISOString().slice(0, 10) : "",
      reviews[0]?.createdAt ? new Date(reviews[0].createdAt).toISOString().slice(0, 10) : ""
    ].filter(Boolean);
    const lastmod = candidateDates.sort().reverse()[0] || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateSitemapIndexXml(origin, lastmod));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-pages.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews } = getSeoReviewsPayload();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generatePagesSitemapXml(origin, posts, reviews));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-languages.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews } = getSeoReviewsPayload();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateLanguagesSitemapXml(origin, posts, reviews));
  });
  app.get(`${SITE_BASE_PATH}/llms.txt`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews, summary } = getSeoReviewsPayload();
    res.status(200).setHeader("Access-Control-Allow-Origin", "*").setHeader("Cache-Control", "public, max-age=600").type("text/markdown; charset=utf-8").send(generateLlmsTxt({ origin, posts, reviews, summary }));
  });
  app.get(`${SITE_BASE_PATH}/llms-full.txt`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews, summary } = getSeoReviewsPayload();
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Access-Control-Allow-Origin", "*").setHeader("Cache-Control", "public, max-age=600").type("text/markdown; charset=utf-8").send(
      generateLlmsFullTxt({
        origin,
        posts,
        reviews,
        summary,
        manifest: catalog.manifest
      })
    );
  });
  app.get(`${SITE_BASE_PATH}/ai-index.json`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const { reviews, summary } = getSeoReviewsPayload();
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Access-Control-Allow-Origin", "*").setHeader("Cache-Control", "public, max-age=600").type("application/json; charset=utf-8").json(
      generateAiIndexJson({
        origin,
        posts,
        reviews,
        summary,
        manifest: catalog.manifest
      })
    );
  });
  app.get(`${SITE_BASE_PATH}/sitemap-blogs.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateBlogsSitemapXml(origin, posts));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-blogs-languages.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateBlogsLanguagesSitemapXml(origin, posts));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-channels.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateChannelsSitemapXml(origin, catalog.manifest, "en"));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-channels-:lang.xml`, (req, res) => {
    const rawLang = String(req.params.lang || "").toLowerCase();
    if (!NON_DEFAULT_LANG_DIRS.includes(rawLang)) {
      res.status(404).type("text/plain; charset=utf-8").send("Not Found");
      return;
    }
    const langParam = rawLang;
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateChannelsSitemapXml(origin, catalog.manifest, langParam));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-movies.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateMoviesSitemapXml(origin, catalog.movies));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-movies-languages.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateMoviesLanguagesSitemapXml(origin, catalog.movies));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-series.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateSeriesSitemapXml(origin, catalog.series));
  });
  app.get(`${SITE_BASE_PATH}/sitemap-series-languages.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const catalog = getCatalogIndex();
    res.status(200).setHeader("Cache-Control", "no-cache, must-revalidate").type("application/xml; charset=utf-8").send(generateSeriesLanguagesSitemapXml(origin, catalog.series));
  });
  app.get(`${SITE_BASE_PATH}/rss.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    res.status(200).setHeader("Cache-Control", "public, max-age=600").type("application/rss+xml; charset=utf-8").send(generateRssXml(origin, posts));
  });
  app.get(`${SITE_BASE_PATH}/reviews-feed.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { reviews } = getSeoReviewsPayload();
    res.status(200).setHeader("Cache-Control", "public, max-age=300").type("application/rss+xml; charset=utf-8").send(generateReviewsRssXml(origin, reviews));
  });
  app.get(`${SITE_BASE_PATH}/reviews-schema.json`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { reviews, summary } = getSeoReviewsPayload();
    res.status(200).setHeader("Cache-Control", "public, max-age=300").type("application/ld+json; charset=utf-8").json(generatePublicReviewsSchemaPayload(origin, reviews, summary));
  });
  app.get(`${SITE_BASE_PATH}/product-feed.json`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { reviews, summary } = getSeoReviewsPayload();
    res.status(200).setHeader("Access-Control-Allow-Origin", "*").setHeader("Cache-Control", "public, max-age=120").type("application/json; charset=utf-8").json(
      buildDirectoryProductFeedJson({
        origin,
        approvedReviews: reviews,
        summary
      })
    );
  });
  app.get(`${SITE_BASE_PATH}/product-feed.xml`, (req, res) => {
    const origin = resolveRequestOrigin(req);
    const { reviews, summary } = getSeoReviewsPayload();
    res.status(200).setHeader("Access-Control-Allow-Origin", "*").setHeader("Cache-Control", "public, max-age=120").type("application/xml; charset=utf-8").send(
      buildDirectoryProductFeedXml({
        origin,
        approvedReviews: reviews,
        summary
      })
    );
  });
  const apiRouter = express.Router();
  apiRouter.use((_req, res, next) => {
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    next();
  });
  apiRouter.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      service: "royal-british-iptv",
      basePath: SITE_BASE_PREFIX,
      environment: isProduction ? "production" : "development",
      uptimeSeconds: Math.floor(process.uptime())
    });
  });
  apiRouter.get("/admin/status", (req, res) => {
    const status = getAdminAuthStatus();
    const token = extractBearerToken(req);
    const authenticated = verifyAdminToken(token) !== null;
    res.status(200).json({
      configured: status.configured,
      source: status.source,
      authenticated
    });
  });
  apiRouter.post("/admin/setup", (req, res) => {
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode : "";
    const result = claimInitialAdminPasscode(passcode);
    if (!result.ok || !result.token) {
      res.status(400).json({ error: result.error || "Unable to set up admin password." });
      return;
    }
    res.status(200).json({
      authenticated: true,
      token: result.token,
      dashboard: getBlogDashboard()
    });
  });
  apiRouter.post("/admin/login", (req, res) => {
    const clientIp = req.ip || "unknown";
    const rate = checkLoginRateLimit(clientIp);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Too many failed login attempts. Please try again in ${rate.retryAfterSec || 60} seconds.`
      });
      return;
    }
    const status = getAdminAuthStatus();
    if (!status.configured) {
      res.status(400).json({
        error: "Admin password has not been set yet. Complete the first-time setup form."
      });
      return;
    }
    const passcode = typeof req.body?.passcode === "string" ? req.body.passcode : "";
    if (!verifyAdminPasscode(passcode)) {
      recordFailedLogin(clientIp);
      res.status(401).json({ error: "Incorrect admin password." });
      return;
    }
    clearFailedLogins(clientIp);
    const token = issueAdminToken();
    res.status(200).json({
      authenticated: true,
      token,
      dashboard: getBlogDashboard()
    });
  });
  apiRouter.post("/admin/logout", (req, res) => {
    const token = extractBearerToken(req);
    revokeAdminToken(token);
    res.status(200).json({ authenticated: false });
  });
  apiRouter.get("/admin/dashboard", requireAdminAuth, (_req, res) => {
    res.status(200).json(getBlogDashboard());
  });
  apiRouter.get("/blogs", (_req, res) => {
    const dashboard = getBlogDashboard();
    res.status(200).json({ posts: dashboard.posts });
  });
  apiRouter.get("/blogs/:slug", (req, res) => {
    const post = getBlogBySlug(req.params.slug);
    if (!post) {
      res.status(404).json({ error: "Blog article not found" });
      return;
    }
    res.status(200).json({ post });
  });
  apiRouter.delete("/blogs/:id", requireAdminAuth, (req, res) => {
    const deleted = deleteBlogById(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Blog article not found" });
      return;
    }
    res.status(200).json({ deleted: true, dashboard: getBlogDashboard() });
  });
  apiRouter.post("/blogs/upload-keywords", requireAdminAuth, async (req, res) => {
    try {
      const filename = typeof req.body?.filename === "string" ? req.body.filename : "keywords.txt";
      const content = typeof req.body?.content === "string" ? req.body.content : "";
      const maxTopics = Number(req.body?.maxTopics) || 8;
      const autoPublishCount = Math.min(Math.max(0, Number(req.body?.autoPublishCount) || 0), 3);
      if (!content.trim()) {
        res.status(400).json({ error: "Please upload a keyword file or paste at least one keyword." });
        return;
      }
      const result = await analyzeUploadedKeywords(filename, content, maxTopics);
      let autoPublished = [];
      let autoPublishErrors = [];
      if (autoPublishCount > 0) {
        const batchRes = await runAutoPublishBatch(autoPublishCount, true);
        autoPublished = batchRes.published;
        autoPublishErrors = batchRes.errors;
      }
      res.status(200).json({
        ...result,
        autoPublished,
        autoPublishErrors,
        dashboard: getBlogDashboard()
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to analyze uploaded keywords";
      console.error("Upload keywords error:", err);
      res.status(500).json({ error: message });
    }
  });
  apiRouter.post("/blogs/publish-topic", requireAdminAuth, async (req, res) => {
    try {
      const body = req.body || {};
      const post = await generateAndPublishArticle({
        topicId: typeof body.topicId === "string" ? body.topicId : void 0,
        title: typeof body.title === "string" ? body.title : void 0,
        targetKeyword: typeof body.targetKeyword === "string" ? body.targetKeyword : void 0,
        secondaryKeywords: Array.isArray(body.secondaryKeywords) ? body.secondaryKeywords : void 0,
        category: typeof body.category === "string" ? body.category : void 0,
        angle: typeof body.angle === "string" ? body.angle : void 0,
        imageSearchQuery: typeof body.imageSearchQuery === "string" ? body.imageSearchQuery : void 0,
        sourceType: body.sourceType === "keyword-file" ? "keyword-file" : body.sourceType === "auto-pilot" ? "auto-pilot" : void 0
      });
      res.status(200).json({
        post,
        dashboard: getBlogDashboard()
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate and publish blog post";
      console.error("Publish topic error:", err);
      res.status(500).json({ error: message });
    }
  });
  apiRouter.post("/blogs/auto-publish", requireAdminAuth, async (req, res) => {
    try {
      const count = Math.min(Math.max(1, Number(req.body?.count) || 1), 3);
      const useKeywordQueue = req.body?.useKeywordQueue !== false;
      const result = await runAutoPublishBatch(count, useKeywordQueue);
      if (result.published.length === 0 && result.errors.length > 0) {
        res.status(500).json({
          error: result.errors[0],
          ...result,
          dashboard: getBlogDashboard()
        });
        return;
      }
      res.status(200).json({
        ...result,
        dashboard: getBlogDashboard()
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Auto-publish batch failed";
      console.error("Auto-publish error:", err);
      res.status(500).json({ error: message });
    }
  });
  apiRouter.post("/blogs/scheduler", requireAdminAuth, (req, res) => {
    const enabled = Boolean(req.body?.enabled);
    const intervalMinutes = Number(req.body?.intervalMinutes) || 60;
    const scheduler = updateAutoBlogScheduler(enabled, intervalMinutes);
    res.status(200).json({
      scheduler,
      dashboard: getBlogDashboard()
    });
  });
  apiRouter.delete("/blogs/queue/:topicId", requireAdminAuth, (req, res) => {
    const deleted = deleteQueuedTopic(req.params.topicId);
    res.status(200).json({
      deleted,
      dashboard: getBlogDashboard()
    });
  });
  apiRouter.get("/reviews", (_req, res) => {
    res.status(200).json(getPublicReviewsPayload());
  });
  apiRouter.get("/community-reviews", (_req, res) => {
    res.status(200).json(getSeoReviewsPayload());
  });
  apiRouter.post("/reviews", (req, res) => {
    const clientIp = req.ip || "unknown";
    const rate = checkReviewSubmitRateLimit(clientIp);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Too many review submissions from your network. Please wait ${rate.retryAfterSec || 60} seconds and try again.`
      });
      return;
    }
    recordReviewSubmissionAttempt(clientIp);
    const result = submitCustomerReview(req.body || {});
    if (!result.ok) {
      res.status(400).json({ error: result.error || "Unable to submit your review." });
      return;
    }
    res.status(201).json({
      review: result.review,
      message: "Thank you! Your review and TV setup photo have been submitted and are waiting for admin approval."
    });
  });
  apiRouter.get("/review-uploads/:filename", (req, res) => {
    const resolvedPath = resolveConfinedUploadPath(req.params.filename);
    if (!resolvedPath || !fs6.existsSync(resolvedPath)) {
      res.status(404).type("text/plain").send("Not Found");
      return;
    }
    res.setHeader("Content-Type", mimeTypeFromFilename(req.params.filename));
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.sendFile(resolvedPath);
  });
  apiRouter.get("/admin/reviews", requireAdminAuth, (_req, res) => {
    res.status(200).json(getAdminReviewsPayload());
  });
  apiRouter.patch("/admin/reviews/:id", requireAdminAuth, (req, res) => {
    const result = updateReviewById(req.params.id, req.body || {});
    if (!result.ok) {
      const code = result.notFound ? 404 : 400;
      res.status(code).json({ error: result.error || "Unable to update review." });
      return;
    }
    res.status(200).json({
      review: result.review,
      reviewsData: getAdminReviewsPayload()
    });
  });
  apiRouter.patch("/admin/reviews/:id/status", requireAdminAuth, (req, res) => {
    const nextStatus = req.body?.status;
    const result = updateReviewStatus(req.params.id, nextStatus);
    if (!result.ok) {
      const code = result.notFound ? 404 : 400;
      res.status(code).json({ error: result.error || "Unable to update review status." });
      return;
    }
    res.status(200).json({
      review: result.review,
      reviewsData: getAdminReviewsPayload()
    });
  });
  apiRouter.delete("/admin/reviews/:id", requireAdminAuth, (req, res) => {
    const deleted = deleteReviewById(req.params.id);
    if (!deleted.ok) {
      res.status(404).json({ error: "Review not found." });
      return;
    }
    res.status(200).json({
      deleted: true,
      reviewsData: getAdminReviewsPayload()
    });
  });
  const applyDiscussionCors = (req, res) => {
    const reqOrigin = (req.get("origin") || "").trim();
    if (!reqOrigin) return;
    const allowedOrigins = (process.env.DISCUSSION_ALLOWED_ORIGINS || "").split(/[\s,;]+/).map((s) => s.trim().replace(/\/+$/, "").toLowerCase()).filter(Boolean);
    const normalizedReqOrigin = reqOrigin.replace(/\/+$/, "").toLowerCase();
    if (allowedOrigins.includes(normalizedReqOrigin)) {
      res.setHeader("Access-Control-Allow-Origin", reqOrigin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
      res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, X-Discussion-Signature, X-Discussion-Timestamp, X-Discussion-Nonce"
      );
    }
  };
  apiRouter.options("/discussion/ingest", (req, res) => {
    applyDiscussionCors(req, res);
    res.status(204).end();
  });
  apiRouter.post("/discussion/ingest", (req, res) => {
    applyDiscussionCors(req, res);
    const bridgeSecret = (process.env.DISCUSSION_BRIDGE_SECRET || "").trim();
    if (bridgeSecret.length < 16) {
      res.status(503).json({
        error: "Discussion board bridge is not activated yet. Configure DISCUSSION_BRIDGE_SECRET (min 16 chars) in server environment secrets."
      });
      return;
    }
    const clientIp = req.ip || "unknown";
    const rate = checkReviewSubmitRateLimit(clientIp);
    if (!rate.allowed) {
      res.status(429).json({
        error: `Rate limit exceeded. Retry after ${rate.retryAfterSec || 60} seconds.`
      });
      return;
    }
    const rawBody = typeof req.rawBody === "string" ? req.rawBody : JSON.stringify(req.body || {});
    const sigCheck = verifyDiscussionWebhookSignature({
      rawBody,
      signatureHeader: req.get("x-discussion-signature"),
      timestampHeader: req.get("x-discussion-timestamp"),
      nonceHeader: req.get("x-discussion-nonce"),
      secret: bridgeSecret
    });
    if (!sigCheck.ok) {
      recordReviewSubmissionAttempt(clientIp);
      res.status(401).json({ error: sigCheck.error || "Unauthorized discussion webhook signature." });
      return;
    }
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      res.status(400).json({ error: "Payload must be a JSON object containing reviews and/or replies arrays." });
      return;
    }
    recordReviewSubmissionAttempt(clientIp);
    const result = ingestDiscussionBatch({
      reviews: Array.isArray(req.body.reviews) ? req.body.reviews : [],
      replies: Array.isArray(req.body.replies) ? req.body.replies : []
    });
    const totalAccepted = result.acceptedReviews.length + result.acceptedReplies.length;
    const statusCode = result.scanned > 0 && totalAccepted === 0 && result.duplicatesSkipped === 0 && result.blocked.length > 0 ? 422 : 200;
    res.status(statusCode).json({
      ok: statusCode === 200,
      scanned: result.scanned,
      acceptedReviewsCount: result.acceptedReviews.length,
      acceptedRepliesCount: result.acceptedReplies.length,
      duplicatesSkipped: result.duplicatesSkipped,
      blocked: result.blocked
    });
  });
  apiRouter.get("/admin/discussion/status", requireAdminAuth, (req, res) => {
    const origin = resolveRequestOrigin(req);
    res.status(200).json(getDiscussionBridgeStatus(origin));
  });
  apiRouter.post("/admin/discussion/sync", requireAdminAuth, async (req, res) => {
    const origin = resolveRequestOrigin(req);
    const syncOutcome = await syncFromExternalDiscussionBoard();
    res.status(syncOutcome.ok ? 200 : 400).json({
      ok: syncOutcome.ok,
      error: syncOutcome.error,
      result: syncOutcome.result,
      status: getDiscussionBridgeStatus(origin),
      reviewsData: getAdminReviewsPayload()
    });
  });
  apiRouter.patch(
    "/admin/reviews/:id/replies/:replyId/status",
    requireAdminAuth,
    (req, res) => {
      const result = updateReviewReplyStatus(req.params.id, req.params.replyId, req.body?.status);
      if (!result.ok) {
        res.status(result.notFound ? 404 : 400).json({ error: result.error });
        return;
      }
      res.status(200).json({
        reply: result.reply,
        reviewsData: getAdminReviewsPayload()
      });
    }
  );
  apiRouter.delete(
    "/admin/reviews/:id/replies/:replyId",
    requireAdminAuth,
    (req, res) => {
      const result = deleteReviewReplyById(req.params.id, req.params.replyId);
      if (!result.ok) {
        res.status(404).json({ error: "Reply not found." });
        return;
      }
      res.status(200).json({
        deleted: true,
        reviewsData: getAdminReviewsPayload()
      });
    }
  );
  apiRouter.all("*", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found" });
  });
  app.use([`${SITE_BASE_PATH}/api`, "/api"], apiRouter);
  const STATIC_EXT_PATTERN = /\.(js|mjs|ts|tsx|jsx|css|map|png|jpg|jpeg|webp|svg|ico|woff2?|ttf|json|xml|txt|webmanifest)$/i;
  const renderSsrPage = (req, res, templateHtml) => {
    const reqPath = req.path || SITE_BASE_PREFIX;
    const origin = resolveRequestOrigin(req);
    const { posts } = getBlogDashboard();
    const isCommunityArchive = stripBasePath(reqPath) === "/community-reviews";
    const { reviews, summary } = isCommunityArchive ? getSeoReviewsPayload() : getPublicReviewsPayload();
    const catalogContext = resolveServerCatalogContext(reqPath);
    const hasSearchQuery = Object.keys(req.query || {}).length > 0;
    const pageLang = extractLangFromPath(reqPath);
    const seo = resolveSeoMetadata({
      origin,
      pathname: reqPath,
      posts,
      reviews,
      reviewsSummary: summary,
      languageCode: pageLang,
      catalogContext,
      hasSearchQuery
    });
    res.setHeader("Content-Language", seo.htmlLang);
    if (seo.pageKey === "admin") {
      res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive");
    } else {
      res.setHeader(
        "Link",
        `<${seo.aiDiscovery.llmsTxt}>; rel="alternate"; type="text/markdown", <${seo.aiDiscovery.aiIndexJson}>; rel="alternate"; type="application/json"`
      );
      if (hasSearchQuery) {
        res.setHeader("X-Robots-Tag", "noindex, follow");
      }
    }
    const activePost = seo.pageKey === "blog-post" ? posts.find((p) => reqPath.endsWith(`/${p.slug}`) || reqPath.endsWith(`/${encodeURIComponent(p.slug)}`)) || null : null;
    const ssrBodyHtml = seo.pageKey === "admin" ? void 0 : buildSsrSemanticHtml({
      pathname: reqPath,
      title: seo.title,
      description: seo.description,
      posts,
      activePost,
      reviews,
      catalog: catalogContext
    });
    return injectSeoIntoHtml(templateHtml, seo, ssrBodyHtml);
  };
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.get([SITE_BASE_PATH, `${SITE_BASE_PATH}/*`], async (req, res, next) => {
      const reqPath = req.path || SITE_BASE_PREFIX;
      if (STATIC_EXT_PATTERN.test(reqPath) || reqPath.includes("/@") || reqPath.includes("/src/") || reqPath.includes("/node_modules/") || reqPath.startsWith(`${SITE_BASE_PATH}/assets/`) || reqPath.startsWith(`${SITE_BASE_PATH}/data/`)) {
        next();
        return;
      }
      const accept = String(req.headers.accept || "");
      if (accept && !accept.includes("text/html") && !accept.includes("*/*")) {
        next();
        return;
      }
      try {
        const rawTemplate = fs6.readFileSync(path6.resolve(__dirname, "index.html"), "utf-8");
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const hydrated = renderSsrPage(req, res, transformed);
        res.status(200).type("text/html; charset=utf-8").send(hydrated);
      } catch (err) {
        next(err);
      }
    });
    app.use(vite.middlewares);
  } else {
    const entryDir = process.argv[1] ? path6.dirname(path6.resolve(process.argv[1])) : null;
    const candidateDistDirs = Array.from(
      /* @__PURE__ */ new Set([
        path6.resolve(__dirname, "dist"),
        ...entryDir ? [path6.resolve(entryDir, "dist")] : [],
        path6.resolve(process.cwd(), "dist"),
        path6.resolve(__dirname, "frontend-dist"),
        ...entryDir ? [path6.resolve(entryDir, "frontend-dist")] : [],
        path6.resolve(process.cwd(), "frontend-dist")
      ])
    );
    const resolvedFrontend = resolveHealthyFrontendDir(candidateDistDirs);
    const distDir = resolvedFrontend.dir || candidateDistDirs[0];
    const indexHtmlPath = path6.join(distDir, "index.html");
    if (resolvedFrontend.healthy) {
      console.log(`Serving verified compiled frontend from ${distDir}`);
    } else if (fs6.existsSync(indexHtmlPath)) {
      console.error(
        `Compiled frontend at ${distDir} is missing referenced assets (${resolvedFrontend.missingAssets.join(", ")}). Run "npm run build".`
      );
    } else {
      console.error(
        `Compiled frontend (dist/index.html) not found. Checked: ${candidateDistDirs.join(", ")}. Run "npm run build".`
      );
    }
    app.use(`${SITE_BASE_PATH}/assets`, (req, res, next) => {
      const hasVersionParam = typeof req.query.v === "string" && /^[a-f0-9]{6,16}$/i.test(req.query.v);
      const isHashedChunk = /-[A-Za-z0-9_-]{8}\.(js|css)$/i.test(req.path);
      if (hasVersionParam || isHashedChunk) {
        res.setHeader("Cache-Control", "public, max-age=2592000, immutable");
      } else {
        res.setHeader("Cache-Control", "public, max-age=3600, must-revalidate");
      }
      next();
    });
    app.use(
      `${SITE_BASE_PATH}/assets`,
      express.static(path6.join(distDir, "assets"), {
        etag: true,
        lastModified: true,
        setHeaders: () => {
        }
      })
    );
    app.use(
      SITE_BASE_PATH,
      express.static(distDir, {
        index: false,
        maxAge: "1h"
      })
    );
    let cachedIndexTemplate = null;
    const readIndexTemplate = () => {
      if (!fs6.existsSync(indexHtmlPath)) return null;
      const stat = fs6.statSync(indexHtmlPath);
      if (!cachedIndexTemplate || cachedIndexTemplate.mtimeMs !== stat.mtimeMs) {
        cachedIndexTemplate = {
          mtimeMs: stat.mtimeMs,
          html: fs6.readFileSync(indexHtmlPath, "utf-8")
        };
      }
      return cachedIndexTemplate.html;
    };
    app.get([SITE_BASE_PATH, `${SITE_BASE_PATH}/*`], (req, res) => {
      const reqPath = req.path || SITE_BASE_PREFIX;
      if (STATIC_EXT_PATTERN.test(reqPath)) {
        res.status(404).type("text/plain").send("Not Found");
        return;
      }
      const templateHtml = readIndexTemplate();
      if (!templateHtml) {
        res.status(500).type("text/plain").send("Compiled frontend (dist/index.html) not found. Run npm run build.");
        return;
      }
      const hydratedHtml = renderSsrPage(req, res, templateHtml);
      res.status(200).type("text/html; charset=utf-8").send(hydratedHtml);
    });
    app.get("*", (req, res) => {
      const reqPath = req.path || "/";
      if (STATIC_EXT_PATTERN.test(reqPath)) {
        res.status(404).type("text/plain").send("Not Found");
        return;
      }
      const qIndex = req.originalUrl.indexOf("?");
      const rawSearch = qIndex >= 0 ? req.originalUrl.slice(qIndex) : "";
      res.setHeader("X-Robots-Tag", "noindex, noarchive, follow");
      res.redirect(301, `${SITE_BASE_PREFIX}${rawSearch}`);
    });
  }
  const httpServer = http.createServer(app);
  httpServer.listen(PORT, "0.0.0.0", () => {
    syncSchedulerTimer();
    syncDiscussionBridgeTimer();
    console.log(
      `Royal British IPTV server listening on http://0.0.0.0:${PORT} (${isProduction ? "production" : "development"})`
    );
  });
}
startServer().catch((error) => {
  console.error("Server initialization failed:", error);
  process.exit(1);
});
