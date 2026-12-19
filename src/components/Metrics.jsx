import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';

const PERFORMANCE_BARS = [
  {
    label: 'System Uptime (99.99%)',
    status: 'Operational',
    badgeClass: 'bg-sage-mist text-sage-deep border border-sage/25',
    barClass: 'bg-sage-deep',
    percent: '99.9%',
  },
  {
    label: 'Query Execution < 5ms',
    status: 'Optimized',
    badgeClass: 'bg-cobalt-mist text-cobalt border border-cobalt/20',
    barClass: 'bg-cobalt',
    percent: '95%',
  },
  {
    label: 'Resource Utilization',
    status: 'Nominal',
    badgeClass: 'bg-mist text-slate-ink border border-line',
    barClass: 'bg-ink',
    percent: '68%',
  },
];

const SPECS = [
  { label: 'Deployment Model', value: 'Client-Owned Cloud', icon: 'dns' },
  { label: 'Data Protection', value: 'Daily Backups', icon: 'hard_drive' },
  { label: 'Network Layer', value: 'TLS 1.3 / CDN', icon: 'network_check' },
  { label: 'Encryption', value: 'AES-256 GCM', icon: 'lock' },
];

export default function Metrics() {
  return (
    <section
      id="specs"
      className="section-pad relative bg-mist text-ink border-b border-line"
    >
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left column: metrics */}
        <div className="lg:col-span-6 space-y-6">
          <SectionHeader
            eyebrow="Reliability Standards"
            title="Uncompromising"
            highlight="Performance"
            description="Built for zero-downtime business operations so critical workflows stay fast and dependable under peak load."
          />

          <Card variant="flat" className="p-6 sm:p-8 space-y-6">
            {PERFORMANCE_BARS.map((metric) => (
              <div key={metric.label} className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                    {metric.label}
                  </span>
                  <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${metric.badgeClass}`}>
                    {metric.status}
                  </span>
                </div>
                <div className="h-2 w-full bg-mist rounded-full overflow-hidden border border-line">
                  <div
                    className={`h-full rounded-full ${metric.barClass}`}
                    style={{ width: metric.percent }}
                  />
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Right column: specs table */}
        <div className="lg:col-span-6">
          <Card variant="flat" className="p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 pb-4 mb-2 border-b border-line">
              <h3 className="type-h3 text-ink">Infrastructure Specs</h3>
              <span className="text-xs font-semibold text-sage-deep bg-sage-mist border border-sage/25 px-3 py-1 rounded-full">
                Production Ready
              </span>
            </div>

            <table className="w-full text-left border-collapse">
              <tbody>
                {SPECS.map((item, index) => (
                  <tr
                    key={item.label}
                    className={index === SPECS.length - 1 ? '' : 'border-b border-line'}
                  >
                    <td className="py-4 pr-3 text-sm text-slate-ink font-medium">
                      <span className="inline-flex items-center gap-2.5">
                        <Icon name={item.icon} className="text-cobalt text-lg shrink-0" />
                        <span>{item.label}</span>
                      </span>
                    </td>
                    <td className="py-4 pl-3 text-sm sm:text-base text-ink font-bold text-right font-mono">
                      {item.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
    </section>
  );
}
