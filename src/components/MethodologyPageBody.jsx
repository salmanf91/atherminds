'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icon';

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
  const pathname = usePathname();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sent, setSent] = useState(false);
  const [activeRule, setActiveRule] = useState(0);

  const selectedRule = OWNERSHIP_RULES[activeRule];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Please enter your work email address.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please share a short workflow note (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          service: 'Methodology & Roadmap Consultation',
          sourcePage: pathname || '/methodology',
          websiteUrl,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not send your request. Please retry.');
        return;
      }
      setSent(true);
    } catch {
      setErrorMsg('Network error while sending your request. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Four-stage delivery timeline */}
      <section className="py-16 md:py-24 px-4 md:px-12 bg-white relative">
        <div className="max-w-6xl mx-auto space-y-14">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-cobalt">
              From First Call to Go-Live
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
              Four Predictable Stages — No Hidden Steps
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Follow the exact path every project takes from your first workflow conversation to daily company use.
            </p>
          </div>

          <div className="relative">
            {/* Vertical Spine Line Down the Center (Desktop) */}
            <div className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-cobalt/40 via-sage-deep/50 to-ink/30" />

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
                        <span className="px-3 py-1 rounded-full bg-sage-mist text-sage-deep text-[11px] font-mono font-bold">
                          {ch.timing}
                        </span>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-cobalt">
                          {ch.phase}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-extrabold text-ink leading-snug">
                        {ch.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ch.desc}</p>
                      <p className="text-xs font-mono font-bold text-sage-deep">
                        ✓ {ch.highlight}
                      </p>
                    </div>

                    {/* Center Milestone Medallion */}
                    <div className="lg:col-span-1 lg:order-2 flex lg:justify-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-ink via-cobalt to-sage-deep text-white font-mono text-sm font-extrabold flex items-center justify-center shadow-[0_10px_25px_-6px_rgba(10,91,190,0.45)] ring-4 ring-white z-10">
                        {ch.num}
                      </div>
                    </div>

                    {/* Artifact Snapshot Column */}
                    <div
                      className={`lg:col-span-5 ${
                        textLeft ? 'lg:order-3 lg:pl-4' : 'lg:order-1 lg:pr-4'
                      }`}
                    >
                      <div className="rounded-2xl bg-paper border border-line p-5 sm:p-6 space-y-3">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cobalt block">
                          {ch.snapshotTitle}
                        </span>
                        <ul className="space-y-2">
                          {ch.snapshotLines.map((line) => (
                            <li
                              key={line}
                              className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-ink"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-sage-deep mt-1.5 shrink-0" />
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

      {/* Client code and cloud custody overview */}
      <section className="py-16 md:py-22 px-4 md:px-12 bg-gradient-to-br from-ink via-ink to-night text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#adc6ff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-cobalt/20 blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-sage-deep/18 blur-[120px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT (6 cols): Interactive SVG Client Custody Diagram */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full max-w-[480px] relative">
              <svg viewBox="0 0 420 320" className="w-full h-auto" fill="none">
                {/* Ambient Concentric Custody Rings */}
                <circle
                  cx="210"
                  cy="160"
                  r="118"
                  stroke="#4EA775"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                  opacity="0.25"
                />
                <circle
                  cx="210"
                  cy="160"
                  r="78"
                  stroke="#2F6BCB"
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
                <circle cx="210" cy="160" r="52" fill="#2E7D55" fillOpacity="0.18" stroke="#4EA775" strokeWidth="2.2" />
                <text x="210" y="152" textAnchor="middle" fill="#8CE0AE" fontSize="9.5" fontWeight="bold" fontFamily="monospace">
                  YOUR COMPANY
                </text>
                <text x="210" y="168" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="bold">
                  100% CUSTODY
                </text>
                <text x="210" y="183" textAnchor="middle" fill="#8CE0AE" fontSize="9">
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
                <span className="text-sage-soft font-bold truncate">{selectedRule.proof}</span>
              </div>
            </div>
          </div>

          {/* RIGHT (6 cols): Open Interactive Rule Selector */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-sage-soft">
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
                        ? 'border-sage-soft bg-white/[0.06]'
                        : 'border-white/10 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          active ? 'bg-sage-deep text-white' : 'bg-white/10 text-sage-soft'
                        }`}
                      >
                        <Icon name={rule.icon} className="text-lg" />
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white">{rule.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                          {rule.desc}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-sage-soft/15 text-[10px] font-mono font-bold text-sage-soft shrink-0 mt-1">
                      {rule.badge}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Agency comparison and roadmap request CTA */}
      <section className="py-16 md:py-22 px-4 md:px-12 bg-mist">
        <div className="max-w-[1280px] mx-auto space-y-16">
          {/* Open Ruled Comparison Ledger */}
          <div className="space-y-8">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-cobalt">
                Side-by-Side Clarity
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-ink tracking-tight mt-1">
                What Changes With the Atherminds Process
              </h2>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[640px] border-t border-slate-300/80 divide-y divide-slate-200/90">
                <div className="grid grid-cols-12 py-3.5 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  <div className="col-span-5">What Matters to You</div>
                  <div className="col-span-3 text-ink">Typical Experience</div>
                  <div className="col-span-4 text-sage-deep">Atherminds Standard</div>
                </div>

                {LEDGER_ROWS.map((row) => (
                  <div
                    key={row.question}
                    className="grid grid-cols-12 py-4 items-center gap-4 text-xs sm:text-sm"
                  >
                    <div className="col-span-5 font-bold text-ink">{row.question}</div>
                    <div className="col-span-3 text-slate-500">{row.typical}</div>
                    <div className="col-span-4 font-bold text-cobalt flex items-center gap-2">
                      <Icon name="check_circle" className="text-base text-sage-deep" />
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
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-sage-deep">
                Start With Stage 01
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-ink tracking-tight">
                See How This Process Fits Your Idea
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Share your email for a calm 20-minute workflow conversation and clear project timeline.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-3">
              {sent ? (
                <div className="inline-flex items-center gap-2 text-sm font-bold px-5 py-3.5 rounded-2xl text-sage-deep bg-sage-mist border border-sage/30">
                  <Icon name="check_circle" className="text-lg" />
                  <span>Request Received — we will reply to {email} within one business day.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="w-full bg-white p-5 rounded-2xl border border-line shadow-sm space-y-3.5"
                >
                  <input
                    type="text"
                    name="websiteUrl"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="relative">
                      <input
                        id="method-name"
                        name="name"
                        type="text"
                        required
                        placeholder=" "
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="peer w-full rounded-xl bg-paper border border-line px-4 pt-6 pb-2 text-sm text-ink placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 outline-none"
                      />
                      <label
                        htmlFor="method-name"
                        className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-cobalt transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-slate-ink peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-cobalt"
                      >
                        Your Name *
                      </label>
                    </div>

                    <div className="relative">
                      <input
                        id="method-email"
                        name="email"
                        type="email"
                        required
                        placeholder=" "
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="peer w-full rounded-xl bg-paper border border-line px-4 pt-6 pb-2 text-sm text-ink placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 outline-none"
                      />
                      <label
                        htmlFor="method-email"
                        className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-cobalt transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-slate-ink peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-cobalt"
                      >
                        Work Email *
                      </label>
                    </div>
                  </div>

                  <div className="relative">
                    <input
                      id="method-note"
                      name="message"
                      type="text"
                      required
                      placeholder=" "
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="peer w-full rounded-xl bg-paper border border-line px-4 pt-6 pb-2 text-sm text-ink placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 outline-none"
                    />
                    <label
                      htmlFor="method-note"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-cobalt transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-slate-ink peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-cobalt"
                    >
                      What do you want to build or streamline? *
                    </label>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-semibold text-red-700 flex items-center justify-between gap-2"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="error" className="text-sm shrink-0" />
                        <span>{errorMsg}</span>
                      </span>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="underline font-bold cursor-pointer shrink-0"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-slate-ink">
                      By submitting, you agree to our{' '}
                      <Link href="/privacy" className="underline text-cobalt hover:text-cobalt-deep">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[48px] bg-cobalt hover:bg-cobalt-deep disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition-colors shrink-0 inline-flex items-center justify-center gap-1.5"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Send Me a Roadmap'}</span>
                      <Icon name="arrow_forward" className="text-base" />
                    </button>
                  </div>
                </form>
              )}

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <Link href="/company" className="hover:text-cobalt-deep font-semibold">
                  About Atherminds →
                </Link>
                <Link href="/#case-studies" className="hover:text-cobalt-deep font-semibold">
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
