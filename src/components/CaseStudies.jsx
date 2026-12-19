import Link from 'next/link';
import { CASE_STUDIES } from '@/data/caseStudiesData';
import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';

export default function CaseStudies() {
  const featured = CASE_STUDIES.slice(0, 4);

  return (
    <section
      id="case-studies"
      className="section-pad bg-paper text-ink border-b border-line"
    >
      <div className="container-page space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Case Studies"
            title="Real problems solved for"
            highlight="growing teams"
            description="Practical builds across ERPNext, Tally accounting sync, custom CRM dashboards, and SEO-ready storefronts."
          />

          <ButtonLink
            href="/case-studies"
            variant="secondary"
            icon="arrow_forward"
            className="self-start md:self-auto shrink-0"
          >
            View All {CASE_STUDIES.length} Case Studies
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((item) => (
            <Link key={item.id} href={item.href} className="group block h-full">
              <Card variant="elevated" className="h-full p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-sage-deep uppercase tracking-wider">
                      <span>{item.num}</span>
                      <span className="text-ink/25">·</span>
                      <span>{item.category}</span>
                    </span>
                    <span className="w-10 h-10 rounded-[10px] bg-cobalt-mist text-cobalt flex items-center justify-center shrink-0">
                      <Icon name={item.icon} className="text-lg" />
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="type-h3 text-ink group-hover:text-cobalt transition-colors">
                      {item.impact}
                    </h3>
                    <p className="text-xs font-semibold text-slate-ink uppercase tracking-wide">
                      {item.shortTitle}
                    </p>
                  </div>

                  <div className="p-4 rounded-[10px] bg-mist border border-line space-y-2 text-xs sm:text-sm">
                    <p className="text-slate-ink leading-relaxed">
                      <span className="font-bold text-ink">Problem:</span> {item.problem}
                    </p>
                    <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-sage-deep pt-1">
                      <span>{item.beforeLabel}</span>
                      <Icon name="arrow_forward" className="text-xs" />
                      <span>{item.afterLabel}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt group-hover:text-cobalt-deep">
                    <span>{item.ctaLabel}</span>
                    <Icon
                      name="arrow_forward"
                      className="text-base transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
