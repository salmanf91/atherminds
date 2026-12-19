'use client';

import { useState } from 'react';
import Link from 'next/link';
import PencilExplainerVideo from '@/components/PencilExplainerVideo';

const API_ADVANTAGES = [
  {
    id: 'once',
    num: '01',
    tag: 'Zero Re-Typing',
    title: 'Enter Bills & Orders Once',
    desc: 'Staff enter invoices, stock, or customer orders in one place—our bridge updates accounting, billing, and CRM systems within seconds.',
    replaces: 'Replaces: Evening staff manually re-typing the same records twice',
  },
  {
    id: 'accuracy',
    num: '02',
    tag: '100% Accuracy',
    title: 'Stop Copy-Paste Mistakes',
    desc: 'Automatic rules catch wrong GST numbers, missing fields, and stock mismatches before anything enters your accounting books.',
    replaces: 'Replaces: Audit headaches from mismatched numbers across apps',
  },
  {
    id: 'live',
    num: '03',
    tag: '24/7 Sync',
    title: 'Branches Stay Updated Live',
    desc: 'Payment status, receipts, and inventory flow both ways around the clock—so sales and accounts always see the exact same truth.',
    replaces: 'Replaces: Calling branches for daily spreadsheets & WhatsApp files',
  },
];

const ROLLOUT_STEPS = [
  {
    step: '01',
    timing: 'Day 1–2',
    title: 'Map Which Two Apps Need to Talk',
    detail: 'We check your existing ERP, accounting tools, CRM, or billing apps—no need to replace software your staff already knows.',
  },
  {
    step: '02',
    timing: 'Weeks 1–2',
    title: 'Build & Test the Safe API Bridge',
    detail: 'We connect the two systems quietly on test data first, verifying every bill, tax amount, and stock count matches 100%.',
  },
  {
    step: '03',
    timing: 'Always Running',
    title: 'Automatic Sync 24/7 With Error Alerts',
    detail: 'Your bridge runs silently in the background—automatically syncing updates both ways and retrying safely if internet drops.',
  },
];

function ApiSketch({ id }) {
  if (id === 'once') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(10, 91, 190, 0.08)" />
        <rect x="16" y="20" width="28" height="36" rx="4" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
        <path d="M22 32 L38 32 M22 40 L34 40" stroke="#0a5bbe" strokeWidth="2" strokeLinecap="round" />
        <path d="M48 34 Q58 20 68 34" stroke="#0d8a60" strokeWidth="2.4" strokeLinecap="round" className="pencil-stroke" />
        <rect x="68" y="20" width="28" height="36" rx="4" stroke="#0d8a60" strokeWidth="2" fill="#ffffff" />
        <path d="M76 38 L81 43 L90 32" stroke="#0d8a60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 'accuracy') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(13, 138, 96, 0.09)" />
        <circle cx="54" cy="38" r="21" stroke="#0a5bbe" strokeWidth="2.2" fill="#ffffff" className="pencil-stroke" />
        <path d="M43 38 L51 46 L67 29" stroke="#0d8a60" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
      <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(10, 91, 190, 0.08)" />
      <circle cx="32" cy="38" r="12" stroke="#0a5bbe" strokeWidth="2" fill="#ffffff" />
      <circle cx="78" cy="38" r="12" stroke="#0d8a60" strokeWidth="2" fill="#ffffff" />
      <path d="M46 32 L64 32" stroke="#0d8a60" strokeWidth="2.2" strokeDasharray="3 2" className="pencil-stroke" />
      <path d="M64 44 L46 44" stroke="#0a5bbe" strokeWidth="2.2" strokeDasharray="3 2" className="pencil-stroke" />
    </svg>
  );
}

