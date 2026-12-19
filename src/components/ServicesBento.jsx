import Link from 'next/link';
import { servicesList } from '@/data/servicesData';
import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import { BentoGrid, BentoItem } from '@/components/ui/BentoGrid';
import { ButtonLink } from '@/components/ui/Button';

export default function ServicesBento() {
  // Put ERPNext first as the largest featured tile (highlights ERPNext + Tally)
  const erpnext = servicesList.find((s) => s.slug === 'erpnext-implementation');
  const others = servicesList.filter((s) => s.slug !== 'erpnext-implementation');
  const ordered = erpnext ? [erpnext, ...others] : servicesList;

  return (
    <section
      id="solutions"
      className="section-pad bg-mist text-ink border-b border-line"
    >
      <div className="container-page space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Services"
            title="Software built around"
            highlight="your workflow"
            description="Every system is custom-scoped, shipped in weekly Friday demos, and handed over with full source code in your own cloud account."
          />

          <ButtonLink
            href="/services"
            variant="secondary"
            icon="arrow_forward"
            className="self-start md:self-auto shrink-0"
          >
            All Services
          </ButtonLink>
        </div>

        <BentoGrid>
          {ordered.map((srv, idx) => {
            const isHeroTile = idx === 0;
            const span = isHeroTile
              ? 'md:col-span-12 lg:col-span-8'
              : idx === 1
              ? 'md:col-span-6 lg:col-span-4'
              : idx <= 4
              ? 'md:col-span-6 lg:col-span-4'
              : 'md:col-span-6';

            return (
              <BentoItem key={srv.slug} span={span}>
                <Link href={`/services/${srv.slug}`} className="group block h-full">
                  <Card
                    variant={isHeroTile ? 'dark' : 'elevated'}
                    className={`h-full flex flex-col justify-between gap-6 ${
                      isHeroTile
                        ? 'p-7 sm:p-9 bg-ink bg-grain border-line-dark'
                        : 'p-6 sm:p-7'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`w-11 h-11 rounded-[10px] flex items-center justify-center shrink-0 transition-colors ${
                            isHeroTile
                              ? 'bg-white/10 border border-line-dark text-sage-soft'
                              : 'bg-cobalt-mist text-cobalt group-hover:bg-cobalt group-hover:text-white'
                          }`}
                        >
                          <Icon name={srv.icon} className="text-xl" />
                        </span>
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isHeroTile ? 'text-sage-soft' : 'text-sage-deep'
                          }`}
                        >
                          {isHeroTile ? 'FLAGSHIP · ERPNEXT + TALLY' : srv.order}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h3
                          className={`${
                            isHeroTile ? 'type-h2 text-white' : 'type-h3 text-ink group-hover:text-cobalt'
                          } transition-colors`}
                        >
                          {srv.name}
                        </h3>
                        <p
                          className={`type-small ${
                            isHeroTile ? 'text-ink-muted max-w-xl' : 'text-slate-ink'
                          }`}
                        >
                          {srv.shortDesc}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`pt-4 border-t flex items-center justify-between ${
                        isHeroTile ? 'border-line-dark' : 'border-line'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                          isHeroTile
                            ? 'text-cobalt-soft group-hover:text-white'
                            : 'text-cobalt group-hover:text-cobalt-deep'
                        }`}
                      >
                        <span>Explore {isHeroTile ? 'ERPNext & Tally Sync' : 'service'}</span>
                        <Icon
                          name="arrow_forward"
                          className="text-base transition-transform duration-200 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Card>
                </Link>
              </BentoItem>
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
