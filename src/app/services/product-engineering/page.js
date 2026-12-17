import ServicePageTemplate from '@/components/ServicePageTemplate';
import ProductEngineeringBody from '@/components/services/ProductEngineeringBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['product-engineering'];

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

export default function ProductEngineeringPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About Building Your Product"
      ctaHeading="Turn Your Idea Into a Live Product"
      buttonText="Scope My Product"
    >
      <ProductEngineeringBody />
    </ServicePageTemplate>
  );
}
