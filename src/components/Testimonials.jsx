import { TESTIMONIALS } from '@/data/testimonials';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';

/**
 * Renders verified client testimonials only once entries in src/data/testimonials.js
 * have `published: true` and real quote/name copy.
 */
export default function Testimonials() {
  const active = TESTIMONIALS.filter(
    (item) => item.published && item.name && item.quote
  );

  if (active.length === 0) {
    return null;
  }

  return (
    <section className="section-pad bg-mist text-ink border-b border-line">
      <div className="container-page space-y-10">
        <SectionHeader
          eyebrow="Client Feedback"
          title="Trusted by growing"
          highlight="operations teams"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {active.map((item) => (
            <Card key={item.id} variant="elevated" className="p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                {item.result && (
                  <span className="inline-block font-mono text-xs font-bold text-sage-deep bg-sage-mist border border-sage/25 px-3 py-1 rounded-full">
                    {item.result}
                  </span>
                )}
                <p className="type-small text-ink leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="pt-3 border-t border-line">
                <p className="text-sm font-bold text-ink">{item.name}</p>
                <p className="text-xs text-slate-ink">
                  {[item.role, item.company].filter(Boolean).join(', ')}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
