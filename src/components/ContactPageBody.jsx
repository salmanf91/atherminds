'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import Icon from '@/components/Icon';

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
    gradient: 'from-cobalt to-cobalt-deep',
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
    gradient: 'from-ink to-sage-deep',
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
    gradient: 'from-ink to-cobalt',
    deliverables: [
      'Bottleneck & database performance inspection report',
      'Cloud cost, reliability & security risk checklist',
      'Prioritized step-by-step remediation roadmap',
    ],
  },
];

export default function ContactPageBody() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || 'Custom Software & Systems';
  const initialScope = searchParams.get('scope')
    ? `Interested in estimating scope: ${searchParams.get('scope')}`
    : '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phoneOrRole, setPhoneOrRole] = useState('');
  const [selectedService, setSelectedService] = useState(initialService);
  const [brief, setBrief] = useState(initialScope);
  const [ndaRequested, setNdaRequested] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState('');

  const [activeField, setActiveField] = useState(null);
  const [activeModel, setActiveModel] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Please enter your work email so our team can reach back.');
      return;
    }
    if (brief.trim().length < 10) {
      setErrorMsg('Please describe your project requirements (at least 10 characters).');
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
          company: company.trim(),
          phoneOrRole: phoneOrRole.trim(),
          service: selectedService,
          message: brief.trim(),
          ndaRequested,
          sourcePage: pathname || '/contact',
          websiteUrl,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not send your enquiry. Please retry.');
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg('Network error while sending your enquiry. Please check your connection and retry.');
    } finally {
      setIsSubmitting(false);
    }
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
      {/* Contact overview and project enquiry form */}
      <section
        id="final-cta"
        className="py-14 md:py-22 px-4 md:px-12 bg-gradient-to-b from-white via-paper to-mist relative overflow-hidden"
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
              <stop offset="0%" stopColor="#2F6BCB" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#2F6BCB" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#4EA775" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute -top-24 right-1/5 w-[440px] h-[440px] rounded-full bg-cobalt/[0.05] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/6 w-[400px] h-[400px] rounded-full bg-sage/[0.06] blur-[120px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto relative z-10">
          {/* Header and direct email action */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-slate-200/90">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-[0.22em] text-sage-deep">
                <span className="w-2 h-2 rounded-[9999px] bg-sage animate-pulse" />
                <span>Direct Engineering Desk</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight leading-[1.1]">
                Bring us the problem.{' '}
                <span className="bg-gradient-to-r from-cobalt to-sage-deep bg-clip-text text-transparent">
                  Leave with a blueprint.
                </span>
              </h2>
            </div>

            {/* Direct email copy control */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:pb-1">
              <div>
                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-slate-400">
                  Direct Email
                </span>
                <a
                  href="mailto:sales@atherminds.com"
                  className="text-xl sm:text-2xl font-extrabold text-ink hover:text-cobalt-deep transition-colors tracking-tight"
                >
                  sales@atherminds.com
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="self-start sm:self-center px-4 py-2 rounded-full bg-ink hover:bg-cobalt-deep text-white text-xs font-mono font-bold cursor-pointer transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                <Icon name={copiedEmail ? 'check' : 'content_copy'} className="text-sm" />
                <span>{copiedEmail ? 'Copied ✓' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          {/* Consultation steps and intake form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 items-start">
            {/* Consultation steps */}
            <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-slate-200/80 space-y-10">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Share your product vision, workflow bottleneck, or system upgrade directly with our senior engineering team. No sales intermediaries—just clear technical conversation.
              </p>

              {/* Three-step intake overview */}
              <div className="space-y-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-slate-500 block">
                  How Consultation Works
                </span>

                <div className="relative pl-6 border-l border-slate-300 space-y-6">
                  {PROCESS_STEPS.map((step) => (
                    <div key={step.num} className="relative">
                      <span className="absolute -left-[29px] top-1 w-2.5 h-2.5 rounded-[9999px] bg-cobalt ring-4 ring-paper" />
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[11px] font-mono font-extrabold text-cobalt">
                          {step.num}
                        </span>
                        <h3 className="text-sm font-bold text-ink">{step.title}</h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response time summary */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-slate-400 block">
                  Dispatch Status
                </span>
                <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
                  {readinessItems.map((item) => (
                    <span
                      key={item.label}
                      className={`inline-flex items-center gap-1.5 font-bold transition-colors ${
                        item.ready ? 'text-sage-deep' : 'text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-[9999px] transition-colors ${
                          item.ready ? 'bg-sage' : 'bg-slate-300'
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
                  <Icon name="verified_user" className="text-base text-sage-deep" />
                  Mutual NDA Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="code" className="text-base text-cobalt" />
                  100% IP Ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="public" className="text-base text-sage-deep" />
                  Global Delivery
                </span>
              </div>
            </div>

            {/* Project enquiry form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="py-4 space-y-8">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] text-sage-deep">
                    <Icon name="check_circle" className="text-lg text-sage-deep" />
                    <span>Request Received</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight leading-tight">
                      Thank you, {name}.
                    </h3>
                    <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                      Your project note has been routed to our engineering leads. We will follow up at{' '}
                      <strong className="text-ink">{email}</strong> with next steps.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-slate-200/90 text-xs sm:text-sm">
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">
                        Organization
                      </span>
                      <span className="font-bold text-ink">{company.trim() || 'Not specified'}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">
                        Confidentiality
                      </span>
                      <span className="font-bold text-sage-deep">
                        {ndaRequested ? 'Mutual NDA Requested' : 'Standard Confidential Review'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-7 py-3.5 rounded-full bg-ink hover:bg-cobalt-deep text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
                    >
                      Send Another Note
                    </button>
                    <Link
                      href="/methodology"
                      className="text-xs sm:text-sm font-bold text-cobalt hover:text-ink underline decoration-cobalt/35 underline-offset-4 transition-colors"
                    >
                      Explore Our 4-Stage Process →
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Honeypot */}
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

                  {/* Ledger Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-slate-ink">
                      Project Dispatch Sheet
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-sage-deep">
                      <Icon name="lock" className="text-sm text-sage-deep" />
                      NDA Confidential
                    </span>
                  </div>

                  {/* Floating Label Specification Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ledgerFields.map((field) => {
                      const isFocused = activeField === field.id;
                      const isFilled = Boolean(field.value.trim());
                      return (
                        <div key={field.id} className="relative">
                          <input
                            id={field.inputId}
                            name={field.id}
                            type={field.type}
                            required={field.required}
                            placeholder=" "
                            value={field.value}
                            onFocus={() => setActiveField(field.id)}
                            onBlur={() => setActiveField((prev) => (prev === field.id ? null : prev))}
                            onChange={(e) => field.onChange(e.target.value)}
                            className={`peer w-full rounded-xl bg-white border px-4 pt-6 pb-2.5 text-sm sm:text-base font-semibold text-ink placeholder-transparent transition-all focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 outline-none ${
                              isFocused
                                ? 'border-cobalt'
                                : isFilled
                                ? 'border-sage-deep/50'
                                : 'border-line hover:border-cobalt/40'
                            }`}
                          />
                          <label
                            htmlFor={field.inputId}
                            className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-bold text-cobalt transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:font-medium peer-placeholder-shown:text-slate-ink peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-cobalt"
                          >
                            {field.num} • {field.label}
                            {field.required ? ' *' : ''}
                          </label>
                        </div>
                      );
                    })}
                  </div>

                  {/* Service Selection */}
                  <div className="relative">
                    <select
                      id="contact-service"
                      name="service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full rounded-xl bg-white border border-line hover:border-cobalt/40 px-4 pt-6 pb-2.5 text-sm sm:text-base font-semibold text-ink focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 outline-none"
                    >
                      <option value="Custom Software & Systems">Custom Software &amp; Systems</option>
                      <option value="ERPNext Implementation & Tally Sync">ERPNext Implementation &amp; Tally Sync</option>
                      <option value="Web Application / Portal">Web Application / Portal</option>
                      <option value="Mobile App (iOS & Android)">Mobile App (iOS &amp; Android)</option>
                      <option value="API Integration & Automation">API Integration &amp; Automation</option>
                      <option value="Cloud & Infrastructure">Cloud &amp; Infrastructure</option>
                      <option value="Product Engineering">Product Engineering</option>
                    </select>
                    <label
                      htmlFor="contact-service"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-bold text-cobalt"
                    >
                      05 • Focus Area
                    </label>
                  </div>

                  {/* Row 06: Open Project Note */}
                  <div className="relative">
                    <textarea
                      id="contact-brief"
                      name="brief"
                      rows={4}
                      required
                      placeholder=" "
                      value={brief}
                      onFocus={() => setActiveField('brief')}
                      onBlur={() => setActiveField((prev) => (prev === 'brief' ? null : prev))}
                      onChange={(e) => setBrief(e.target.value)}
                      className={`peer w-full rounded-xl bg-white border px-4 pt-7 pb-3 text-sm sm:text-base font-medium text-ink placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/20 outline-none resize-y leading-relaxed ${
                        brief.trim() ? 'border-sage-deep/50' : 'border-line hover:border-cobalt/40'
                      }`}
                    />
                    <label
                      htmlFor="contact-brief"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-bold text-cobalt transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:font-medium peer-placeholder-shown:text-slate-ink peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-cobalt"
                    >
                      06 • Project Details (workflows, goals, or tools you use) *
                    </label>
                  </div>

                  {/* Mutual NDA Toggle + Validation */}
                  <div className="space-y-4">
                    <label className="inline-flex items-center gap-3 cursor-pointer text-xs sm:text-sm text-slate-ink select-none">
                      <input
                        type="checkbox"
                        name="ndaRequested"
                        checked={ndaRequested}
                        onChange={(e) => setNdaRequested(e.target.checked)}
                        className="w-4 h-4 rounded border-line text-cobalt focus:ring-cobalt"
                      />
                      <span>Send a mutual NDA before we discuss detailed specifications</span>
                    </label>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700 flex items-center justify-between gap-3"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon name="error" className="text-base shrink-0" />
                          <span>{errorMsg}</span>
                        </span>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="text-xs font-bold underline cursor-pointer shrink-0"
                        >
                          Retry
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Submit Action Bar + Consent */}
                  <div className="pt-1 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="min-h-[48px] px-8 py-3.5 rounded-xl bg-cobalt hover:bg-cobalt-deep disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold text-sm sm:text-base tracking-wide shadow-sm cursor-pointer transition-colors inline-flex items-center justify-center gap-2.5 self-start"
                      >
                        <span>{isSubmitting ? 'Sending Brief...' : 'Send Project Brief'}</span>
                        <Icon name="arrow_forward" className="text-lg" />
                      </button>

                      <span className="text-xs font-mono text-slate-ink">
                        Direct to engineering leads • No automated spam
                      </span>
                    </div>

                    <p className="text-xs text-slate-ink">
                      By submitting this form, you agree to our{' '}
                      <Link href="/privacy" className="underline text-cobalt hover:text-cobalt-deep font-medium">
                        Privacy Policy
                      </Link>{' '}
                      and{' '}
                      <Link href="/terms" className="underline text-cobalt hover:text-cobalt-deep font-medium">
                        Terms of Service
                      </Link>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement models section */}
      <section className="py-20 md:py-26 px-4 md:px-12 bg-gradient-to-br from-night via-ink to-night text-white relative overflow-hidden">
        {/* Soft Ambient Blurs */}
        <div className="absolute -top-24 right-1/6 w-[440px] h-[440px] rounded-[9999px] bg-cobalt-soft/[0.14] blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 left-1/6 w-[440px] h-[440px] rounded-[9999px] bg-sage/[0.14] blur-[120px] pointer-events-none" />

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
              <stop offset="0%" stopColor="#4AA3BA" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#4AA3BA" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#4EA775" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>

        <div className="max-w-[1280px] mx-auto relative z-10 space-y-14">
          {/* Open Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-sage-soft">
                <span className="w-2 h-2 rounded-[9999px] bg-sage-soft animate-pulse" />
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
                className="px-5 py-2.5 rounded-[9999px] bg-sage-soft hover:bg-white text-xs font-bold text-night transition-all"
              >
                4-Stage Methodology →
              </Link>
            </div>
          </div>

          {/* Model selector and details panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Engagement model options */}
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
                                ? 'bg-gradient-to-r from-sage-soft via-cobalt-soft to-cobalt-soft bg-clip-text text-transparent'
                                : 'text-white/35 group-hover:text-white/80'
                            }`}
                          >
                            {model.title}
                          </span>

                          {isSelected && (
                            <span className="px-3 py-1 rounded-[9999px] bg-white/10 text-[11px] font-mono font-bold text-sage-soft">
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

            {/* Selected model details */}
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
                            <Icon name={current.icon} className="text-2xl" />
                          </span>
                          <div>
                            <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-sage-soft">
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
                            <Icon name="check_circle" className="text-sm text-sage-soft" />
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
