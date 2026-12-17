import ServiceNavbar from '@/components/ServiceNavbar';
import ServiceFooter from '@/components/ServiceFooter';
import ServiceKineticBanner from '@/components/ServiceKineticBanner';
import MethodologyPageBody from '@/components/MethodologyPageBody';

export const metadata = {
  title: 'Engineering Methodology | Clear Weekly Delivery & Ownership | Atherminds',
  description:
    'Discover the Atherminds 4-stage software engineering methodology—Analyze, Architect, Execute weekly working demos, and Optimize for 99.99% reliability with 100% ownership.',
  keywords: [
    'Software Engineering Methodology',
    'Agile Weekly Software Delivery',
    'Custom Software Process',
    'Zero Downtime Launch Process',
    'Atherminds Methodology',
  ],
  alternates: { canonical: '/methodology' },
  openGraph: {
    title: 'Engineering Methodology | Atherminds',
    description:
      'Clear plan, clickable designs first, weekly live demos, and 100% source code ownership.',
    url: 'https://atherminds.com/methodology',
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Methodology | Atherminds',
    description: 'Clear plan, clickable designs first, weekly live demos, and 100% source code ownership.',
    creator: '@atherminds',
  },
  robots: { index: true, follow: true },
};

export default function MethodologyPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://atherminds.com' },
      { '@type': 'ListItem', position: 2, name: 'Methodology', item: 'https://atherminds.com/methodology' },
    ],
  };

  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-[#f7f9fb]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ServiceNavbar />

      <main className="flex-1 flex flex-col">
        {/* COMMON ROYAL OCEAN BLUE COMPACT BANNER */}
        <ServiceKineticBanner
          order="HOW WE WORK"
          title="Engineering Methodology"
          subtitle="Clear plan, clickable previews first, and live working software shared every week."
          icon="cycle"
          metricLabel="VISIBILITY"
          metricValue="WEEKLY DEMOS"
          ctaLabel="Get Roadmap"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        {/* COMPLETELY UNIQUE BODY SECTIONS */}
        <MethodologyPageBody />
      </main>

      <ServiceFooter />
    </div>
  );
}
