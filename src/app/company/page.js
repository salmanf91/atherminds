import ServiceNavbar from '@/components/ServiceNavbar';
import ServiceFooter from '@/components/ServiceFooter';
import ServiceKineticBanner from '@/components/ServiceKineticBanner';
import CompanyPageBody from '@/components/CompanyPageBody';

export const metadata = {
  title: 'About Atherminds | Software Engineering Company & Culture',
  description:
    'Learn how Atherminds builds custom software, web applications, mobile apps, and resilient cloud systems with 100% client IP ownership, weekly demos, and direct senior engineering access.',
  keywords: [
    'About Atherminds',
    'Atherminds Engineering Company',
    'Custom Software Engineering Partner',
    'Client Owned Software Architecture',
    'Atherminds',
  ],
  alternates: { canonical: '/company' },
  openGraph: {
    title: 'About Atherminds | Engineering Intelligence at Scale',
    description:
      'Senior engineering, weekly live visibility, and 100% client-owned software infrastructure.',
    url: 'https://atherminds.com/company',
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Atherminds | Engineering Intelligence at Scale',
    description:
      'Senior engineering, weekly live visibility, and 100% client-owned software infrastructure.',
    creator: '@atherminds',
  },
  robots: { index: true, follow: true },
};

export default function CompanyPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://atherminds.com' },
      { '@type': 'ListItem', position: 2, name: 'Company', item: 'https://atherminds.com/company' },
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
        <ServiceKineticBanner
          order="COMPANY"
          title="About Atherminds"
          subtitle="Precision in Infrastructure—the engineering partner behind reliable, client-owned software systems."
          icon="domain"
          metricLabel="DELIVERY"
          metricValue="150+ CLIENTS"
          ctaLabel="Work With Us"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        <CompanyPageBody />
      </main>

      <ServiceFooter />
    </div>
  );
}
