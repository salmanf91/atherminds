'use client';

import { useState } from 'react';
import Link from 'next/link';

const TIMELINE_CHAPTERS = [
  {
    num: '01',
    phase: 'Analyze',
    timing: 'Days 1–4',
    title: 'Shadow Real Daily Work First',
    desc: 'Before sketching screens, we sit with your team to watch how orders, bills, approvals, or bookings actually move today—catching manual bottlenecks early.',
    highlight: 'No technical guesswork',
    snapshotTitle: 'Workflow Discovery Note',
    snapshotLines: [
      'Spot duplicate typing between manual files & office tools',
      'List exact staff roles & daily shortcuts',
      'Agree on a clear, fixed launch roadmap ✓',
    ],
  },
  {
    num: '02',
    phase: 'Architect',
    timing: 'Weeks 1–2',
    title: 'Approve Clickable Screens Before Coding',
    desc: 'We create interactive screen previews you can tap on your own phone or laptop, and design a clean structure so nothing breaks as your users grow.',
    highlight: 'Zero design surprises',
    snapshotTitle: 'Approved Screen Blueprint',
    snapshotLines: [
      'Every button & screen reviewed together',
      'Owner, Manager & Staff access separated',
      'CRM, billing & payment links planned cleanly ✓',
    ],
  },
  {
    num: '03',
    phase: 'Execute',
    timing: 'Every Friday',
    title: 'Test Working Software Weekly',
    desc: 'Instead of disappearing for months, we send a live test link every Friday containing real working screens you can click, test, and refine with us.',
    highlight: 'Weekly live test links',
    snapshotTitle: 'Friday Weekly Release',
    snapshotLines: [
      'Private live preview URL sent every week',
      'Automated bug & speed checks run upfront',
      'Adjust workflows while features are built ✓',
    ],
  },
  {
    num: '04',
    phase: 'Optimize',
    timing: 'Launch & Beyond',
    title: 'Quiet Data Move, Training & 24/7 Care',
    desc: 'We import your existing files or legacy records without stopping business, give staff short 2-minute training videos, and monitor backups around the clock.',
    highlight: 'Zero business downtime',
    snapshotTitle: 'Launch & Support Check',
    snapshotLines: [
      'Existing customer & stock records verified',
      '2-minute training guides for every employee',
      'Daily automatic backups & 99.99% uptime ✓',
    ],
  },
];

const OWNERSHIP_RULES = [
  {
    id: 'nda',
    num: '01',
    icon: 'gavel',
    title: 'Signed NDA & Full Legal Ownership',
    desc: 'Every line of code, screen design, and database belongs 100% to your business—never resold, licensed back, or restricted.',
    proof: 'Signed NDA + Full Git Repo Admin Access',
    badge: '100% IP Yours',
  },
  {
    id: 'cloud',
    num: '02',
    icon: 'cloud_done',
    title: 'Your Own Cloud & Domain Accounts',
    desc: 'We deploy straight onto your company’s AWS, Google Cloud, or Azure account so you hold every root key and pay providers directly.',
    proof: 'Direct Billing & Root Console Ownership',
    badge: 'Zero Lock-In',
  },
  {
    id: 'direct',
    num: '03',
    icon: 'forum',
    title: 'Direct Access to Senior Engineers',
    desc: 'No middle-layer guesswork. You speak directly with the engineers designing and shipping your weekly releases.',
    proof: 'Direct Weekly Demos & Shared Channel',
    badge: 'Zero Delays',
  },
];

const LEDGER_ROWS = [
  {
    question: 'When do you see real working screens?',
    typical: 'After waiting 2 to 3 months in the dark',
    atherminds: 'Every Friday via a live clickable link',
  },
  {
    question: 'Who owns the code, server & customer data?',
    typical: 'Agency accounts lock you in',
    atherminds: 'Built inside your own accounts (100% yours)',
  },
  {
    question: 'Can you test designs before full development?',
    typical: 'Straight to coding from vague documents',
    atherminds: 'Clickable screens approved first',
  },
  {
    question: 'How do non-technical staff learn to use it?',
    typical: 'Handed a confusing 40-page manual',
    atherminds: 'Live onboarding + 2-minute video guides',
  },
];

