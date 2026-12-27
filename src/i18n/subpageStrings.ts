import { LanguageCode } from './translations';

export interface SubpageStrings {
  guide: {
    s1Title: string;
    s1Body: string;
    s1Card1Badge: string;
    s1Card1Body: string;
    s1Card2Badge: string;
    s1Card2Body: string;
    s2Title: string;
    s2Body: string;
    s2Tip1Title: string;
    s2Tip1Body: string;
    s2Tip2Title: string;
    s2Tip2Body: string;
    s2Tip3Title: string;
    s2Tip3Body: string;
    s3Title: string;
    s3Body: string;
    s3Notice: string;
    s4Title: string;
    s4Body: string;
    s4Step1: string;
    s4Step2: string;
    s4Step3: string;
  };
  freeTrial: {
    proofNoCard: string;
    proofHoursValue: string;
    proofHoursLabel: string;
    proofLiveChannels: string;
    proofMoviesSeries: string;
    formFootnote: string;
    readyTitle: string;
    readySubPrefix: string;
    readySubUsing: string;
    refLabel: string;
    sendWaDispatch: string;
    liveChatBtn: string;
    changeSelection: string;
    unlockedTitle: string;
    unlockedSub: string;
    sportsMeta: string;
    sportsTitle: string;
    sportsBullets: [string, string, string, string];
    vodKicker: string;
    vodTitleSuffix: string;
    vodBody: string;
    vodBullets: [string, string, string];
    howToTitle: string;
    howToSub: string;
    steps: [
      { title: string; desc: string },
      { title: string; desc: string },
      { title: string; desc: string },
    ];
    compatTitle: string;
    compatSub: string;
    viewDevicesLink: string;
    tablePlatform: string;
    tableApps: string;
    tableLogin: string;
    tableSetup: string;
    ispTitle: string;
    ispSpeedNote: string;
    ispEncrypted: string;
    faqTitle: string;
    faqSub: string;
    upgradeKicker: string;
    upgradeTitle: string;
    upgradeSub: string;
    upgradeClaimBtn: string;
    upgradePlansBtn: string;
  };
  blogExtra: {
    moreArchive: string;
    guideSingular: string;
    guidePlural: string;
    readShort: string;
    byPrefix: string;
    photoSource: string;
    articleQa: string;
    editorialBriefing: string;
    watchLiveKicker: string;
    testChannelsTitle: string;
    claimTrialBtn: string;
    chatWhatsappBtn: string;
    relatedDispatches: string;
  };
}

