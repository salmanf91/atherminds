import { Suspense } from 'react';
import ServiceNavbar from '@/components/ServiceNavbar';
import ServiceFooter from '@/components/ServiceFooter';
import ServiceBanner from '@/components/ServiceBanner';
import ContactPageBody from '@/components/ContactPageBody';

export const metadata = {
  title: 'Contact Engineering | Start Your Project | Atherminds',
  description:
    'Get in touch with Atherminds for custom software development, fast web portals, mobile apps, cloud upgrades, or workflow automation. Receive a clear scope and plan within 24 hours.',
  keywords: [
    'Contact Atherminds',
    'Software Development Consultation',
    'Custom Software Quote',
    'Web and Mobile App Engineering Contact',
    'Atherminds',
  ],
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Engineering | Atherminds',
    description:
      'Tell us what you are building—receive a clear project roadmap and estimate within 24 hours.',
    url: 'https://atherminds.com/contact',
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Engineering | Atherminds',
    description: 'Tell us what you are building—receive a clear project roadmap within 24 hours.',
    creator: '@atherminds',
  },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://atherminds.com' },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://atherminds.com/contact' },
    ],
  };

  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ServiceNavbar />

      <main className="flex-1 flex flex-col">
        {/* Page banner */}
        <ServiceBanner
          order="CONTACT"
          title="Contact Engineering"
          subtitle="Share your workflow goal or product idea—we respond within 24 hours with a clear step-by-step plan."
          icon="mail"
          metricLabel="REPLY SLA"
          metricValue="WITHIN 24 HRS"
          ctaLabel="Send Brief"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        {/* Contact intake workflow */}
        <Suspense fallback={null}>
          <ContactPageBody />
        </Suspense>
      </main>

      <ServiceFooter />
    </div>
  );
}
