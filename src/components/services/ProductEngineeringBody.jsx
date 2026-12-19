'use client';

import { useState } from 'react';
import Link from 'next/link';
import PencilExplainerVideo from '@/components/PencilExplainerVideo';

const PRODUCT_MODULES = [
  {
    id: 'auth',
    name: 'Customer Logins & Company Teams',
    desc: 'Let businesses sign up, invite staff members, and set clear permissions.',
    weeks: 1.5,
    tag: 'Core Setup',
  },
  {
    id: 'billing',
    name: 'Online Subscriptions & Payments',
    desc: 'Monthly or yearly plans, free trials, GST invoices, and automatic renewals.',
    weeks: 1.5,
    tag: 'Revenue',
  },
  {
    id: 'ai',
    name: 'Smart AI Workflow Helper',
    desc: 'Practical built-in AI that summarizes documents, fills forms, or saves user time.',
    weeks: 2,
    tag: 'Stand Out',
  },
  {
    id: 'analytics',
    name: 'Usage, Sales & Admin Dashboard',
    desc: 'Track active paying subscribers, usage limits, and monthly growth in one view.',
    weeks: 1,
    tag: 'Insights',
  },
];

const PRODUCT_PHASES = [
  {
    phase: 'PHASE 01',
    timing: 'Weeks 1–2',
    border: 'border-[#0a5bbe]',
    accentText: 'text-[#0a5bbe]',
    title: 'Agree on Screens Before Full Coding',
    desc: 'We lock down the exact must-have features and build clickable screen previews—so you see and test your product before spending big.',
    output: 'Clickable Screens & Fixed Plan',
  },
  {
    phase: 'PHASE 02',
    timing: 'Weeks 3–6',
    border: 'border-[#0d8a60]',
    accentText: 'text-[#0c5d43]',
    title: 'Launch Version 1 to Real Customers',
    desc: 'Your software product goes live cleanly with sign-ups, company accounts, online payments, and user tracking ready from day one.',
    output: 'Live Revenue-Ready V1 Product',
  },
  {
    phase: 'PHASE 03',
    timing: 'Ongoing Growth',
    border: 'border-[#162442]',
    accentText: 'text-[#162442]',
    title: 'Expand Smoothly as Subscribers Grow',
    desc: 'Listen to real paying customers and roll out new features, integrations, and AI upgrades smoothly without ever rebuilding from scratch.',
    output: 'Clean V2+ Growth Releases',
  },
];

function RiskSketch() {
  return (
    <svg viewBox="0 0 180 78" className="w-40 h-auto mb-2" fill="none">
      <ellipse cx="76" cy="40" rx="54" ry="26" fill="rgba(180, 83, 9, 0.08)" />
      {/* Overloaded messy stack + falling clock */}
      <rect x="26" y="42" width="44" height="12" rx="2" stroke="#1e293b" strokeWidth="1.8" fill="#ffffff" />
      <rect x="28" y="28" width="42" height="12" rx="2" stroke="#1e293b" strokeWidth="1.8" transform="rotate(-4 49 34)" fill="#ffffff" />
      <rect x="25" y="14" width="44" height="12" rx="2" stroke="#9a3412" strokeWidth="2" transform="rotate(5 47 20)" fill="#ffffff" />
      <text x="82" y="26" fill="#9a3412" fontSize="10" fontWeight="bold" fontFamily="monospace">
        9+ Mos?
      </text>
      <path d="M84 36 Q102 44 114 58" stroke="#9a3412" strokeWidth="2.2" strokeDasharray="3 3" className="pencil-stroke" />
    </svg>
  );
}

function RocketV1Sketch() {
  return (
    <svg viewBox="0 0 180 78" className="w-40 h-auto mb-2" fill="none">
      <ellipse cx="86" cy="40" rx="54" ry="26" fill="rgba(13, 138, 96, 0.09)" />
      {/* Simple 3-step growth blocks + upward rocket path */}
      <rect x="24" y="42" width="24" height="18" rx="4" stroke="#0a5bbe" strokeWidth="2" fill="#ffffff" />
      <rect x="54" y="32" width="24" height="28" rx="4" stroke="#0a5bbe" strokeWidth="2" fill="#ffffff" />
      <rect x="84" y="18" width="26" height="42" rx="4" stroke="#0d8a60" strokeWidth="2.2" fill="#ffffff" />
      <path d="M22 32 Q62 22 118 12" stroke="#0d8a60" strokeWidth="2.6" strokeLinecap="round" className="pencil-stroke" />
      <path d="M110 9 L120 12 L114 21" stroke="#0d8a60" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="128" y="42" fill="#0c5d43" fontSize="10.5" fontWeight="bold" fontFamily="monospace">
        V1 Live ✓
      </text>
    </svg>
  );
}

