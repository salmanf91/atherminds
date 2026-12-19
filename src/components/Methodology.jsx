import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import { ButtonLink } from '@/components/ui/Button';
import { SparkMark } from '@/components/SparkMotif';

const STEPS = [
  {
    num: '01',
    title: 'Analyze',
    icon: 'analytics',
    description:
      'Shadow real daily workflows first—spotting manual bottlenecks before sketching screens.',
  },
  {
    num: '02',
    title: 'Architect',
    icon: 'design_services',
    description:
      'Approve clickable screen previews upfront and plan a clean, scalable system structure.',
  },
  {
    num: '03',
    title: 'Execute',
    icon: 'code',
    description:
      'Test real working software every Friday via live preview links with automated checks.',
  },
  {
    num: '04',
    title: 'Optimize',
    icon: 'monitoring',
    description:
      'Zero-downtime data migration, 2-minute staff guides, and 100% client code ownership.',
  },
];

export default function Methodology() {
  return (
    <section
      id="methodology"
      className="section-pad relative bg-ink bg-grain text-white border-b border-line-dark"
    >
      <div className="container-page space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            dark
            eyebrow="How We Deliver"
            title="Our 4-Stage"
            highlight="Methodology"
            description="Clear plans, clickable previews before coding, and working software shared every Friday—never months in the dark."
          />

          <ButtonLink
            href="/methodology"
            variant="ghost"
            icon="arrow_forward"
            className="self-start md:self-auto shrink-0"
          >
            Explore Full Process
          </ButtonLink>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-5 left-6 right-6 border-t border-dashed border-line-dark"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="space-y-4 p-5 rounded-[16px] border border-line-dark bg-night/70"
              >
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-[10px] bg-ink border border-line-dark text-sage-soft flex items-center justify-center">
                    <Icon name={step.icon} className="text-xl" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-cobalt-soft">
                    <SparkMark className="w-3 h-3 shrink-0" />
                    {step.num}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="type-h3 text-white">{step.title}</h3>
                  <p className="type-small text-ink-muted">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
