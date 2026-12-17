import ServicePageTemplate from '@/components/ServicePageTemplate';
import ApiAutomationBody from '@/components/services/ApiAutomationBody';
import { servicesMap } from '@/data/servicesData';

const service = servicesMap['api-integration-automation'];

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

export default function ApiIntegrationAutomationPage() {
  return (
    <ServicePageTemplate
      service={service}
      faqHeading="How Your Apps Connect Seamlessly"
      ctaHeading="Connect Your Systems Live"
      ctaSubtext="Drop your email and we will send a clear, custom plan to connect your tools automatically."
      buttonText="Connect Systems"
    >
      <ApiAutomationBody />
    </ServicePageTemplate>
  );
}
