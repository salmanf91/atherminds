import ServiceNavbar from '@/components/ServiceNavbar';
import ServiceFooter from '@/components/ServiceFooter';
import ServiceKineticBanner from '@/components/ServiceKineticBanner';
import ServiceWaveFaqAndCta from '@/components/ServiceWaveFaqAndCta';
import { servicesList } from '@/data/servicesData';

/**
 * Common inner-page shell (Header + Royal Ocean Blue Banner + Organic Wave FAQ + #131b2e CTA + Footer)
 * wrapping unique, service-specific interactive sections passed via `children`.
 */
export default function ServicePageTemplate({
  service,
  faqHeading,
  ctaHeading,
  ctaSubtext,
  buttonText,
  children,
}) {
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
      { '@type': 'ListItem', position: 2, name: service.name, item: canonicalUrl },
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
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-[#f7f9fb]">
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

      <ServiceNavbar />

      <main className="flex-1 flex flex-col">
        {/* COMMON ROYAL OCEAN BLUE COMPACT BANNER */}
        <ServiceKineticBanner
          order={service.order}
          title={service.name}
          subtitle={service.shortDesc}
          icon={service.icon}
          codeLabel={service.slug.replace(/-/g, '_').slice(0, 12).toUpperCase()}
          metricLabel="RELIABILITY"
          metricValue="99.99% ONLINE"
          ctaLabel="Get Estimate"
          theme="ocean"
        />

        {/* SERVICE-SPECIFIC INTERACTIVE SECTIONS */}
        {children}

        {/* UNIFIED ORGANIC WAVE FAQ + #131b2e CTA BAND */}
        <ServiceWaveFaqAndCta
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

      <ServiceFooter />
    </div>
  );
}
