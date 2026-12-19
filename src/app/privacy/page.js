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
  title: 'Privacy Policy | Atherminds',
  description:
    'How Atherminds collects, handles, and protects project inquiry details submitted through our website.',
  alternates: {
    canonical: '/privacy',
  },
  robots: { index: true, follow: true },
};

const SECTIONS = [
  {
    id: 'information-collected',
    num: '01',
    icon: 'fact_check',
    title: 'Information We Collect',
    body: 'When you submit a project enquiry on atherminds.com, we collect the name, work email address, optional company name, optional phone number or role, selected service, and project summary you provide.',
  },
  {
    id: 'how-we-use',
    num: '02',
    icon: 'verified_user',
    title: 'How We Use Your Details',
    body: 'Enquiry information is used solely to review your software requirements, prepare architectural estimates or mutual NDAs when requested, and reply to you directly. We do not sell or rent contact details to third parties.',
  },
  {
    id: 'storage-retention',
    num: '03',
    icon: 'storage',
    title: 'Data Storage & Retention',
    body: `Enquiry emails are delivered to our engineering inbox and retained only as long as needed for project communication or active client engagements. To request deletion or correction of your contact records, email ${COMPANY.email}.`,
  },
  {
    id: 'cookies-analytics',
    num: '04',
    icon: 'sliders',
    title: 'Cookies & Analytics',
    body: 'This website avoids intrusive third-party advertising trackers. Essential server logs are used strictly for security and rate limiting on enquiry endpoints.',
  },
];

const KEY_HIGHLIGHTS = [
  { icon: 'lock', label: 'No data selling', detail: 'Never shared with brokers or advertisers.' },
  { icon: 'mail', label: 'Direct deletion', detail: `Request removal anytime via ${COMPANY.email}.` },
  { icon: 'security', label: 'Minimal tracking', detail: 'Essential security logs only.' },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="relative w-full overflow-hidden flex flex-col min-h-screen bg-paper text-ink">
      <Navbar overDarkHero />

      <main id="main-content" className="flex-1 flex flex-col">
        <ServiceBanner
          order="LEGAL"
          title="Privacy Policy"
          subtitle="How we handle enquiry details and project information shared with Atherminds."
          icon="security"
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
                <span className="w-10 h-10 rounded-[10px] bg-sage-mist text-sage-deep flex items-center justify-center shrink-0">
                  <Icon name={item.icon} className="text-lg" />
                </span>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-bold text-ink">{item.label}</p>
                  <p className="text-xs text-slate-ink leading-relaxed break-words">{item.detail}</p>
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

                <nav aria-label="Privacy policy sections" className="space-y-1">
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
                    href="/terms"
                    className="font-semibold text-cobalt hover:text-cobalt-deep hover:underline underline-offset-4"
                  >
                    Terms of Service →
                  </Link>
                </div>
              </Card>

              <Card variant="dark" className="p-6 bg-ink bg-grain border-line-dark space-y-3">
                <span className="type-mono-label text-sage-soft block">Privacy Contact</span>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Questions about your data or removal requests? Reach us directly.
                </p>
                <div className="space-y-1.5 text-sm">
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
                  <p className="text-xs text-ink-muted pt-1">
                    {COMPANY.streetAddress ? `${COMPANY.streetAddress}, ` : ''}
                    {COMPANY.displayLocation}
                  </p>
                </div>
              </Card>
            </aside>

            {/* Numbered policy cards */}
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
                  <h3 className="text-base font-bold text-ink">Need a mutual NDA before sharing details?</h3>
                  <p className="text-sm text-slate-ink">
                    Mention it in your inquiry and we will send one before any technical discovery call.
                  </p>
                </div>
                <ButtonLink href="/contact" variant="primary" icon="arrow_forward" className="shrink-0">
                  Contact Team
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
