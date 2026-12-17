import ServicePageTemplate from '@/components/ServicePageTemplate';
import CustomSoftwareBody from '@/components/services/CustomSoftwareBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['custom-software-development'];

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

export default function CustomSoftwareDevelopmentPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About Custom Business Software"
      ctaHeading="Replace Manual Workarounds Today"
      buttonText="Get Free Plan"
    >
      <CustomSoftwareBody />
    </ServicePageTemplate>
  );
}
