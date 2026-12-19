import Link from 'next/link';
import { servicesList } from '@/data/servicesData';

const COMPANY_PILLARS = [
  {
    id: 'ownership',
    num: '01',
    tag: 'COMPLETE AUTONOMY',
    title: '100% Client-Owned Code & Cloud',
    summary:
      'Repositories, designs, and cloud accounts stay in your name from day one—zero lock-in or per-seat fees.',
    icon: 'verified_user',
    gradient: 'from-[#004f2c] to-[#13AA70]',
    stagger: 'sm:pl-0',
  },
  {
    id: 'seniors',
    num: '02',
    tag: 'DIRECT ENGINEERING',
    title: 'Senior Builders, Never Middle Layers',
    summary:
      'Work directly with the architects and engineers designing your product and integrations.',
    icon: 'engineering',
    gradient: 'from-[#0a5bbe] to-[#0371D6]',
    stagger: 'sm:pl-7',
  },
  {
    id: 'calm',
    num: '03',
    tag: 'ZERO-DOWNTIME DISCIPLINE',
    title: 'Calm, Predictable Weekly Releases',
    summary:
      'Approve clickable screens upfront, test live builds every Friday, and migrate data without downtime.',
    icon: 'speed',
    gradient: 'from-[#0f1b33] to-[#0a5bbe]',
    stagger: 'sm:pl-2',
  },
  {
    id: 'scale',
    num: '04',
    tag: 'BUILT TO LAST',
    title: 'Infrastructure That Scales Quietly',
    summary:
      'Clean architecture, sub-5ms query discipline, and AES-256 encryption built for long-term growth.',
    icon: 'hub',
    gradient: 'from-[#004f2c] to-[#0a5bbe]',
    stagger: 'sm:pl-6',
  },
];

const CULTURE_CONTRASTS = [
  {
    id: 'visibility',
    topic: 'Project Visibility',
    tilt: 'lg:-rotate-[0.8deg]',
    offset: '',
    typical: 'Months of silence with static status slides',
    atherminds: 'Clickable test links shipped every Friday',
  },
  {
    id: 'ownership',
    topic: 'Control & Licensing',
    tilt: 'lg:rotate-[0.8deg]',
    offset: 'lg:translate-y-6',
    typical: 'Vendor-locked hosting & recurring seat fees',
    atherminds: 'Your Git repo, your cloud account, ₹0 seat rent',
  },
  {
    id: 'communication',
    topic: 'Who You Talk To',
    tilt: 'lg:-rotate-[0.6deg]',
    offset: '',
    typical: 'Non-technical account layers relaying notes',
    atherminds: 'Direct access to the engineers shipping code',
  },
];

const SECURITY_ORBS = [
  {
    value: '99.999%',
    label: 'Uptime Standard',
    style: 'bg-gradient-to-br from-[#004f2c] to-[#13AA70] text-white shadow-[0_20px_45px_-14px_rgba(19,170,112,0.45)]',
    offset: 'translate-y-2',
  },
  {
    value: '< 5ms',
    label: 'Query Execution',
    style: 'bg-white text-[#0a5bbe] shadow-[0_18px_40px_-14px_rgba(10,91,190,0.2)]',
    offset: '-translate-y-3',
  },
  {
    value: 'AES-256',
    label: 'GCM Encryption',
    style: 'bg-white text-[#0f1b33] shadow-[0_18px_40px_-14px_rgba(15,27,51,0.14)]',
    offset: 'translate-y-3',
  },
  {
    value: '0',
    label: 'Data Breaches',
    style: 'bg-gradient-to-br from-[#0a5bbe] to-[#0371D6] text-white shadow-[0_20px_45px_-14px_rgba(3,113,214,0.45)]',
    offset: '-translate-y-2',
  },
];

const TRUST_GUARANTEES = [
  {
    icon: 'shield_lock',
    title: 'Zero-Trust Access & Encryption',
    desc: 'Strict role verification, TLS in transit, and AES-256 GCM encryption at rest built into every layer.',
    stagger: 'sm:ml-0',
  },
  {
    icon: 'cloud_done',
    title: 'Multi-Zone Cloud Isolation',
    desc: 'Deployed directly inside your own AWS, Google Cloud, or Azure accounts across isolated availability zones.',
    stagger: 'sm:ml-8',
  },
  {
    icon: 'backup',
    title: 'Daily Snapshots & Clean Handover',
    desc: 'Automated daily backups, real-time alerts, full source documentation, and 2-minute staff guides.',
    stagger: 'sm:ml-3',
  },
];

