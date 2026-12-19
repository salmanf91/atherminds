import './globals.css';
import { Plus_Jakarta_Sans } from 'next/font/google';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
});

export const metadata = {
  metadataBase: new URL('https://atherminds.com'),
  title: 'Atherminds - Engineering Intelligence at Scale',
  description:
    'Architecting robust, high-performance infrastructure for the modern enterprise. We translate complex data challenges into streamlined, resilient software ecosystems.',
  keywords: [
    'Atherminds',
    'Engineering Intelligence',
    'Generative AI Integration',
    'Custom Software Architecture',
    'Big Data Engineering',
    'Enterprise Data Lakes',
    'Zero-Trust Security',
    'High Availability Infrastructure',
  ],
  authors: [{ name: 'Atherminds Engineering' }],
  creator: 'Atherminds',
  publisher: 'Atherminds',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Atherminds - Engineering Intelligence at Scale',
    description: 'Architecting robust, high-performance infrastructure for the modern enterprise.',
    url: 'https://atherminds.com',
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atherminds - Engineering Intelligence at Scale',
    description: 'Architecting robust, high-performance infrastructure for the modern enterprise.',
    creator: '@atherminds',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: '#f7f9fb',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Atherminds',
    url: 'https://atherminds.com',
    description:
      'Engineering Intelligence at Scale. Architecting robust, high-performance infrastructure for modern enterprises.',
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col relative overflow-x-hidden font-body-md bg-gradient-to-br from-[#f0f4f8] via-[#e6f0fa] to-[#f0fff4] m-0 p-0 pb-0 text-on-surface">
        {children}
      </body>
    </html>
  );
}
