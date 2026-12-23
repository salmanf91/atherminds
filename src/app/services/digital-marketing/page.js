import ServicePageTemplate from '@/components/ServicePageTemplate';
import StandardServiceBody from '@/components/services/StandardServiceBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['digital-marketing'];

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

export default function DigitalMarketingPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="Answers About Digital Marketing"
      ctaHeading="Turn Ad Spend Into Qualified Enquiries"
      ctaSubtext="Tell us who you want to reach and we will outline a practical channel and tracking plan."
      buttonText="Plan My Campaign"
    >
      <StandardServiceBody service={service} />
    </ServicePageTemplate>
  );
}
