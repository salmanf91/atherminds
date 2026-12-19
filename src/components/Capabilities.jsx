'use client';

import Link from 'next/link';
import { servicesList } from '@/data/servicesData';

const WAVE_OFFSETS = [
  'lg:translate-y-0',
  'lg:translate-y-5',
  'lg:translate-y-1',
  'lg:translate-y-6',
  'lg:translate-y-2',
  'lg:translate-y-6',
  'lg:translate-y-1',
];

export default function Capabilities() {
  return (
    <section
      id="solutions"
      className="py-16 md:py-24 px-5 sm:px-6 md:px-12 relative overflow-hidden bg-gradient-to-br from-[#002f69] via-[#0a5bbe] to-[#00210f]"
    >
      {/* Background Dot Matrix Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Dynamic Animated Energy Waves */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <svg height="100%" preserveAspectRatio="none" width="100%" xmlns="http://www.w3.org/2000/svg">
          <path
            className="energy-line"
            d="M-100 100 C 200 300, 400 -100, 800 200 S 1200 100, 1500 300"
            fill="none"
            stroke="url(#grad1)"
            strokeWidth="4"
          />
          <path
            className="energy-line"
            d="M-100 200 C 300 0, 500 400, 900 100 S 1300 400, 1600 200"
            fill="none"
            stroke="url(#grad2)"
            strokeWidth="3"
            style={{ animationDuration: '7s' }}
          />
          <path
            className="energy-line"
            d="M0 300 C 400 100, 600 500, 1000 200 S 1400 0, 1800 400"
            fill="none"
            stroke="url(#grad3)"
            strokeWidth="2"
            style={{ animationDuration: '9s' }}
          />
          <defs>
            <linearGradient id="grad1" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="grad2" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#9df5ba" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#9df5ba" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#9df5ba" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="grad3" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#adc6ff" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#adc6ff" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#adc6ff" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
        {/* Centered Editorial Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Core Engineering Services
          </h2>
          <p className="text-sm sm:text-lg text-white/80 leading-relaxed">
            Custom software, SEO-ready web &amp; mobile apps, ERPNext, and automation built around how your business operates.
          </p>
        </div>

        {/* Undulating Sculptural Constellation Stream (Zero Boxes, Zero Circles, Zero Tabs) */}
        <div className="relative pb-6">
          {/* Connecting Curved Constellation Spline Behind Gems (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1400 360"
            preserveAspectRatio="none"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none opacity-25"
            fill="none"
          >
            <path
              d="M 40 36 Q 220 96, 390 44 T 740 86 T 1090 46 T 1360 88"
              stroke="#7dd3fc"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <path
              d="M 40 232 Q 220 290, 390 242 T 740 286 T 1090 244 T 1360 282"
              stroke="#d8e2ff"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-9 gap-y-12 relative z-10">
            {servicesList.map((srv, idx) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className={`group relative block space-y-3.5 transition-all duration-300 hover:-translate-y-1.5 ${
                  WAVE_OFFSETS[idx] || ''
                }`}
              >
                {/* Soft Radial Aura on Hover (No Rectangular Box) */}
                <div
                  className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(ellipse at 30% 20%, rgba(125, 211, 252, 0.16) 0%, transparent 70%)',
                  }}
                />

                {/* Diamond-Cut Frosted Glass Gem (No Circle, No Box) */}
                <div className="relative flex items-center gap-4">
                  <div className="w-11 h-11 rotate-45 rounded-[7px] bg-gradient-to-br from-white/25 to-white/[0.06] backdrop-blur-md shadow-[0_10px_28px_-6px_rgba(0,0,0,0.4)] group-hover:from-[#7dd3fc] group-hover:to-white group-hover:shadow-[0_0_28px_rgba(125,211,252,0.55)] transition-all duration-300 flex items-center justify-center shrink-0">
                    <span className="-rotate-45 material-symbols-outlined text-white group-hover:text-[#002f69] text-xl transition-colors">
                      {srv.icon}
                    </span>
                  </div>
                </div>

                {/* Title + Curved Micro-Wave Underline */}
                <div className="relative space-y-1.5 pt-1">
                  <h3 className="text-lg sm:text-xl font-extrabold text-white group-hover:text-[#7dd3fc] transition-colors leading-snug">
                    {srv.name}
                  </h3>
                  <svg
                    viewBox="0 0 140 10"
                    className="w-24 h-2.5 text-[#7dd3fc]/60 group-hover:text-white transition-colors"
                    fill="none"
                  >
                    <path
                      d="M2 7 Q 38 1, 74 6 T 138 3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="relative text-xs sm:text-sm text-white/75 leading-relaxed">
                  {srv.shortDesc}
                </p>

                <span className="relative inline-flex items-center gap-1.5 text-xs font-bold text-[#d8e2ff] group-hover:text-white transition-colors pt-0.5">
                  <span>Explore</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1.5 transition-transform">
                    arrow_forward
                  </span>
                </span>
              </Link>
            ))}

            {/* 8th Slot: "Not sure what fits?" — Luminous Halo & Chamfered CTA */}
            <Link
              href="/contact"
              className="group relative block space-y-3.5 lg:translate-y-6 transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Soft Halo Glow */}
              <div
                className="absolute -inset-5 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(ellipse at 35% 30%, rgba(125, 211, 252, 0.22) 0%, transparent 72%)',
                }}
              />

              <div className="relative flex items-center gap-4">
                <div className="w-11 h-11 rotate-45 rounded-[7px] bg-white shadow-[0_0_30px_rgba(255,255,255,0.4)] group-hover:bg-[#7dd3fc] transition-all duration-300 flex items-center justify-center shrink-0">
                  <span className="-rotate-45 material-symbols-outlined text-[#002f69] text-xl">
                    chat
                  </span>
                </div>
              </div>

              <div className="relative space-y-1.5 pt-1">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#d8e2ff] group-hover:text-white transition-colors leading-snug">
                  Not sure what fits?
                </h3>
                <svg
                  viewBox="0 0 140 10"
                  className="w-24 h-2.5 text-white/80"
                  fill="none"
                >
                  <path
                    d="M2 7 Q 38 1, 74 6 T 138 3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p className="relative text-xs sm:text-sm text-white/85 leading-relaxed">
                Share your workflow goal and our engineers will recommend the cleanest path forward.
              </p>

              <div className="relative pt-1">
                <span
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-white group-hover:bg-[#d8e2ff] text-[#002f69] text-xs font-extrabold transition-colors"
                  style={{
                    clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
                  }}
                >
                  <span>Talk to Engineering</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
