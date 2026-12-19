'use client';

import { useState } from 'react';
import Link from 'next/link';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Direct Architect Review',
    desc: 'A senior engineer reviews your brief and integration landscape—no automated drip sequences or cold sales handoffs.',
  },
  {
    num: '02',
    title: 'Focused Working Session',
    desc: 'An optional 20-minute technical call to walk through current bottlenecks, user flows, and constraints.',
  },
  {
    num: '03',
    title: 'Actionable Scope & Roadmap',
    desc: 'Leave with a clear phased build plan, weekly clickable demo schedule, and straightforward next steps.',
  },
];

const ENGAGEMENT_MODELS = [
  {
    id: 'sprint',
    num: '01',
    tag: 'DEFINED DELIVERY',
    title: 'Fixed-Scope Sprint',
    desc: 'Best for new client portals, MVPs, or targeted workflow systems with clear milestones and predictable delivery.',
    bestFor: 'Launching a clear V1 product or replacing a manual workflow fast.',
    cadence: '4–8 Weeks Typical',
    icon: 'bolt',
    gradient: 'from-[#0a5bbe] to-[#0371D6]',
    deliverables: [
      'Clickable screen previews approved before full build',
      'Weekly live test URL shared every Friday',
      'Full source code & cloud handover on launch',
    ],
  },
  {
    id: 'pod',
    num: '02',
    tag: 'ONGOING VELOCITY',
    title: 'Dedicated Engineering Pod',
    desc: 'Senior full-stack, mobile, and cloud engineers embedded alongside your team shipping verified builds every Friday.',
    bestFor: 'Growing companies evolving core products, APIs, and customer apps.',
    cadence: 'Weekly Releases',
    icon: 'groups',
    gradient: 'from-[#004f2c] to-[#13AA70]',
    deliverables: [
      'Direct collaboration with senior engineers—no middle layers',
      'Continuous feature sprints & automated quality checks',
      'Flexible priorities adapted to real user feedback',
    ],
  },
  {
    id: 'audit',
    num: '03',
    tag: 'RAPID DIAGNOSTIC',
    title: 'Architecture & Speed Audit',
    desc: 'Short technical deep-dive to pinpoint slow databases, fragile APIs, or excess cloud spend with an actionable fix plan.',
    bestFor: 'Teams experiencing slow pages, scaling limits, or integration friction.',
    cadence: '1–2 Weeks',
    icon: 'troubleshoot',
    gradient: 'from-[#0f1b33] to-[#0a5bbe]',
    deliverables: [
      'Bottleneck & database performance inspection report',
      'Cloud cost, reliability & security risk checklist',
      'Prioritized step-by-step remediation roadmap',
    ],
  },
];

