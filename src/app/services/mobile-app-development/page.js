import ServicePageTemplate from '@/components/ServicePageTemplate';
import MobileAppBody from '@/components/services/MobileAppBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['mobile-app-development'];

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

export default function MobileAppDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About iPhone & Android Apps"
      ctaHeading="Launch Your iOS & Android App"
      buttonText="Plan My App"
    >
      <MobileAppBody />
    </ServicePageTemplate>
  );
}
