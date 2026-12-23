import ServicePageTemplate from '@/components/ServicePageTemplate';
import StandardServiceBody from '@/components/services/StandardServiceBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['web-design-development'];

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

export default function WebDesignDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About Web Design & Development"
      ctaHeading="Launch a Website Built to Convert"
      ctaSubtext="Share your goals or current site link and we will reply with a clear redesign or build plan."
      buttonText="Start My Website"
    >
      <StandardServiceBody service={service} />
    </ServicePageTemplate>
  );
}
