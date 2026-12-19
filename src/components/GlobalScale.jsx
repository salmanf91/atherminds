'use client';

import Link from 'next/link';

export default function GlobalScale() {
  return (
    <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 relative overflow-hidden bg-gradient-to-br from-[#002618] via-[#043b2c] to-[#07304d] text-white">
      <div className="absolute -top-24 left-1/4 w-[440px] h-[440px] bg-[#13AA70]/18 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/5 w-[440px] h-[440px] bg-[#3b82f6]/15 blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-16 relative z-10">
        {/* Left Column: Frosted Metric Display */}
        <div className="w-full md:w-1/2">
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl p-6 md:p-8 min-h-[310px] flex items-center justify-center relative overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]">
            <div
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at center, #9df5ba 1.5px, transparent 1.5px)',
                backgroundSize: '22px 22px',
              }}
            />

            {/* 4 Stat Tiles */}
            <div className="relative z-10 grid grid-cols-2 gap-6 md:gap-8 text-center w-full bg-white/[0.06] backdrop-blur-md p-6 md:p-8 rounded-xl border border-white/10">
              <div className="p-2">
                <p className="text-4xl md:text-5xl font-extrabold mb-1 text-[#9df5ba]">
                  24
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-50/75">
                  Global Data Centers
                </p>
              </div>
              <div className="p-2">
                <p className="text-4xl md:text-5xl font-extrabold mb-1 text-[#7dd3fc]">
                  150+
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-50/75">
                  Enterprise Clients
                </p>
              </div>
              <div className="p-2">
                <p className="text-4xl md:text-5xl font-extrabold mb-1 text-white">
                  9
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-50/75">
                  Availability Zones
                </p>
              </div>
              <div className="p-2">
                <p className="text-4xl md:text-5xl font-extrabold mb-1 text-[#9df5ba]">
                  0
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-50/75">
                  Data Breaches
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Copy & Link */}
        <div className="w-full md:w-1/2 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full w-fit border border-white/15 text-[#9df5ba] text-xs font-semibold uppercase tracking-wider">
            High Density Footprint
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Global Scale. <br />
            <span className="text-[#7dd3fc]">Local Precision.</span>
          </h2>

          <p className="text-base md:text-lg text-emerald-50/85 leading-relaxed">
            Our distributed network architecture ensures that your data and applications are always available, with minimal latency, regardless of where your users are located. We deploy across isolated availability zones to guarantee absolute fault tolerance.
          </p>

          <Link
            href="/company"
            className="inline-flex items-center gap-2 text-[#9df5ba] hover:text-white transition-colors w-fit font-bold text-sm group"
          >
            <span>Explore Company &amp; Security Standards</span>
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
