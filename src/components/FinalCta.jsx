import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';
import { SparkMark } from '@/components/SparkMotif';

const DIRECT_PROMISES = [
  {
    icon: 'engineering',
    title: 'Direct Engineer Access',
    desc: 'Speak directly with the architects designing and shipping your build—no sales layers.',
  },
  {
    icon: 'event_repeat',
    title: 'Weekly Friday Previews',
    desc: 'Test real working software every week instead of waiting months in the dark.',
  },
  {
    icon: 'verified_user',
    title: 'Your Cloud & Source Code',
    desc: 'Deployed in your own AWS, Google Cloud, or server accounts with zero lock-in.',
  },
];

export default function FinalCta() {
  return (
    <section
      id="final-cta"
      className="section-pad relative bg-night bg-grain text-white"
    >
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7 space-y-6">
          <SectionHeader
            dark
            eyebrow="Start Your Build"
            title="Ready to build software your business"
            highlight="actually owns?"
            description="Whether you need custom software, ERPNext implementation, Tally sync, a lead follow-up dashboard, or an SEO-ready storefront—talk directly with our engineering team."
          />

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ButtonLink href="/contact" variant="primary" icon="arrow_forward">
              Book Free Architecture Audit
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="ghost" icon="arrow_outward">
              View Case Studies
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          {DIRECT_PROMISES.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 p-4 rounded-[12px] border border-line-dark bg-ink/60"
            >
              <div className="flex items-center gap-2 pt-0.5 shrink-0">
                <SparkMark className="w-3.5 h-3.5 shrink-0" />
                <Icon name={item.icon} className="text-cobalt-soft text-xl" />
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="type-small text-ink-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