export const SUBPAGE_STRINGS: Record<LanguageCode, SubpageStrings> = {
  en: {
    guide: {
      s1Title: '1. Xtream Codes API vs. M3U Playlist URL: Which Should You Use?',
      s1Body:
        'When you subscribe to Royal British IPTV UK, you receive two login formats: an M3U Playlist URL and Xtream Codes API Credentials (Server URL, Username, and Password).',
      s1Card1Badge: 'Xtream Codes API (Recommended)',
      s1Card1Body:
        'Best for modern apps like IPTV Smarters, TiviMate, and XCIPTV. Automatically separates live sports, movies, and series into dedicated libraries with complete EPG TV guides and fast metadata loading.',
      s1Card2Badge: 'M3U Playlist URL',
      s1Card2Body:
        'Ideal for VLC Media Player, Perfect Player, or simple media centres. A single web address that automatically loads all channel streams in raw playlist format.',
      s2Title: '2. How to Eliminate Buffering & Optimise Your Home Network',
      s2Body:
        'While Royal British IPTV UK uses dedicated 10Gbps UK streaming nodes with anti-freeze balancing, home network optimisation ensures flawless 60fps frame rates:',
      s2Tip1Title: 'Use 5GHz Wi-Fi or Ethernet:',
      s2Tip1Body:
        'Connect your Firestick or Smart TV to the 5GHz Wi-Fi band or an Ethernet LAN adapter rather than crowded 2.4GHz Wi-Fi.',
      s2Tip2Title: 'Restart Your Router Weekly:',
      s2Tip2Body:
        'Clears memory caches and renews ISP connection leases for lower ping times during live sports.',
      s2Tip3Title: 'Adjust Stream Buffer in App Settings:',
      s2Tip3Body:
        'In TiviMate or IPTV Smarters, change Buffer Size from None to Normal or Large (3–5 seconds).',
      s3Title: '3. Do You Need a VPN for UK IPTV Streaming?',
      s3Body:
        'Our servers work seamlessly without a VPN on all major UK broadband providers (BT, Virgin Media, Sky, TalkTalk, EE). However, during high-profile Premier League weekends, certain UK ISPs deploy automated traffic throttling on video streaming ports.',
      s3Notice:
        'If you experience sudden slowdowns between 3:00 PM and 5:00 PM on Saturdays, enabling a VPN (UK, Swiss, or Dutch server) completely prevents ISP throttling.',
      s4Title: '4. How to Refresh and Configure Your EPG TV Guide',
      s4Body:
        'An Electronic Programme Guide (EPG) shows what match or film is playing right now and what is coming up next across all channels.',
      s4Step1: 'In your IPTV player, open Settings > EPG Sources.',
      s4Step2: 'Verify your EPG URL is active (our server sends this automatically).',
      s4Step3: 'Select Update EPG or Sync Channels to download the latest 7-day British TV listings.',
    },
    freeTrial: {
      proofNoCard: 'No card or signup fee',
      proofHoursValue: '6 Hours',
      proofHoursLabel: 'Full 4K server access',
      proofLiveChannels: 'Live channels',
      proofMoviesSeries: 'Movies & series on-demand',
      formFootnote: 'Zero auto-billing · Expires automatically after 6 hours · 24/7 UK support',
      readyTitle: 'Your UK Trial Pass Is Ready',
      readySubPrefix: 'Configured for',
      readySubUsing: 'using',
      refLabel: 'Trial Reference',
      sendWaDispatch: 'Send Code on WhatsApp for 2-Min Dispatch',
      liveChatBtn: 'Or Activate Instantly via 24/7 Live Chat',
      changeSelection: 'Change device or app selection',
      unlockedTitle: 'Everything Unlocked During Your 6-Hour Free UK Trial',
      unlockedSub:
        'We never restrict free test accounts to low-bitrate demo channels. You test the exact production 4K UK servers used by paid members.',
      sportsMeta: 'Dedicated Sports Channels · 50fps & 60fps',
      sportsTitle: 'Premier League, Sky Sports, TNT Sports & Live PPV Events',
      sportsBullets: [
        'Every Premier League fixture including Saturday 3:00 PM UK kick-offs',
        'Sky Sports Main Event UHD, F1, Cricket, Golf & Tennis channels',
        'TNT Sports Ultimate, UEFA Champions League & Europa League',
        'Boxing PPV fight nights, UFC numbered cards, Six Nations & Rugby',
      ],
      vodKicker: 'Complete Live & On-Demand Directory',
      vodTitleSuffix: 'Movies & Series',
      vodBody:
        'Test live BBC, ITV, Channel 4, Sky Atlantic, cinema networks, kids channels, and global broadcasts alongside our full on-demand library.',
      vodBullets: [
        'Full 7-day Electronic Programme Guide (EPG) & UK catch-up',
        'Sub-second channel switching with Xtream Codes API login',
        'Dedicated UK & European anti-freeze CDN routing',
      ],
      howToTitle: 'How to Start Your Free IPTV Trial UK in Under 3 Minutes',
      howToSub:
        'No technical background needed. Our UK support engineers guide you step-by-step if you need help installing TiviMate or IPTV Smarters.',
      steps: [
        {
          title: '01. Request Your Free 6-Hour UK Trial Pass',
          desc: 'Pick your device above and tap WhatsApp or Live Chat. Tell us which player app you have installed—no card or billing details required.',
        },
        {
          title: '02. Receive Instant Xtream Codes & M3U Credentials',
          desc: 'Within 2–3 minutes, our dispatch desk sends your Server URL, Username, Password, and M3U + EPG link tailored for your screen.',
        },
        {
          title: '03. Watch Live 4K UK Sports & Movies Free for 6 Hours',
          desc: 'Sign in once, test channel switching speed, EPG accuracy, and 4K sports stability on your own broadband before choosing any paid plan.',
        },
      ],
      compatTitle: 'Compatible Devices & UK Broadband Providers',
      compatSub:
        'Test Royal British IPTV UK on the exact screen you watch matchdays on. Works smoothly across all major UK fibre and 5G connections.',
      viewDevicesLink: 'View Full Device Installation Guides',
      tablePlatform: 'Device Platform',
      tableApps: 'Recommended Apps',
      tableLogin: 'Login Format',
      tableSetup: 'Est. Setup',
      ispTitle: 'Tested on Every Major UK Broadband Provider',
      ispSpeedNote:
        'Recommended download speed: 15 Mbps for Full HD 1080p 60fps and 25 Mbps+ for 4K Ultra HD sports.',
      ispEncrypted: 'Encrypted Anti-Freeze UK & EU Routing',
      faqTitle: 'Free IPTV Trial UK — Frequently Asked Questions',
      faqSub:
        'Clear answers about our 6-hour UK test line, live match availability, and zero-obligation trial terms.',
      upgradeKicker: 'Loved Your 6-Hour Free Trial?',
      upgradeTitle: 'Upgrade Anytime — Royal Plans Starting From £40.00',
      upgradeSub:
        'Choose 6 Months (£40.00), 12 Months Best Value (£60.00), or 24 Months (£100.00) with 20% off extra devices (up to 4) and 24/7 WhatsApp ordering.',
      upgradeClaimBtn: 'Claim Free 6h Trial Now',
      upgradePlansBtn: 'Compare Paid Plans',
    },
    blogExtra: {
      moreArchive: 'More Editorial Archive',
      guideSingular: 'additional guide',
      guidePlural: 'additional guides',
      readShort: 'Read',
      byPrefix: 'By',
      photoSource: 'Photo Source',
      articleQa: 'Article Q&A',
      editorialBriefing: 'Editorial Briefing',
      watchLiveKicker: 'Watch Live in 4K 60fps',
      testChannelsTitle: 'Test All Channels Free for 6 Hours',
      claimTrialBtn: 'Claim Free 6h Trial',
      chatWhatsappBtn: 'Chat on WhatsApp',
      relatedDispatches: 'Related Dispatches',
    },
  },
  fr: {
    guide: {
      s1Title: '1. API Xtream Codes vs URL M3U : lequel choisir ?',
      s1Body:
        'Avec Royal British IPTV UK, vous recevez deux formats de connexion : une URL M3U et les identifiants API Xtream Codes (URL serveur, utilisateur et mot de passe).',
      s1Card1Badge: 'API Xtream Codes (Recommandé)',
      s1Card1Body:
        'Idéal pour IPTV Smarters, TiviMate et XCIPTV. Sépare automatiquement les sports en direct, films et séries avec guide TV EPG complet et chargement rapide.',
      s1Card2Badge: 'URL Playlist M3U',
      s1Card2Body:
        'Parfait pour VLC Media Player, Perfect Player ou les lecteurs simples. Une seule adresse web charge directement toutes les chaînes.',
      s2Title: '2. Éliminer les coupures et optimiser votre réseau',
      s2Body:
        'Nos serveurs britanniques 10Gbps utilisent un équilibrage anti-gel, mais quelques réglages maison garantissent un flux 60fps parfait :',
      s2Tip1Title: 'Utilisez le Wi-Fi 5GHz ou Ethernet :',
      s2Tip1Body:
        'Connectez votre Firestick ou Smart TV au Wi-Fi 5GHz ou par câble Ethernet plutôt qu’au Wi-Fi 2.4GHz saturé.',
      s2Tip2Title: 'Redémarrez votre routeur chaque semaine :',
      s2Tip2Body:
        'Vide le cache réseau et réduit la latence pendant les grands matchs en direct.',
      s2Tip3Title: 'Réglez le tampon dans l’application :',
      s2Tip3Body:
        'Dans TiviMate ou IPTV Smarters, réglez la taille du tampon sur Normal ou Grand (3 à 5 secondes).',
      s3Title: '3. Faut-il un VPN pour le streaming IPTV au Royaume-Uni ?',
      s3Body:
        'Nos serveurs fonctionnent sans VPN chez tous les grands fournisseurs (BT, Virgin Media, Sky, TalkTalk, EE). Toutefois, lors des matchs majeurs, certains FAI limitent le trafic vidéo.',
      s3Notice:
        'En cas de ralentissement le samedi entre 15h et 17h, activer un VPN (serveur Royaume-Uni, Suisse ou Pays-Bas) supprime immédiatement le bridage FAI.',
      s4Title: '4. Actualiser et configurer votre guide TV EPG',
      s4Body:
        'Le guide électronique des programmes (EPG) affiche l’émission ou le match en cours et les programmes suivants sur toutes les chaînes.',
      s4Step1: 'Dans votre lecteur IPTV, ouvrez Paramètres > Sources EPG.',
      s4Step2: 'Vérifiez que votre URL EPG est active (envoyée automatiquement par notre serveur).',
      s4Step3: 'Cliquez sur Mettre à jour EPG pour télécharger les grilles TV sur 7 jours.',
    },
    freeTrial: {
      proofNoCard: 'Sans carte bancaire',
      proofHoursValue: '6 Heures',
      proofHoursLabel: 'Accès complet serveur 4K',
      proofLiveChannels: 'Chaînes en direct',
      proofMoviesSeries: 'Films et séries VOD',
      formFootnote: 'Zéro prélèvement · Expire automatiquement après 6 heures · Support 24/7',
      readyTitle: 'Votre Pass Essai Gratuit est Prêt',
      readySubPrefix: 'Configuré pour',
      readySubUsing: 'avec',
      refLabel: 'Référence d’essai',
      sendWaDispatch: 'Envoyer le code sur WhatsApp (2 min)',
      liveChatBtn: 'Ou activer via le Chat en Direct 24/7',
      changeSelection: 'Modifier l’appareil ou l’application',
      unlockedTitle: 'Tout est Débloqué Pendant Votre Essai Gratuit de 6 Heures',
      unlockedSub:
        'Nous ne limitons jamais les comptes d’essai. Vous testez exactement les mêmes serveurs 4K UK que nos membres abonnés.',
      sportsMeta: 'Chaînes Sport Dédiées · 50fps & 60fps',
      sportsTitle: 'Premier League, Sky Sports, TNT Sports et PPV en Direct',
      sportsBullets: [
        'Tous les matchs de Premier League y compris les coups d’envoi du samedi 15h',
        'Sky Sports Main Event UHD, F1, Cricket, Golf et Tennis',
        'TNT Sports Ultimate, Ligue des Champions et Ligue Europa',
        'Soirées Boxe PPV, cartes UFC, Tournoi des Six Nations et Rugby',
      ],
      vodKicker: 'Catalogue Direct & À la Demande Complet',
      vodTitleSuffix: 'Films & Séries',
      vodBody:
        'Testez BBC, ITV, Channel 4, Sky Atlantic, les chaînes cinéma, jeunesse et 232 pays avec notre catalogue à la demande.',
      vodBullets: [
        'Guide TV EPG complet sur 7 jours et replay britannique',
        'Zapping ultra-rapide via connexion API Xtream Codes',
        'Routage CDN anti-gel dédié Royaume-Uni et Europe',
      ],
      howToTitle: 'Comment Démarrer Votre Essai IPTV Gratuit en Moins de 3 Minutes',
      howToSub:
        'Aucune compétence technique requise. Notre équipe vous guide pas à pas pour installer TiviMate ou IPTV Smarters.',
      steps: [
        {
          title: '01. Demandez Votre Pass Essai 6 Heures',
          desc: 'Choisissez votre appareil ci-dessus et contactez-nous sur WhatsApp ou Live Chat sans aucune carte bancaire.',
        },
        {
          title: '02. Recevez Vos Identifiants Xtream Codes & M3U',
          desc: 'En 2 à 3 minutes, notre équipe vous envoie votre URL serveur, identifiant, mot de passe et lien EPG.',
        },
        {
          title: '03. Regardez en 4K Gratuitement Pendant 6 Heures',
          desc: 'Connectez-vous une fois et testez la fluidité 4K, le guide EPG et la rapidité des chaînes sur votre connexion.',
        },
      ],
      compatTitle: 'Appareils Compatibles et Fournisseurs Internet',
      compatSub:
        'Testez Royal British IPTV UK sur l’écran de votre salon. Compatible fibre optique et 5G.',
      viewDevicesLink: 'Voir tous les guides d’installation',
      tablePlatform: 'Appareil / Plateforme',
      tableApps: 'Applications Recommandées',
      tableLogin: 'Format de Connexion',
      tableSetup: 'Installation',
      ispTitle: 'Testé sur Tous les Grands Opérateurs Internet',
      ispSpeedNote:
        'Débit recommandé : 15 Mbps pour Full HD 1080p 60fps et 25 Mbps+ pour les sports en 4K Ultra HD.',
      ispEncrypted: 'Routage Anti-Gel Chiffré UK & UE',
      faqTitle: 'Essai IPTV Gratuit — Questions Fréquentes',
      faqSub:
        'Réponses claires sur notre ligne de test de 6 heures, les matchs en direct et l’absence d’engagement.',
      upgradeKicker: 'Satisfait de Votre Essai de 6 Heures ?',
      upgradeTitle: 'Passez à l’Abonnement Royal Dès £40.00',
      upgradeSub:
        'Choisissez 6 Mois (£40.00), 12 Mois (£60.00) ou 24 Mois (£100.00) avec -20% sur chaque écran supplémentaire (max 4) via WhatsApp.',
      upgradeClaimBtn: 'Réclamer l’Essai 6h',
      upgradePlansBtn: 'Comparer les Forfaits',
    },
    blogExtra: {
      moreArchive: 'Archives Éditoriales',
      guideSingular: 'guide supplémentaire',
      guidePlural: 'guides supplémentaires',
      readShort: 'Lire',
      byPrefix: 'Par',
      photoSource: 'Source Photo',
      articleQa: 'Questions & Réponses',
      editorialBriefing: 'Résumé Éditorial',
      watchLiveKicker: 'Regarder en Direct 4K 60fps',
      testChannelsTitle: 'Testez Toutes les Chaînes Gratuitement 6h',
      claimTrialBtn: 'Essai Gratuit 6h',
      chatWhatsappBtn: 'Discuter sur WhatsApp',
      relatedDispatches: 'Articles Similaires',
    },
  },
  es: {
    guide: {
      s1Title: '1. API Xtream Codes vs URL M3U: ¿Cuál Conviene Usar?',
      s1Body:
        'Con Royal British IPTV UK recibes dos formatos de acceso: una URL M3U y credenciales API Xtream Codes (URL de servidor, usuario y contraseña).',
      s1Card1Badge: 'API Xtream Codes (Recomendado)',
      s1Card1Body:
        'Ideal para IPTV Smarters, TiviMate y XCIPTV. Organiza deportes en vivo, películas y series con guía EPG completa y carga rápida.',
      s1Card2Badge: 'URL Playlist M3U',
      s1Card2Body:
        'Perfecto para VLC Media Player, Perfect Player o reproductores ligeros con un único enlace.',
      s2Title: '2. Cómo Eliminar Cortes y Optimizar tu Red Doméstica',
      s2Body:
        'Nuestros nodos británicos de 10Gbps usan balanceo anti-cortes, pero estos ajustes locales aseguran 60fps constantes:',
      s2Tip1Title: 'Usa Wi-Fi 5GHz o Cable Ethernet:',
      s2Tip1Body:
        'Conecta tu Firestick o Smart TV a la banda 5GHz o cable LAN en lugar de Wi-Fi 2.4GHz congestionado.',
      s2Tip2Title: 'Reinicia el Router Semanalmente:',
      s2Tip2Body:
        'Limpia la memoria caché y mejora la latencia durante partidos en directo.',
      s2Tip3Title: 'Ajusta el Búfer en la App:',
      s2Tip3Body:
        'En TiviMate o IPTV Smarters, configura el tamaño del búfer en Normal o Grande (3–5 segundos).',
      s3Title: '3. ¿Necesitas una VPN para Ver IPTV en el Reino Unido?',
      s3Body:
        'Nuestros servidores funcionan sin VPN en todos los operadores principales (BT, Virgin Media, Sky, TalkTalk, EE). Durante grandes partidos algunos ISP aplican límites de tráfico.',
      s3Notice:
        'Si notas lentitud los sábados entre las 15:00 y las 17:00, activar una VPN (servidor UK, Suiza o Países Bajos) evita el bloqueo del operador.',
      s4Title: '4. Cómo Actualizar y Configurar tu Guía TV EPG',
      s4Body:
        'La guía electrónica EPG muestra qué partido o película se emite ahora y qué viene después en cada canal.',
      s4Step1: 'En tu reproductor IPTV abre Ajustes > Fuentes EPG.',
      s4Step2: 'Comprueba que la URL EPG esté activa (se envía automáticamente).',
      s4Step3: 'Pulsa Actualizar EPG para descargar la programación de 7 días.',
    },
    freeTrial: {
      proofNoCard: 'Sin tarjeta ni registro',
      proofHoursValue: '6 Horas',
      proofHoursLabel: 'Acceso total servidor 4K',
      proofLiveChannels: 'Canales en vivo',
      proofMoviesSeries: 'Películas y series VOD',
      formFootnote: 'Sin cobros automáticos · Expira a las 6 horas · Soporte 24/7',
      readyTitle: 'Tu Pase de Prueba Gratuito Está Listo',
      readySubPrefix: 'Configurado para',
      readySubUsing: 'usando',
      refLabel: 'Referencia de Prueba',
      sendWaDispatch: 'Enviar Código por WhatsApp (2 min)',
      liveChatBtn: 'O Activar al Instante por Chat 24/7',
      changeSelection: 'Cambiar dispositivo o aplicación',
      unlockedTitle: 'Todo Desbloqueado en Tu Prueba Gratuita de 6 Horas',
      unlockedSub:
        'Nunca limitamos las cuentas de prueba. Pruebas los mismos servidores 4K UK de producción que usan los clientes de pago.',
      sportsMeta: 'Canales Deportivos Dedicados · 50fps y 60fps',
      sportsTitle: 'Premier League, Sky Sports, TNT Sports y Eventos PPV en Vivo',
      sportsBullets: [
        'Todos los partidos de la Premier League incluidos los sábados a las 15:00',
        'Sky Sports Main Event UHD, F1, Críquet, Golf y Tenis',
        'TNT Sports Ultimate, UEFA Champions League y Europa League',
        'Veladas de Boxeo PPV, UFC, Seis Naciones y Rugby',
      ],
      vodKicker: 'Catálogo Completo en Vivo y Bajo Demanda',
      vodTitleSuffix: 'Películas y Series',
      vodBody:
        'Prueba BBC, ITV, Channel 4, Sky Atlantic, canales de cine, infantiles y 232 países junto con el catálogo bajo demanda.',
      vodBullets: [
        'Guía EPG completa de 7 días y TV a la carta',
        'Cambio de canal instantáneo con API Xtream Codes',
        'Enrutamiento CDN anti-cortes en Reino Unido y Europa',
      ],
      howToTitle: 'Cómo Iniciar Tu Prueba Gratuita en Menos de 3 Minutos',
      howToSub:
        'Sin conocimientos técnicos. Nuestro equipo te guía paso a paso para instalar TiviMate o IPTV Smarters.',
      steps: [
        {
          title: '01. Solicita Tu Prueba Gratuita de 6 Horas',
          desc: 'Elige tu dispositivo arriba y escríbenos por WhatsApp o Chat en Vivo sin introducir tarjeta.',
        },
        {
          title: '02. Recibe Credenciales Xtream Codes y M3U al Instante',
          desc: 'En 2–3 minutos enviamos tu URL de servidor, usuario, contraseña y enlace EPG.',
        },
        {
          title: '03. Disfruta Deportes y Cine 4K Gratis Durante 6 Horas',
          desc: 'Inicia sesión y comprueba la fluidez 4K y la estabilidad en tu propia conexión antes de suscribirte.',
        },
      ],
      compatTitle: 'Dispositivos Compatibles y Operadores de Fibra',
      compatSub:
        'Prueba Royal British IPTV UK en tu televisor principal con fibra óptica o 5G.',
      viewDevicesLink: 'Ver guías completas de instalación',
      tablePlatform: 'Dispositivo / Plataforma',
      tableApps: 'Apps Recomendadas',
      tableLogin: 'Formato de Acceso',
      tableSetup: 'Configuración',
      ispTitle: 'Probado en Todos los Principales Operadores',
      ispSpeedNote:
        'Velocidad recomendada: 15 Mbps para Full HD 1080p 60fps y 25 Mbps+ para deportes en 4K Ultra HD.',
      ispEncrypted: 'Enrutamiento Cifrado Anti-Cortes UK y UE',
      faqTitle: 'Prueba Gratuita IPTV — Preguntas Frecuentes',
      faqSub:
        'Respuestas claras sobre nuestra línea de prueba de 6 horas y condiciones sin compromiso.',
      upgradeKicker: '¿Te Gustó Tu Prueba de 6 Horas?',
      upgradeTitle: 'Actualiza Cuando Quieras — Planes Desde £40.00',
      upgradeSub:
        'Elige 6 Meses (£40.00), 12 Meses (£60.00) o 24 Meses (£100.00) con 20% de descuento en dispositivos extra (máx. 4) por WhatsApp.',
      upgradeClaimBtn: 'Pedir Prueba 6h Ahora',
      upgradePlansBtn: 'Comparar Planes',
    },
    blogExtra: {
      moreArchive: 'Más Archivo Editorial',
      guideSingular: 'guía adicional',
      guidePlural: 'guías adicionales',
      readShort: 'Leer',
      byPrefix: 'Por',
      photoSource: 'Fuente de Foto',
      articleQa: 'Preguntas del Artículo',
      editorialBriefing: 'Resumen Editorial',
      watchLiveKicker: 'Ver en Vivo en 4K 60fps',
      testChannelsTitle: 'Prueba Todos los Canales Gratis 6h',
      claimTrialBtn: 'Pedir Prueba 6h',
      chatWhatsappBtn: 'Chatear en WhatsApp',
      relatedDispatches: 'Artículos Relacionados',
    },
  },
  de: {
    guide: {
      s1Title: '1. Xtream Codes API vs. M3U Playlist-URL: Was ist besser?',
      s1Body:
        'Bei Royal British IPTV UK erhalten Sie zwei Zugangsformate: eine M3U-Playlist-URL und Xtream Codes API-Zugangsdaten (Server-URL, Benutzername, Passwort).',
      s1Card1Badge: 'Xtream Codes API (Empfohlen)',
      s1Card1Body:
        'Optimal für IPTV Smarters, TiviMate und XCIPTV. Trennt Live-Sport, Filme und Serien automatisch mit komplettem EPG-Programmführer.',
      s1Card2Badge: 'M3U Playlist-URL',
      s1Card2Body:
        'Ideal für VLC Media Player, Perfect Player oder einfache Mediaplayer über eine einzige URL.',
      s2Title: '2. Buffering vermeiden & Heimnetzwerk optimieren',
      s2Body:
        'Unsere 10Gbps-UK-Server bieten Anti-Freeze-Balancing, doch diese lokalen Tipps sichern stabile 60fps:',
      s2Tip1Title: '5GHz WLAN oder Ethernet nutzen:',
      s2Tip1Body:
        'Verbinden Sie Firestick oder Smart TV mit 5GHz WLAN oder LAN-Kabel statt überlastetem 2.4GHz WLAN.',
      s2Tip2Title: 'Router wöchentlich neu starten:',
      s2Tip2Body:
        'Leert den Cache und reduziert den Ping bei Live-Sportübertragungen.',
      s2Tip3Title: 'Stream-Puffer in der App anpassen:',
      s2Tip3Body:
        'Stellen Sie die Puffergröße in TiviMate oder IPTV Smarters auf Normal oder Groß (3–5 Sekunden).',
      s3Title: '3. Brauchen Sie ein VPN für UK IPTV Streaming?',
      s3Body:
        'Unsere Server laufen ohne VPN bei allen großen Anbietern (BT, Virgin Media, Sky, TalkTalk, EE). Bei Top-Spielen drosseln manche ISP jedoch Video-Traffic.',
      s3Notice:
        'Bei plötzlichen Verlangsamungen samstags zwischen 15:00 und 17:00 Uhr verhindert ein VPN (UK, Schweiz oder Niederlande) zuverlässig jede ISP-Drosselung.',
      s4Title: '4. EPG TV-Guide aktualisieren & einrichten',
      s4Body:
        'Der elektronische Programmführer (EPG) zeigt laufende und kommende Sendungen auf allen Kanälen an.',
      s4Step1: 'Öffnen Sie in Ihrer IPTV-App Einstellungen > EPG-Quellen.',
      s4Step2: 'Prüfen Sie, ob Ihre EPG-URL aktiv ist (wird automatisch bereitgestellt).',
      s4Step3: 'Tippen Sie auf EPG aktualisieren, um den 7-Tage-TV-Guide zu laden.',
    },
    freeTrial: {
      proofNoCard: 'Keine Kreditkarte nötig',
      proofHoursValue: '6 Stunden',
      proofHoursLabel: 'Voller 4K-Serverzugang',
      proofLiveChannels: 'Live-Kanäle',
      proofMoviesSeries: 'Filme & Serien auf Abruf',
      formFootnote: 'Keine automatische Verlängerung · Endet nach 6 Stunden · 24/7 Support',
      readyTitle: 'Ihr Kostenloser UK-Testpass ist Bereit',
      readySubPrefix: 'Konfiguriert für',
      readySubUsing: 'mit',
      refLabel: 'Test-Referenz',
      sendWaDispatch: 'Code per WhatsApp senden (2 Min.)',
      liveChatBtn: 'Oder sofort im 24/7 Live-Chat aktivieren',
      changeSelection: 'Gerät oder App ändern',
      unlockedTitle: 'Alles Freigeschaltet im 6-Stunden-Gratis-Test',
      unlockedSub:
        'Keine eingeschränkten Demo-Streams. Sie testen exakt die produktiven 4K-UK-Server unserer Abonnenten.',
      sportsMeta: 'Dedizierte Sportkanäle · 50fps & 60fps',
      sportsTitle: 'Premier League, Sky Sports, TNT Sports & Live-PPV-Events',
      sportsBullets: [
        'Alle Premier-League-Spiele inklusive Samstag 15:00 UK-Anstoß',
        'Sky Sports Main Event UHD, F1, Cricket, Golf & Tennis',
        'TNT Sports Ultimate, UEFA Champions League & Europa League',
        'Boxen PPV, UFC-Events, Six Nations & Rugby',
      ],
      vodKicker: 'Komplettes Live- & VOD-Verzeichnis',
      vodTitleSuffix: 'Filme & Serien',
      vodBody:
        'Testen Sie BBC, ITV, Channel 4, Sky Atlantic, Kino- und Kinderkanäle sowie 232 Länder plus die gesamte Mediathek.',
      vodBullets: [
        'Kompletter 7-Tage-EPG & UK Catch-Up',
        'Blitzschneller Kanalwechsel per Xtream Codes API',
        'Dediziertes UK- & EU-Anti-Freeze-CDN',
      ],
      howToTitle: 'So Starten Sie Ihren Kostenlosen IPTV-Test in 3 Minuten',
      howToSub:
        'Kein Fachwissen nötig. Unser Support hilft Ihnen Schritt für Schritt bei TiviMate oder IPTV Smarters.',
      steps: [
        {
          title: '01. 6-Stunden-Testpass anfordern',
          desc: 'Wählen Sie oben Ihr Gerät und schreiben Sie uns per WhatsApp oder Live-Chat – ganz ohne Zahlungsdaten.',
        },
        {
          title: '02. Sofortige Xtream Codes & M3U Zugangsdaten',
          desc: 'In 2–3 Minuten erhalten Sie Server-URL, Benutzername, Passwort und EPG-Link für Ihr Gerät.',
        },
        {
          title: '03. 6 Stunden Lang 4K-Sport & Filme Kostenlos Testen',
          desc: 'Einmal anmelden und 4K-Stabilität, Zapping-Speed sowie EPG auf Ihrer eigenen Leitung prüfen.',
        },
      ],
      compatTitle: 'Kompatible Geräte & Breitband-Anbieter',
      compatSub:
        'Testen Sie Royal British IPTV UK direkt auf Ihrem Haupt-TV über Glasfaser oder 5G.',
      viewDevicesLink: 'Alle Installationsanleitungen ansehen',
      tablePlatform: 'Geräteplattform',
      tableApps: 'Empfohlene Apps',
      tableLogin: 'Login-Format',
      tableSetup: 'Einrichtung',
      ispTitle: 'Getestet mit Allen Großen Internetanbietern',
      ispSpeedNote:
        'Empfohlene Bandbreite: 15 Mbps für Full HD 1080p 60fps und 25 Mbps+ für 4K Ultra HD Sport.',
      ispEncrypted: 'Verschlüsseltes UK & EU Anti-Freeze Routing',
      faqTitle: 'Kostenloser IPTV-Test — Häufige Fragen',
      faqSub:
        'Klare Antworten zu unserer 6-Stunden-Testlinie und den unverbindlichen Bedingungen.',
      upgradeKicker: 'Zufrieden mit dem 6-Stunden-Test?',
      upgradeTitle: 'Jederzeit Upgraden — Royal Pläne Ab £40.00',
      upgradeSub:
        'Wählen Sie 6 Monate (£40.00), 12 Monate (£60.00) oder 24 Monate (£100.00) mit 20% Rabatt auf Zusatzgeräte (max. 4) per WhatsApp.',
      upgradeClaimBtn: 'Gratis 6h Test sichern',
      upgradePlansBtn: 'Tarife vergleichen',
    },
    blogExtra: {
      moreArchive: 'Weiteres Redaktionsarchiv',
      guideSingular: 'weiterer Ratgeber',
      guidePlural: 'weitere Ratgeber',
      readShort: 'Lesen',
      byPrefix: 'Von',
      photoSource: 'Bildquelle',
      articleQa: 'Fragen zum Artikel',
      editorialBriefing: 'Redaktions-Überblick',
      watchLiveKicker: 'Live in 4K 60fps streamen',
      testChannelsTitle: 'Alle Kanäle 6 Stunden Kostenlos Testen',
      claimTrialBtn: '6h Gratis-Test starten',
      chatWhatsappBtn: 'Per WhatsApp schreiben',
      relatedDispatches: 'Ähnliche Beiträge',
    },
  },
  ar: {
    guide: {
      s1Title: '1. واجهة Xtream Codes مقابل رابط M3U: أيهما تختار؟',
      s1Body:
        'عند الاشتراك في Royal British IPTV UK تحصل على صيغتي دخول: رابط قائمة M3U وبيانات Xtream Codes API (رابط الخادم، اسم المستخدم وكلمة المرور).',
      s1Card1Badge: 'Xtream Codes API (موصى به)',
      s1Card1Body:
        'الأفضل لتطبيقات IPTV Smarters وTiviMate وXCIPTV. يفصل القنوات الرياضية والأفلام والمسلسلات تلقائياً مع دليل برامج EPG كامل وسرعة تحميل عالية.',
      s1Card2Badge: 'رابط قائمة M3U',
      s1Card2Body:
        'مثالي لبرنامج VLC Media Player أو المشغلات البسيطة عبر رابط ويب واحد يحمّل جميع القنوات مباشرة.',
      s2Title: '2. كيفية منع التقطيع وتحسين شبكتك المنزلية',
      s2Body:
        'تعتمد خوادمنا البريطانية بسرعة 10Gbps على تقنية منع التجميد، ومع هذه الخطوات البسيطة تضمن بثاً سلساً بدقة 60fps:',
      s2Tip1Title: 'استخدم Wi-Fi 5GHz أو كابل Ethernet:',
      s2Tip1Body:
        'وصّل جهاز Firestick أو التلفاز الذكي بشبكة 5GHz أو كابل شبكة مباشر بدلاً من شبكة 2.4GHz المزدحمة.',
      s2Tip2Title: 'أعد تشغيل الراوتر أسبوعياً:',
      s2Tip2Body:
        'يمسح الذاكرة المؤقتة ويخفض زمن الاستجابة أثناء المباريات المباشرة.',
      s2Tip3Title: 'اضبط حجم التخزين المؤقت (Buffer):',
      s2Tip3Body:
        'في TiviMate أو IPTV Smarters، غيّر حجم الـ Buffer إلى عادي أو كبير (3 إلى 5 ثوانٍ).',
      s3Title: '3. هل تحتاج إلى VPN لمشاهدة IPTV في بريطانيا؟',
      s3Body:
        'تعمل خوادمنا بسلاسة بدون VPN على جميع مزودي الإنترنت في بريطانيا (BT، Virgin Media، Sky، TalkTalk، EE). لكن خلال مباريات الدوري الإنجليزي قد يبطئ بعض المزودين سرعة الفيديو.',
      s3Notice:
        'إذا لاحظت بطئاً يوم السبت بين 3:00 و5:00 مساءً، فإن تشغيل VPN (خادم بريطانيا أو سويسرا أو هولندا) يمنع تقييد مزود الإنترنت فوراً.',
      s4Title: '4. كيفية تحديث وضبط دليل البرامج EPG',
      s4Body:
        'يعرض دليل البرامج الإلكتروني (EPG) المباراة أو الفيلم المعروض حالياً والقادم على جميع القنوات.',
      s4Step1: 'في تطبيق IPTV، افتح الإعدادات > مصادر EPG.',
      s4Step2: 'تأكد من تفعيل رابط EPG (يتم إرساله تلقائياً من الخادم).',
      s4Step3: 'اضغط تحديث EPG لتنزيل جدول البرامج البريطاني لمدة 7 أيام.',
    },
    freeTrial: {
      proofNoCard: 'بدون بطاقة بنكية',
      proofHoursValue: '6 ساعات',
      proofHoursLabel: 'وصول كامل لخادم 4K',
      proofLiveChannels: 'قناة مباشرة',
      proofMoviesSeries: 'فيلم ومسلسل عند الطلب',
      formFootnote: 'بدون تجديد تلقائي · تنتهي بعد 6 ساعات · دعم 24/7',
      readyTitle: 'تصريح التجربة المجانية جاهز الآن',
      readySubPrefix: 'مُجهز لجهاز',
      readySubUsing: 'عبر تطبيق',
      refLabel: 'رمز التجربة',
      sendWaDispatch: 'أرسل الرمز عبر واتساب للتفعيل خلال دقيقتين',
      liveChatBtn: 'أو فعّل فوراً عبر الدردشة المباشرة 24/7',
      changeSelection: 'تغيير الجهاز أو التطبيق',
      unlockedTitle: 'كل شيء مفتوح خلال تجربتك المجانية لمدة 6 ساعات',
      unlockedSub:
        'لا نقيّد حسابات التجربة بقنوات منخفضة الجودة. ستختبر نفس خوادم 4K البريطانية التي يستخدمها المشتركون.',
      sportsMeta: 'قنوات رياضية مخصصة · 50fps و60fps',
      sportsTitle: 'الدوري الإنجليزي، Sky Sports، TNT Sports وأحداث PPV مباشرة',
      sportsBullets: [
        'جميع مباريات الدوري الإنجليزي بما فيها مباريات السبت الساعة 3 مساءً',
        'قنوات Sky Sports UHD، فورمولا 1، الكريكيت، الغولف والتنس',
        'TNT Sports Ultimate ودوري أبطال أوروبا والدوري الأوروبي',
        'نزالات الملاكمة PPV، بطولات UFC، والرجبي',
      ],
      vodKicker: 'دليل مباشر ومكتبة شاملة عند الطلب',
      vodTitleSuffix: 'فيلم ومسلسل',
      vodBody:
        'جرّب قنوات BBC وITV وChannel 4 وSky Atlantic وقنوات السينما والأطفال و232 دولة مع مكتبة الأفلام والمسلسلات.',
      vodBullets: [
        'دليل برامج EPG كامل لمدة 7 أيام وخدمة المشاهدة اللاحقة',
        'تبديل قنوات فوري عبر واجهة Xtream Codes API',
        'توجيه خوادم CDN بريطانية وأوروبية مانعة للتقطيع',
      ],
      howToTitle: 'كيف تبدأ تجربتك المجانية في أقل من 3 دقائق',
      howToSub:
        'لا حاجة لخبرة تقنية. فريق الدعم يساعدك خطوة بخطوة في تثبيت TiviMate أو IPTV Smarters.',
      steps: [
        {
          title: '01. اطلب تجربتك المجانية لمدة 6 ساعات',
          desc: 'اختر جهازك أعلاه وتواصل معنا عبر واتساب أو الدردشة المباشرة بدون بطاقة دفع.',
        },
        {
          title: '02. استلم بيانات Xtream Codes وM3U فوراً',
          desc: 'خلال 2 إلى 3 دقائق نرسل لك رابط الخادم واسم المستخدم وكلمة المرور ورابط EPG.',
        },
        {
          title: '03. شاهد الرياضة والأفلام بدقة 4K مجاناً لـ 6 ساعات',
          desc: 'سجّل الدخول واختبر سرعة التنقل وثبات البث 4K على اتصالك المنزلي قبل اختيار أي باقة.',
        },
      ],
      compatTitle: 'الأجهزة المتوافقة ومزودو الإنترنت في بريطانيا',
      compatSub:
        'اختبر Royal British IPTV UK على شاشتك المفضلة عبر الألياف الضوئية أو 5G.',
      viewDevicesLink: 'عرض جميع أدلة تثبيت الأجهزة',
      tablePlatform: 'الجهاز / المنصة',
      tableApps: 'التطبيقات الموصى بها',
      tableLogin: 'صيغة الدخول',
      tableSetup: 'وقت الإعداد',
      ispTitle: 'مختبر على جميع مزودي الإنترنت الرئيسيين في بريطانيا',
      ispSpeedNote:
        'السرعة الموصى بها: 15 Mbps لبث Full HD 60fps و25 Mbps+ للرياضة بدقة 4K Ultra HD.',
      ispEncrypted: 'توجيه مشفر مانع للتقطيع في بريطانيا وأوروبا',
      faqTitle: 'الأسئلة الشائعة حول التجربة المجانية',
      faqSub:
        'إجابات واضحة حول خط التجربة لمدة 6 ساعات وتوفر المباريات المباشرة.',
      upgradeKicker: 'أعجبتك التجربة المجانية لمدة 6 ساعات؟',
      upgradeTitle: 'قم بالترقية في أي وقت — باقات تبدأ من £40.00',
      upgradeSub:
        'اختر 6 أشهر (£40.00) أو 12 شهراً (£60.00) أو 24 شهراً (£100.00) مع خصم 20% لكل جهاز إضافي (حتى 4 أجهزة) عبر واتساب.',
      upgradeClaimBtn: 'احصل على تجربة 6 ساعات',
      upgradePlansBtn: 'قارن الباقات المدفوعة',
    },
    blogExtra: {
      moreArchive: 'المزيد من المقالات',
      guideSingular: 'دليل إضافي',
      guidePlural: 'أدلة إضافية',
      readShort: 'اقرأ',
      byPrefix: 'بقلم',
      photoSource: 'مصدر الصورة',
      articleQa: 'أسئلة وأجوبة المقال',
      editorialBriefing: 'ملخص المقال',
      watchLiveKicker: 'شاهد مباشرة بدقة 4K 60fps',
      testChannelsTitle: 'جرّب جميع القنوات مجاناً لمدة 6 ساعات',
      claimTrialBtn: 'اطلب تجربة 6 ساعات',
      chatWhatsappBtn: 'تحدث عبر واتساب',
      relatedDispatches: 'مقالات ذات صلة',
    },
  },
  zh: {
    guide: {
      s1Title: '1. Xtream Codes API 与 M3U 播放列表：该选哪一种？',
      s1Body:
        '订阅 Royal British IPTV UK 后，您将同时获得 M3U 播放列表链接和 Xtream Codes API 登录信息（服务器地址、用户名和密码）。',
      s1Card1Badge: 'Xtream Codes API（推荐）',
      s1Card1Body:
        '最适合 IPTV Smarters、TiviMate 和 XCIPTV，自动分类直播体育、电影和剧集，并附带完整 EPG 节目单。',
      s1Card2Badge: 'M3U 播放列表 URL',
      s1Card2Body:
        '适合 VLC Media Player 或轻量级播放器，通过单个链接加载全部直播频道。',
      s2Title: '2. 如何消除卡顿并优化家庭网络',
      s2Body:
        '我们的英国 10Gbps 抗冻结节点可保障稳定画质，配合以下设置可实现流畅 60fps：',
      s2Tip1Title: '优先使用 5GHz Wi-Fi 或有线网口：',
      s2Tip1Body:
        '将 Firestick 或智能电视连接至 5GHz 频段或网线，避免拥堵的 2.4GHz 频段。',
      s2Tip2Title: '每周重启路由器一次：',
      s2Tip2Body: '清理缓存并降低大型赛事直播时的网络延迟。',
      s2Tip3Title: '在应用中调整缓冲大小：',
      s2Tip3Body: '在 TiviMate 或 IPTV Smarters 中将缓冲区设为“正常”或“大”（3–5 秒）。',
      s3Title: '3. 在英国使用 IPTV 是否需要 VPN？',
      s3Body:
        '我们的服务器在 BT、Virgin Media、Sky、TalkTalk、EE 等主流宽带上无需 VPN 即可流畅运行；但在英超高峰时段，部分运营商可能限速视频端口。',
      s3Notice:
        '如遇周六下午 3 点至 5 点突然变慢，开启 VPN（英国、瑞士或荷兰节点）即可彻底避免运营商限速。',
      s4Title: '4. 如何刷新与配置 EPG 电视节目单',
      s4Body: '电子节目指南（EPG）可显示所有频道当前及即将播出的赛事和节目。',
      s4Step1: '在 IPTV 播放器中打开 设置 > EPG 来源。',
      s4Step2: '确认您的 EPG 链接已启用（服务器会自动下发）。',
      s4Step3: '点击 更新 EPG 即可同步最新 7 天英国节目单。',
    },
    freeTrial: {
      proofNoCard: '无需银行卡',
      proofHoursValue: '6 小时',
      proofHoursLabel: '完整 4K 服务器体验',
      proofLiveChannels: '直播频道',
      proofMoviesSeries: '点播电影与剧集',
      formFootnote: '无自动扣费 · 6 小时后自动到期 · 24/7 客服支持',
      readyTitle: '您的免费 6 小时试用已就绪',
      readySubPrefix: '已配置设备：',
      readySubUsing: '播放器：',
      refLabel: '试用编号',
      sendWaDispatch: '通过 WhatsApp 发送编号（2 分钟开通）',
      liveChatBtn: '或通过 24/7 在线客服即时开通',
      changeSelection: '更改设备或播放器',
      unlockedTitle: '6 小时免费试用期间全部内容完整解锁',
      unlockedSub:
        '我们从不限制试用画质，您将体验与正式会员完全一致的英国 4K 生产服务器。',
      sportsMeta: '专属体育频道 · 50fps 与 60fps',
      sportsTitle: '英超、Sky Sports、TNT Sports 及 PPV 现场赛事',
      sportsBullets: [
        '完整英超赛程，含周六下午 3 点英国场次',
        'Sky Sports Main Event UHD、F1、板球、高尔夫与网球',
        'TNT Sports Ultimate、欧冠与欧联杯直播',
        '拳击 PPV 赛事、UFC 正赛与六国橄榄球赛',
      ],
      vodKicker: '完整直播与点播片库',
      vodTitleSuffix: '部电影与剧集',
      vodBody:
        '畅享 BBC、ITV、Channel 4、Sky Atlantic、电影与少儿频道及 232 个国家直播与点播库。',
      vodBullets: [
        '完整 7 天 EPG 电子节目单与英国回看功能',
        'Xtream Codes API 毫秒级换台体验',
        '英国与欧洲专属抗冻结 CDN 线路',
      ],
      howToTitle: '3 分钟内开启您的免费 IPTV 试用',
      howToSub: '无需技术背景，我们的支持团队全程协助您安装 TiviMate 或 IPTV Smarters。',
      steps: [
        {
          title: '01. 申请 6 小时免费试用',
          desc: '在上方选择您的设备并联系 WhatsApp 或在线客服，无需任何支付信息。',
        },
        {
          title: '02. 即时获取 Xtream Codes 与 M3U 账号',
          desc: '2–3 分钟内即可收到为您设备定制的服务器 URL、账号、密码和 EPG 链接。',
        },
        {
          title: '03. 免费观看 6 小时 4K 体育与电影',
          desc: '登录即可在自家宽带上测试 4K 流畅度、换台速度和节目单准确度。',
        },
      ],
      compatTitle: '兼容设备与英国宽带运营商',
      compatSub: '在您常用的电视或移动设备上测试，全面兼容光纤与 5G 网络。',
      viewDevicesLink: '查看完整设备安装指南',
      tablePlatform: '设备平台',
      tableApps: '推荐播放器',
      tableLogin: '登录格式',
      tableSetup: '预计耗时',
      ispTitle: '全面适配英国各大主流宽带',
      ispSpeedNote: '建议网速：Full HD 1080p 60fps 需 15 Mbps，4K 超高清体育需 25 Mbps+。',
      ispEncrypted: '英国与欧洲加密抗冻结加速节点',
      faqTitle: '免费 IPTV 试用常见问题',
      faqSub: '关于 6 小时测试线路、赛事直播与零义务试用的清晰解答。',
      upgradeKicker: '满意 6 小时免费体验？',
      upgradeTitle: '随时升级 — 皇家套餐低至 £40.00',
      upgradeSub:
        '可选 6 个月 (£40.00)、12 个月 (£60.00) 或 24 个月 (£100.00)，额外设备每台立减 20%（最多 4 台），通过 WhatsApp 极速下单。',
      upgradeClaimBtn: '立即领取 6 小时试用',
      upgradePlansBtn: '对比正式套餐',
    },
    blogExtra: {
      moreArchive: '更多精选文章',
      guideSingular: '篇更多指南',
      guidePlural: '篇更多指南',
      readShort: '阅读',
      byPrefix: '作者：',
      photoSource: '图片来源',
      articleQa: '文章问答',
      editorialBriefing: '内容要点',
      watchLiveKicker: '4K 60fps 现场直播',
      testChannelsTitle: '免费测试全部频道 6 小时',
      claimTrialBtn: '领取 6 小时试用',
      chatWhatsappBtn: 'WhatsApp 咨询',
      relatedDispatches: '相关阅读',
    },
  },
  pt: {
    guide: {
      s1Title: '1. API Xtream Codes vs URL M3U: Qual Deve Usar?',
      s1Body:
        'Ao subscrever a Royal British IPTV UK recebe dois formatos de acesso: um URL M3U e credenciais API Xtream Codes (URL do servidor, utilizador e palavra-passe).',
      s1Card1Badge: 'API Xtream Codes (Recomendado)',
      s1Card1Body:
        'Ideal para IPTV Smarters, TiviMate e XCIPTV. Organiza desporto em direto, filmes e séries com guia EPG completo e carregamento rápido.',
      s1Card2Badge: 'URL Playlist M3U',
      s1Card2Body:
        'Excelente para VLC Media Player, Perfect Player ou leitores simples através de um único link.',
      s2Title: '2. Como Eliminar Buffering e Otimizar a Rede de Casa',
      s2Body:
        'Os nossos servidores britânicos de 10Gbps incluem proteção anti-congelamento, e estas dicas garantem 60fps estáveis:',
      s2Tip1Title: 'Use Wi-Fi 5GHz ou Cabo Ethernet:',
      s2Tip1Body:
        'Ligue o Firestick ou Smart TV à banda 5GHz ou cabo LAN em vez do Wi-Fi 2.4GHz congestionado.',
      s2Tip2Title: 'Reinicie o Router Semanalmente:',
      s2Tip2Body: 'Limpa a cache e reduz a latência em jogos em direto.',
      s2Tip3Title: 'Ajuste o Buffer na Aplicação:',
      s2Tip3Body: 'No TiviMate ou IPTV Smarters, defina o Buffer para Normal ou Grande (3–5 segundos).',
      s3Title: '3. Precisa de VPN para Streaming IPTV no Reino Unido?',
      s3Body:
        'Os nossos servidores funcionam sem VPN nos principais operadores (BT, Virgin Media, Sky, TalkTalk, EE). Em grandes jogos, alguns ISP podem limitar o tráfego.',
      s3Notice:
        'Se notar lentidão aos sábados entre as 15h e as 17h, ativar uma VPN (UK, Suíça ou Países Baixos) evita imediatamente a limitação.',
      s4Title: '4. Como Atualizar e Configurar o Guia TV EPG',
      s4Body:
        'O guia eletrónico (EPG) mostra o programa ou jogo atual e o seguinte em todos os canais.',
      s4Step1: 'Na app IPTV, aceda a Definições > Fontes EPG.',
      s4Step2: 'Verifique se o URL EPG está ativo (enviado automaticamente).',
      s4Step3: 'Selecione Atualizar EPG para transferir a grelha TV de 7 dias.',
    },
    freeTrial: {
      proofNoCard: 'Sem cartão nem taxas',
      proofHoursValue: '6 Horas',
      proofHoursLabel: 'Acesso total 4K',
      proofLiveChannels: 'Canais em direto',
      proofMoviesSeries: 'Filmes e séries VOD',
      formFootnote: 'Sem renovação automática · Expira após 6 horas · Suporte 24/7',
      readyTitle: 'O Seu Passe de Teste Gratuito Está Pronto',
      readySubPrefix: 'Configurado para',
      readySubUsing: 'com',
      refLabel: 'Referência de Teste',
      sendWaDispatch: 'Enviar Código no WhatsApp (2 min)',
      liveChatBtn: 'Ou Ativar Agora via Chat 24/7',
      changeSelection: 'Alterar dispositivo ou aplicação',
      unlockedTitle: 'Tudo Desbloqueado Durante o Teste Gratuito de 6 Horas',
      unlockedSub:
        'Nunca limitamos contas de teste. Testa exatamente os mesmos servidores 4K UK dos clientes pagos.',
      sportsMeta: 'Canais de Desporto Dedicados · 50fps & 60fps',
      sportsTitle: 'Premier League, Sky Sports, TNT Sports e Eventos PPV',
      sportsBullets: [
        'Todos os jogos da Premier League incluindo sábados às 15h',
        'Sky Sports Main Event UHD, F1, Críquete, Golfe e Ténis',
        'TNT Sports Ultimate, Liga dos Campeões e Liga Europa',
        'Noites de Boxe PPV, UFC, Seis Nações e Râguebi',
      ],
      vodKicker: 'Diretório Completo Direto & On-Demand',
      vodTitleSuffix: 'Filmes e Séries',
      vodBody:
        'Teste BBC, ITV, Channel 4, Sky Atlantic, cinema, canais infantis e 232 países juntamente com o catálogo VOD.',
      vodBullets: [
        'Guia TV EPG completo de 7 dias e catch-up',
        'Troca instantânea de canal via API Xtream Codes',
        'Roteamento CDN anti-congelamento UK e Europa',
      ],
      howToTitle: 'Como Começar o Seu Teste IPTV Gratuito em 3 Minutos',
      howToSub:
        'Sem conhecimentos técnicos. A nossa equipa ajuda passo a passo no TiviMate ou IPTV Smarters.',
      steps: [
        {
          title: '01. Peça o Seu Teste Gratuito de 6 Horas',
          desc: 'Escolha o dispositivo acima e fale connosco no WhatsApp ou Live Chat sem dados de cartão.',
        },
        {
          title: '02. Receba Credenciais Xtream Codes & M3U na Hora',
          desc: 'Em 2–3 minutos enviamos o URL do servidor, utilizador, palavra-passe e link EPG.',
        },
        {
          title: '03. Veja Desporto e Filmes em 4K Grátis por 6 Horas',
          desc: 'Inicie sessão e teste a fluidez 4K e estabilidade na sua própria internet antes de assinar.',
        },
      ],
      compatTitle: 'Dispositivos Compatíveis e Operadores de Internet',
      compatSub: 'Teste Royal British IPTV UK no seu ecrã principal em fibra ótica ou 5G.',
      viewDevicesLink: 'Ver todos os guias de instalação',
      tablePlatform: 'Dispositivo / Plataforma',
      tableApps: 'Apps Recomendadas',
      tableLogin: 'Formato de Login',
      tableSetup: 'Configuração',
      ispTitle: 'Testado nos Principais Operadores de Banda Larga',
      ispSpeedNote:
        'Velocidade recomendada: 15 Mbps para Full HD 1080p 60fps e 25 Mbps+ para desporto 4K Ultra HD.',
      ispEncrypted: 'Roteamento Encriptado Anti-Freeze UK & UE',
      faqTitle: 'Teste IPTV Gratuito — Perguntas Frequentes',
      faqSub: 'Respostas claras sobre a nossa linha de teste de 6 horas sem compromisso.',
      upgradeKicker: 'Gostou do Teste Gratuito de 6 Horas?',
      upgradeTitle: 'Atualize Quando Quiser — Planos Desde £40.00',
      upgradeSub:
        'Escolha 6 Meses (£40.00), 12 Meses (£60.00) ou 24 Meses (£100.00) com 20% OFF em dispositivos extra (máx. 4) via WhatsApp.',
      upgradeClaimBtn: 'Pedir Teste 6h Agora',
      upgradePlansBtn: 'Comparar Planos',
    },
    blogExtra: {
      moreArchive: 'Mais Arquivo Editorial',
      guideSingular: 'guia adicional',
      guidePlural: 'guias adicionais',
      readShort: 'Ler',
      byPrefix: 'Por',
      photoSource: 'Fonte da Foto',
      articleQa: 'Perguntas do Artigo',
      editorialBriefing: 'Resumo Editorial',
      watchLiveKicker: 'Ver em Direto em 4K 60fps',
      testChannelsTitle: 'Teste Todos os Canais Grátis por 6h',
      claimTrialBtn: 'Pedir Teste 6h',
      chatWhatsappBtn: 'Falar no WhatsApp',
      relatedDispatches: 'Artigos Relacionados',
    },
  },
  hu: {
    guide: {
      s1Title: '1. Xtream Codes API vs. M3U lejátszási lista: melyiket válassza?',
      s1Body:
        'A Royal British IPTV UK előfizetéshez két belépési formátumot adunk: M3U URL-t és Xtream Codes API adatokat (szerver URL, felhasználónév, jelszó).',
      s1Card1Badge: 'Xtream Codes API (Ajánlott)',
      s1Card1Body:
        'Legjobb IPTV Smarters, TiviMate és XCIPTV appokhoz. Külön rendszerezi az élő sportot, filmeket és sorozatokat teljes EPG műsorújsággal.',
      s1Card2Badge: 'M3U Playlist URL',
      s1Card2Body:
        'Ideális VLC Media Playerhez vagy egyszerű médialejátszókhoz egyetlen hivatkozással.',
      s2Title: '2. Hogyan szüntesse meg a pufferelést az otthoni hálózaton',
      s2Body:
        '10Gbps-es brit szervereink fagyásmentes elosztást használnak, de ezek a tippek biztosítják a stabil 60fps képet:',
      s2Tip1Title: 'Használjon 5GHz Wi-Fi-t vagy Ethernet kábelt:',
      s2Tip1Body:
        'Csatlakoztassa Firestickjét vagy okostévéjét 5GHz-re vagy LAN kábelre a túlterhelt 2.4GHz helyett.',
      s2Tip2Title: 'Indítsa újra hetente a routert:',
      s2Tip2Body: 'Üríti a gyorsítótárat és csökkenti a késleltetést élő meccsek alatt.',
      s2Tip3Title: 'Állítsa be a puffer méretét az appban:',
      s2Tip3Body: 'TiviMate vagy IPTV Smarters alatt válassza a Normál vagy Nagy (3–5 mp) puffert.',
      s3Title: '3. Szükséges VPN az IPTV használatához?',
      s3Body:
        'Szervereink VPN nélkül működnek a főbb brit szolgáltatóknál (BT, Virgin Media, Sky, TalkTalk, EE). Nagy meccsek idején egyes szolgáltatók lassíthatják a videóforgalmat.',
      s3Notice:
        'Ha szombaton 15:00 és 17:00 között lassulást tapasztal, egy VPN (brit, svájci vagy holland szerver) azonnal megszünteti a korlátozást.',
      s4Title: '4. Az EPG TV-műsorújság frissítése és beállítása',
      s4Body: 'Az elektronikus műsorújság (EPG) megmutatja az aktuális és következő műsorokat minden csatornán.',
      s4Step1: 'Nyissa meg az IPTV appban a Beállítások > EPG források menüt.',
      s4Step2: 'Ellenőrizze, hogy az EPG URL aktív (automatikusan küldjük).',
      s4Step3: 'Kattintson az EPG frissítése gombra a 7 napos műsorújság letöltéséhez.',
    },
    freeTrial: {
      proofNoCard: 'Bankkártya nélkül',
      proofHoursValue: '6 Óra',
      proofHoursLabel: 'Teljes 4K szerverhozzáférés',
      proofLiveChannels: 'Élő csatorna',
      proofMoviesSeries: 'Film és sorozat VOD',
      formFootnote: 'Nincs automatikus terhelés · 6 óra után lejár · 24/7 támogatás',
      readyTitle: 'Ingyenes 6 Órás Próbája Elkészült',
      readySubPrefix: 'Beállítva ehhez:',
      readySubUsing: 'alkalmazás:',
      refLabel: 'Próba azonosító',
      sendWaDispatch: 'Kód küldése WhatsAppon (2 perc)',
      liveChatBtn: 'Vagy azonnali aktiválás 24/7 élő chaten',
      changeSelection: 'Eszköz vagy alkalmazás módosítása',
      unlockedTitle: 'Minden Tartalom Elérhető a 6 Órás Ingyenes Próba Alatt',
      unlockedSub:
        'Nem korlátozzuk a próbafiókokat. Pontosan ugyanazokat a 4K UK szervereket teszteli, mint az előfizetők.',
      sportsMeta: 'Dedikált Sportcsatornák · 50fps & 60fps',
      sportsTitle: 'Premier League, Sky Sports, TNT Sports & Élő PPV Események',
      sportsBullets: [
        'Minden Premier League mérkőzés, beleértve a szombat 15:00-ás meccseket',
        'Sky Sports Main Event UHD, F1, krikett, golf és tenisz',
        'TNT Sports Ultimate, UEFA Bajnokok Ligája és Európa-liga',
        'Boksz PPV gálák, UFC estek és rögbi közvetítések',
      ],
      vodKicker: 'Teljes Élő és On-Demand Kínálat',
      vodTitleSuffix: 'Film és Sorozat',
      vodBody:
        'Tesztelje a BBC, ITV, Channel 4, Sky Atlantic, mozi- és gyerekcsatornákat 232 országból a VOD tárral együtt.',
      vodBullets: [
        'Teljes 7 napos EPG műsorújság és visszanézés',
        'Villámgyors csatornaváltás Xtream Codes API-val',
        'Dedikált brit és európai anti-freeze CDN hálózat',
      ],
      howToTitle: 'Indítsa El Ingyenes IPTV Próbáját 3 Perc Alatt',
      howToSub: 'Nem kell technikai tudás. Csapatunk segít a TiviMate vagy IPTV Smarters telepítésében.',
      steps: [
        {
          title: '01. Igényelje 6 Órás Ingyenes Próbáját',
          desc: 'Válassza ki fent az eszközét, és írjon WhatsAppon vagy élő chaten bankkártya nélkül.',
        },
        {
          title: '02. Azonnali Xtream Codes és M3U Belépés',
          desc: '2–3 percen belül megkapja a szerver URL-t, felhasználónevet, jelszót és EPG linket.',
        },
        {
          title: '03. Nézzen 4K Sportot és Filmeket 6 Órán Át Ingyen',
          desc: 'Jelentkezzen be és próbálja ki a 4K minőséget saját internetén elköteleződés nélkül.',
        },
      ],
      compatTitle: 'Kompatibilis Eszközök és Szolgáltatók',
      compatSub: 'Tesztelje saját TV-jén optikai vagy 5G kapcsolaton.',
      viewDevicesLink: 'Összes telepítési útmutató megtekintése',
      tablePlatform: 'Eszközplatform',
      tableApps: 'Ajánlott alkalmazások',
      tableLogin: 'Belépési mód',
      tableSetup: 'Beállítás',
      ispTitle: 'Minden Főbb Internetszolgáltatón Tesztelve',
      ispSpeedNote: 'Ajánlott sávszélesség: 15 Mbps Full HD 60fps-hez és 25 Mbps+ 4K Ultra HD sporthoz.',
      ispEncrypted: 'Titkosított Anti-Freeze UK & EU hálózat',
      faqTitle: 'Ingyenes IPTV Próba — Gyakori Kérdések',
      faqSub: 'Tiszta válaszok a 6 órás tesztvonalról és a kötelezettségmentes feltételekről.',
      upgradeKicker: 'Tetszett a 6 Órás Próba?',
      upgradeTitle: 'Váltson Bármikor — Royal Csomagok £40.00-tól',
      upgradeSub:
        'Válasszon 6 (£40.00), 12 (£60.00) vagy 24 hónapot (£100.00), minden extra eszközre 20% kedvezménnyel (max. 4) WhatsAppon.',
      upgradeClaimBtn: '6 Órás Próba Igénylése',
      upgradePlansBtn: 'Csomagok Összehasonlítása',
    },
    blogExtra: {
      moreArchive: 'További Cikkek',
      guideSingular: 'további útmutató',
      guidePlural: 'további útmutató',
      readShort: 'Olvasás',
      byPrefix: 'Írta:',
      photoSource: 'Fotó forrása',
      articleQa: 'Cikk Kérdések és Válaszok',
      editorialBriefing: 'Szerkesztői Összefoglaló',
      watchLiveKicker: 'Élő közvetítés 4K 60fps-ben',
      testChannelsTitle: 'Tesztelje az Összes Csatornát 6 Óráig Ingyen',
      claimTrialBtn: '6 Órás Ingyenes Próba',
      chatWhatsappBtn: 'WhatsApp Csevegés',
      relatedDispatches: 'Kapcsolódó Cikkek',
    },
  },
  pl: {
    guide: {
      s1Title: '1. Xtream Codes API czy link M3U: Co wybrać?',
      s1Body:
        'W Royal British IPTV UK otrzymujesz oba formaty logowania: link playlisty M3U oraz dane Xtream Codes API (URL serwera, login i hasło).',
      s1Card1Badge: 'Xtream Codes API (Zalecane)',
      s1Card1Body:
        'Najlepsze dla IPTV Smarters, TiviMate i XCIPTV. Automatycznie rozdziela sport na żywo, filmy i seriale z pełnym przewodnikiem EPG.',
      s1Card2Badge: 'Link Playlisty M3U',
      s1Card2Body:
        'Świetne rozwiązanie dla VLC Media Player lub prostych odtwarzaczy z jednym adresem URL.',
      s2Title: '2. Jak wyeliminować buforowanie i zoptymalizować sieć',
      s2Body:
        'Nasze brytyjskie serwery 10Gbps chronią przed zacinaniem, a poniższe ustawienia gwarantują płynne 60fps:',
      s2Tip1Title: 'Użyj Wi-Fi 5GHz lub kabla Ethernet:',
      s2Tip1Body:
        'Podłącz Firestick lub Smart TV do pasma 5GHz albo kabla LAN zamiast zatłoczonego 2.4GHz.',
      s2Tip2Title: 'Restartuj router raz w tygodniu:',
      s2Tip2Body: 'Czyści pamięć podręczną i obniża ping podczas transmisji sportowych.',
      s2Tip3Title: 'Ustaw bufor w aplikacji:',
      s2Tip3Body: 'W TiviMate lub IPTV Smarters ustaw rozmiar bufora na Normalny lub Duży (3–5 s).',
      s3Title: '3. Czy potrzebujesz VPN do IPTV w Wielkiej Brytanii?',
      s3Body:
        'Nasze serwery działają bez VPN u wszystkich głównych operatorów (BT, Virgin Media, Sky, TalkTalk, EE). Podczas wielkich meczów niektórzy dostawcy ograniczają pasmo wideo.',
      s3Notice:
        'Jeśli zauważysz spowolnienie w soboty między 15:00 a 17:00, włączenie VPN (UK, Szwajcaria lub Holandia) całkowicie usuwa ograniczenia.',
      s4Title: '4. Jak odświeżyć i skonfigurować przewodnik TV EPG',
      s4Body: 'Przewodnik EPG pokazuje aktualny i kolejny mecz lub program na wszystkich kanałach.',
      s4Step1: 'W aplikacji IPTV otwórz Ustawienia > Źródła EPG.',
      s4Step2: 'Sprawdź, czy adres EPG jest aktywny (wysyłamy go automatycznie).',
      s4Step3: 'Kliknij Aktualizuj EPG, aby pobrać 7-dniowy program telewizyjny.',
    },
    freeTrial: {
      proofNoCard: 'Bez karty płatniczej',
      proofHoursValue: '6 Godzin',
      proofHoursLabel: 'Pełny dostęp 4K',
      proofLiveChannels: 'Kanałów na żywo',
      proofMoviesSeries: 'Filmów i seriali VOD',
      formFootnote: 'Bez automatycznych opłat · Wygasa po 6 godzinach · Wsparcie 24/7',
      readyTitle: 'Twój Darmowy Dostęp Testowy Jest Gotowy',
      readySubPrefix: 'Skonfigurowano dla',
      readySubUsing: 'w aplikacji',
      refLabel: 'Kod testowy',
      sendWaDispatch: 'Wyślij kod na WhatsApp (aktywacja 2 min)',
      liveChatBtn: 'Lub aktywuj natychmiast na Czacie 24/7',
      changeSelection: 'Zmień urządzenie lub aplikację',
      unlockedTitle: 'Wszystko Odblokowane Podczas 6-Godzinnego Darmowego Testu',
      unlockedSub:
        'Nie ograniczamy kont testowych. Testujesz dokładnie te same serwery 4K UK, z których korzystają abonenci.',
      sportsMeta: 'Dedykowane Kanały Sportowe · 50fps i 60fps',
      sportsTitle: 'Premier League, Sky Sports, TNT Sports i Wydarzenia PPV',
      sportsBullets: [
        'Wszystkie mecze Premier League, w tym sobotnie spotkania o 15:00 UK',
        'Sky Sports Main Event UHD, F1, krykiet, golf i tenis',
        'TNT Sports Ultimate, Liga Mistrzów i Liga Europy',
        'Gale boksu PPV, UFC oraz Puchar Sześciu Narodów',
      ],
      vodKicker: 'Pełny Katalog Na Żywo i VOD',
      vodTitleSuffix: 'Filmów i Seriali',
      vodBody:
        'Przetestuj BBC, ITV, Channel 4, Sky Atlantic, kanały filmowe, dziecięce i 232 kraje wraz z biblioteką VOD.',
      vodBullets: [
        'Pełny 7-dniowy przewodnik EPG i catch-up TV',
        'Błyskawiczne przełączanie kanałów przez Xtream Codes API',
        'Dedykowany routing CDN UK i UE bez zacięć',
      ],
      howToTitle: 'Jak Rozpocząć Darmowy Test IPTV w Mniej niż 3 Minuty',
      howToSub:
        'Bez wiedzy technicznej. Nasz zespół pomoże krok po kroku w instalacji TiviMate lub IPTV Smarters.',
      steps: [
        {
          title: '01. Poproś o 6-Godzinny Test',
          desc: 'Wybierz urządzenie powyżej i napisz na WhatsApp lub Czacie bez podawania karty.',
        },
        {
          title: '02. Otrzymaj Dane Xtream Codes i M3U',
          desc: 'W 2–3 minuty wyślemy adres serwera, login, hasło oraz link EPG.',
        },
        {
          title: '03. Oglądaj Sport i Filmy 4K Za Darmo Przez 6 Godzin',
          desc: 'Zaloguj się i sprawdź płynność 4K na własnym łączu przed wyborem pakietu.',
        },
      ],
      compatTitle: 'Obsługiwane Urządzenia i Dostawcy Internetu',
      compatSub: 'Przetestuj Royal British IPTV UK na swoim głównym telewizorze przez światłowód lub 5G.',
      viewDevicesLink: 'Zobacz wszystkie instrukcje instalacji',
      tablePlatform: 'Urządzenie / Platforma',
      tableApps: 'Zalecane Aplikacje',
      tableLogin: 'Format Logowania',
      tableSetup: 'Czas Instalacji',
      ispTitle: 'Przetestowano u Wszystkich Głównych Operatorów',
      ispSpeedNote:
        'Zalecana prędkość: 15 Mbps dla Full HD 1080p 60fps oraz 25 Mbps+ dla sportu 4K Ultra HD.',
      ispEncrypted: 'Szyfrowany Routing Anti-Freeze UK i UE',
      faqTitle: 'Darmowy Test IPTV — Najczęstsze Pytania',
      faqSub: 'Jasne odpowiedzi o 6-godzinnym teście bez żadnych zobowiązań.',
      upgradeKicker: 'Podobał Ci Się 6-Godzinny Test?',
      upgradeTitle: 'Przejdź na Pakiet Royal Już Od £40.00',
      upgradeSub:
        'Wybierz 6 miesięcy (£40.00), 12 miesięcy (£60.00) lub 24 miesiące (£100.00) z 20% zniżki na każde dodatkowe urządzenie (maks. 4) przez WhatsApp.',
      upgradeClaimBtn: 'Odbierz 6h Test Teraz',
      upgradePlansBtn: 'Porównaj Pakiety',
    },
    blogExtra: {
      moreArchive: 'Więcej w Archiwum Redakcji',
      guideSingular: 'dodatkowy poradnik',
      guidePlural: 'dodatkowe poradniki',
      readShort: 'Czytaj',
      byPrefix: 'Autor:',
      photoSource: 'Źródło Zdjęcia',
      articleQa: 'Pytania i Odpowiedzi',
      editorialBriefing: 'Podsumowanie Redakcji',
      watchLiveKicker: 'Oglądaj Na Żywo w 4K 60fps',
      testChannelsTitle: 'Przetestuj Wszystkie Kanały Za Darmo 6h',
      claimTrialBtn: 'Odbierz 6h Test',
      chatWhatsappBtn: 'Napisz na WhatsApp',
      relatedDispatches: 'Powiązane Artykuły',
    },
  },
};

export function getSubpageStrings(code: LanguageCode): SubpageStrings {
  return SUBPAGE_STRINGS[code] || SUBPAGE_STRINGS.en;
}
