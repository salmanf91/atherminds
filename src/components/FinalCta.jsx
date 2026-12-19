'use client';

import Link from 'next/link';

const DIRECT_PROMISES = [
  {
    icon: 'engineering',
    title: 'Direct Engineer Access',
    desc: 'Speak directly with the architects designing and shipping your build—no sales layers.',
  },
  {
    icon: 'event_repeat',
    title: 'Weekly Friday Previews',
    desc: 'Test real working software every week instead of waiting months in the dark.',
  },
  {
    icon: 'verified_user',
    title: 'Your Cloud & Source Code',
    desc: 'Deployed in your own AWS, Google Cloud, or server accounts with zero lock-in.',
  },
];

export default function FinalCta() {
  return (
    <section
      id="final-cta"
      className="py-16 md:py-24 px-5 sm:px-6 md:px-12 relative overflow-hidden bg-gradient-to-br from-[#011c40] via-[#06396b] to-[#04473b] text-white"
    >
      {/* Subtle Ambient Light Glows */}
      <div className="absolute -top-24 left-1/4 w-[480px] h-[480px] bg-[#3b82f6]/18 blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/5 w-[440px] h-[440px] bg-[#13AA70]/16 blur-[130px] pointer-events-none" />

      {/* Flowing Curved SVG Contour Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none opacity-25"
        fill="none"
      >
        <path
          d="M-60,240 C260,70 620,300 980,120 C1220,10 1360,160 1500,70"
          stroke="#7dd3fc"
          strokeWidth="2"
        />
        <path
          d="M-60,290 C320,140 680,330 1040,170 C1260,70 1380,200 1500,120"
          stroke="#9df5ba"
          strokeWidth="1.5"
        />
      </svg>

      <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* LEFT (7 cols): Open Editorial Headline & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
            Ready to build software your business actually owns?
          </h2>

          <p className="text-base sm:text-lg text-blue-100/85 max-w-2xl leading-relaxed">
            Whether you need custom software, ERPNext implementation, Tally sync, a lead follow-up dashboard, or an SEO-ready storefront—talk directly with our engineering team.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white hover:bg-[#d8e2ff] text-[#011c40] font-extrabold text-sm sm:text-base transition-colors inline-flex items-center gap-2.5 shadow-lg group"
              style={{
                clipPath: 'polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
              }}
            >
              <span>Contact Engineering</span>
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </Link>

            <Link
              href="/case-studies"
              className="text-sm sm:text-base font-bold text-[#7dd3fc] hover:text-white underline decoration-[#7dd3fc]/40 underline-offset-4 transition-colors inline-flex items-center gap-1.5"
            >
              <span>View Case Studies</span>
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </Link>
          </div>
        </div>

        {/* RIGHT (5 cols): Open 3-Item Guarantee Stream (Zero Boxes, Zero Circles) */}
        <div className="lg:col-span-5 space-y-7">
          {DIRECT_PROMISES.map((item, idx) => (
            <div
              key={item.title}
              className={`flex items-start gap-4 ${idx === 1 ? 'sm:pl-6' : ''}`}
            >
              <div className="flex items-center gap-2.5 pt-1 shrink-0">
                <span className="w-2 h-2 rotate-45 bg-[#7dd3fc]" />
                <span className="material-symbols-outlined text-[#7dd3fc] text-2xl">
                  {item.icon}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-blue-100/75 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
