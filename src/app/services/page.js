import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceBanner from '@/components/ServiceBanner';
import Icon from '@/components/Icon';
import Card from '@/components/ui/Card';
import { BentoGrid, BentoItem } from '@/components/ui/BentoGrid';
import { ButtonLink } from '@/components/ui/Button';
import { servicesList } from '@/data/servicesData';

export const metadata = {
  title: 'Services | Software, ERPNext, Web Design, Digital Marketing & SEO | Atherminds',
  description:
    'Explore Atherminds services: custom software, web applications, mobile apps, product engineering, cloud solutions, API automation, ERPNext, web design & development, digital marketing, and SEO.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Engineering Services | Atherminds',
    description:
      'Custom software, ERPNext implementation, Tally sync, web & mobile apps, and cloud automation.',
    url: 'https://atherminds.com/services',
    siteName: 'Atherminds',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Services | Atherminds',
    description:
      'Custom software, ERPNext implementation, Tally sync, web & mobile apps, and cloud automation.',
    creator: '@atherminds',
  },
  robots: { index: true, follow: true },
};

export default function ServicesIndexPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://atherminds.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://atherminds.com/services' },
    ],
  };

  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <Navbar overDarkHero />

      <main id="main-content" className="flex-1 flex flex-col">
        <ServiceBanner
          order="SERVICES"
          title="Engineering & Growth Services"
          subtitle="Custom software, ERPNext systems, Tally sync, web & mobile apps, cloud infrastructure, web design, digital marketing, and SEO."
          icon="layers"
          metricLabel="CAPABILITIES"
          metricValue="10 CORE SERVICES"
          ctaLabel="Start a Project"
          ctaHref="/contact"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        <section className="section-pad bg-paper">
          <div className="container-page">
            <BentoGrid>
              {servicesList.map((srv, idx) => {
                const isFeatured = idx < 2;
                const span = isFeatured ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-4';

                return (
                  <BentoItem key={srv.slug} span={span}>
                    <Link href={`/services/${srv.slug}`} className="group block h-full">
                      <Card
                        variant="elevated"
                        className={`h-full flex flex-col justify-between gap-5 ${
                          isFeatured ? 'p-7 sm:p-8' : 'p-6'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <span className="w-11 h-11 rounded-[10px] bg-cobalt-mist text-cobalt flex items-center justify-center shrink-0 group-hover:bg-cobalt group-hover:text-white transition-colors">
                              <Icon name={srv.icon} className="text-xl" />
                            </span>
                            <span className="font-mono text-xs font-semibold text-sage-deep">
                              {srv.order}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <h2 className="type-h3 text-ink group-hover:text-cobalt transition-colors">
                              {srv.name}
                            </h2>
                            <p className="type-small text-slate-ink">{srv.shortDesc}</p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-line flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt group-hover:text-cobalt-deep">
                            <span>Explore service</span>
                            <Icon
                              name="arrow_forward"
                              className="text-sm transition-transform duration-200 group-hover:translate-x-1"
                            />
                          </span>
                        </div>
                      </Card>
                    </Link>
                  </BentoItem>
                );
              })}

              <BentoItem span="md:col-span-6 lg:col-span-4">
                <Card
                  variant="dark"
                  className="h-full p-6 bg-ink bg-grain border-line-dark flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <span className="w-11 h-11 rounded-[10px] bg-white/10 border border-line-dark text-sage-soft flex items-center justify-center">
                      <Icon name="chat" className="text-xl" />
                    </span>
                    <div className="space-y-2">
                      <h2 className="type-h3 text-white">Not sure what fits?</h2>
                      <p className="type-small text-ink-muted">
                        Tell us what you are trying to automate or build and get a clear roadmap and
                        estimate within 24 hours.
                      </p>
                    </div>
                  </div>

                  <ButtonLink href="/contact" variant="primary" icon="arrow_forward" className="w-full">
                    Book Free Architecture Audit
                  </ButtonLink>
                </Card>
              </BentoItem>
            </BentoGrid>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
