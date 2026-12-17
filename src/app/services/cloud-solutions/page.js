import ServicePageTemplate from '@/components/ServicePageTemplate';
import CloudSolutionsBody from '@/components/services/CloudSolutionsBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['cloud-solutions'];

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

export default function CloudSolutionsPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About Cloud & Server Reliability"
      ctaHeading="Keep Your Systems Fast & Online 24/7"
      buttonText="Check My Setup"
    >
      <CloudSolutionsBody />
    </ServicePageTemplate>
  );
}