export default function ProductEngineeringBody() {
  const [selected, setSelected] = useState(['auth', 'billing', 'ai']);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  const totalWeeks = Math.ceil(
    2 + PRODUCT_MODULES.filter((m) => selected.includes(m.id)).reduce((sum, m) => sum + m.weeks, 0)
  );

  return (
    <>
      {/* BAND 1 (SILK PORCELAIN): STEP-BY-STEP VIDEO (LHS) + INTERACTIVE V1 SCOPE PICKER (RHS) */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] to-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LHS (5 cols): Self-Explaining Step-by-Step Guide */}
          <div className="lg:col-span-5">
            <PencilExplainerVideo serviceSlug="product-engineering" />
          </div>

          {/* RHS (7 cols): Borderless Interactive First-Version Scope Estimator */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                  Plan Your First Version
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                  Pick What Your Software Product Needs
                </h2>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#162442] text-white text-xs font-mono font-bold self-start shrink-0 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#9df5ba] animate-pulse" />
                <span>Ready in ~{totalWeeks} Weeks</span>
              </div>
            </div>

            {/* Clean Hairline-Divided Interactive Toggles (Zero Heavy Boxes) */}
            <div className="divide-y divide-slate-200/80 my-auto">
              {PRODUCT_MODULES.map((m) => {
                const active = selected.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => toggle(m.id)}
                    className={`w-full py-4 pl-4 text-left transition-all cursor-pointer border-l-2 flex items-start justify-between gap-4 group ${
                      active
                        ? 'border-[#0a5bbe] bg-[#eef5fc]/45'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`material-symbols-outlined text-xl mt-0.5 shrink-0 transition-colors ${
                          active ? 'text-[#0d8a60]' : 'text-slate-400'
                        }`}
                      >
                        {active ? 'check_circle' : 'add_circle_outline'}
                      </span>
                      <div>
                        <p className="text-base font-bold text-[#0f1b33]">{m.name}</p>
                        <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                          {m.desc}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#e9f7f2] text-[10px] font-mono font-bold text-[#0c5d43]">
                        {m.tag}
                      </span>
                      <span className="block text-[11px] font-mono text-slate-500 mt-1">
                        +{m.weeks} wks
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs font-mono text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0d8a60]" />
                <span>NDA signed upfront • Built in your own accounts</span>
              </div>
              <span className="font-bold text-[#0c5d43]">100% Owned by You</span>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2 (WARM VELLUM DRAFTING SPLIT): OVER-BUILDING TRAP VS FOCUSED V1 LAUNCH (ZERO BOXES) */}
      <section
        className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-[#faf8f5] border-y border-[#e7e2da] relative overflow-hidden"
        style={{
          backgroundImage: 'radial-gradient(#d6d0c6 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/80 via-[#faf8f5]/35 to-[#faf8f5]/80 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-10">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
              Launch Smarter, Not Slower
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
              Why Focused Version 1 Beats Building Everything Upfront
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-11 gap-8 items-center border-t border-[#e2dcd2] pt-8">
            {/* LEFT (5 cols): Old 9-Month Gamble */}
            <div className="lg:col-span-5 space-y-3">
              <RiskSketch />
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#fdf7f0] border border-[#e7d6c3] text-[10px] font-mono font-bold uppercase tracking-wider text-[#8a4b1f]">
                Common Mistake • 9-Month Guesswork
              </span>
              <h3 className="text-xl font-extrabold text-[#9a4815]">
                Spending Months Building Features Users Never Use
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 pt-1">
                <li className="flex items-start gap-2">
                  <span className="text-[#9a3412] font-bold">✕</span>
                  <span>Budget drains before a single paying customer tries your product</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#9a3412] font-bold">✕</span>
                  <span>Rushed prototypes without proper logins have to be rewritten later</span>
                </li>
              </ul>
            </div>

            {/* CENTER (1 col): Floating Vellum Bridge Disk */}
            <div className="lg:col-span-1 flex justify-center">
              <div className="w-11 h-11 rounded-full bg-white border border-[#e2dcd2] shadow-sm flex items-center justify-center text-[#0a5bbe]">
                <span className="material-symbols-outlined text-xl rotate-90 lg:rotate-0">
                  arrow_forward
                </span>
              </div>
            </div>

            {/* RIGHT (5 cols): Lean Revenue-Ready V1 */}
            <div className="lg:col-span-5 space-y-3">
              <RocketV1Sketch />
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[10px] font-mono font-bold uppercase tracking-wider text-[#0c5d43]">
                Our Method • Focused V1 in Weeks
              </span>
              <h3 className="text-xl font-extrabold text-[#0a5bbe]">
                Launch Core Features Early &amp; Grow From Real Buyers
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 pt-1">
                <li className="flex items-start gap-2">
                  <span className="text-[#0d8a60] font-bold">✓</span>
                  <span>Start signing up real customers and taking online payments within weeks</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0d8a60] font-bold">✓</span>
                  <span>Multi-user accounts, clean code, and 100% ownership built in from day one</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 3 (COOL MIST TRANSITION): 3 LEFT-ACCENT ARCHITECTURAL PHASES (ZERO BOXES) */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#eef3fa] via-[#f3f6fc] to-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Product Lifecycle
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                From First Sketch to Growing SaaS Business
              </h2>
            </div>

            <Link
              href="/#case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-[#162442] text-[#0a5bbe] hover:text-white border border-[#0a5bbe]/20 text-xs font-bold shadow-xs transition-all self-start shrink-0"
            >
              <span>See Real Client Work</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {PRODUCT_PHASES.map((p) => (
              <div key={p.phase} className={`pl-6 border-l-4 ${p.border} flex flex-col justify-between gap-4`}>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-mono font-extrabold tracking-wider ${p.accentText}`}>
                      {p.phase}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[11px] font-mono font-bold text-[#0f1b33]">
                      {p.timing}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0f1b33] leading-snug">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>

                <p className="text-xs font-mono font-bold text-[#0c5d43] flex items-center gap-1.5 pt-2">
                  <span className="material-symbols-outlined text-sm text-[#0d8a60]">check_circle</span>
                  <span>{p.output}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
