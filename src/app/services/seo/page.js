import ServicePageTemplate from '@/components/ServicePageTemplate';
import StandardServiceBody from '@/components/services/StandardServiceBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['seo'];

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

export default function SeoPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About Technical & Local SEO"
      ctaHeading="Make Your Site Easier to Find"
      ctaSubtext="Share your website URL and we will send a practical audit of technical, speed, and content opportunities."
      buttonText="Request SEO Audit"
    >
      <StandardServiceBody service={service} />
    </ServicePageTemplate>
  );
}
