import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceBanner from '@/components/ServiceBanner';
import WebAppCreativeShowcase from '@/components/WebAppCreativeShowcase';
import WebAppProcessSection from '@/components/WebAppProcessSection';
import ServiceFaqAndCta from '@/components/ServiceFaqAndCta';
import { servicesList, servicesMap } from '@/data/servicesData';

const service = servicesMap['web-applications'];

export const metadata = {
  title: service.meta.title,
  description: service.meta.description,
  keywords: service.meta.keywords,
  alternates: { canonical: `/services/${service.slug}` },
  openGraph: {
    title: service.meta.title,
    description: service.meta.description,
    url: `https://atherminds.com/services/${service.slug}`,
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: service.meta.title,
    description: service.meta.description,
    creator: '@atherminds',
  },
  robots: { index: true, follow: true },
};

export default function WebApplicationsPage() {
  const canonicalUrl = `https://atherminds.com/services/${service.slug}`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    provider: {
      '@type': 'Organization',
      name: 'Atherminds',
      url: 'https://atherminds.com',
    },
    areaServed: 'Worldwide',
    url: canonicalUrl,
    description: service.meta.description,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://atherminds.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://atherminds.com/services' },
      { '@type': 'ListItem', position: 3, name: service.name, item: canonicalUrl },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar overDarkHero />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* Page banner */}
        <ServiceBanner
          order={service.order}
          title={service.name}
          subtitle="Interactive online portals, booking tools, and fast browser apps built to win customers."
          icon="language"
          codeLabel="WEB-APPS"
          metricLabel={service.bannerMetric?.label || 'DELIVERY'}
          metricValue={service.bannerMetric?.value || 'WEEKLY DEMOS'}
          ctaLabel="Get Estimate"
          parentHref="/services"
          theme="ocean"
        />

        {/* Interactive showcase and workflow benefits */}
        <WebAppCreativeShowcase />

        {/* Step-by-step launch timeline */}
        <WebAppProcessSection />

        {/* FAQ accordion and CTA band */}
        <ServiceFaqAndCta
          faqHeading="Answers About Web Applications"
          serviceName={service.name}
          ctaHeading="Launch Your Custom Web Application"
          ctaSubtext="Drop your email and we will send a clear plan for your client portal, booking tool, or web app."
          buttonText="Plan My Web App"
          faqs={service.faqs}
          currentSlug={service.slug}
          allServices={servicesList}
        />
      </main>

      <Footer />
    </div>
  );
}
