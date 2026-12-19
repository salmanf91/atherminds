'use client';

import { useState } from 'react';
import Link from 'next/link';
import PencilExplainerVideo from '@/components/PencilExplainerVideo';

const LOAD_TIERS = {
  '1x': {
    label: 'Normal Business Day',
    servers: 2,
    speed: 'Instant (<1s)',
    savings: 'Save ~35% Monthly',
    activeBars: 2,
    note: 'Quiet hours automatically pause idle servers to keep your bill low.',
  },
  '10x': {
    label: 'Busy Sale or Admission Rush',
    servers: 10,
    speed: 'Instant (<1s)',
    savings: 'Zero Slowdowns',
    activeBars: 5,
    note: 'Extra server power turns on within seconds so every visitor loads fast.',
  },
  '20x': {
    label: 'Huge Visitor Spike',
    servers: 24,
    speed: 'Instant (<1s)',
    savings: 'Never Goes Down',
    activeBars: 8,
    note: 'Handles heavy bursts smoothly across multiple backup zones.',
  },
};

const CLOUD_PILLARS = [
  {
    id: 'rush',
    num: '01',
    tag: 'Auto-Scaling Power',
    title: 'Stays Fast During 10x–20x Rush',
    desc: 'Extra cloud capacity activates automatically during festive sales or admissions—so your site never slows down or crashes.',
    replaces: 'Replaces: Single fragile server crashing under heavy traffic',
  },
  {
    id: 'cost',
    num: '02',
    tag: 'Smart Cost Control',
    title: 'Cut Wasted Monthly Server Bills',
    desc: 'Idle capacity scales down automatically at night and on weekends—helping cut monthly AWS or Google Cloud bills by up to 35%.',
    replaces: 'Replaces: Overpaying 24/7 for unused oversized servers',
  },
  {
    id: 'safety',
    num: '03',
    tag: '24/7 Protection',
    title: 'Private Security & Daily Backups',
    desc: 'Encrypted private storage, attack blocking, and automatic daily snapshots protect every invoice, order, and client record.',
    replaces: 'Replaces: Risking business data on unbacked-up hosting',
  },
];

const MIGRATION_STEPS = [
  {
    step: '01',
    timing: 'Full Audit',
    title: 'Spot Wasted Spend & Speed Bottlenecks',
    detail: 'We inspect your existing hosting setup and prepare a clear upgrade plan inside your company’s own cloud account.',
  },
  {
    step: '02',
    timing: 'Quiet Hours Move',
    title: 'Zero-Downtime Migration to AWS or Google Cloud',
    detail: 'Your live websites, databases, and software move safely during off-peak hours—staff and buyers experience zero interruption.',
  },
  {
    step: '03',
    timing: 'Always Protected',
    title: 'Automatic Backups & Instant Health Alerts',
    detail: 'Daily automated snapshots, 24/7 uptime monitoring, and strict access locks keep everything running smoothly.',
  },
];

