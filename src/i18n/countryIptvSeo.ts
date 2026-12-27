import { LanguageCode } from './translations';
import { CATALOG_STATS } from '../data/catalogStats';
import { CONTACT_INFO } from '../data/pricing';

export interface CountryIptvCopy {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  badge: string;
  h1: string;
  subtitle: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  tagsHeading: string;
  tags: string[];
  liveChannelsHeading: string;
  moviesHeading: string;
  seriesHeading: string;
  moreCountriesHeading: string;
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
  breadcrumbHome: string;
  breadcrumbChannels: string;
  breadcrumbCountry: string;
  ogImageAlt: string;
  itemListName: string;
  broadcastLineupName: string;
}

export function buildLocalizedCountryIptvCopy(params: {
  lang: LanguageCode;
  countryName: string;
  regionName: string;
  liveCount: number;
  sampleChannelNames?: string[];
}): CountryIptvCopy {
  const { lang, countryName, regionName, liveCount } = params;
  const countStr = liveCount > 0 ? liveCount.toLocaleString() : '100+';
  const sampleNames = (params.sampleChannelNames || []).slice(0, 4).join(', ');
  const totalVod = CATALOG_STATS.formatted.moviesAndSeries;
  const wa = CONTACT_INFO.whatsappDisplay;

  switch (lang) {
    case 'fr':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} Chaînes IPTV ${countryName} en Direct 4K | Royal British IPTV`,
        metaDescription: `Regardez ${countStr} chaînes ${countryName} IPTV en direct${
          sampleNames ? ` dont ${sampleNames}` : ''
        } en 4K UHD & Full HD. Abonnement ${countryName} IPTV anti-gel, EPG 7 jours et activation WhatsApp 24/7.`,
        keywords: [
          `${countryName} IPTV`,
          `IPTV ${countryName}`,
          `chaînes ${countryName} IPTV`,
          `abonnement ${countryName} IPTV`,
          `meilleur IPTV ${countryName}`,
          `${countryName} IPTV 4K`,
          `${countryName} TV en direct IPTV`,
          `${countryName} sport IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · Flux 4K Anti-Freeze`,
        h1: `${countryName} IPTV — ${countStr} Chaînes ${countryName} IPTV en Direct (4K & HD)`,
        subtitle: `Accédez à ${countStr} chaînes ${countryName} IPTV en direct, ${totalVod} films & séries VOD et un guide EPG 7 jours — abonnement ${countryName} IPTV activé en 3 minutes via WhatsApp.`,
        overviewHeading: `Abonnement ${countryName} IPTV 4K — Guide Complet des Chaînes ${countryName} IPTV`,
        overviewParagraphs: [
          `Notre service ${countryName} IPTV donne un accès instantané à ${countStr} chaînes ${countryName} IPTV en direct (${regionName}) en 4K Ultra HD et Full HD 60fps. Chaque abonnement ${countryName} IPTV inclut les chaînes nationales, le sport en direct, l’actualité, le cinéma et ${totalVod} films et séries à la demande.`,
          `Compatible avec Amazon Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate et IPTV Smarters Pro, notre bouquet ${countryName} IPTV fonctionne sur jusqu’à 4 appareils simultanés (-20% par appareil supplémentaire) avec un essai gratuit de 6 heures via WhatsApp (${wa}).`,
        ],
        tagsHeading: `Mots-clés & Bouquets ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Chaînes ${countryName} IPTV`,
          `Abonnement ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Meilleur ${countryName} IPTV`,
        ],
        liveChannelsHeading: `Chaînes ${countryName} IPTV en Direct`,
        moviesHeading: `Films ${countryName} IPTV`,
        seriesHeading: `Séries TV ${countryName} IPTV`,
        moreCountriesHeading: 'Explorer d’Autres Pays IPTV',
        faqHeading: `Questions Fréquentes sur ${countryName} IPTV`,
        faqs: [
          {
            question: `Combien de chaînes sont incluses dans ${countryName} IPTV ?`,
            answer: `Notre répertoire ${countryName} IPTV propose ${countStr} chaînes en direct (${regionName}) ainsi que l’accès complet aux 30 235 chaînes mondiales et ${totalVod} films & séries.`,
          },
          {
            question: `Puis-je tester ${countryName} IPTV gratuitement avant de m’abonner ?`,
            answer: `Oui, demandez un essai gratuit ${countryName} IPTV de 6 heures sans carte bancaire sur WhatsApp (${wa}) pour vérifier la fluidité 4K sur votre appareil.`,
          },
          {
            question: `Quels appareils sont compatibles avec l’abonnement ${countryName} IPTV ?`,
            answer: `${countryName} IPTV fonctionne sur Firestick 4K, Smart TV Samsung & LG, Apple TV, Android TV, iOS, Android, PC et Mac via TiviMate, IPTV Smarters Pro ou IBO Player.`,
          },
        ],
        breadcrumbHome: 'Accueil',
        breadcrumbChannels: 'Liste des Chaînes IPTV',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Liste des Chaînes ${countryName} IPTV en Direct 4K — Royal British IPTV UK`,
        itemListName: `Chaînes ${countryName} IPTV en Direct`,
        broadcastLineupName: `${countryName} IPTV TV en Direct`,
      };

    case 'ar':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} قناة ${countryName} IPTV مباشرة 4K | Royal British IPTV`,
        metaDescription: `شاهد ${countStr} قناة ${countryName} IPTV مباشرة${
          sampleNames ? ` مثل ${sampleNames}` : ''
        } بدقة 4K UHD و Full HD بدون تقطيع. اشتراك ${countryName} IPTV مع دليل EPG وتفعيل فوري عبر واتساب.`,
        keywords: [
          `${countryName} IPTV`,
          `قنوات ${countryName} IPTV`,
          `اشتراك ${countryName} IPTV`,
          `أفضل ${countryName} IPTV`,
          `بث مباشر ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `رياضة ${countryName} IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · بث 4K بدون تقطيع`,
        h1: `${countryName} IPTV — ${countStr} قناة ${countryName} IPTV مباشرة (4K و Full HD)`,
        subtitle: `استمتع بـ ${countStr} قناة ${countryName} IPTV مباشرة، و${totalVod} فيلماً ومسلسلاً عند الطلب، مع دليل برامج EPG لـ 7 أيام وتفعيل اشتراك ${countryName} IPTV خلال 3 دقائق عبر واتساب.`,
        overviewHeading: `اشتراك ${countryName} IPTV 4K — دليلك الشامل لقنوات ${countryName} IPTV المباشرة`,
        overviewParagraphs: [
          `يمنحك اشتراك ${countryName} IPTV وصولاً فورياً إلى ${countStr} قناة ${countryName} IPTV مباشرة من ${regionName} بجودة 4K UHD و Full HD و60 إطاراً في الثانية، بما في ذلك القنوات الرياضية والأخبار والأفلام والترفيه العائلي بالإضافة إلى ${totalVod} فيلماً ومسلسلاً.`,
          `يعمل ${countryName} IPTV بسلاسة على أجهزة Firestick 4K وتلفزيونات Samsung و LG الذكية و Apple TV و Android TV وتطبيقات TiviMate و IPTV Smarters Pro مع دعم حتى 4 أجهزة (خصم 20% لكل جهاز إضافي) وتجربة مجانية 6 ساعات عبر واتساب (${wa}).`,
        ],
        tagsHeading: `تصنيفات وكلمات ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `قنوات ${countryName} IPTV`,
          `اشتراك ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `رياضة ${countryName} IPTV`,
          `أفضل ${countryName} IPTV`,
        ],
        liveChannelsHeading: `قنوات ${countryName} IPTV المباشرة`,
        moviesHeading: `أفلام ${countryName} IPTV`,
        seriesHeading: `مسلسلات ${countryName} IPTV`,
        moreCountriesHeading: 'استكشف قنوات IPTV لدول أخرى',
        faqHeading: `الأسئلة الشائعة حول ${countryName} IPTV`,
        faqs: [
          {
            question: `كم عدد القنوات المتوفرة في باقة ${countryName} IPTV؟`,
            answer: `تضم قائمة ${countryName} IPTV نحو ${countStr} قناة مباشرة من ${regionName} بالإضافة إلى 30,235 قناة عالمية و${totalVod} فيلماً ومسلسلاً.`,
          },
          {
            question: `هل يمكنني تجربة ${countryName} IPTV مجاناً قبل الاشتراك؟`,
            answer: `نعم، يمكنك طلب تجربة مجانية لمدة 6 ساعات لخدمة ${countryName} IPTV بدون بطاقة ائتمان عبر واتساب (${wa}).`,
          },
          {
            question: `ما هي الأجهزة التي تدعم اشتراك ${countryName} IPTV؟`,
            answer: `يعمل ${countryName} IPTV على Firestick 4K و Samsung و LG Smart TV و Apple TV و Android TV والجوالات عبر TiviMate و IPTV Smarters Pro و IBO Player.`,
          },
        ],
        breadcrumbHome: 'الرئيسية',
        breadcrumbChannels: 'قائمة قنوات IPTV',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `قائمة قنوات ${countryName} IPTV المباشرة 4K — Royal British IPTV UK`,
        itemListName: `قنوات ${countryName} IPTV المباشرة`,
        broadcastLineupName: `قنوات ${countryName} IPTV`,
      };

    case 'de':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} Live ${countryName} IPTV Sender 4K | Royal British IPTV`,
        metaDescription: `Sehen Sie ${countStr} Live-${countryName} IPTV Sender${
          sampleNames ? ` inklusive ${sampleNames}` : ''
        } in 4K UHD & Full HD. Anti-Freeze ${countryName} IPTV Abo mit 7-Tage-EPG & sofortiger WhatsApp-Aktivierung.`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV Sender`,
          `${countryName} IPTV Abo`,
          `bestes ${countryName} IPTV`,
          `${countryName} Live TV IPTV`,
          `${countryName} IPTV 4K`,
          `${countryName} Sport IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · 4K Anti-Freeze`,
        h1: `${countryName} IPTV — ${countStr} Live ${countryName} IPTV Sender (4K & Full HD)`,
        subtitle: `Streamen Sie ${countStr} Live-${countryName} IPTV Kanäle, ${totalVod} VOD Filme & Serien und 7-Tage-EPG — ${countryName} IPTV Abo in 3 Minuten über WhatsApp aktiviert.`,
        overviewHeading: `${countryName} IPTV Abo 4K — Vollständige ${countryName} IPTV Senderliste`,
        overviewParagraphs: [
          `Mit unserem ${countryName} IPTV Paket erhalten Sie sofortigen Zugriff auf ${countStr} Live-${countryName} IPTV Sender aus ${regionName} in gestochen scharfem 4K UHD und 60fps Full HD — inklusive Sport, Nachrichten, Unterhaltung und ${totalVod} Filmen & Serien auf Abruf.`,
          `Unser ${countryName} IPTV Dienst läuft stabil auf Amazon Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate und IPTV Smarters Pro auf bis zu 4 Geräten (20% Rabatt je Zusatzgerät) inklusive kostenlosem 6-Stunden-Test über WhatsApp (${wa}).`,
        ],
        tagsHeading: `${countryName} IPTV Stichwörter & Pakete`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV Sender`,
          `${countryName} IPTV Abo`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Bestes ${countryName} IPTV`,
        ],
        liveChannelsHeading: `Live ${countryName} IPTV Sender`,
        moviesHeading: `${countryName} IPTV Filme`,
        seriesHeading: `${countryName} IPTV Serien`,
        moreCountriesHeading: 'Weitere Länder-IPTV Verzeichnisse entdecken',
        faqHeading: `Häufige Fragen zu ${countryName} IPTV`,
        faqs: [
          {
            question: `Wie viele Sender sind in ${countryName} IPTV enthalten?`,
            answer: `Unser ${countryName} IPTV Verzeichnis bietet ${countStr} Live-Sender aus ${regionName} plus vollen Zugang zu 30.235 weltweiten Kanälen und ${totalVod} Filmen & Serien.`,
          },
          {
            question: `Kann ich ${countryName} IPTV kostenlos testen?`,
            answer: `Ja, fordern Sie einen kostenlosen 6-Stunden ${countryName} IPTV Test ohne Kreditkarte direkt per WhatsApp (${wa}) an.`,
          },
          {
            question: `Auf welchen Geräten funktioniert das ${countryName} IPTV Abo?`,
            answer: `${countryName} IPTV funktioniert auf Firestick 4K, Samsung & LG Smart TVs, Apple TV, Android TV, iOS, Android, Windows und Mac mit TiviMate, IPTV Smarters Pro oder IBO Player.`,
          },
        ],
        breadcrumbHome: 'Startseite',
        breadcrumbChannels: 'IPTV Senderliste',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV Live-Senderliste 4K — Royal British IPTV UK`,
        itemListName: `${countryName} IPTV Live-Sender`,
        broadcastLineupName: `${countryName} IPTV Live TV`,
      };

    case 'es':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} Canales ${countryName} IPTV en Vivo 4K | Royal British IPTV`,
        metaDescription: `Disfruta de ${countStr} canales ${countryName} IPTV en vivo${
          sampleNames ? ` incluyendo ${sampleNames}` : ''
        } en 4K UHD y Full HD. Suscripción ${countryName} IPTV sin cortes con EPG de 7 días y activación por WhatsApp.`,
        keywords: [
          `${countryName} IPTV`,
          `IPTV ${countryName}`,
          `canales ${countryName} IPTV`,
          `suscripción ${countryName} IPTV`,
          `mejor IPTV ${countryName}`,
          `${countryName} IPTV 4K`,
          `deportes ${countryName} IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · Streaming 4K Anti-Freeze`,
        h1: `${countryName} IPTV — ${countStr} Canales ${countryName} IPTV en Vivo (4K y HD)`,
        subtitle: `Accede a ${countStr} canales ${countryName} IPTV en directo, ${totalVod} películas y series VOD y guía EPG de 7 días — suscripción ${countryName} IPTV activada en 3 minutos por WhatsApp.`,
        overviewHeading: `Suscripción ${countryName} IPTV 4K — Lista Completa de Canales ${countryName} IPTV`,
        overviewParagraphs: [
          `Nuestro servicio ${countryName} IPTV te ofrece ${countStr} canales ${countryName} IPTV en vivo (${regionName}) en 4K Ultra HD y Full HD a 60fps, con deportes en directo, noticias, cine y ${totalVod} películas y series bajo demanda.`,
          `Compatible con Amazon Firestick 4K, Smart TV Samsung y LG, Apple TV, Android TV, TiviMate e IPTV Smarters Pro, tu plan ${countryName} IPTV admite hasta 4 dispositivos (20% de descuento por pantalla adicional) con prueba gratuita de 6 horas vía WhatsApp (${wa}).`,
        ],
        tagsHeading: `Etiquetas y Paquetes ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Canales ${countryName} IPTV`,
          `Suscripción ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `Deportes ${countryName} IPTV`,
          `Mejor ${countryName} IPTV`,
        ],
        liveChannelsHeading: `Canales ${countryName} IPTV en Vivo`,
        moviesHeading: `Películas ${countryName} IPTV`,
        seriesHeading: `Series ${countryName} IPTV`,
        moreCountriesHeading: 'Explorar Más Países IPTV',
        faqHeading: `Preguntas Frecuentes sobre ${countryName} IPTV`,
        faqs: [
          {
            question: `¿Cuántos canales incluye ${countryName} IPTV?`,
            answer: `El directorio ${countryName} IPTV ofrece ${countStr} canales en vivo de ${regionName}, además de 30.235 canales internacionales y ${totalVod} películas y series.`,
          },
          {
            question: `¿Puedo probar ${countryName} IPTV gratis antes de contratar?`,
            answer: `Sí, solicita una prueba gratuita de 6 horas de ${countryName} IPTV sin tarjeta de crédito escribiendo por WhatsApp (${wa}).`,
          },
          {
            question: `¿En qué dispositivos funciona ${countryName} IPTV?`,
            answer: `${countryName} IPTV funciona en Firestick 4K, Smart TV Samsung y LG, Apple TV, Android TV, móviles y PC mediante TiviMate, IPTV Smarters Pro o IBO Player.`,
          },
        ],
        breadcrumbHome: 'Inicio',
        breadcrumbChannels: 'Lista de Canales IPTV',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Lista de Canales ${countryName} IPTV en Vivo 4K — Royal British IPTV UK`,
        itemListName: `Canales ${countryName} IPTV en Vivo`,
        broadcastLineupName: `${countryName} IPTV TV en Vivo`,
      };

    case 'pt':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} Canais ${countryName} IPTV ao Vivo 4K | Royal British IPTV`,
        metaDescription: `Assista a ${countStr} canais ${countryName} IPTV ao vivo${
          sampleNames ? ` incluindo ${sampleNames}` : ''
        } em 4K UHD e Full HD. Assinatura ${countryName} IPTV anti-travamento com EPG de 7 dias e ativação via WhatsApp.`,
        keywords: [
          `${countryName} IPTV`,
          `IPTV ${countryName}`,
          `canais ${countryName} IPTV`,
          `assinatura ${countryName} IPTV`,
          `melhor IPTV ${countryName}`,
          `${countryName} IPTV 4K`,
          `esportes ${countryName} IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · Streaming 4K Anti-Freeze`,
        h1: `${countryName} IPTV — ${countStr} Canais ${countryName} IPTV ao Vivo (4K & HD)`,
        subtitle: `Explore ${countStr} canais ${countryName} IPTV ao vivo, ${totalVod} filmes e séries VOD e guia EPG de 7 dias — assinatura ${countryName} IPTV ativada em 3 minutos pelo WhatsApp.`,
        overviewHeading: `Assinatura ${countryName} IPTV 4K — Lista Completa de Canais ${countryName} IPTV`,
        overviewParagraphs: [
          `Nosso serviço ${countryName} IPTV oferece ${countStr} canais ${countryName} IPTV ao vivo (${regionName}) em 4K Ultra HD e Full HD 60fps, com esportes ao vivo, notícias, entretenimento e ${totalVod} filmes e séries sob demanda.`,
          `Compatível com Amazon Firestick 4K, Smart TVs Samsung e LG, Apple TV, Android TV, TiviMate e IPTV Smarters Pro, o plano ${countryName} IPTV suporta até 4 telas (20% OFF por dispositivo extra) com teste grátis de 6 horas via WhatsApp (${wa}).`,
        ],
        tagsHeading: `Tags e Pacotes ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Canais ${countryName} IPTV`,
          `Assinatura ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `Esportes ${countryName} IPTV`,
          `Melhor ${countryName} IPTV`,
        ],
        liveChannelsHeading: `Canais ${countryName} IPTV ao Vivo`,
        moviesHeading: `Filmes ${countryName} IPTV`,
        seriesHeading: `Séries ${countryName} IPTV`,
        moreCountriesHeading: 'Explorar Mais Países IPTV',
        faqHeading: `Perguntas Frequentes sobre ${countryName} IPTV`,
        faqs: [
          {
            question: `Quantos canais estão incluídos em ${countryName} IPTV?`,
            answer: `O diretório ${countryName} IPTV inclui ${countStr} canais ao vivo (${regionName}), além de 30.235 canais globais e ${totalVod} filmes e séries.`,
          },
          {
            question: `Posso testar ${countryName} IPTV gratuitamente?`,
            answer: `Sim, solicite um teste gratuito de 6 horas de ${countryName} IPTV sem cartão de crédito via WhatsApp (${wa}).`,
          },
          {
            question: `Quais dispositivos funcionam com ${countryName} IPTV?`,
            answer: `${countryName} IPTV é compatível com Firestick 4K, Smart TVs Samsung e LG, Apple TV, Android TV, iOS, Android e PC usando TiviMate, IPTV Smarters Pro ou IBO Player.`,
          },
        ],
        breadcrumbHome: 'Início',
        breadcrumbChannels: 'Lista de Canais IPTV',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Lista de Canais ${countryName} IPTV ao Vivo 4K — Royal British IPTV UK`,
        itemListName: `Canais ${countryName} IPTV ao Vivo`,
        broadcastLineupName: `${countryName} IPTV TV ao Vivo`,
      };

    case 'pl':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} Kanałów ${countryName} IPTV Na Żywo 4K | Royal British IPTV`,
        metaDescription: `Oglądaj ${countStr} kanałów ${countryName} IPTV na żywo${
          sampleNames ? ` w tym ${sampleNames}` : ''
        } w 4K UHD i Full HD. Subskrypcja ${countryName} IPTV Anti-Freeze z EPG 7 dni i aktywacją WhatsApp.`,
        keywords: [
          `${countryName} IPTV`,
          `kanały ${countryName} IPTV`,
          `subskrypcja ${countryName} IPTV`,
          `najlepsze ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `${countryName} sport IPTV`,
          `${countryName} TV na żywo IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · Streaming 4K Anti-Freeze`,
        h1: `${countryName} IPTV — ${countStr} Kanałów ${countryName} IPTV Na Żywo (4K & HD)`,
        subtitle: `Oglądaj ${countStr} kanałów ${countryName} IPTV na żywo, ${totalVod} filmów i seriali VOD oraz przewodnik EPG 7 dni — subskrypcja ${countryName} IPTV aktywowana w 3 minuty na WhatsApp.`,
        overviewHeading: `Subskrypcja ${countryName} IPTV 4K — Pełna Lista Kanałów ${countryName} IPTV`,
        overviewParagraphs: [
          `Usługa ${countryName} IPTV zapewnia natychmiastowy dostęp do ${countStr} kanałów ${countryName} IPTV na żywo (${regionName}) w jakości 4K UHD i Full HD 60fps — w tym sport na żywo, wiadomości, filmy i ${totalVod} tytułów VOD.`,
          `${countryName} IPTV działa płynnie na Firestick 4K, Samsung & LG Smart TV, Apple TV, Android TV, TiviMate oraz IPTV Smarters Pro (do 4 urządzeń z 20% rabatem na dodatkowe ekrany) wraz z darmowym 6-godzinnym testem na WhatsApp (${wa}).`,
        ],
        tagsHeading: `Tagi i Pakiety ${countryName} IPTV`,
        tags: [
          `${countryName} IPTV`,
          `Kanały ${countryName} IPTV`,
          `Subskrypcja ${countryName} IPTV`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Najlepsze ${countryName} IPTV`,
        ],
        liveChannelsHeading: `Kanały ${countryName} IPTV Na Żywo`,
        moviesHeading: `Filmy ${countryName} IPTV`,
        seriesHeading: `Seriale ${countryName} IPTV`,
        moreCountriesHeading: 'Przeglądaj Inne Kraje IPTV',
        faqHeading: `Najczęstsze Pytania o ${countryName} IPTV`,
        faqs: [
          {
            question: `Ile kanałów zawiera pakiet ${countryName} IPTV?`,
            answer: `Katalog ${countryName} IPTV obejmuje ${countStr} kanałów na żywo z regionu ${regionName} oraz 30 235 kanałów ze świata i ${totalVod} filmów i seriali.`,
          },
          {
            question: `Czy mogę za darmo przetestować ${countryName} IPTV?`,
            answer: `Tak, zamów darmowy 6-godzinny test ${countryName} IPTV bez karty przez WhatsApp (${wa}).`,
          },
          {
            question: `Na jakich urządzeniach działa ${countryName} IPTV?`,
            answer: `${countryName} IPTV obsługuje Firestick 4K, Samsung i LG Smart TV, Apple TV, Android TV, smartfony i komputery przez TiviMate, IPTV Smarters Pro i IBO Player.`,
          },
        ],
        breadcrumbHome: 'Strona główna',
        breadcrumbChannels: 'Lista Kanałów IPTV',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `Lista Kanałów ${countryName} IPTV Na Żywo 4K — Royal British IPTV UK`,
        itemListName: `Kanały ${countryName} IPTV Na Żywo`,
        broadcastLineupName: `${countryName} IPTV TV Na Żywo`,
      };

    case 'hu':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} Élő ${countryName} IPTV Csatorna 4K | Royal British IPTV`,
        metaDescription: `Nézz ${countStr} élő ${countryName} IPTV csatornát${
          sampleNames ? ` köztük ${sampleNames}` : ''
        } 4K UHD és Full HD minőségben. Akadásmentes ${countryName} IPTV előfizetés 7 napos EPG-vel és WhatsApp aktiválással.`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV csatornák`,
          `${countryName} IPTV előfizetés`,
          `legjobb ${countryName} IPTV`,
          `${countryName} IPTV 4K`,
          `${countryName} sport IPTV`,
          `${countryName} élő TV IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · 4K Anti-Freeze Streaming`,
        h1: `${countryName} IPTV — ${countStr} Élő ${countryName} IPTV Csatorna (4K & HD)`,
        subtitle: `Élvezd a ${countStr} élő ${countryName} IPTV csatornát, ${totalVod} VOD filmet és sorozatot, valamint a 7 napos EPG műsorújságot — ${countryName} IPTV aktiválás 3 perc alatt WhatsAppon.`,
        overviewHeading: `${countryName} IPTV Előfizetés 4K — Teljes ${countryName} IPTV Csatornalista`,
        overviewParagraphs: [
          `A ${countryName} IPTV csomag azonnali hozzáférést nyújt ${countStr} élő ${countryName} IPTV csatornához (${regionName}) 4K Ultra HD és 60fps Full HD minőségben — élő sport, hírek, filmcsatornák és ${totalVod} VOD tartalom.`,
          `A ${countryName} IPTV előfizetés tökéletesen fut Firestick 4K, Samsung és LG Smart TV, Apple TV, Android TV, TiviMate és IPTV Smarters Pro alkalmazásokon, akár 4 eszközön (20% kedvezmény minden extra eszközre) és ingyenes 6 órás WhatsApp próbával (${wa}).`,
        ],
        tagsHeading: `${countryName} IPTV Címkék és Csomagok`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV Csatornák`,
          `${countryName} IPTV Előfizetés`,
          `${countryName} IPTV 4K UHD`,
          `${countryName} Sport IPTV`,
          `Legjobb ${countryName} IPTV`,
        ],
        liveChannelsHeading: `Élő ${countryName} IPTV Csatornák`,
        moviesHeading: `${countryName} IPTV Filmek`,
        seriesHeading: `${countryName} IPTV Sorozatok`,
        moreCountriesHeading: 'További Országok IPTV Listái',
        faqHeading: `Gyakori Kérdések — ${countryName} IPTV`,
        faqs: [
          {
            question: `Hány csatornát tartalmaz a ${countryName} IPTV csomag?`,
            answer: `A ${countryName} IPTV lista ${countStr} élő csatornát tartalmaz (${regionName}), továbbá hozzáférést a teljes 30 235 globális csatornához és ${totalVod} filmhez és sorozathoz.`,
          },
          {
            question: `Kipróbálhatom ingyen a ${countryName} IPTV szolgáltatást?`,
            answer: `Igen, kérj ingyenes 6 órás ${countryName} IPTV próbát bankkártya nélkül WhatsAppon (${wa}).`,
          },
          {
            question: `Milyen eszközökön működik a ${countryName} IPTV?`,
            answer: `A ${countryName} IPTV működik Firestick 4K, Samsung és LG Smart TV, Apple TV, Android TV, telefon és PC eszközökön TiviMate, IPTV Smarters Pro vagy IBO Player segítségével.`,
          },
        ],
        breadcrumbHome: 'Kezdőlap',
        breadcrumbChannels: 'IPTV Csatornalista',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV Élő Csatornalista 4K — Royal British IPTV UK`,
        itemListName: `Élő ${countryName} IPTV Csatornák`,
        broadcastLineupName: `${countryName} IPTV Élő TV`,
      };

    case 'zh':
      return {
        metaTitle: `${countryName} IPTV — ${countStr} 个 ${countryName} IPTV 4K 直播频道 | Royal British IPTV`,
        metaDescription: `畅看 ${countStr} 个 ${countryName} IPTV 高清直播频道${
          sampleNames ? `（含 ${sampleNames}）` : ''
        }，支持 4K UHD 防卡顿播放、7天 EPG 节目单及 WhatsApp 3分钟极速开通。`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV 频道`,
          `${countryName} IPTV 订阅`,
          `最佳 ${countryName} IPTV`,
          `${countryName} 4K IPTV`,
          `${countryName} 体育 IPTV`,
          `${countryName} 直播电视 IPTV`,
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · 4K 防卡顿直播`,
        h1: `${countryName} IPTV — ${countStr} 个 ${countryName} IPTV 直播频道（4K 与全高清）`,
        subtitle: `立即解锁 ${countStr} 个 ${countryName} IPTV 直播频道、${totalVod} 部点播电影剧集与 7 天 EPG 指南 — 通过 WhatsApp 3 分钟开通 ${countryName} IPTV 订阅。`,
        overviewHeading: `${countryName} IPTV 4K 订阅 — ${countryName} IPTV 完整直播频道指南`,
        overviewParagraphs: [
          `我们的 ${countryName} IPTV 服务为您带来 ${countStr} 个来自 ${regionName} 的 ${countryName} IPTV 直播频道，提供 4K 超清与 60fps 全高清画质，涵盖体育直播、新闻资讯、影视综艺以及 ${totalVod} 部点播电影和剧集。`,
          `${countryName} IPTV 全面兼容 Amazon Firestick 4K、三星与 LG 智能电视、Apple TV、Android TV、TiviMate 与 IPTV Smarters Pro，支持最多 4 台设备同时观看（每增一台享 8 折），并可通过 WhatsApp (${wa}) 免费领取 6 小时试用。`,
        ],
        tagsHeading: `${countryName} IPTV 关键词与频道标签`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV 频道`,
          `${countryName} IPTV 订阅`,
          `${countryName} 4K IPTV`,
          `${countryName} 体育 IPTV`,
          `最佳 ${countryName} IPTV`,
        ],
        liveChannelsHeading: `${countryName} IPTV 直播频道`,
        moviesHeading: `${countryName} IPTV 电影`,
        seriesHeading: `${countryName} IPTV 剧集`,
        moreCountriesHeading: '浏览更多国家 IPTV 频道',
        faqHeading: `${countryName} IPTV 常见问题`,
        faqs: [
          {
            question: `${countryName} IPTV 包含多少个直播频道？`,
            answer: `${countryName} IPTV 目录提供 ${countStr} 个 ${regionName} 直播频道，同时包含全球 30,235 个直播频道与 ${totalVod} 部点播影视。`,
          },
          {
            question: `订阅前可以免费试用 ${countryName} IPTV 吗？`,
            answer: `可以，通过 WhatsApp (${wa}) 即可免信用卡领取 6 小时 ${countryName} IPTV 免费试用。`,
          },
          {
            question: `${countryName} IPTV 支持哪些设备和播放器？`,
            answer: `支持 Firestick 4K、Samsung/LG 智能电视、Apple TV、Android TV、手机及电脑，兼容 TiviMate、IPTV Smarters Pro 和 IBO Player。`,
          },
        ],
        breadcrumbHome: '首页',
        breadcrumbChannels: 'IPTV 频道列表',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV 4K 直播频道列表 — Royal British IPTV UK`,
        itemListName: `${countryName} IPTV 直播频道`,
        broadcastLineupName: `${countryName} IPTV 直播电视`,
      };

    case 'en':
    default:
      return {
        metaTitle: `${countryName} IPTV — ${countStr} Live ${countryName} IPTV Channels (4K) | Royal British IPTV`,
        metaDescription: `Stream ${countStr} live ${countryName} IPTV channels${
          sampleNames ? ` including ${sampleNames}` : ''
        } in 4K UHD & Full HD. Reliable ${countryName} IPTV subscription with 7-day EPG, anti-freeze UK/EU servers & instant WhatsApp activation.`,
        keywords: [
          `${countryName} IPTV`,
          `${countryName} IPTV channels`,
          `${countryName} IPTV subscription`,
          `best ${countryName} IPTV`,
          `${countryName} live TV IPTV`,
          `${countryName} 4K IPTV`,
          `${countryName} sports IPTV`,
          `watch ${countryName} IPTV online`,
          'United Kingdom IPTV & British IPTV Subscription Plans',
          'Royal British IPTV UK',
        ],
        badge: `${countryName} IPTV · ${regionName} · 4K Anti-Freeze Lineup`,
        h1: `${countryName} IPTV — ${countStr} Live ${countryName} IPTV Channels (4K & Full HD)`,
        subtitle: `Watch ${countStr} live ${countryName} IPTV channels, ${totalVod} on-demand movies & series, and a full 7-day EPG — instant ${countryName} IPTV subscription activation via WhatsApp.`,
        overviewHeading: `Best ${countryName} IPTV Subscription — Complete ${countryName} IPTV Channels Directory`,
        overviewParagraphs: [
          `Royal British IPTV UK delivers a high-stability ${countryName} IPTV lineup featuring ${countStr} live ${countryName} IPTV channels from ${regionName} in 4K Ultra HD and 60fps Full HD. Every ${countryName} IPTV subscription includes national live TV, live sports, news, cinema, and ${totalVod} VOD movies & boxsets alongside our United Kingdom IPTV & British IPTV Subscription Plans.`,
          `Stream ${countryName} IPTV on Amazon Firestick 4K, Samsung & LG Smart TVs, Apple TV 4K, Android TV, TiviMate, and IPTV Smarters Pro across up to 4 simultaneous devices (20% off every extra device). Request a free 6-hour ${countryName} IPTV test pass with zero credit card via WhatsApp (${wa}).`,
        ],
        tagsHeading: `${countryName} IPTV Tags & Popular Searches`,
        tags: [
          `${countryName} IPTV`,
          `${countryName} IPTV Channels`,
          `${countryName} IPTV Subscription`,
          `4K ${countryName} IPTV`,
          `${countryName} Sports IPTV`,
          `Best ${countryName} IPTV`,
        ],
        liveChannelsHeading: `Live ${countryName} IPTV Channels`,
        moviesHeading: `${countryName} IPTV Movies`,
        seriesHeading: `${countryName} IPTV Series`,
        moreCountriesHeading: 'Explore More Country IPTV Channels',
        faqHeading: `${countryName} IPTV — Frequently Asked Questions`,
        faqs: [
          {
            question: `How many live channels are included with ${countryName} IPTV?`,
            answer: `Our ${countryName} IPTV directory includes ${countStr} live channels from ${regionName}, plus full access to all 30,235 global live IPTV feeds and ${totalVod} on-demand movies & series.`,
          },
          {
            question: `Can I get a free trial for ${countryName} IPTV before subscribing?`,
            answer: `Yes — message our 24/7 UK WhatsApp team (${wa}) for a free 6-hour ${countryName} IPTV trial pass with no credit card required.`,
          },
          {
            question: `Which devices work with a ${countryName} IPTV subscription?`,
            answer: `${countryName} IPTV works on Amazon Firestick 4K/Max, Samsung & LG Smart TVs, Apple TV 4K, Android TV, iOS, Android, Windows, and macOS via TiviMate, IPTV Smarters Pro, and IBO Player.`,
          },
        ],
        breadcrumbHome: 'Home',
        breadcrumbChannels: 'IPTV Channel List',
        breadcrumbCountry: `${countryName} IPTV`,
        ogImageAlt: `${countryName} IPTV Live Channels List 4K — Royal British IPTV UK`,
        itemListName: `${countryName} IPTV Live Channels`,
        broadcastLineupName: `${countryName} IPTV Live TV`,
      };
  }
}
