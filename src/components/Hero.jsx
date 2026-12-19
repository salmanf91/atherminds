import { ButtonLink } from '@/components/ui/Button';
import { SparkMark, SparkSystemFlow } from '@/components/SparkMotif';
import Icon from '@/components/Icon';

const TRUST_POINTS = [
  { icon: 'verified_user', label: '100% source code owned' },
  { icon: 'event_repeat', label: 'Weekly Friday demos' },
  { icon: 'cloud_done', label: 'Own-cloud deployment' },
];

const SYNC_ROWS = [
  { id: 'INV-2409', party: 'Coastal Distributors', amount: '₹1,42,500', status: 'Synced to Tally' },
  { id: 'INV-2410', party: 'Karavali Traders', amount: '₹68,200', status: 'Synced to Tally' },
  { id: 'PO-1184', party: 'Udupi Hardware Hub', amount: '₹2,15,000', status: 'GST Matched' },
];

export default function Hero() {
  return (
    <section className="section-pad relative overflow-hidden bg-ink bg-grain text-white border-b border-line-dark">
      {/* Quiet Spark connector motif behind right visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-0 top-12 w-[540px] opacity-20"
      >
        <SparkSystemFlow dark className="w-full h-auto" />
      </div>

      <div className="container-page relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left column: static outcome-led headline */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 type-mono-label text-sage-soft">
            <SparkMark className="w-3.5 h-3.5 shrink-0" />
            <span>Mangaluru · Custom Software &amp; ERP</span>
          </div>

          <h1 className="type-display text-white">
            Custom software &amp; ERP{' '}
            <span className="text-spark-gradient-dark">built around your team.</span>
          </h1>

          <div className="rule-spark" aria-hidden="true" />

          <p className="type-body text-ink-muted">
            Replace scattered spreadsheets and per-seat SaaS rent with ERPNext, automatic Tally
            sync, fast web portals, and mobile apps—hosted in your own cloud and owned by you.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <ButtonLink href="/contact" variant="primary" icon="arrow_forward">
              Book Free Architecture Audit
            </ButtonLink>
            <ButtonLink href="/case-studies" variant="ghost" icon="arrow_outward">
              View Case Studies
            </ButtonLink>
          </div>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-line-dark">
            {TRUST_POINTS.map((item) => (
              <li key={item.label} className="inline-flex items-center gap-2 text-xs sm:text-sm text-ink-muted">
                <Icon name={item.icon} className="text-sage-soft text-base shrink-0" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column: layered tilted ERPNext + Tally illustrative composition */}
        {/* TODO(owner): Replace illustrative mockup with real ERPNext / Tally sync product screenshots */}
        <div className="lg:col-span-6 relative pb-6 lg:pb-10">
          <div className="relative mx-auto max-w-[560px]">
            {/* Browser frame: ERPNext workspace */}
            <div className="rounded-[16px] border border-line-dark bg-night shadow-[var(--shadow-elevated)] overflow-hidden lg:rotate-[-1.25deg] transition-transform duration-300 hover:rotate-0">
              {/* Chrome bar */}
              <div className="px-4 py-3 border-b border-line-dark flex items-center justify-between gap-3 bg-ink/80">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-sage-soft/70" />
                </div>
                <span className="font-mono text-[11px] text-ink-muted truncate">
                  erp.yourbusiness.in / billing
                </span>
                <span className="font-mono text-[10px] font-bold text-sage-soft uppercase tracking-wider shrink-0">
                  Live
                </span>
              </div>

              {/* Dashboard content */}
              <div className="p-5 sm:p-6 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-[10px] border border-line-dark bg-ink/60 space-y-1">
                    <span className="block font-mono text-[10px] text-ink-muted uppercase">Branch Stock</span>
                    <span className="block font-display text-lg font-bold text-white">3 Branches</span>
                  </div>
                  <div className="p-3 rounded-[10px] border border-line-dark bg-ink/60 space-y-1">
                    <span className="block font-mono text-[10px] text-ink-muted uppercase">GST Bills</span>
                    <span className="block font-display text-lg font-bold text-cobalt-soft">Ready</span>
                  </div>
                  <div className="p-3 rounded-[10px] border border-line-dark bg-ink/60 space-y-1">
                    <span className="block font-mono text-[10px] text-ink-muted uppercase">Seat Fees</span>
                    <span className="block font-display text-lg font-bold text-sage-soft">₹0 / mo</span>
                  </div>
                </div>

                <div className="rounded-[10px] border border-line-dark divide-y divide-line-dark bg-ink/40">
                  {SYNC_ROWS.map((row) => (
                    <div
                      key={row.id}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-[11px] text-cobalt-soft font-semibold mr-2">
                          {row.id}
                        </span>
                        <span className="text-white/90 truncate">{row.party}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline font-mono text-[11px] text-ink-muted">
                          {row.amount}
                        </span>
                        <span className="font-mono text-[10px] text-sage-soft bg-sage/15 border border-sage/30 px-2 py-0.5 rounded-full">
                          {row.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Layered mobile frame: Tally sync status */}
            <div className="hidden sm:block absolute -bottom-8 -right-4 w-[188px] rounded-[20px] border border-line-dark bg-ink shadow-[var(--shadow-elevated)] p-3.5 rotate-[2deg]">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-line-dark">
                <span className="font-mono text-[10px] text-sage-soft font-bold uppercase">
                  Tally Sync
                </span>
                <SparkMark className="w-3 h-3 shrink-0" />
              </div>
              <div className="space-y-2 text-[11px]">
                <div className="flex items-center justify-between text-ink-muted">
                  <span>Vouchers</span>
                  <span className="text-white font-semibold">Auto</span>
                </div>
                <div className="flex items-center justify-between text-ink-muted">
                  <span>Ledgers</span>
                  <span className="text-sage-soft font-semibold">Matched</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mt-1">
                  <div
                    className="h-full w-full origin-left rounded-full"
                    style={{
                      transform: 'scaleX(0.92)',
                      background: 'linear-gradient(135deg, #2F6BCB 0%, #4AA3BA 52%, #4EA775 100%)',
                    }}
                  />
                </div>
              </div>
            </div>

            <p className="mt-4 sm:mt-10 font-mono text-[11px] text-ink-muted text-right">
              Illustrative product preview
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