export default function ApiAutomationBody() {
  const [pulseActive, setPulseActive] = useState(false);

  return (
    <>
      {/* BAND 1 (SILK PORCELAIN): BORDERLESS UNIVERSAL API PIPELINE (LHS) + ZOOZOO VIDEO (RHS) */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] to-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LEFT COLUMN (7 cols): Unboxed Live Data Sync Flow */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                  How Any Two Systems Connect
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                  Connect Software &amp; Share Data Automatically
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setPulseActive((prev) => !prev)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer transition-all inline-flex items-center gap-2 shrink-0 ${
                  pulseActive
                    ? 'bg-[#0d8a60] text-white shadow-md'
                    : 'bg-[#162442] hover:bg-[#0a5bbe] text-white'
                }`}
              >
                <span className="material-symbols-outlined text-base">
                  {pulseActive ? 'check_circle' : 'play_arrow'}
                </span>
                <span>{pulseActive ? 'Reset Demo' : 'See Live Data Sync'}</span>
              </button>
            </div>

            {/* Clean 3-Stage Sync Track */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center my-auto">
              {/* Stage 1 */}
              <div className="space-y-2.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                  1. Enter It Once
                </span>
                <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                  {['Sales & Billing Data', 'New Customer or Order', 'Inventory Stock Update'].map((src) => (
                    <div
                      key={src}
                      className="py-3 text-xs font-bold text-[#0f1b33] flex items-center justify-between gap-2"
                    >
                      <span>{src}</span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          pulseActive ? 'bg-[#0d8a60] animate-ping' : 'bg-slate-300'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Stage 2: Sculpted Gradient Hub */}
              <div className="p-5 rounded-3xl bg-gradient-to-br from-[#0f1b33] via-[#16294a] to-[#0a5bbe] text-white text-center space-y-3 shadow-lg">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#9df5ba] block">
                  2. Automatic Bridge
                </span>
                <div className="w-11 h-11 mx-auto rounded-2xl bg-white/12 border border-white/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#9df5ba] text-2xl">sync_alt</span>
                </div>
                <p className="text-xs sm:text-sm font-bold leading-snug">
                  {pulseActive ? 'Moving data in seconds...' : 'Shares data in seconds'}
                </p>
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[10px] font-semibold text-[#9df5ba]">
                  Both Ways 24/7
                </span>
              </div>

              {/* Stage 3 */}
              <div className="space-y-2.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
                  3. Saved Everywhere
                </span>
                <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                  {[
                    { name: 'Accounting Software', status: pulseActive ? 'Done ✓' : 'Ready' },
                    { name: 'Customer & CRM App', status: pulseActive ? 'Done ✓' : 'Ready' },
                    { name: 'Payment & Billing', status: pulseActive ? 'Synced ✓' : 'Ready' },
                  ].map((dst) => (
                    <div
                      key={dst.name}
                      className="py-3 text-xs font-bold flex items-center justify-between gap-2"
                    >
                      <span className={pulseActive ? 'text-[#0c5d43]' : 'text-[#0f1b33]'}>
                        {dst.name}
                      </span>
                      <span
                        className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full ${
                          pulseActive
                            ? 'bg-[#e9f7f2] text-[#0c5d43]'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {dst.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Open Connected Tools Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0c5d43]">
                Systems We Connect:
              </span>
              <div className="flex flex-wrap gap-2">
                {['ERP Systems', 'Accounting Software', 'CRM & Sales', 'Websites & Apps', 'Payments & Alerts'].map(
                  (c) => (
                    <span
                      key={c}
                      className="px-3 py-1 rounded-full bg-[#e9f7f2] text-[11px] font-bold text-[#0c5d43]"
                    >
                      {c}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): 4-Step ZooZoo Guide */}
          <div className="lg:col-span-5">
            <PencilExplainerVideo serviceSlug="api-integration-automation" />
          </div>
        </div>
      </section>

      {/* BAND 2 (WARM VELLUM DRAFTING CANVAS): 3 AUTOMATION SKETCH PILLARS (ZERO BOXES) */}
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
                Why Automate Syncing
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Stop Re-Typing Data Between Software
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3.5 py-1.5 rounded-full bg-[#fdf7f0] border border-[#e7d6c3] text-[#8a4b1f]">
                Manual Re-Entry
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[#0c5d43]">
                Automatic Two-Way Sync
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e2dcd2] border-t border-[#e2dcd2] pt-8">
            {API_ADVANTAGES.map((item, idx) => (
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
                  <ApiSketch id={item.id} />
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

      {/* BAND 3 (COOL MIST): ZERO-DISRUPTION API ROLLOUT (ZERO BOXES) */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#eef3fa] via-[#f3f6fc] to-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Safe Automation Setup
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Keep Your Existing Software — Just Connect It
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 border-t border-[#d5dfee] pt-10">
            {ROLLOUT_STEPS.map((st) => (
              <div key={st.step} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-black font-mono text-[#0a5bbe]/35">{st.step}</span>
                  <span className="px-3 py-0.5 rounded-full bg-[#e9f7f2] text-[10px] font-mono font-bold uppercase tracking-wider text-[#0c5d43]">
                    {st.timing}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[#0f1b33]">{st.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
