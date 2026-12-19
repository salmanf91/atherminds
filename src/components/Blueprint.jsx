import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';

const PRINCIPLES = [
  {
    icon: 'hub',
    title: 'Modular Service Topology',
    desc: 'Decoupled services allowing independent scaling, predictable updates, and isolated fault domains.',
  },
  {
    icon: 'water_drop',
    title: 'Unified Operational Data',
    desc: 'Clean, structured repositories linking ERPNext, Tally, CRM, and analytics with a single source of truth.',
  },
  {
    icon: 'security',
    title: 'Zero-Trust Security',
    desc: 'Role-based identity verification, encrypted traffic, and audit trails for every user, API, and device.',
  },
];

const NODES = [
  {
    icon: 'api',
    title: 'API Gateway',
    meta: 'Rate limited & auth',
    span: 'col-span-1',
    accent: 'text-cobalt-soft',
  },
  {
    icon: 'cloud_done',
    title: 'Edge Compute',
    meta: '<10ms global PoP',
    span: 'col-span-1',
    accent: 'text-sage-soft',
  },
  {
    icon: 'memory',
    title: 'Core Orchestration Engine',
    meta: 'Auto-scaling, queues & event routing',
    span: 'col-span-2',
    accent: 'text-sage-soft',
    horizontal: true,
  },
  {
    icon: 'storage',
    title: 'Immutable Storage',
    meta: 'Automated backups',
    span: 'col-span-1',
    accent: 'text-cobalt-soft',
  },
  {
    icon: 'speed',
    title: 'In-Memory Cache',
    meta: 'Sub-millisecond reads',
    span: 'col-span-1',
    accent: 'text-sage-soft',
  },
];

export default function Blueprint() {
  return (
    <section
      id="architecture"
      className="section-pad relative bg-ink bg-grain text-white border-b border-line-dark"
    >
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left column: architectural principles */}
        <div className="lg:col-span-6 space-y-8">
          <SectionHeader
            dark
            eyebrow="System Architecture"
            title="Architectural"
            highlight="Blueprint"
            description="We build on foundational principles of modern system design, ensuring your platform is future-proof, observable, and inherently scalable."
          />

          <div className="space-y-4">
            {PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-4 rounded-[12px] border border-line-dark bg-night/50"
              >
                <span className="w-10 h-10 rounded-[10px] bg-white/10 text-sage-soft flex items-center justify-center shrink-0">
                  <Icon name={item.icon} className="text-lg" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="type-small text-ink-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: clean topology diagram card */}
        <div className="lg:col-span-6">
          <Card variant="dark" className="bg-night border-line-dark p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-line-dark pb-4">
              <span className="type-mono-label text-cobalt-soft">Reference Topology</span>
              <span className="font-mono text-xs text-sage-soft">MULTI-AZ</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {NODES.map((node) => (
                <div
                  key={node.title}
                  className={`${node.span} rounded-[12px] border border-line-dark bg-ink/80 p-5 ${
                    node.horizontal
                      ? 'flex items-center gap-4 text-left'
                      : 'flex flex-col items-center justify-center text-center gap-2'
                  }`}
                >
                  <span className="w-10 h-10 rounded-[10px] bg-white/5 border border-line-dark flex items-center justify-center shrink-0">
                    <Icon name={node.icon} className={`${node.accent} text-xl`} />
                  </span>
                  <div className="space-y-0.5">
                    <span className="block text-xs sm:text-sm font-bold text-white tracking-wide">
                      {node.title}
                    </span>
                    <span className="block text-xs text-ink-muted">{node.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