function ContrastArcSvg({ id }) {
  if (id === 'visibility') {
    return (
      <svg viewBox="0 0 120 48" className="w-24 h-auto mx-auto" fill="none">
        <path
          d="M10 34 Q 44 8 78 26 T 110 14"
          stroke="#7dd3fc"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="10" cy="34" r="3.5" fill="#94a3b8" />
        <circle cx="110" cy="14" r="4.5" fill="#9df5ba" />
      </svg>
    );
  }
  if (id === 'ownership') {
    return (
      <svg viewBox="0 0 120 48" className="w-24 h-auto mx-auto" fill="none">
        <path
          d="M14 26 C 36 42, 74 6, 108 22"
          stroke="#9df5ba"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="14" cy="26" r="3.5" fill="#94a3b8" />
        <circle cx="108" cy="22" r="4.5" fill="#7dd3fc" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 48" className="w-24 h-auto mx-auto" fill="none">
      <path
        d="M12 20 Q 60 44 108 18"
        stroke="#7dd3fc"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="12" cy="20" r="3.5" fill="#94a3b8" />
      <circle cx="108" cy="18" r="4.5" fill="#9df5ba" />
    </svg>
  );
}

export default function CompanyPageBody() {
  return (
    <>
      {/* SECTION 1: MANIFESTO & CURVED PILLAR STREAM (CRISP STUDIO WHITE) */}
      <section className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(#0a5bbe 1px, transparent 1px), linear-gradient(90deg, #0a5bbe 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
          }}
        />
        {/* Flowing SVG Contour Line */}
        <svg
          className="hidden lg:block absolute inset-x-0 top-16 w-full h-64 pointer-events-none opacity-35"
          preserveAspectRatio="none"
          viewBox="0 0 1440 240"
        >
          <path
            className="energy-line"
            d="M-40,180 C280,25 600,210 940,80 C1180,-10 1320,130 1490,45"
            fill="none"
            stroke="url(#companyHeroFlow)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="companyHeroFlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#004f2c" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#0a5bbe" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#13AA70" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute -top-24 right-1/5 w-[440px] h-[440px] rounded-[9999px] bg-[#0a5bbe]/[0.05] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/6 w-[420px] h-[420px] rounded-[9999px] bg-[#13AA70]/[0.06] blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT (7 cols — wider editorial canvas): Company Manifesto & Organic Proof Orbs */}
          <div className="lg:col-span-7 space-y-9">
            <div className="space-y-5 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#004f2c]">
                <span className="w-2 h-2 rounded-[9999px] bg-[#13AA70] animate-pulse" />
                <span>Why Atherminds Exists</span>
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0f1b33] tracking-tight leading-[1.1]">
                Software engineered to{' '}
                <span className="bg-gradient-to-r from-[#0a5bbe] to-[#0d8a60] bg-clip-text text-transparent">
                  belong to your business.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Growing businesses shouldn&apos;t have to choose between rigid off-the-shelf SaaS that charges per seat forever, or opaque agencies that vanish for months. We combine senior product engineering with calm weekly delivery and 100% client ownership.
              </p>
            </div>

            {/* Floating Organic Metric Orbs (Zero Rectangular Boxes) */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <div className="px-5 py-3.5 rounded-[9999px] bg-white/85 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(15,27,51,0.12)] flex items-center gap-3">
                <span className="text-xl sm:text-2xl font-black text-[#0a5bbe]">150+</span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600">
                  Enterprise Clients
                </span>
              </div>

              <div className="px-5 py-3.5 rounded-[9999px] bg-white/85 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(15,27,51,0.12)] flex items-center gap-3">
                <span className="text-xl sm:text-2xl font-black text-[#004f2c]">99.99%</span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600">
                  Uptime Standard
                </span>
              </div>

              <div className="px-5 py-3.5 rounded-[9999px] bg-white/85 backdrop-blur-md shadow-[0_12px_32px_-12px_rgba(15,27,51,0.12)] flex items-center gap-3">
                <span className="text-xl sm:text-2xl font-black text-[#13AA70]">100%</span>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600">
                  IP Ownership
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT (5 cols): Curved Vertical Engineering Stream (All 4 Visible, No Tabs, No Boxes) */}
          <div className="lg:col-span-5 relative">
            {/* Subtle Flowing Curved Spine Behind Medallions */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 420"
              className="hidden sm:block absolute left-2 top-6 bottom-6 w-16 h-[calc(100%-3rem)] pointer-events-none opacity-45"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M22 10 C 56 90, 12 180, 44 260 C 66 325, 18 375, 40 410"
                stroke="url(#pillarSpineGrad)"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="pillarSpineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#13AA70" />
                  <stop offset="50%" stopColor="#0a5bbe" />
                  <stop offset="100%" stopColor="#13AA70" />
                </linearGradient>
              </defs>
            </svg>

            <div className="space-y-7 relative z-10">
              {COMPANY_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className={`flex items-start gap-4 ${pillar.stagger}`}
                >
                  <span
                    className={`w-12 h-12 rounded-[9999px] bg-gradient-to-br ${pillar.gradient} text-white flex items-center justify-center shrink-0 shadow-[0_12px_28px_-8px_rgba(10,91,190,0.35)] ring-4 ring-white`}
                  >
                    <span className="material-symbols-outlined text-xl">{pillar.icon}</span>
                  </span>

                  <div className="space-y-1 pt-0.5">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#0a5bbe]">
                      {pillar.num} · {pillar.tag}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0f1b33] leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW WE WORK VS TYPICAL AGENCIES (VIBRANT DEEP TEAL-OCEAN) */}
      <section className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-gradient-to-br from-[#033249] via-[#064a63] to-[#0b5c4b] text-white relative overflow-hidden">
        <svg
          aria-hidden="true"
          className="hidden lg:block absolute inset-x-0 top-12 w-full h-64 pointer-events-none opacity-25"
          preserveAspectRatio="none"
          viewBox="0 0 1440 240"
        >
          <path
            d="M-40,180 C300,30 620,210 960,80 C1200,-10 1340,130 1490,40"
            fill="none"
            stroke="#9df5ba"
            strokeWidth="2"
          />
          <path
            d="M-40,210 C340,80 680,240 1020,120 C1260,30 1380,150 1500,80"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="1.5"
          />
        </svg>

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#9df5ba] block">
                Engineering Culture
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                What Working With Us Feels Like
              </h2>
            </div>

            <Link
              href="/methodology"
              className="self-start px-5 py-2.5 rounded-[9999px] bg-white/15 hover:bg-[#9df5ba] text-white hover:text-[#00210f] text-xs font-bold backdrop-blur-md transition-all"
            >
              See Our 4-Stage Methodology →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 pt-2">
            {CULTURE_CONTRASTS.map((item) => (
              <div
                key={item.id}
                className={`space-y-5 transition-transform duration-300 ${item.tilt} ${item.offset}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3.5 py-1 rounded-[9999px] bg-white/12 text-[11px] font-mono font-bold uppercase tracking-wider text-[#9df5ba] backdrop-blur-md">
                    {item.topic}
                  </span>
                </div>

                <ContrastArcSvg id={item.id} />

                <div className="space-y-3">
                  <div className="px-5 py-3.5 rounded-2xl sm:rounded-[9999px] bg-white/10 backdrop-blur-sm text-xs sm:text-sm text-slate-200 flex items-center gap-2.5">
                    <span className="text-amber-300 font-bold shrink-0">✕</span>
                    <span>{item.typical}</span>
                  </div>

                  <div className="px-5 py-4 rounded-2xl sm:rounded-[9999px] bg-white text-xs sm:text-sm font-bold text-[#0f1b33] shadow-[0_18px_38px_-14px_rgba(0,0,0,0.38)] flex items-center gap-2.5">
                    <span className="text-[#0d8a60] font-extrabold shrink-0">✓</span>
                    <span>{item.atherminds}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SECURITY & RELIABILITY STANDARDS (SATURATED SOFT MINT-TO-SKY CANVAS) */}
      <section className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-gradient-to-br from-[#d5f0e3] via-[#e2effc] to-[#d7e8ff] relative overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-[400px] h-[400px] rounded-[9999px] bg-[#0a5bbe]/[0.1] blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/5 w-[420px] h-[420px] rounded-[9999px] bg-[#13AA70]/[0.12] blur-[110px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT (5 cols): Floating Staggered Circular Telemetry Orbs */}
          <div className="lg:col-span-5 relative py-4">
            {/* Concentric SVG Orbit Rings Behind Orbs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 360 320"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
              fill="none"
            >
              <circle
                cx="180"
                cy="160"
                r="138"
                stroke="rgba(10, 91, 190, 0.28)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <circle
                cx="180"
                cy="160"
                r="86"
                stroke="rgba(0, 79, 44, 0.28)"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-2 gap-5 sm:gap-7 max-w-sm mx-auto">
              {SECURITY_ORBS.map((orb) => (
                <div
                  key={orb.label}
                  className={`aspect-square rounded-[9999px] flex flex-col items-center justify-center text-center p-4 transition-transform duration-500 hover:scale-105 ${orb.style} ${orb.offset}`}
                >
                  <span className="text-2xl sm:text-3xl font-black tracking-tight">
                    {orb.value}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider opacity-85 mt-1">
                    {orb.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT (7 cols): Open Security & Architecture Guarantees */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#004f2c]">
                <span className="w-2 h-2 rounded-[9999px] bg-[#13AA70]" />
                <span>Security &amp; Reliability Standards</span>
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0f1b33] tracking-tight leading-tight">
                Quiet confidence under real-world load.
              </h2>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Reliability is designed into the foundation—not bolted on after launch. Every system ships with strict access boundaries, encrypted storage, and clean operational visibility.
              </p>
            </div>

            <div className="space-y-4">
              {TRUST_GUARANTEES.map((item) => (
                <div
                  key={item.title}
                  className={`flex items-start gap-4 px-5 sm:px-6 py-4 rounded-2xl sm:rounded-[9999px] bg-white shadow-[0_14px_34px_-16px_rgba(15,27,51,0.16)] ${item.stagger}`}
                >
                  <span className="w-10 h-10 rounded-[9999px] bg-gradient-to-br from-[#0a5bbe] to-[#0d8a60] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-lg">{item.icon}</span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#0f1b33]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CAPABILITIES & GLOBAL DELIVERY CONVERSION BAND (SLEEK CHARCOAL-SLATE) */}
      <section
        id="final-cta"
        className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-gradient-to-br from-[#161922] via-[#1d2432] to-[#122b33] text-white relative overflow-hidden"
      >
        <div className="absolute -top-24 -left-16 w-[440px] h-[440px] rounded-[9999px] bg-[#13AA70]/16 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-[440px] h-[440px] rounded-[9999px] bg-[#5e97fd]/16 blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Global Footprint & Core Expertise Pills */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#9df5ba]">
              <span className="w-2 h-2 rounded-[9999px] bg-[#9df5ba] animate-pulse" />
              <span>Global Delivery • Six Core Specialties</span>
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Built for teams operating across continents and timezones.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              From custom internal platforms to customer-facing portals, mobile apps, and cloud upgrades, our engineers plug cleanly into your schedule with async clarity and live overlap sessions.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {servicesList.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[9999px] bg-white/10 hover:bg-[#9df5ba] text-xs font-bold text-white hover:text-[#00210f] backdrop-blur-md transition-all"
                >
                  <span className="material-symbols-outlined text-sm">{srv.icon}</span>
                  <span>{srv.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Open Organic CTA Blob */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-11 rounded-3xl sm:rounded-[54%_46%_58%_42%/44%_56%_44%_56%] bg-white/[0.08] backdrop-blur-xl shadow-[0_30px_80px_-24px_rgba(0,0,0,0.45)] space-y-6">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#9df5ba] block">
                Ready to Start?
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                Talk directly with our solutions architects.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Share your workflow challenge or product goal—or write directly to{' '}
                <a
                  href="mailto:sales@atherminds.com"
                  className="font-bold text-[#9df5ba] underline underline-offset-4 hover:text-white transition-colors"
                >
                  sales@atherminds.com
                </a>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact"
                  className="px-7 py-3.5 rounded-[9999px] bg-[#9df5ba] hover:bg-white text-[#00210f] font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 shadow-md"
                >
                  <span>Contact Engineering</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>

                <Link
                  href="/methodology"
                  className="px-5 py-3.5 rounded-[9999px] bg-white/12 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition-all"
                >
                  Our Process
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
