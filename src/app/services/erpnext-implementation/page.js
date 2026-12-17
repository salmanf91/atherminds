import ServicePageTemplate from '@/components/ServicePageTemplate';
import ErpNextBody from '@/components/services/ErpNextBody';
import { erpnextService } from '@/data/erpnextServiceData';

export const metadata = {
  title: erpnextService.meta.title,
  description: erpnextService.meta.description,
  keywords: erpnextService.meta.keywords,
  alternates: { canonical: `/services/${erpnextService.slug}` },
  openGraph: {
    title: erpnextService.meta.title,
    description: erpnextService.meta.description,
    url: `https://atherminds.com/services/${erpnextService.slug}`,
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: erpnextService.meta.title,
    description: erpnextService.meta.description,
    creator: '@atherminds',
  },
  robots: { index: true, follow: true },
};

export default function ErpNextImplementationPage() {
  return (
    <ServicePageTemplate
      service={erpnextService}
      faqHeading="Clear Answers About ERPNext"
      ctaHeading="Plan Your ERPNext Implementation"
      ctaSubtext="Drop your email and we will send a clear, custom rollout plan for your sales, stock, and accounting teams."
      buttonText="Request Roadmap"
    >
      <ErpNextBody />
    </ServicePageTemplate>
  );
}