export default function ContactPageBody() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phoneOrRole, setPhoneOrRole] = useState('');
  const [brief, setBrief] = useState('');
  const [ndaRequested, setNdaRequested] = useState(false);

  const [activeField, setActiveField] = useState(null);
  const [activeModel, setActiveModel] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sales@atherminds.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErrorMsg('Please enter your name and work email so our team can reach back.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg('');
    setActiveField(null);
    setName('');
    setEmail('');
    setCompany('');
    setPhoneOrRole('');
    setBrief('');
    setNdaRequested(false);
  };

  const ledgerFields = [
    {
      id: 'name',
      inputId: 'contact-name',
      num: '01',
      label: 'Full Name',
      required: true,
      type: 'text',
      value: name,
      onChange: (val) => setName(val),
    },
    {
      id: 'email',
      inputId: 'contact-email',
      num: '02',
      label: 'Work Email',
      required: true,
      type: 'email',
      value: email,
      onChange: (val) => setEmail(val),
    },
    {
      id: 'company',
      inputId: 'contact-company',
      num: '03',
      label: 'Company',
      required: false,
      type: 'text',
      value: company,
      onChange: (val) => setCompany(val),
    },
    {
      id: 'role',
      inputId: 'contact-role',
      num: '04',
      label: 'Role or Phone',
      required: false,
      type: 'text',
      value: phoneOrRole,
      onChange: (val) => setPhoneOrRole(val),
    },
  ];

  const readinessItems = [
    { label: 'Name', ready: Boolean(name.trim()) },
    { label: 'Email', ready: Boolean(email.trim()) },
    { label: 'Brief', ready: Boolean(brief.trim()) },
  ];

  return (
    <>
      {/* SECTION 1: OPEN ARCHITECTURAL EDITORIAL CANVAS (ZERO BOXES) */}
      <section
        id="final-cta"
        className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] via-[#f7faff] to-[#eef4fb] relative overflow-hidden"
      >
        {/* Flowing Kinetic Energy Line */}
        <svg
          className="hidden lg:block absolute inset-x-0 top-12 w-full h-56 pointer-events-none opacity-35"
          preserveAspectRatio="none"
          viewBox="0 0 1440 220"
        >
          <path
            className="energy-line"
            d="M-40,160 C260,30 580,210 920,85 C1150,0 1310,130 1490,45"
            fill="none"
            stroke="url(#contactFlowGrad)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="contactFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0a5bbe" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#0a5bbe" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#13AA70" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute -top-24 right-1/5 w-[440px] h-[440px] rounded-full bg-[#0a5bbe]/[0.05] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/6 w-[400px] h-[400px] rounded-full bg-[#13AA70]/[0.06] blur-[120px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10">
          {/* TOP MASTHEAD: OPEN HEADLINE + DIRECT EMAIL BAR (NO BOXES) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-slate-200/90">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#004f2c]">
                <span className="w-2 h-2 rounded-[9999px] bg-[#13AA70] animate-pulse" />
                <span>Direct Engineering Desk</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f1b33] tracking-tight leading-[1.1]">
                Bring us the problem.{' '}
                <span className="bg-gradient-to-r from-[#0a5bbe] to-[#0d8a60] bg-clip-text text-transparent">
                  Leave with a blueprint.
                </span>
              </h2>
            </div>

            {/* Minimal Direct Email + Single Copy Button */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:pb-1">
              <div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-slate-400">
                  Direct Email
                </span>
                <a
                  href="mailto:sales@atherminds.com"
                  className="text-xl sm:text-2xl font-extrabold text-[#0f1b33] hover:text-[#0a5bbe] transition-colors tracking-tight"
                >
                  sales@atherminds.com
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="self-start sm:self-center px-4 py-2 rounded-full bg-[#0f1b33] hover:bg-[#0a5bbe] text-white text-xs font-mono font-bold cursor-pointer transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                <span className="material-symbols-outlined text-sm">
                  {copiedEmail ? 'check' : 'content_copy'}
                </span>
                <span>{copiedEmail ? 'Copied ✓' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          {/* MAIN ASYMMETRICAL SPLIT: LEFT PROCESS RAIL + RIGHT SPECIFICATION LEDGER */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 items-start">
            {/* LEFT COLUMN (5 cols): EDITORIAL CONSULTATION FLOW */}
            <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-slate-200/80 space-y-10">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Share your product vision, workflow bottleneck, or system upgrade directly with our senior engineering team. No sales intermediaries—just clear technical conversation.
              </p>

              {/* Open 3-Step Vertical Rail (No Boxes) */}
              <div className="space-y-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-slate-500 block">
                  How Consultation Works
                </span>

                <div className="relative pl-6 border-l border-slate-300 space-y-6">
                  {PROCESS_STEPS.map((step) => (
                    <div key={step.num} className="relative">
                      <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-[9999px] bg-[#0a5bbe] ring-4 ring-[#f7faff]" />
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[11px] font-mono font-extrabold text-[#0a5bbe]">
                          {step.num}
                        </span>
                        <h3 className="text-sm font-bold text-[#0f1b33]">{step.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Dispatch Readiness Telemetry (Unboxed) */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-slate-400 block">
                  Dispatch Status
                </span>
                <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
                  {readinessItems.map((item) => (
                    <span
                      key={item.label}
                      className={`inline-flex items-center gap-1.5 font-bold transition-colors ${
                        item.ready ? 'text-[#004f2c]' : 'text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-[9999px] transition-colors ${
                          item.ready ? 'bg-[#13AA70]' : 'bg-slate-300'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean Inline Trust Strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-slate-200/80 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-[#13AA70]">verified_user</span>
                  Mutual NDA Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-[#0a5bbe]">code</span>
                  100% IP Ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-[#004f2c]">public</span>
                  Global Delivery
                </span>
              </div>
            </div>

            {/* RIGHT COLUMN (7 cols): INTERACTIVE SPECIFICATION LEDGER FORM (ZERO BOXES, ZERO PLACEHOLDERS) */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="py-4 space-y-8">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#004f2c]">
                    <span className="material-symbols-outlined text-lg text-[#13AA70]">check_circle</span>
                    <span>Dispatch Logged for Engineering Review</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0f1b33] tracking-tight leading-tight">
                      Thank you, {name}.
                    </h3>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                      Your project note has been routed to our engineering leads. We will follow up at{' '}
                      <strong className="text-[#0f1b33]">{email}</strong> with next steps.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-slate-200/90 text-xs sm:text-sm">
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">
                        Organization
                      </span>
                      <span className="font-bold text-[#0f1b33]">{company.trim() || 'Not specified'}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">
                        Confidentiality
                      </span>
                      <span className="font-bold text-[#004f2c]">
                        {ndaRequested ? 'Mutual NDA Requested' : 'Standard Confidential Review'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-7 py-3.5 rounded-full bg-[#0f1b33] hover:bg-[#0a5bbe] text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                    >
                      Send Another Note
                    </button>
                    <Link
                      href="/methodology"
                      className="text-xs sm:text-sm font-bold text-[#0a5bbe] hover:text-[#0f1b33] underline decoration-[#0a5bbe]/35 underline-offset-4 transition-colors"
                    >
                      Explore Our 4-Stage Process →
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-8">
                  {/* Ledger Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-slate-500">
                      Project Dispatch Sheet
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#004f2c]">
                      <span className="material-symbols-outlined text-sm text-[#13AA70]">lock</span>
                      NDA Confidential
                    </span>
                  </div>

                  {/* Interactive Hairline Specification Rows */}
                  <div className="border-y border-slate-200/90 divide-y divide-slate-200/75">
                    {ledgerFields.map((field) => {
                      const isFocused = activeField === field.id;
                      const isFilled = Boolean(field.value.trim());
                      return (
                        <div key={field.id} className="py-3.5 sm:py-4">
                          <label
                            htmlFor={field.inputId}
                            className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 cursor-pointer"
                          >
                            <div className="sm:w-44 shrink-0 flex items-center gap-2.5">
                              <span
                                className={`text-[11px] font-mono font-extrabold transition-colors ${
                                  isFocused
                                    ? 'text-[#0a5bbe]'
                                    : isFilled
                                    ? 'text-[#0d8a60]'
                                    : 'text-slate-400'
                                }`}
                              >
                                {field.num}
                              </span>
                              <span className="text-xs sm:text-sm font-bold text-[#0f1b33]">
                                {field.label}
                                {field.required && <span className="text-[#0a5bbe] ml-0.5">*</span>}
                              </span>
                            </div>

                            <div
                              className={`flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-b-2 transition-all duration-200 shadow-[0_1px_3px_rgba(15,27,51,0.03)] cursor-text ${
                                isFocused
                                  ? 'border-[#0a5bbe] border-b-[#0a5bbe] ring-2 ring-[#0a5bbe]/15'
                                  : isFilled
                                  ? 'border-slate-200 border-b-[#13AA70]'
                                  : 'border-slate-200/90 border-b-slate-300 hover:border-slate-300'
                              }`}
                            >
                              <input
                                id={field.inputId}
                                type={field.type}
                                required={field.required}
                                value={field.value}
                                onFocus={() => setActiveField(field.id)}
                                onBlur={() => setActiveField((prev) => (prev === field.id ? null : prev))}
                                onChange={(e) => field.onChange(e.target.value)}
                                className="w-full border-0 bg-transparent p-0 text-sm sm:text-base font-semibold text-[#0f1b33] focus:ring-0 outline-none"
                              />

                              <span className="shrink-0 w-5 flex justify-end">
                                {isFilled ? (
                                  <span className="material-symbols-outlined text-base text-[#13AA70]">
                                    check
                                  </span>
                                ) : isFocused ? (
                                  <span className="w-2 h-2 rounded-[9999px] bg-[#0a5bbe] animate-pulse" />
                                ) : (
                                  <span className="material-symbols-outlined text-sm text-slate-300">
                                    edit
                                  </span>
                                )}
                              </span>
                            </div>
                          </label>
                        </div>
                      );
                    })}

                    {/* Row 05: Open Project Note */}
                    <div className="py-3.5 sm:py-4">
                      <label
                        htmlFor="contact-brief"
                        className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 cursor-pointer"
                      >
                        <div className="sm:w-44 shrink-0 flex items-center gap-2.5 sm:pt-2.5">
                          <span
                            className={`text-[11px] font-mono font-extrabold transition-colors ${
                              activeField === 'brief'
                                ? 'text-[#0a5bbe]'
                                : brief.trim()
                                ? 'text-[#0d8a60]'
                                : 'text-slate-400'
                            }`}
                          >
                            05
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-[#0f1b33]">
                            Project Details
                          </span>
                        </div>

                        <div
                          className={`flex-1 flex items-start gap-3 px-4 py-3 rounded-xl bg-white border border-b-2 transition-all duration-200 shadow-[0_1px_3px_rgba(15,27,51,0.03)] cursor-text ${
                            activeField === 'brief'
                              ? 'border-[#0a5bbe] border-b-[#0a5bbe] ring-2 ring-[#0a5bbe]/15'
                              : brief.trim()
                              ? 'border-slate-200 border-b-[#13AA70]'
                              : 'border-slate-200/90 border-b-slate-300 hover:border-slate-300'
                          }`}
                        >
                          <textarea
                            id="contact-brief"
                            rows={4}
                            value={brief}
                            onFocus={() => setActiveField('brief')}
                            onBlur={() => setActiveField((prev) => (prev === 'brief' ? null : prev))}
                            onChange={(e) => setBrief(e.target.value)}
                            className="w-full border-0 bg-transparent p-0 text-sm sm:text-base font-medium text-[#0f1b33] focus:ring-0 outline-none resize-y leading-relaxed"
                          />

                          <span className="shrink-0 w-5 flex justify-end pt-0.5">
                            {brief.trim() ? (
                              <span className="material-symbols-outlined text-base text-[#13AA70]">
                                check
                              </span>
                            ) : activeField === 'brief' ? (
                              <span className="w-2 h-2 rounded-[9999px] bg-[#0a5bbe] animate-pulse" />
                            ) : (
                              <span className="material-symbols-outlined text-sm text-slate-300">
                                edit
                              </span>
                            )}
                          </span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Mutual NDA Toggle + Validation */}
                  <div className="space-y-4">
                    <label className="inline-flex items-center gap-3 cursor-pointer text-xs sm:text-sm text-slate-700 select-none">
                      <input
                        type="checkbox"
                        checked={ndaRequested}
                        onChange={(e) => setNdaRequested(e.target.checked)}
                        className="w-4 h-4 rounded border-slate-300 text-[#0a5bbe] focus:ring-[#0a5bbe]"
                      />
                      <span>Send a mutual NDA before we discuss detailed specifications</span>
                    </label>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="pl-3.5 border-l-2 border-red-600 py-1 text-xs sm:text-sm font-semibold text-red-700 flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-base">error</span>
                        <span>{errorMsg}</span>
                      </div>
                    )}
                  </div>

                  {/* Editorial Submit Action Bar */}
                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <button
                      type="submit"
                      className="px-9 py-4 rounded-full bg-gradient-to-r from-[#0a5bbe] to-[#0d8a60] hover:from-[#0f1b33] hover:to-[#0a5bbe] text-white font-bold text-sm sm:text-base tracking-wide shadow-[0_18px_40px_-12px_rgba(10,91,190,0.45)] cursor-pointer transition-all inline-flex items-center justify-center gap-2.5 self-start"
                    >
                      <span>Send Project Brief</span>
                      <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </button>

                    <span className="text-xs font-mono text-slate-500">
                      Direct to engineering leads • Zero automated spam
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: SCULPTURAL TYPOGRAPHY & MORPHING ORGANIC BLOB STAGE (ZERO BOXES, ZERO STRAIGHT LINES) */}
      <section className="py-16 md:py-24 px-5 sm:px-6 md:px-12 bg-gradient-to-br from-[#14161b] via-[#1b1e26] to-[#121922] text-white relative overflow-hidden">
        {/* Soft Ambient Blurs */}
        <div className="absolute -top-24 right-1/6 w-[440px] h-[440px] rounded-[9999px] bg-[#5e97fd]/[0.14] blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 left-1/6 w-[440px] h-[440px] rounded-[9999px] bg-[#13AA70]/[0.14] blur-[120px] pointer-events-none" />

        {/* Flowing Curved Background Ribbon */}
        <svg
          className="hidden lg:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-72 pointer-events-none opacity-45"
          preserveAspectRatio="none"
          viewBox="0 0 1440 280"
        >
          <path
            d="M-40,210 C280,40 620,270 960,110 C1200,0 1350,150 1500,60"
            fill="none"
            stroke="url(#sculptRibbonGrad)"
            strokeWidth="2.5"
          />
          <defs>
            <linearGradient id="sculptRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5e97fd" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#5e97fd" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#9df5ba" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-14">
          {/* Open Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#9df5ba]">
                <span className="w-2 h-2 rounded-[9999px] bg-[#9df5ba] animate-pulse" />
                <span>Flexible Engagement Models</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                How Teams Typically Work With Us
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/company"
                className="px-5 py-2.5 rounded-[9999px] bg-white/10 hover:bg-white/20 text-xs font-bold text-white backdrop-blur-md transition-all"
              >
                About Company
              </Link>
              <Link
                href="/methodology"
                className="px-5 py-2.5 rounded-[9999px] bg-[#9df5ba] hover:bg-white text-xs font-bold text-[#14161b] transition-all"
              >
                4-Stage Methodology →
              </Link>
            </div>
          </div>

          {/* Sculptural Display Selector (Left) + Morphing Fluid Shape (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* LEFT (6 cols): Oversized Staggered Typographic Selector */}
            <div className="lg:col-span-6 space-y-7 sm:space-y-9">
              {ENGAGEMENT_MODELS.map((model, idx) => {
                const isSelected = activeModel === idx;
                const offsetClass =
                  idx === 1 ? 'sm:pl-8' : idx === 2 ? 'sm:pl-3' : '';
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setActiveModel(idx)}
                    aria-pressed={isSelected}
                    style={{ outline: 'none', boxShadow: 'none' }}
                    className={`group block w-full text-left cursor-pointer transition-all duration-300 border-0 bg-transparent p-0 appearance-none outline-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 ${offsetClass}`}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span
                        className={`mt-1.5 w-8 h-8 rounded-[9999px] font-mono text-xs font-extrabold flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isSelected
                            ? `bg-gradient-to-br ${model.gradient} text-white scale-110 shadow-md`
                            : 'bg-white/10 text-slate-400 group-hover:text-white'
                        }`}
                      >
                        {model.num}
                      </span>

                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight transition-all duration-300 ${
                              isSelected
                                ? 'bg-gradient-to-r from-[#9df5ba] via-[#7dd3fc] to-[#5e97fd] bg-clip-text text-transparent'
                                : 'text-white/35 group-hover:text-white/80'
                            }`}
                          >
                            {model.title}
                          </span>

                          {isSelected && (
                            <span className="px-3 py-1 rounded-[9999px] bg-white/10 text-[11px] font-mono font-bold text-[#9df5ba]">
                              {model.cadence}
                            </span>
                          )}
                        </div>

                        <p
                          className={`text-xs sm:text-sm leading-relaxed max-w-md transition-colors ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {model.bestFor}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* RIGHT (6 cols): Morphing Organic Blob Canvas */}
            {(() => {
              const current = ENGAGEMENT_MODELS[activeModel] || ENGAGEMENT_MODELS[0];
              const blobShape =
                activeModel === 0
                  ? 'rounded-[56%_44%_62%_38%/46%_54%_46%_54%]'
                  : activeModel === 1
                  ? 'rounded-[44%_56%_42%_58%/58%_42%_58%_42%]'
                  : 'rounded-[60%_40%_50%_50%/42%_58%_42%_58%]';
              return (
                <div className="lg:col-span-6 relative">
                  <div
                    className={`relative p-8 sm:p-12 bg-white/[0.06] backdrop-blur-2xl shadow-[0_30px_80px_-24px_rgba(0,0,0,0.55)] transition-all duration-700 ${blobShape}`}
                  >
                    <div className="space-y-6">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-12 h-12 rounded-[9999px] bg-gradient-to-br ${current.gradient} text-white flex items-center justify-center shadow-md`}
                          >
                            <span className="material-symbols-outlined text-2xl">{current.icon}</span>
                          </span>
                          <div>
                            <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#9df5ba]">
                              {current.num} · {current.tag}
                            </span>
                            <span className="block text-sm font-extrabold text-white">
                              {current.cadence}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-base sm:text-xl font-semibold text-white leading-relaxed">
                        {current.desc}
                      </p>

                      <div className="flex flex-wrap gap-2.5 pt-1">
                        {current.deliverables.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[9999px] bg-white/10 text-xs font-semibold text-slate-100"
                          >
                            <span className="material-symbols-outlined text-sm text-[#9df5ba]">
                              check_circle
                            </span>
                            <span>{item}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>
    </>
  );
}
