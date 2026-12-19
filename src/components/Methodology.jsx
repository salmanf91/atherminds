'use client';

import Link from 'next/link';

const STEPS = [
  {
    num: '01',
    title: 'Analyze',
    icon: 'analytics',
    description:
      'Shadow real daily workflows first—spotting manual bottlenecks before sketching screens.',
  },
  {
    num: '02',
    title: 'Architect',
    icon: 'design_services',
    description:
      'Approve clickable screen previews upfront and plan a clean, scalable system structure.',
  },
  {
    num: '03',
    title: 'Execute',
    icon: 'code',
    description:
      'Test real working software every Friday via live preview links with automated checks.',
  },
  {
    num: '04',
    title: 'Optimize',
    icon: 'monitoring',
    description:
      'Zero-downtime data migration, 2-minute staff guides, and 100% client code ownership.',
  },
];

export default function Methodology() {
  return (
    <section
      id="methodology"
      className="py-16 md:py-24 px-5 sm:px-6 md:px-12 relative overflow-hidden bg-gradient-to-br from-[#002618] via-[#043b2c] to-[#07304d] text-white"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute -top-24 left-1/4 w-[440px] h-[440px] bg-[#13AA70]/16 blur-[125px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/5 w-[440px] h-[440px] bg-[#3b82f6]/15 blur-[125px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-14">
        {/* Clean Header (Zero Pill Badges) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Our 4-Stage Methodology
            </h2>
            <p className="text-sm sm:text-lg text-emerald-50/80 leading-relaxed">
              Clear plans, clickable previews before coding, and working software shared every Friday—never months in the dark.
            </p>
          </div>

          <Link
            href="/methodology"
            className="self-start md:self-auto px-6 py-3 bg-white hover:bg-[#d8e2ff] text-[#002618] text-xs sm:text-sm font-extrabold transition-colors inline-flex items-center gap-2 shrink-0 group shadow-lg"
            style={{
              clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
            }}
          >
            <span>Explore Full Process</span>
            <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Open 4-Stage Curved Wave Flow (Zero Boxes, Zero Circles, Zero Straight Lines) */}
        <div className="relative pb-4">
          {/* Flowing Curved SVG Spine Behind Gems (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1400 180"
            preserveAspectRatio="none"
            className="hidden md:block absolute inset-x-0 top-0 w-full h-36 pointer-events-none opacity-35"
            fill="none"
          >
            <path
              d="M 40 30 Q 240 95, 420 42 T 780 65 T 1140 36 T 1360 72"
              stroke="#7dd3fc"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-9 gap-y-10 relative z-10">
            {STEPS.map((step, idx) => (
              <div
                key={step.num}
                className={`space-y-4 group ${idx % 2 === 1 ? 'md:translate-y-5' : ''}`}
              >
                {/* Diamond-Cut Frosted Glass Gem */}
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rotate-45 rounded-[7px] bg-white/15 backdrop-blur-md shadow-[0_10px_28px_-8px_rgba(0,0,0,0.45)] group-hover:bg-white transition-all duration-300 flex items-center justify-center shrink-0">
                    <span className="-rotate-45 material-symbols-outlined text-[#9df5ba] group-hover:text-[#002618] text-xl transition-colors">
                      {step.icon}
                    </span>
                  </div>
                </div>

                {/* Title + Curved Micro-Wave Underline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl font-extrabold text-white tracking-tight">
                    {step.title}
                  </h3>
                  <svg
                    viewBox="0 0 120 10"
                    className="w-20 h-2 text-[#9df5ba]/65"
                    fill="none"
                  >
                    <path
                      d="M2 7 Q 32 1, 64 6 T 118 3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="text-xs sm:text-sm text-emerald-50/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
