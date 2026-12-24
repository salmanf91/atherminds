import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceBanner from '@/components/ServiceBanner';
import ServiceFaqAndCta from '@/components/ServiceFaqAndCta';
import { servicesList } from '@/data/servicesData';

/**
 * Shared layout shell for inner service pages.
 */
export default function ServicePageTemplate({
  service,
  faqHeading,
  ctaHeading,
  ctaSubtext,
  buttonText,
  areaServed = 'Worldwide',
  children,
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atherminds.com';
  const canonicalUrl = `${siteUrl}/services/${service.slug}`;

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    provider: {
      '@type': 'Organization',
      name: 'Atherminds',
      url: siteUrl,
    },
    areaServed,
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
        {/* Service header banner */}
        <ServiceBanner
          order={service.order}
          title={service.name}
          subtitle={service.shortDesc}
          icon={service.icon}
          codeLabel={service.slug.replace(/-/g, '_').slice(0, 12).toUpperCase()}
          metricLabel={service.bannerMetric?.label || 'DELIVERY'}
          metricValue={service.bannerMetric?.value || 'WEEKLY DEMOS'}
          ctaLabel="Get Estimate"
          parentHref="/services"
          theme="ocean"
        />

        {/* Service-specific body content */}
        {children}

        {/* Service FAQ and bottom CTA band */}
        <ServiceFaqAndCta
          faqHeading={faqHeading}
          serviceName={service.name}
          ctaHeading={ctaHeading}
          ctaSubtext={ctaSubtext}
          buttonText={buttonText}
          faqs={service.faqs}
          currentSlug={service.slug}
          allServices={servicesList}
        />
      </main>

      <Footer />
    </div>
  );
}