export default function MethodologyPageBody() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [activeRule, setActiveRule] = useState(0);

  const selectedRule = OWNERSHIP_RULES[activeRule];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <>
      {/* SECTION 1: VERTICAL CENTER-SPINE CHRONOLOGICAL STORYBOARD */}
      <section className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-white relative">
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#0a5bbe]">
              From First Call to Go-Live
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight">
              Four Predictable Stages — No Hidden Steps
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Follow the exact path every project takes from your first workflow conversation to daily company use.
            </p>
          </div>

          <div className="relative">
            {/* Vertical Spine Line Down the Center (Desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-[#0a5bbe]/40 via-[#0d8a60]/50 to-[#162442]/30" />

            <div className="space-y-12 lg:space-y-16">
              {TIMELINE_CHAPTERS.map((ch, idx) => {
                const textLeft = idx % 2 === 0;
                return (
                  <div
                    key={ch.num}
                    className="grid grid-cols-1 lg:grid-cols-11 gap-6 lg:gap-8 items-center relative"
                  >
                    {/* Story Column */}
                    <div
                      className={`lg:col-span-5 space-y-3 ${
                        textLeft ? 'lg:order-1 lg:text-right lg:pr-4' : 'lg:order-3 lg:text-left lg:pl-4'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2.5 ${
                          textLeft ? 'lg:justify-end' : 'lg:justify-start'
                        }`}
                      >
                        <span className="px-3 py-1 rounded-full bg-[#ebf7f2] text-[#0c5d43] text-[11px] font-mono font-bold">
                          {ch.timing}
                        </span>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0a5bbe]">
                          {ch.phase}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-extrabold text-[#0f1b33] leading-snug">
                        {ch.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ch.desc}</p>
                      <p className="text-xs font-mono font-bold text-[#0c5d43]">
                        ✓ {ch.highlight}
                      </p>
                    </div>

                    {/* Center Milestone Medallion */}
                    <div className="lg:col-span-1 lg:order-2 flex lg:justify-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0f1b33] via-[#0a5bbe] to-[#0d8a60] text-white font-mono text-sm font-extrabold flex items-center justify-center shadow-[0_10px_25px_-6px_rgba(10,91,190,0.45)] ring-4 ring-white z-10">
                        {ch.num}
                      </div>
                    </div>

                    {/* Artifact Snapshot Column */}
                    <div
                      className={`lg:col-span-5 ${
                        textLeft ? 'lg:order-3 lg:pl-4' : 'lg:order-1 lg:pr-4'
                      }`}
                    >
                      <div className="rounded-2xl bg-[#f6f8fb] border border-slate-200/80 p-5 sm:p-6 space-y-3">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0a5bbe] block">
                          {ch.snapshotTitle}
                        </span>
                        <ul className="space-y-2">
                          {ch.snapshotLines.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#0f1b33]"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0d8a60] mt-1.5 shrink-0" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE CLIENT CUSTODY VAULT & OWNERSHIP MAP */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-br from-[#0b1528] via-[#102347] to-[#092b36] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#adc6ff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#0a5bbe]/20 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#0d8a60]/18 blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT (6 cols): Interactive SVG Client Custody Diagram */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[480px] relative">
              <svg viewBox="0 0 420 320" className="w-full h-auto" fill="none">
                {/* Ambient Concentric Custody Rings */}
                <circle
                  cx="210"
                  cy="160"
                  r="118"
                  stroke="#9df5ba"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                  opacity="0.25"
                />
                <circle
                  cx="210"
                  cy="160"
                  r="78"
                  stroke="#5e97fd"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  opacity="0.35"
                />

                {/* Connecting Flow Cables from 3 Custody Satellites into Client Vault */}
                <path
                  d="M84 72 L166 132"
                  stroke={activeRule === 0 ? '#9df5ba' : '#5e97fd'}
                  strokeWidth={activeRule === 0 ? '3' : '1.6'}
                  strokeDasharray="5 4"
                  className="energy-line"
                  opacity={activeRule === 0 ? '1' : '0.4'}
                />
                <path
                  d="M336 72 L254 132"
                  stroke={activeRule === 1 ? '#9df5ba' : '#5e97fd'}
                  strokeWidth={activeRule === 1 ? '3' : '1.6'}
                  strokeDasharray="5 4"
                  className="energy-line"
                  opacity={activeRule === 1 ? '1' : '0.4'}
                />
                <path
                  d="M210 270 L210 206"
                  stroke={activeRule === 2 ? '#9df5ba' : '#5e97fd'}
                  strokeWidth={activeRule === 2 ? '3' : '1.6'}
                  strokeDasharray="5 4"
                  className="energy-line"
                  opacity={activeRule === 2 ? '1' : '0.4'}
                />

                {/* Central Client Vault Core */}
                <circle cx="210" cy="160" r="52" fill="#0d8a60" fillOpacity="0.18" stroke="#9df5ba" strokeWidth="2.2" />
                <text x="210" y="152" textAnchor="middle" fill="#9df5ba" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                  YOUR COMPANY
                </text>
                <text x="210" y="168" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold">
                  100% CUSTODY
                </text>
                <text x="210" y="183" textAnchor="middle" fill="#9df5ba" fontSize="9">
                  Zero Lock-In ✓
                </text>

                {/* Top-Left Node: 01 Source Code & NDA */}
                <g className="cursor-pointer" onClick={() => setActiveRule(0)} onMouseEnter={() => setActiveRule(0)}>
                  <rect
                    x="18"
                    y="34"
                    width="132"
                    height="44"
                    rx="22"
                    fill={activeRule === 0 ? '#0d8a60' : '#132445'}
                    stroke={activeRule === 0 ? '#9df5ba' : 'rgba(255,255,255,0.22)'}
                    strokeWidth="1.8"
                  />
                  <text x="84" y="53" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="bold">
                    01. Code &amp; NDA
                  </text>
                  <text x="84" y="67" textAnchor="middle" fill={activeRule === 0 ? '#ecfdf5' : '#94a3b8'} fontSize="8.5">
                    Your Repo Admin
                  </text>
                </g>

                {/* Top-Right Node: 02 Cloud & Root Keys */}
                <g className="cursor-pointer" onClick={() => setActiveRule(1)} onMouseEnter={() => setActiveRule(1)}>
                  <rect
                    x="270"
                    y="34"
                    width="132"
                    height="44"
                    rx="22"
                    fill={activeRule === 1 ? '#0d8a60' : '#132445'}
                    stroke={activeRule === 1 ? '#9df5ba' : 'rgba(255,255,255,0.22)'}
                    strokeWidth="1.8"
                  />
                  <text x="336" y="53" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="bold">
                    02. Cloud Keys
                  </text>
                  <text x="336" y="67" textAnchor="middle" fill={activeRule === 1 ? '#ecfdf5' : '#94a3b8'} fontSize="8.5">
                    AWS / GCP Account
                  </text>
                </g>

                {/* Bottom Node: 03 Direct Engineers */}
                <g className="cursor-pointer" onClick={() => setActiveRule(2)} onMouseEnter={() => setActiveRule(2)}>
                  <rect
                    x="140"
                    y="256"
                    width="140"
                    height="44"
                    rx="22"
                    fill={activeRule === 2 ? '#0d8a60' : '#132445'}
                    stroke={activeRule === 2 ? '#9df5ba' : 'rgba(255,255,255,0.22)'}
                    strokeWidth="1.8"
                  />
                  <text x="210" y="275" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="bold">
                    03. Direct Team
                  </text>
                  <text x="210" y="289" textAnchor="middle" fill={activeRule === 2 ? '#ecfdf5' : '#94a3b8'} fontSize="8.5">
                    Senior Engineers
                  </text>
                </g>
              </svg>

              {/* Dynamic Custody Proof Ribbon Below Map */}
              <div className="mt-2 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/12 flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-slate-300">PROOF IN HAND</span>
                <span className="text-[#9df5ba] font-bold truncate">{selectedRule.proof}</span>
              </div>
            </div>
          </div>

          {/* RIGHT (6 cols): Open Interactive Rule Selector */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#9df5ba]">
                Built-In Ownership Rules
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-white">
                Everything Lives Inside Your Own Company Accounts
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Select any custody guarantee on the map or below to inspect how you retain total control.
              </p>
            </div>

            <div className="divide-y divide-white/10">
              {OWNERSHIP_RULES.map((rule, idx) => {
                const active = idx === activeRule;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => setActiveRule(idx)}
                    onMouseEnter={() => setActiveRule(idx)}
                    className={`w-full text-left py-5 pl-5 border-l-2 transition-all cursor-pointer flex items-start justify-between gap-4 ${
                      active
                        ? 'border-[#9df5ba] bg-white/[0.06]'
                        : 'border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          active ? 'bg-[#0d8a60] text-white' : 'bg-white/10 text-[#9df5ba]'
                        }`}
                      >
                        <span className="material-symbols-outlined text-lg">{rule.icon}</span>
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white">{rule.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                          {rule.desc}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-[#9df5ba]/15 text-[10px] font-mono font-bold text-[#9df5ba] shrink-0 mt-1">
                      {rule.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SPECIFICATION LEDGER COMPARISON + OPEN ROADMAP INVITE (#final-cta) */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-[#f4f7fc]">
        <div className="max-w-[1440px] mx-auto space-y-16">
          {/* Open Ruled Comparison Ledger */}
          <div className="space-y-8">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Side-by-Side Clarity
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                What Changes With the Atherminds Process
              </h2>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[640px] border-t border-slate-300/80 divide-y divide-slate-200/90">
                <div className="grid grid-cols-12 py-3.5 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  <div className="col-span-5">What Matters to You</div>
                  <div className="col-span-3 text-[#9a4815]">Typical Experience</div>
                  <div className="col-span-4 text-[#0c5d43]">Atherminds Standard</div>
                </div>

                {LEDGER_ROWS.map((row) => (
                  <div
                    key={row.question}
                    className="grid grid-cols-12 py-4 items-center gap-4 text-xs sm:text-sm"
                  >
                    <div className="col-span-5 font-bold text-[#0f1b33]">{row.question}</div>
                    <div className="col-span-3 text-slate-500">{row.typical}</div>
                    <div className="col-span-4 font-bold text-[#0a5bbe] flex items-center gap-2">
                      <span className="material-symbols-outlined text-base text-[#0d8a60]">
                        check_circle
                      </span>
                      <span>{row.atherminds}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Open Horizontal Roadmap Invite Bar (#final-cta) */}
          <div
            id="final-cta"
            className="pt-10 border-t border-slate-300/70 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#0c5d43]">
                Start With Stage 01
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight">
                See How This Process Fits Your Idea
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Share your email for a calm 20-minute workflow conversation and clear project timeline.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-3">
              {sent ? (
                <div className="inline-flex items-center gap-2 text-sm font-bold px-5 py-3 rounded-full text-[#0c5d43] bg-[#ebf7f2] border border-[#b7e4d3]">
                  <span className="material-symbols-outlined text-lg">check_circle</span>
                  <span>Received — we will reply to {email} within 24 hours.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white p-1.5 rounded-2xl sm:rounded-full border border-slate-200 shadow-sm"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your work email *"
                    aria-label="Work email"
                    className="flex-1 bg-transparent border-0 px-4 py-2.5 text-sm text-[#0f1b33] placeholder:text-slate-400 outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#0a5bbe] hover:bg-[#162442] text-white px-6 py-2.5 rounded-xl sm:rounded-full font-bold text-xs sm:text-sm cursor-pointer transition-colors shrink-0 inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Send Me a Roadmap</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </button>
                </form>
              )}

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <Link href="/company" className="hover:text-[#0a5bbe] font-semibold">
                  About Atherminds →
                </Link>
                <Link href="/#case-studies" className="hover:text-[#0a5bbe] font-semibold">
                  View Case Studies →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
