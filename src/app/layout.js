import './globals.css';
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from 'next/font/google';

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
  themeColor: '#0E1A33',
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
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${bricolageGrotesque.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col relative overflow-x-hidden font-sans bg-paper text-ink m-0 p-0">
        {children}
      </body>
    </html>
  );
}