function CloudSketch({ id }) {
  if (id === 'rush') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(10, 91, 190, 0.08)" />
        <rect x="20" y="42" width="18" height="20" rx="3" stroke="#0a5bbe" strokeWidth="2" fill="#ffffff" />
        <rect x="44" y="30" width="18" height="32" rx="3" stroke="#0a5bbe" strokeWidth="2" fill="#ffffff" />
        <rect x="68" y="16" width="18" height="46" rx="3" stroke="#0d8a60" strokeWidth="2.2" fill="#ffffff" className="pencil-stroke" />
        <path d="M18 30 L86 10" stroke="#0d8a60" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (id === 'cost') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(13, 138, 96, 0.09)" />
        <circle cx="48" cy="38" r="20" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
        <text x="48" y="44" textAnchor="middle" fill="#0c5d43" fontSize="13" fontWeight="bold">
          -35%
        </text>
        <path d="M72 22 L84 44 M77 40 L84 44 L89 37" stroke="#0d8a60" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="pencil-stroke" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
      <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(10, 91, 190, 0.08)" />
      <rect x="34" y="32" width="40" height="30" rx="6" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <path d="M44 32 V24 C44 17 64 17 64 24 V32" stroke="#0a5bbe" strokeWidth="2.4" strokeLinecap="round" className="pencil-stroke" />
      <path d="M47 47 L52 52 L62 41" stroke="#0d8a60" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CloudSolutionsBody() {
  const [tier, setTier] = useState('10x');
  const current = LOAD_TIERS[tier];

  return (
    <>
      {/* BAND 1 (SILK PORCELAIN): LIGHT INTERACTIVE TRAFFIC RUSH SIMULATOR (LHS) + VIDEO (RHS) */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] to-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LHS (7 cols): Light Borderless Interactive Auto-Scaling Simulator */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                  Test Heavy Visitor Rush
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                  {current.label}
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-full bg-slate-100 border border-slate-200/80 self-start shrink-0">
                {[
                  { key: '1x', text: 'Normal Day' },
                  { key: '10x', text: 'Busy Rush' },
                  { key: '20x', text: 'Huge Spike' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTier(item.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      tier === item.key
                        ? 'bg-[#0a5bbe] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#0f1b33]'
                    }`}
                  >
                    {item.text}
                  </button>
                ))}
              </div>
            </div>

            {/* Light Airy Server Scaling Visualizer */}
            <div className="space-y-6 my-auto">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 font-bold uppercase tracking-wider">
                  Automatic Cloud Capacity
                </span>
                <span className="px-3 py-1 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[#0c5d43] font-bold">
                  {current.servers} Active Servers Running
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                {Array.from({ length: 8 }).map((_, i) => {
                  const isOn = i < current.activeBars;
                  return (
                    <div
                      key={i}
                      className={`h-16 rounded-2xl border flex flex-col items-center justify-center transition-all duration-300 ${
                        isOn
                          ? 'bg-gradient-to-b from-[#ebf7f2] to-[#e0f2fe] border-[#0d8a60]/50 text-[#0c5d43] shadow-sm -translate-y-0.5'
                          : 'bg-slate-50 border-slate-200/70 text-slate-300'
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg">dns</span>
                      <span className="text-[9px] font-mono font-bold mt-0.5">
                        {isOn ? 'ON' : 'IDLE'}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{current.note}</p>

              {/* Hairline 3-Stat Readout */}
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200/80 py-4">
                <div className="py-2 sm:py-0 sm:pr-5">
                  <p className="text-lg font-extrabold text-[#0d8a60]">{current.speed}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Website Speed</p>
                </div>
                <div className="py-2 sm:py-0 sm:px-5">
                  <p className="text-lg font-extrabold text-[#0a5bbe]">{current.savings}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Reliability &amp; Cost</p>
                </div>
                <div className="py-2 sm:py-0 sm:pl-5">
                  <p className="text-lg font-extrabold text-[#0f1b33]">AWS / GCP / Azure</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Your Own Account</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 pt-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0d8a60]" />
                <span>Automatic daily encrypted backups included</span>
              </div>
              <span className="font-bold text-[#0c5d43]">99.99% Uptime Setup</span>
            </div>
          </div>

          {/* RHS (5 cols): Self-Explaining Step-by-Step Video */}
          <div className="lg:col-span-5">
            <PencilExplainerVideo serviceSlug="cloud-solutions" />
          </div>
        </div>
      </section>

      {/* BAND 2 (WARM VELLUM DRAFTING CANVAS): 3 OPEN CLOUD SKETCH PILLARS (ZERO BOXES) */}
      <section
        className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-[#faf8f5] border-y border-[#e7e2da] relative overflow-hidden"
        style={{
          backgroundImage: 'radial-gradient(#d6d0c6 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/80 via-[#faf8f5]/35 to-[#faf8f5]/80 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Why Move to Smart Cloud
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Fast Under Rush, Economical When Quiet
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3.5 py-1.5 rounded-full bg-[#fdf7f0] border border-[#e7d6c3] text-[#8a4b1f]">
                Old 1-Server VPS
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[#0c5d43]">
                Self-Scaling Cloud
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e2dcd2] border-t border-[#e2dcd2] pt-8">
            {CLOUD_PILLARS.map((item, idx) => (
              <div
                key={item.id}
                className={`py-5 lg:py-0 ${idx > 0 ? 'lg:pl-8' : ''} ${idx < 2 ? 'lg:pr-8' : ''} flex flex-col justify-between gap-4`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0c5d43] bg-[#ebf7f2] border border-[#b7e4d3] px-2.5 py-0.5 rounded-full">
                      {item.num} • {item.tag}
                    </span>
                    <h3 className="text-lg font-bold text-[#0f1b33] mt-2 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <CloudSketch id={item.id} />
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>

                <p className="text-[11px] font-mono font-semibold text-[#8a4b1f] pt-2 border-t border-[#e7e2da]">
                  {item.replaces}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3 (ANIMATED CLOUD SWITCHOVER BRIDGE): ZERO BOXES */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#eef3fa] via-[#f3f6fc] to-[#f7f9fb] relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Safe Cloud Migration
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Upgrade Hosting Without Stopping Daily Work
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Your team and customers stay online continuously while we switch you cleanly into your company&apos;s own cloud account.
              </p>
            </div>

            <Link
              href="/#case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-[#162442] text-[#0a5bbe] hover:text-white border border-[#0a5bbe]/20 text-xs font-bold shadow-xs transition-all self-start shrink-0"
            >
              <span>See Real Client Work</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>

          {/* 3-Node Animated Cloud Cutover Bridge */}
          <div className="relative">
            {/* Animated Curved Energy Cable Linking Nodes on Desktop */}
            <svg
              viewBox="0 0 1200 72"
              className="hidden lg:block absolute top-4 inset-x-12 w-[calc(100%-6rem)] h-16 pointer-events-none"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M60 36 Q330 6 600 36 T1140 36"
                stroke="#0a5bbe"
                strokeWidth="2.5"
                strokeDasharray="7 5"
                opacity="0.45"
                className="energy-line"
              />
            </svg>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 relative z-10 text-center lg:text-left">
              {MIGRATION_STEPS.map((st, idx) => {
                const badgeIcons = ['manage_search', 'cloud_sync', 'verified_user'];
                const nodeStyles = [
                  'bg-white text-[#0a5bbe] border-2 border-[#0a5bbe]/25 shadow-[0_14px_34px_-10px_rgba(10,91,190,0.28)]',
                  'bg-gradient-to-br from-[#0a5bbe] to-[#0d8a60] text-white shadow-[0_16px_38px_-10px_rgba(13,138,96,0.45)]',
                  'bg-[#162442] text-[#9df5ba] shadow-[0_16px_38px_-10px_rgba(15,27,51,0.38)]',
                ];
                return (
                  <div key={st.step} className="flex flex-col items-center lg:items-start gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 ${nodeStyles[idx]}`}
                      >
                        <span className="material-symbols-outlined text-2xl">
                          {badgeIcons[idx]}
                        </span>
                      </div>
                      <div className="text-left">
                        <span className="text-[11px] font-mono font-bold text-[#0a5bbe] block">
                          STAGE {st.step}
                        </span>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#e9f7f2] text-[10px] font-mono font-bold uppercase tracking-wider text-[#0c5d43] mt-0.5">
                          {st.timing}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 max-w-sm">
                      <h3 className="text-lg md:text-xl font-bold text-[#0f1b33] leading-snug">
                        {st.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {st.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Open Guarantee Line (Zero Box) */}
          <div className="pt-6 border-t border-[#d5dfee] flex flex-wrap items-center justify-between gap-4 text-xs font-mono font-semibold text-[#0f1b33]">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0d8a60]" />
              Runs in your own AWS, Google Cloud, or Azure account
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0a5bbe]" />
              Zero vendor markups — pay cloud providers directly
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#162442]" />
              Instant rollback safety before final switch
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
