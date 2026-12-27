export type CurrencyCode = 'GBP' | 'USD' | 'EUR';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rate: number; // multiplier against GBP
}

export const CURRENCIES: Record<CurrencyCode, Currency> = {
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 1 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.28 },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 1.17 },
};

export interface Plan {
  id: string;
  duration: string;
  durationMonths: number;
  name: string;
  subtitle?: string;
  badge?: string;
  priceGBP: number;
  originalPriceLabel?: string;
  periodLabel: string;
  monthlyEquivalentGBP: number;
  connections: number;
  connectionNote?: string;
  isPopular?: boolean;
  isLifetime?: boolean;
  features: {
    text: string;
    included: boolean;
    isHighlighted?: boolean;
  }[];
}

export const PLANS: Plan[] = [
  {
    id: 'royal-6m',
    duration: '6 Months',
    durationMonths: 6,
    name: 'Royal 6 Months',
    subtitle: 'Ideal for testing a full UK football & sports season',
    priceGBP: 40.0,
    originalPriceLabel: '£63.99 / £89.99',
    periodLabel: 'every 6 months',
    monthlyEquivalentGBP: 6.67,
    connections: 1,
    connectionNote: 'Up to 4 devices · 20% OFF every extra device',
    features: [
      { text: 'Up to 4 Devices Supported (20% OFF Every Extra Device)', included: true, isHighlighted: true },
      { text: '30,235 Live UK & Global Channels Across 232 Countries', included: true },
      { text: 'Full HD & 4K Ultra HD 60fps Streaming', included: true },
      { text: '15,739 Movies & Series On-Demand Library', included: true },
      { text: '7-Day EPG Guide & UK Catch-Up TV', included: true },
      { text: 'Anti-Freeze High-Bitrate UK & EU Servers', included: true },
      { text: 'Works on Firestick, Smart TV, Android, iOS & Apple TV', included: true },
      { text: 'Instant WhatsApp Ordering & 24/7 UK Support', included: true },
    ],
  },
  {
    id: 'royal-12m',
    duration: '12 Months',
    durationMonths: 12,
    name: 'Royal 12 Months',
    subtitle: 'Our most popular British IPTV subscription for year-round viewing',
    badge: 'Best Value',
    priceGBP: 60.0,
    originalPriceLabel: '£109.99 / £154.99',
    periodLabel: 'every 12 months',
    monthlyEquivalentGBP: 5.0,
    connections: 1,
    connectionNote: 'Up to 4 devices · 20% OFF every extra device',
    isPopular: true,
    features: [
      { text: 'Up to 4 Devices Supported (20% OFF Every Extra Device)', included: true, isHighlighted: true },
      { text: 'All 30,235 Live Channels (2,484 Sports + 617 UK Feeds)', included: true, isHighlighted: true },
      { text: 'Crystal-Clear 4K Ultra HD & 60fps Matchday Streams', included: true, isHighlighted: true },
      { text: '15,739 Movies & Series On-Demand + 232 Countries', included: true, isHighlighted: true },
      { text: '7-Day EPG TV Guide & UK Catch-Up Playback', included: true },
      { text: 'Anti-Freeze 99.9% Uptime Dedicated UK Backbone', included: true, isHighlighted: true },
      { text: 'Priority 24/7 WhatsApp Activation & Live Chat Support', included: true },
      { text: 'Instant 3-Minute Setup on Any Smart Device', included: true },
    ],
  },
  {
    id: 'royal-24m',
    duration: '24 Months',
    durationMonths: 24,
    name: 'Royal 24 Months',
    subtitle: 'Lowest equivalent monthly price locked for two full years',
    badge: 'Lowest Monthly Price',
    priceGBP: 100.0,
    originalPriceLabel: '£189.99 / £299.99',
    periodLabel: 'every 24 months',
    monthlyEquivalentGBP: 4.17,
    connections: 1,
    connectionNote: 'Up to 4 devices · 20% OFF every extra device',
    features: [
      { text: 'Up to 4 Devices Supported (20% OFF Every Extra Device)', included: true, isHighlighted: true },
      { text: '24 Full Months of 30,235 Live Channels Across 232 Countries', included: true, isHighlighted: true },
      { text: 'All 4K UHD Sports, Premier League, F1, UFC & Boxing PPV', included: true, isHighlighted: true },
      { text: 'Complete 15,739 Movies & Series On-Demand Library', included: true, isHighlighted: true },
      { text: 'Full EPG Electronic Programme Guide & Catch-Up', included: true },
      { text: 'VIP Anti-Freeze Load-Balanced UK/EU Servers', included: true },
      { text: 'Dedicated Priority WhatsApp & Live Chat Support', included: true },
      { text: 'Free Device Migration Assistance Anytime', included: true },
    ],
  },
];

export const CONTACT_INFO = {
  brandName: 'Royal British IPTV UK',
  shortName: 'Royal British IPTV',
  website: 'https://royalbritishiptv.com/iptv-uk-1/',
  whatsappNumber: '+447418378240',
  whatsappDisplay: '+44-7418-378240',
  whatsappUrl: 'https://wa.me/447418378240',
  email: 'info@royalbritishiptvuk.com',
  city: 'London',
  region: 'Greater London',
  country: 'United Kingdom',
  countryCode: 'GB',
  postalCode: 'EC1A 1BB',
  streetAddress: '71-75 Shelton Street, Covent Garden',
};
