'use client';

import Icon from '@/components/Icon';

export default function Metrics() {
  const specs = [
    { label: 'Compute Nodes', value: '10,000+', icon: 'dns' },
    { label: 'Storage Capacity', value: '500 PB', icon: 'hard_drive' },
    { label: 'Network Backbone', value: '400 Gbps', icon: 'network_check' },
    { label: 'Encryption', value: 'AES-256 GCM', icon: 'lock' },
  ];

  return (
    <section
      id="specs"
      className="py-24 px-4 md:px-12 relative bg-mist"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Column: Live Progress Bars */}
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full w-fit border border-blue-200">
            <span className="w-2 h-2 rounded-full bg-cobalt animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-cobalt">
              Real-Time Metrics
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-ink tracking-tight">
            Uncompromising Performance
          </h2>

          <p className="text-base md:text-lg text-slate-ink mb-2 leading-relaxed">
            Our infrastructure is built for zero-downtime environments, ensuring that critical operations remain uninterrupted and highly performant under extreme synthetic and organic load.
          </p>

          <div className="space-y-6 p-6 md:p-8 border border-slate-200/80 rounded-2xl shadow-[0_14px_38px_-18px_rgba(15,27,51,0.1)] bg-white">
            {/* Stat 1 */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                  System Uptime (99.999%)
                </span>
                <span className="text-xs text-sage-deep font-bold px-2 py-0.5 rounded bg-sage/10">
                  Operational
                </span>
              </div>
              <div className="h-2.5 w-full bg-black/5 rounded-full overflow-hidden border border-black/5">
                <div
                  className="h-full bg-gradient-to-r from-sage to-sage-soft animate-fill rounded-full shadow-[0_0_10px_rgba(19,170,112,0.5)]"
                  style={{ '--target-width': '99.9%', width: '99.9%' }}
                />
              </div>
            </div>

            {/* Stat 2 */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Query Execution &lt; 5ms
                </span>
                <span className="text-xs text-cobalt font-bold px-2 py-0.5 rounded bg-blue-50">
                  Optimized
                </span>
              </div>
              <div className="h-2.5 w-full bg-black/5 rounded-full overflow-hidden border border-black/5">
                <div
                  className="h-full bg-gradient-to-r from-cobalt to-cobalt-soft animate-fill rounded-full shadow-[0_0_10px_rgba(0,88,187,0.5)]"
                  style={{ '--target-width': '95%', width: '95%', animationDelay: '0.2s' }}
                />
              </div>
            </div>

            {/* Stat 3 */}
            <div>
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink">
                  Resource Utilization
                </span>
                <span className="text-xs text-slate-ink font-bold px-2 py-0.5 rounded bg-gray-100">
                  Nominal
                </span>
              </div>
              <div className="h-2.5 w-full bg-black/5 rounded-full overflow-hidden border border-black/5">
                <div
                  className="h-full bg-gradient-to-r from-sage-deep to-sage animate-fill rounded-full shadow-[0_0_10px_rgba(0,134,78,0.5)]"
                  style={{ '--target-width': '68%', width: '68%', animationDelay: '0.4s' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tech Table */}
        <div className="p-6 md:p-8 rounded-2xl border border-slate-200/80 shadow-[0_14px_38px_-18px_rgba(15,27,51,0.1)] bg-white">
          <div className="flex items-center justify-between mb-6 border-b border-black/10 pb-4">
            <h3 className="text-2xl font-bold text-ink">
              Infrastructure Specs
            </h3>
            <span className="text-xs text-green-700 bg-green-50 px-2.5 py-1 rounded-full font-semibold border border-green-200">
              Validated Tier-IV
            </span>
          </div>

          <table className="w-full text-left border-collapse">
            <tbody>
              {specs.map((item, index) => (
                <tr
                  key={index}
                  className={`border-b border-black/5 hover:bg-black/5 transition-colors ${
                    index === specs.length - 1 ? 'border-b-0' : ''
                  }`}
                >
                  <td className="py-4 px-3 text-sm text-slate-ink font-medium flex items-center gap-2">
                    <Icon name={item.icon} className="text-gray-400 text-lg" />
                    {item.label}
                  </td>
                  <td className="py-4 px-3 text-base md:text-lg text-ink font-bold text-right tracking-tight font-mono">
                    {item.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

