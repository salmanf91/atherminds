import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import { BentoGrid, BentoItem } from '@/components/ui/BentoGrid';

/**
 * Reusable Theme A service page body driven directly by a service entry
 * from src/data/servicesData.js.
 */
export default function StandardServiceBody({ service }) {
  const {
    challengesHeader,
    challenges = [],
    deliverablesHeader,
    deliverables = [],
    industryOutcomes = [],
    techStack = [],
  } = service;

  return (
    <>
      {/* Challenges */}
      {challenges.length > 0 && (
        <section className="section-pad bg-paper border-b border-line">
          <div className="container-page space-y-10">
            <SectionHeader
              eyebrow={challengesHeader?.eyebrow || 'Why It Matters'}
              title={challengesHeader?.title || 'Common Bottlenecks We Solve'}
              description={challengesHeader?.subtitle}
            />

            <BentoGrid>
              {challenges.map((item) => (
                <BentoItem key={item.title} span="md:col-span-6">
                  <Card variant="elevated" className="h-full p-6 sm:p-7 space-y-3">
                    <span className="w-11 h-11 rounded-[10px] bg-cobalt-mist text-cobalt flex items-center justify-center shrink-0">
                      <Icon name={item.icon} className="text-xl" />
                    </span>
                    <h3 className="type-h3 text-ink">{item.title}</h3>
                    <p className="type-small text-slate-ink">{item.description}</p>
                  </Card>
                </BentoItem>
              ))}
            </BentoGrid>
          </div>
        </section>
      )}

      {/* Deliverables / Scope */}
      {deliverables.length > 0 && (
        <section className="section-pad bg-mist border-b border-line">
          <div className="container-page space-y-10">
            <SectionHeader
              eyebrow={deliverablesHeader?.eyebrow || 'Scope of Work'}
              title={deliverablesHeader?.title || 'What We Deliver'}
              description={deliverablesHeader?.subtitle}
            />

            <BentoGrid>
              {deliverables.map((item) => (
                <BentoItem key={item.title} span="md:col-span-6 lg:col-span-4">
                  <Card variant="elevated" className="h-full p-6 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-10 h-10 rounded-[10px] bg-cobalt-mist text-cobalt flex items-center justify-center shrink-0">
                        <Icon name={item.icon} className="text-lg" />
                      </span>
                      {item.badge && (
                        <span className="px-2.5 py-1 rounded-full bg-sage-mist border border-sage/30 font-mono text-[10px] font-semibold uppercase tracking-wider text-sage-deep">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <div className="space-y-2">
                      <h3 className="type-h3 text-ink">{item.title}</h3>
                      <p className="type-small text-slate-ink">{item.description}</p>
                    </div>
                  </Card>
                </BentoItem>
              ))}
            </BentoGrid>
          </div>
        </section>
      )}

      {/* Industry / Use-case outcomes */}
      {industryOutcomes.length > 0 && (
        <section className="section-pad bg-ink bg-grain text-white border-b border-line-dark">
          <div className="container-page space-y-10">
            <SectionHeader
              dark
              eyebrow="Who It Helps"
              title="Practical Fit Across"
              highlight="Business Types"
              description="Clear deliverables tailored to how your team attracts, informs, and converts customers."
            />

            <BentoGrid>
              {industryOutcomes.map((item) => (
                <BentoItem key={item.sector} span="md:col-span-6">
                  <Card variant="dark" className="h-full p-6 sm:p-7 bg-night/80 border-line-dark space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[10px] bg-white/10 border border-line-dark text-sage-soft flex items-center justify-center shrink-0">
                        <Icon name={item.icon} className="text-lg" />
                      </span>
                      <span className="type-mono-label text-sage-soft">{item.sector}</span>
                    </div>
                    <h3 className="type-h3 text-white">{item.solution}</h3>
                    <p className="type-small text-ink-muted">{item.impact}</p>
                  </Card>
                </BentoItem>
              ))}
            </BentoGrid>
          </div>
        </section>
      )}

      {/* Tools, Channels & Platforms */}
      {techStack.length > 0 && (
        <section className="section-pad bg-paper border-b border-line">
          <div className="container-page space-y-10">
            <SectionHeader
              eyebrow="Tools & Approach"
              title="Built With"
              highlight="Proven Standards"
              description="Transparent tools and accounts owned directly by your business."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {techStack.map((group) => (
                <Card key={group.category} variant="flat" className="p-6 space-y-3.5">
                  <h3 className="type-mono-label text-cobalt">{group.category}</h3>
                  <ul className="space-y-2">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="flex items-center gap-2 text-sm text-ink font-medium"
                      >
                        <Icon name="check_circle" className="text-sm text-sage-deep shrink-0" />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
