import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceBanner from '@/components/ServiceBanner';
import Icon from '@/components/Icon';
import Card from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { SparkMark } from '@/components/SparkMotif';
import { COMPANY } from '@/data/company';

export const metadata = {
  title: 'Terms of Service | Atherminds',
  description:
    'Website terms of use and general project engagement terms for Atherminds.',
  alternates: {
    canonical: '/terms',
  },
  robots: { index: true, follow: true },
};

const SECTIONS = [
  {
    id: 'website-estimates',
    num: '01',
    icon: 'fact_check',
    title: 'Website Information & Estimates',
    body: 'Content, workflow illustrations, and timeline estimates on this website are provided for planning guidance. Exact scope, pricing, delivery milestones, and SLAs are governed strictly by a signed Statement of Work (SoW).',
  },
  {
    id: 'ip-ownership',
    num: '02',
    icon: 'verified_user',
    title: 'Client Code & IP Ownership',
    body: 'Upon full payment of milestone invoices defined in the Statement of Work, custom application source code and deliverables created specifically for your project belong to the client, excluding open-source dependencies and pre-existing general utilities.',
  },
  {
    id: 'confidentiality',
    num: '03',
    icon: 'lock',
    title: 'Confidentiality',
    body: 'Information marked confidential or shared under a mutually executed NDA is handled strictly for evaluating and delivering your requested software solution.',
  },
  {
    id: 'contact',
    num: '04',
    icon: 'mail',
    title: 'Contact',
    body: `Questions regarding these terms can be sent to ${COMPANY.email}.`,
  },
];

const KEY_HIGHLIGHTS = [
  { icon: 'gavel', label: 'Clear SoW terms', detail: 'Final scope and milestones are set in writing.' },
  { icon: 'code', label: '100% client IP', detail: 'Custom deliverables transfer upon milestone payment.' },
  { icon: 'security', label: 'NDA protected', detail: 'Mutual confidentiality available on request.' },
];

export default function TermsPage() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      <Navbar overDarkHero />

      <main id="main-content" className="flex-1 flex flex-col">
        <ServiceBanner
          order="LEGAL"
          title="Terms of Service"
          subtitle="General website terms and statement-of-work governance for Atherminds engagements."
          icon="gavel"
          metricLabel="LAST UPDATED"
          metricValue="DEC 2026"
          ctaLabel="Contact Us"
          ctaHref="/contact"
          parentLabel=""
          parentHref=""
          theme="ocean"
        />

        {/* Quick highlights strip */}
        <section className="py-8 px-5 sm:px-6 md:px-12 bg-mist border-b border-line">
          <div className="container-page grid grid-cols-1 md:grid-cols-3 gap-4">
            {KEY_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-3.5 p-4 rounded-[12px] bg-white border border-line"
              >
                <span className="w-10 h-10 rounded-[10px] bg-cobalt-mist text-cobalt flex items-center justify-center shrink-0">
                  <Icon name={item.icon} className="text-lg" />
                </span>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-bold text-ink">{item.label}</p>
                  <p className="text-xs text-slate-ink leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Two-column editorial legal layout */}
        <section className="section-pad bg-paper">
          <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky sidebar navigation */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <Card variant="flat" className="p-6 space-y-4">
                <div className="flex items-center gap-2 type-mono-label text-sage-deep">
                  <SparkMark className="w-3.5 h-3.5 shrink-0" />
                  <span>On This Page</span>
                </div>

                <nav aria-label="Terms of service sections" className="space-y-1">
                  {SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-sm font-medium text-slate-ink hover:text-cobalt hover:bg-cobalt-mist/60 transition-colors"
                    >
                      <span className="font-mono text-xs font-bold text-cobalt">{sec.num}</span>
                      <span>{sec.title}</span>
                    </a>
                  ))}
                </nav>

                <div className="pt-4 border-t border-line flex items-center justify-between text-xs">
                  <span className="text-slate-ink">Related document</span>
                  <Link
                    href="/privacy"
                    className="font-semibold text-cobalt hover:text-cobalt-deep hover:underline underline-offset-4"
                  >
                    Privacy Policy →
                  </Link>
                </div>
              </Card>

              <Card variant="dark" className="p-6 bg-ink bg-grain border-line-dark space-y-3">
                <span className="type-mono-label text-sage-soft block">Jurisdiction &amp; Office</span>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {COMPANY.legalName} operates from {COMPANY.streetAddress ? `${COMPANY.streetAddress}, ` : ''}
                  {COMPANY.displayLocation}.
                </p>
                <div className="space-y-1.5 text-sm pt-1">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="block font-semibold text-white hover:text-sage-soft transition-colors"
                  >
                    {COMPANY.email}
                  </a>
                  {COMPANY.phone && COMPANY.phoneHref && (
                    <a
                      href={COMPANY.phoneHref}
                      className="block font-semibold text-white hover:text-sage-soft transition-colors"
                    >
                      {COMPANY.phone}
                    </a>
                  )}
                </div>
              </Card>
            </aside>

            {/* Numbered terms cards */}
            <div className="lg:col-span-8 space-y-5">
              {SECTIONS.map((sec) => (
                <Card
                  key={sec.id}
                  id={sec.id}
                  variant="elevated"
                  className="p-6 sm:p-8 scroll-mt-28 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-11 h-11 rounded-[10px] bg-cobalt-mist text-cobalt flex items-center justify-center shrink-0">
                        <Icon name={sec.icon} className="text-xl" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-sage-deep block">
                          Section {sec.num}
                        </span>
                        <h2 className="type-h3 text-ink">{sec.title}</h2>
                      </div>
                    </div>
                  </div>

                  <p className="type-body text-slate-ink max-w-none">{sec.body}</p>
                </Card>
              ))}

              {/* Bottom CTA card */}
              <Card
                variant="flat"
                className="p-6 sm:p-8 bg-mist border-line flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-ink">Ready to review a sample Statement of Work?</h3>
                  <p className="text-sm text-slate-ink">
                    Reach out and we will share our delivery structure, timeline, and milestone plan.
                  </p>
                </div>
                <ButtonLink href="/contact" variant="primary" icon="arrow_forward" className="shrink-0">
                  Start a Conversation
                </ButtonLink>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
