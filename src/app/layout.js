import './globals.css';
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { COMPANY } from '@/data/company';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://atherminds.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Atherminds | Custom Software, ERPNext & Tally Sync in Mangaluru, India',
  description:
    'Custom software studio in Mangaluru, Karnataka building ERPNext implementations, Tally ERP sync, web portals, mobile apps, and cloud automation—100% client-owned.',
  keywords: [
    'ERPNext Implementation India',
    'Tally ERP Sync',
    'Custom Software Development Mangaluru',
    'Web Design Mangalore',
    'Web Design Mangaluru',
    'Web Applications Karnataka',
    'Mobile App Development India',
    'API Integration Automation',
    'Cloud Solutions AWS GCP',
    'Atherminds',
  ],
  authors: [{ name: 'Atherminds' }],
  creator: 'Atherminds',
  publisher: 'Atherminds',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Atherminds | Custom Software, ERPNext & Tally Sync',
    description:
      'Custom software, ERPNext implementation, Tally sync, and web & mobile apps built in Mangaluru, India—100% client-owned.',
    url: SITE_URL,
    siteName: 'Atherminds',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atherminds | Custom Software, ERPNext & Tally Sync',
    description:
      'Custom software, ERPNext implementation, Tally sync, and web & mobile apps built in Mangaluru, India—100% client-owned.',
    creator: '@atherminds',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: '#0E1A33',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: SITE_URL,
    email: COMPANY.email,
    description: COMPANY.tagline,
    address: {
      '@type': 'PostalAddress',
      ...(COMPANY.streetAddress ? { streetAddress: COMPANY.streetAddress } : {}),
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.state,
      addressCountry: 'IN',
    },
    ...(COMPANY.phone ? { telephone: COMPANY.phone } : {}),
    ...(COMPANY.sameAs.length > 0 ? { sameAs: COMPANY.sameAs } : {}),
  };

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY.name,
    url: SITE_URL,
    email: COMPANY.email,
    ...(COMPANY.phone ? { telephone: COMPANY.phone } : {}),
    description: COMPANY.tagline,
    address: {
      '@type': 'PostalAddress',
      ...(COMPANY.streetAddress ? { streetAddress: COMPANY.streetAddress } : {}),
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.state,
      addressCountry: 'IN',
    },
    ...(COMPANY.geo.latitude && COMPANY.geo.longitude
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: COMPANY.geo.latitude,
            longitude: COMPANY.geo.longitude,
          },
        }
      : {}),
    areaServed: [
      { '@type': 'City', name: 'Mangalore' },
      { '@type': 'City', name: 'Mangaluru' },
      { '@type': 'State', name: 'Karnataka' },
      { '@type': 'Country', name: 'India' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software, Web Design & Digital Growth Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Web Design & Development',
            url: `${SITE_URL}/services/web-design-development`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Digital Marketing',
            url: `${SITE_URL}/services/digital-marketing`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SEO',
            url: `${SITE_URL}/services/seo`,
          },
        },
      ],
    },
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY.name,
    url: SITE_URL,
  };

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${bricolageGrotesque.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col relative overflow-x-hidden font-sans bg-paper text-ink m-0 p-0">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-[10px] focus:bg-cobalt focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
