import { servicesMap } from '@/data/servicesData';
import { SparkMark } from '@/components/SparkMotif';

export default function WhyCustomSoftware() {
  const customService = servicesMap['custom-software-development'];
  const items = (customService?.challenges || []).slice(0, 3);

  return (
    <section className="section-pad bg-ink bg-grain text-white border-b border-line-dark">
      <div className="container-page grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left editorial statement */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
          <div className="inline-flex items-center gap-2 type-mono-label text-sage-soft">
            <SparkMark className="w-3.5 h-3.5 shrink-0" />
            <span>Why Custom Software</span>
          </div>

          <h2 className="type-h1 text-white">
            Stop forcing your team to fit{' '}
            <span className="text-spark-gradient-dark">someone else&apos;s software.</span>
          </h2>

          <div className="rule-spark" aria-hidden="true" />

          <p className="type-body text-ink-muted">
            When every department tracks quotes, stock, and GST bills in different tools, growth
            turns into manual copy-pasting. Custom workflows remove the busywork without per-seat
            rent.
          </p>
        </div>

        {/* Right problem -> solution list */}
        <div className="lg:col-span-7 divide-y divide-line-dark border-y border-line-dark">
          {items.map((item, idx) => (
            <div key={item.title} className="py-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-cobalt-soft">
                  0{idx + 1}
                </span>
                <span className="h-px w-8 bg-line-dark" aria-hidden="true" />
                <span className="type-mono-label text-sage-soft">Problem → Solution</span>
              </div>

              <h3 className="type-h3 text-white">{item.title}</h3>
              <p className="type-small text-ink-muted leading-relaxed">{item.problem}</p>

              <div className="p-4 rounded-[12px] bg-night border border-line-dark space-y-1">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-sage-soft block">
                  How we solve it
                </span>
                <p className="text-sm text-white/90 leading-relaxed">{item.solution}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
