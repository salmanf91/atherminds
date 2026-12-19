import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceBanner from '@/components/ServiceBanner';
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
    title: 'About Atherminds | Custom Software & ERPNext Studio in Mangaluru',
    description:
      'Senior engineering, weekly Friday demos, and 100% client-owned software built in Mangaluru, India.',
    url: 'https://atherminds.com/company',
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Atherminds | Custom Software & ERPNext Studio in Mangaluru',
    description:
      'Senior engineering, weekly Friday demos, and 100% client-owned software built in Mangaluru, India.',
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
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Navbar overDarkHero />

      <main id="main-content" className="flex-1 flex flex-col">
        <ServiceBanner
          order="COMPANY"
          title="About Atherminds"
          subtitle="Custom software, ERPNext implementation, and Tally sync—built cleanly in Mangaluru and owned 100% by your team."
          icon="domain"
          metricLabel="DELIVERY"
          metricValue="WEEKLY DEMOS"
          ctaLabel="Work With Us"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        <CompanyPageBody />
      </main>

      <Footer />
    </div>
  );
}
