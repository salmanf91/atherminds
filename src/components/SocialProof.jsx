import { SparkMark } from '@/components/SparkMotif';

const INDUSTRIES = [
  'ERPNEXT OPERATIONS',
  'TALLY ERP SYNC',
  'AI CURRICULUM PLANNER',
  'LEAD FOLLOW-UP CRM',
  'SEO E-COMMERCE',
  'CLOUD INFRASTRUCTURE',
  'MOBILE FIELD APPS',
];

export default function SocialProof() {
  return (
    <section className="py-12 px-5 border-b border-line bg-mist overflow-hidden">
      <div className="container-page flex flex-col items-center gap-7">
        <div className="inline-flex items-center gap-2 type-mono-label text-sage-deep text-center">
          <SparkMark className="w-3.5 h-3.5 shrink-0" />
          <span>Proven Delivery Across Core Business Systems</span>
        </div>

        <div
          className="w-full relative flex overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
          }}
        >
          <div className="flex whitespace-nowrap animate-marquee gap-12 items-center w-max">
            {[...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="font-display text-xl md:text-2xl font-bold tracking-tight text-ink/35 hover:text-cobalt transition-colors select-none"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
