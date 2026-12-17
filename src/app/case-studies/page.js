import ServiceNavbar from '@/components/ServiceNavbar';
import ServiceFooter from '@/components/ServiceFooter';
import ServiceKineticBanner from '@/components/ServiceKineticBanner';
import CaseStudiesPageBody from '@/components/CaseStudiesPageBody';

export const metadata = {
  title: 'Case Studies | ERPNext, Tally Sync, AI Planner, CRM & E-Commerce | Atherminds',
  description:
    'Explore real business software case studies by Atherminds: ERPNext implementation, Tally ERP sync, AI curriculum & lesson planner, HubSpot-style lead follow-up dashboard, and SEO-ready e-commerce.',
  keywords: [
    'ERPNext Implementation Case Study',
    'Tally ERP Sync Automation',
    'AI Curriculum Lesson Planner',
    'Custom Lead Follow Up CRM Dashboard',
    'SEO Ready Ecommerce Development',
    'Atherminds Case Studies',
  ],
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: 'Case Studies | Real Business Software & SEO Platforms | Atherminds',
    description:
      'ERPNext implementation, Tally ERP sync, AI lesson planner, custom CRM dashboard, and SEO-optimized e-commerce.',
    url: 'https://atherminds.com/case-studies',
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies | Atherminds',
    description:
      'ERPNext implementation, Tally sync, AI lesson planner, custom CRM, and SEO-ready e-commerce.',
    creator: '@atherminds',
  },
  robots: { index: true, follow: true },
};

export default function CaseStudiesPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://atherminds.com' },
      { '@type': 'ListItem', position: 2, name: 'Case Studies', item: 'https://atherminds.com/case-studies' },
    ],
  };

  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-[#f7f9fb]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <ServiceNavbar />

      <main className="flex-1 flex flex-col">
        <ServiceKineticBanner
          order="CASE STUDIES"
          title="Real Client Work"
          subtitle="ERPNext systems, Tally accounting sync, AI planning tools, CRM dashboards, and SEO-ready e-commerce."
          icon="work_history"
          metricLabel="PORTFOLIO"
          metricValue="5 CORE BUILDS"
          ctaLabel="Start a Project"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        <CaseStudiesPageBody />
      </main>

      <ServiceFooter />
    </div>
  );
}
