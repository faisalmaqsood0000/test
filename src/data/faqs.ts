export interface FAQItem {
  id: string;
  category: 'General' | 'Pricing & Trial' | 'Channels & Sports' | 'Setup & Technical';
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    id: 'what-is-royal-iptv',
    category: 'General',
    question: 'What is Royal British IPTV UK and how does it work?',
    answer: 'Royal British IPTV UK delivers 30,235 live UK and international television channels across 232 countries—including 617 UK live channels, 2,484 sports feeds, and 15,739 movies & series on demand—directly over your broadband connection in Full HD and 4K Ultra HD. Simply install a compatible IPTV app on your Smart TV, Firestick, phone, or streaming box and sign in with the credentials we send after activation.',
  },
  {
    id: 'how-much-cost',
    category: 'Pricing & Trial',
    question: 'How much do Royal British IPTV subscription plans cost?',
    answer: 'We offer three transparent plans with zero hidden fees: £40.00 for 6 Months, £60.00 for 12 Months (Best Value at £5.00/month), and £100.00 for 24 Months (lowest equivalent monthly rate at £4.17/month). Need multiple screens? Add up to 4 devices and receive 20% off every extra device inclusion! Every plan includes all 30,235 live channels, 15,739 movies & series, 7-day EPG, and 24/7 WhatsApp support. Pay easily via PayPal, UK Bank Transfer, or Crypto (BTC, USDT, ETH).',
  },
  {
    id: 'free-trial',
    category: 'Pricing & Trial',
    question: 'Can I test Royal British IPTV with a free trial before subscribing?',
    answer: 'Yes! We offer a free 6-hour trial with full access to live UK channels, 4K sports streams, and our 15,739 movies & series VOD library—no credit card required. Request your trial directly through our Free Trial page or WhatsApp (+44-7418-378240) and receive credentials within minutes.',
  },
  {
    id: 'compatible-devices',
    category: 'Setup & Technical',
    question: 'Which devices are compatible with Royal British IPTV UK?',
    answer: 'Royal British IPTV works on Amazon Fire TV Stick & Cube, Samsung Smart TV (Tizen), LG Smart TV (webOS), Android TV & Google TV, Nvidia Shield, Apple TV 4K, iPhone, iPad, Android phones/tablets, Windows PC, macOS, and MAG/Formuler boxes via IPTV Smarters Pro, TiviMate, IBO Player, or XCIPTV.',
  },
  {
    id: 'how-many-devices',
    category: 'General',
    question: 'How many devices can I add to one subscription plan?',
    answer: 'You can configure your Royal British IPTV subscription for 1, 2, 3, or up to 4 simultaneous devices right from our pricing section. Every additional device you add (2nd, 3rd, and 4th screen) automatically receives 20% OFF the base plan price.',
  },
  {
    id: 'how-to-start',
    category: 'Setup & Technical',
    question: 'How fast is activation after I order?',
    answer: 'Activation typically takes under 3–5 minutes. All subscription orders are placed directly via WhatsApp (+44-7418-378240), where our team immediately dispatches your payment options and Xtream Codes login (Server URL, Username, Password), M3U playlist URL, and step-by-step setup instructions.',
  },
  {
    id: 'premier-league',
    category: 'Channels & Sports',
    question: 'Are Premier League, Champions League, F1, UFC & Boxing PPV included?',
    answer: 'Yes! All major UK and European football competitions (including 3:00 PM Saturday fixtures via English-commentary international feeds), Formula 1, MotoGP, UFC, Boxing PPV cards, Rugby, Cricket, Golf, and Tennis are included in HD and 4K 60fps at no extra PPV cost.',
  },
  {
    id: 'anti-freeze',
    category: 'Setup & Technical',
    question: 'What internet speed do I need for buffer-free 4K streaming?',
    answer: 'We recommend at least 15 Mbps for Full HD (1080p) and 30–50 Mbps for 4K Ultra HD 60fps sports. Our load-balanced UK & European anti-freeze servers maintain smooth playback even during peak Premier League and Champions League matchdays.',
  },
  {
    id: 'need-vpn',
    category: 'Setup & Technical',
    question: 'Do I need a VPN with Royal British IPTV in the UK?',
    answer: 'A VPN is optional for everyday viewing on UK broadband providers (BT, Virgin Media, Sky, TalkTalk, Vodafone). However, if your ISP throttles live sports streams on matchday weekends, enabling a reputable VPN instantly restores full bandwidth.',
  },
  {
    id: 'customer-reviews',
    category: 'General',
    question: 'How do customer TV reviews work on the website?',
    answer: 'Verified subscribers can submit a review with their name, UK city, star rating, and a real photo of Royal British IPTV running on their TV. Every submission is reviewed and approved by our team before appearing publicly to keep our reviews genuine.',
  },
];
