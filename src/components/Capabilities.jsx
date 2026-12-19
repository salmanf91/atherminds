import Link from 'next/link';
import { servicesList } from '@/data/servicesData';
import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import { BentoGrid, BentoItem } from '@/components/ui/BentoGrid';
import { ButtonLink } from '@/components/ui/Button';

export default function Capabilities() {
  return (
    <section
      id="solutions"
      className="section-pad relative bg-paper text-ink border-b border-line"
    >
      <div className="container-page space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Core Services"
            title="Engineering built around"
            highlight="how you operate"
            description="Custom software, SEO-ready web & mobile apps, ERPNext, Tally sync, and cloud automation—built for speed and 100% client ownership."
          />

          <ButtonLink
            href="/contact"
            variant="secondary"
            icon="arrow_forward"
            className="self-start md:self-auto shrink-0"
          >
            Discuss Your Scope
          </ButtonLink>
        </div>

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
                        <h3 className="type-h3 text-ink group-hover:text-cobalt transition-colors">
                          {srv.name}
                        </h3>
                        <p className="type-small text-slate-ink">
                          {srv.shortDesc}
                        </p>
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

          {/* Consultation CTA card filling the final 4-column slot */}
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
                  <h3 className="type-h3 text-white">Not sure what fits?</h3>
                  <p className="type-small text-ink-muted">
                    Share your workflow goal and our senior engineers will recommend the cleanest
                    roadmap and estimate within 24 hours.
                  </p>
                </div>
              </div>

              <ButtonLink href="/contact" variant="primary" icon="arrow_forward" className="w-full">
                Talk to Engineering
              </ButtonLink>
            </Card>
          </BentoItem>
        </BentoGrid>
      </div>
    </section>
  );
}
