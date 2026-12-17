import './globals.css';
import Script from 'next/script';

export const metadata = {
  metadataBase: new URL('https://atherminds.com'),
  title: 'Atherminds - Engineering Intelligence at Scale',
  description: 'Architecting robust, high-performance infrastructure for the modern enterprise. We translate complex data challenges into streamlined, resilient software ecosystems.',
  keywords: [
    'Atherminds',
    'Engineering Intelligence',
    'Generative AI Integration',
    'Custom Software Architecture',
    'Big Data Engineering',
    'Enterprise Data Lakes',
    'Zero-Trust Security',
    'High Availability Infrastructure'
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

const tailwindConfigScript = `
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          "surface-bright": "#f7f9fb",
          "primary-container": "#006a3c",
          "primary-fixed-dim": "#82d9a0",
          "surface": "#f7f9fb",
          "on-surface": "#191c1e",
          "outline-variant": "#bccabd",
          "tertiary-fixed-dim": "#bec6e0",
          "secondary": "#0a5bbe",
          "tertiary-container": "#545c72",
          "error": "#ba1a1a",
          "on-primary": "#ffffff",
          "surface-container-highest": "#e0e3e5",
          "tertiary": "#3c4459",
          "on-secondary": "#ffffff",
          "surface-variant": "#e0e3e5",
          "surface-dim": "#d8dadc",
          "on-tertiary-fixed-variant": "#3e465b",
          "inverse-on-surface": "#eff1f3",
          "on-error": "#ffffff",
          "inverse-surface": "#2d3133",
          "on-primary-fixed": "#00210f",
          "outline": "#6f7a70",
          "inverse-primary": "#82d9a0",
          "surface-container": "#eceef0",
          "on-secondary-container": "#002f69",
          "on-tertiary": "#ffffff",
          "on-tertiary-container": "#cdd5ef",
          "surface-container-low": "#f2f4f6",
          "primary-fixed": "#9df5ba",
          "tertiary-fixed": "#dae2fc",
          "primary": "#004f2c",
          "secondary-fixed": "#d8e2ff",
          "on-error-container": "#93000a",
          "on-secondary-fixed": "#001a41",
          "on-primary-container": "#90e7ad",
          "on-secondary-fixed-variant": "#004493",
          "on-tertiary-fixed": "#131b2e",
          "on-primary-fixed-variant": "#00522d",
          "background": "#f7f9fb",
          "error-container": "#ffdad6",
          "surface-container-lowest": "#ffffff",
          "surface-tint": "#066d3e",
          "secondary-fixed-dim": "#adc6ff",
          "on-surface-variant": "#3f4941",
          "secondary-container": "#5e97fd",
          "on-background": "#191c1e",
          "surface-container-high": "#e6e8ea"
        },
        borderRadius: {
          "DEFAULT": "0.125rem",
          "lg": "0.25rem",
          "xl": "0.5rem",
          "full": "0.75rem"
        },
        spacing: {
          "margin-mobile": "16px",
          "margin-desktop": "48px",
          "gutter": "24px",
          "unit": "4px",
          "section-padding": "96px",
          "max-width": "1440px"
        },
        fontFamily: {
          "headline-lg-mobile": ["Plus Jakarta Sans", "sans-serif"],
          "headline-xl": ["Plus Jakarta Sans", "sans-serif"],
          "label-caps": ["Plus Jakarta Sans", "sans-serif"],
          "headline-md": ["Plus Jakarta Sans", "sans-serif"],
          "body-md": ["Plus Jakarta Sans", "sans-serif"],
          "label-sm": ["Plus Jakarta Sans", "sans-serif"],
          "headline-lg": ["Plus Jakarta Sans", "sans-serif"],
          "body-lg": ["Plus Jakarta Sans", "sans-serif"]
        },
        fontSize: {
          "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "700" }],
          "headline-xl": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
          "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.1em", "fontWeight": "600" }],
          "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
          "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
          "label-sm": ["13px", { "lineHeight": "18px", "fontWeight": "500" }],
          "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
          "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }]
        }
      }
    }
  };
`;

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Atherminds',
    url: 'https://atherminds.com',
    description: 'Engineering Intelligence at Scale. Architecting robust, high-performance infrastructure for modern enterprises.',
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries" />
        <script
          id="tailwind-config"
          dangerouslySetInnerHTML={{ __html: tailwindConfigScript }}
        />
        <script src="https://ajax.googleapis.com/ajax/libs/threejs/r125/three.min.js" />
      </head>
      <body className="antialiased min-h-screen flex flex-col relative overflow-x-hidden font-body-md bg-gradient-to-br from-[#f0f4f8] via-[#e6f0fa] to-[#f0fff4] m-0 p-0 pb-0 text-on-surface">
        {children}
      </body>
    </html>
  );
}
