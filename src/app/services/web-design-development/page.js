import ServicePageTemplate from '@/components/ServicePageTemplate';
import WebDesignBody from '@/components/services/WebDesignBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['web-design-development'];
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://atherminds.com';

export const metadata = {
  title: service.meta.title,
  description: service.meta.description,
  keywords: service.meta.keywords,
  alternates: { canonical: `/services/${service.slug}` },
  openGraph: {
    title: service.meta.title,
    description: service.meta.description,
    url: `${siteUrl}/services/${service.slug}`,
    siteName: 'Atherminds',
    locale: 'en_IN',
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

const MANGALORE_AREA_SERVED = [
  { '@type': 'City', name: 'Mangalore' },
  { '@type': 'City', name: 'Mangaluru' },
  { '@type': 'State', name: 'Karnataka' },
  { '@type': 'Country', name: 'India' },
];

export default function WebDesignDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About Web Design in Mangalore & Development"
      ctaHeading="Launch a Fast Website Built to Convert"
      ctaSubtext="Share your goals or current site link and our Mangalore (Mangaluru) team will reply with a clear redesign or build plan."
      buttonText="Start My Website"
      areaServed={MANGALORE_AREA_SERVED}
    >
      <WebDesignBody />
    </ServicePageTemplate>
  );
}
