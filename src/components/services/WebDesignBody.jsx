'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProcessExplainer from '@/components/ProcessExplainer';
import Icon from '@/components/Icon';

const SITE_TYPES = {
  business: {
    label: 'Business Website',
    tagline: 'Built for Credibility & Enquiries',
    focus: 'Service Pages + Brand Trust',
    stack: 'Next.js + SEO Schema',
    ownership: '100% Client Owned',
    note: 'Ideal for companies in Mangalore (Mangaluru) and across Karnataka needing a sharp, mobile-first site that turns visitors into enquiries.',
    deliverables: [
      { icon: 'palette', label: 'Custom Brand Layout' },
      { icon: 'devices', label: 'Mobile-First Build' },
      { icon: 'travel_explore', label: 'Local & Technical SEO' },
      { icon: 'mail', label: 'Forms & WhatsApp CTA' },
    ],
  },
  redesign: {
    label: 'Website Redesign',
    tagline: 'Modernize Without Losing Rankings',
    focus: 'Speed + UX Refresh',
    stack: '301 Redirects + Metadata',
    ownership: 'Zero Lock-In',
    note: 'We preserve your existing indexed URLs, map clean redirects, upgrade typography, and rebuild slow templates on lightweight code.',
    deliverables: [
      { icon: 'manage_search', label: 'URL & SEO Audit' },
      { icon: 'speed', label: 'Faster Mobile Loading' },
      { icon: 'layers', label: 'Fresh Visual Hierarchy' },
      { icon: 'verified', label: 'Safe Cutover & QA' },
    ],
  },
  landing: {
    label: 'Landing Pages',
    tagline: 'Focused Pages for Ad Campaigns',
    focus: 'Single Offer + Clear CTA',
    stack: 'Fast Static Pages',
    ownership: 'Tracking Ready',
    note: 'Purpose-built campaign pages matched directly to Google Search or social ads so visitors immediately see your offer and reach out.',
    deliverables: [
      { icon: 'ads_click', label: 'Clear Conversion Flow' },
      { icon: 'analytics', label: 'Event Tracking Ready' },
      { icon: 'smartphone', label: 'Thumb-Friendly Layout' },
      { icon: 'cloud_done', label: 'Instant Deployment' },
    ],
  },
};

const DESIGN_PILLARS = [
  {
    id: 'clarity',
    num: '01',
    tag: 'Mobile-First UX',
    title: 'Clear, Modern Layouts on Every Screen',
    desc: 'Purpose-built typography, balanced spacing, and accessible color contrast make your services effortless to scan on phones and laptops.',
    replaces: 'Replaces: Cluttered generic templates & cramped mobile pages',
  },
  {
    id: 'speed',
    num: '02',
    tag: 'Clean Engineering',
    title: 'Fast Loading With SEO Built In',
    desc: 'Every page ships with semantic HTML, optimized assets, XML sitemaps, canonical URLs, and structured schema ready for Google.',
    replaces: 'Replaces: Bloated page builders & slow plugin stacks',
  },
  {
    id: 'leads',
    num: '03',
    tag: 'Enquiry Ready',
    title: 'Built to Turn Visits Into Calls & Leads',
    desc: 'Clear calls to action, validated enquiry forms, email routing, and optional WhatsApp links make contacting your team simple.',
    replaces: 'Replaces: Hidden contact info & broken enquiry forms',
  },
];

const LAUNCH_STEPS = [
  {
    step: '01',
    timing: 'Discovery & Plan',
    title: 'Sitemap, Brand Direction & Copy Outline',
    detail: 'We align on your services, audience in Mangalore and beyond, key pages, and lead goals before starting design.',
  },
  {
    step: '02',
    timing: 'Design & Build',
    title: 'Responsive Layouts & SEO-Ready Code',
    detail: 'Interactive previews let you review every page on desktop and mobile as we wire forms, metadata, and structured data.',
  },
  {
    step: '03',
    timing: 'Launch & Handover',
    title: 'Domain, SSL, Redirects & Full Ownership',
    detail: 'Deployed cleanly to your own cloud account with HTTPS, Search Console readiness, and full source-code handover.',
  },
];

function DesignSketch({ id }) {
  if (id === 'clarity') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(47, 107, 203, 0.08)" />
        <rect x="18" y="18" width="52" height="38" rx="5" stroke="#2F6BCB" strokeWidth="2" fill="#ffffff" />
        <rect x="25" y="25" width="24" height="6" rx="3" fill="#2F6BCB" />
        <rect x="25" y="36" width="38" height="4" rx="2" fill="#cbd5e1" />
        <rect x="64" y="28" width="24" height="34" rx="5" stroke="#2E7D55" strokeWidth="2" fill="#ffffff" className="sketch-stroke" />
        <rect x="70" y="36" width="12" height="14" rx="2" fill="rgba(46, 125, 85, 0.2)" />
      </svg>
    );
  }
  if (id === 'speed') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(46, 125, 85, 0.09)" />
        <path d="M24 52 A30 30 0 0 1 84 52" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
        <path d="M24 52 A30 30 0 0 1 78 32" stroke="#2E7D55" strokeWidth="4" strokeLinecap="round" className="sketch-stroke" />
        <path d="M54 52 L72 34" stroke="#0E1A33" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="54" cy="52" r="4" fill="#2F6BCB" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
      <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(47, 107, 203, 0.08)" />
      <rect x="24" y="20" width="60" height="38" rx="7" stroke="#0E1A33" strokeWidth="2" fill="#ffffff" />
      <path d="M26 26 L54 44 L82 26" stroke="#2F6BCB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="sketch-stroke" />
      <circle cx="80" cy="50" r="8" fill="#2E7D55" />
      <path d="M76 50 L79 53 L84 47" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WebDesignBody() {
  const [siteType, setSiteType] = useState('business');
  const current = SITE_TYPES[siteType];

  return (
    <>
      {/* Interactive website scope switcher + 4-step explainer */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-white to-paper">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                  Web Design Mangalore &amp; Beyond
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-ink tracking-tight mt-1">
                  {current.label}
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-full bg-slate-100 border border-slate-200/80 self-start shrink-0">
                {[
                  { key: 'business', text: 'Business Site' },
                  { key: 'redesign', text: 'Redesign' },
                  { key: 'landing', text: 'Landing Page' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSiteType(item.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      siteType === item.key
                        ? 'bg-cobalt text-white shadow-xs'
                        : 'text-slate-600 hover:text-ink'
                    }`}
                  >
                    {item.text}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6 my-auto">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-500 font-bold uppercase tracking-wider">
                  Included In This Build
                </span>
                <span className="px-3 py-1 rounded-full bg-sage-mist border border-sage/30 text-sage-deep font-bold">
                  {current.tagline}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {current.deliverables.map((d) => (
                  <div
                    key={d.label}
                    className="p-3.5 rounded-2xl border border-line bg-white flex flex-col items-center justify-center text-center gap-2 shadow-xs"
                  >
                    <span className="w-9 h-9 rounded-xl bg-cobalt-mist text-cobalt flex items-center justify-center">
                      <Icon name={d.icon} className="text-lg" />
                    </span>
                    <span className="text-[11px] font-bold text-ink leading-snug">{d.label}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{current.note}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y border-slate-200/80 py-4">
                <div className="py-2 sm:py-0 sm:pr-5">
                  <p className="text-lg font-extrabold text-sage-deep">{current.focus}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Primary Focus</p>
                </div>
                <div className="py-2 sm:py-0 sm:px-5">
                  <p className="text-lg font-extrabold text-cobalt">{current.stack}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Foundation</p>
                </div>
                <div className="py-2 sm:py-0 sm:pl-5">
                  <p className="text-lg font-extrabold text-ink">{current.ownership}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Code &amp; Domain</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 pt-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage-deep" />
                <span>Serving businesses in Mangalore (Mangaluru), Karnataka &amp; globally</span>
              </div>
              <span className="font-bold text-sage-deep">Mobile-First &amp; SEO-Ready</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProcessExplainer serviceSlug="web-design-development" />
          </div>
        </div>
      </section>

      {/* Core design pillars */}
      <section
        className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-mist border-y border-line relative overflow-hidden"
        style={{
          backgroundImage: 'radial-gradient(#d6d0c6 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-mist/80 via-mist/35 to-mist/80 pointer-events-none" />

        <div className="max-w-[1280px] mx-auto relative z-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                Web Design in Mangalore (Mangaluru)
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight mt-1">
                Designed for Trust, Speed &amp; Real Enquiries
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3.5 py-1.5 rounded-full bg-paper border border-line text-ink">
                Dated Template
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3.5 py-1.5 rounded-full bg-sage-mist border border-sage/30 text-sage-deep">
                Custom Brand Site
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line border-t border-line pt-8">
            {DESIGN_PILLARS.map((item, idx) => (
              <div
                key={item.id}
                className={`py-5 lg:py-0 ${idx > 0 ? 'lg:pl-8' : ''} ${idx < 2 ? 'lg:pr-8' : ''} flex flex-col justify-between gap-4`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sage-deep bg-sage-mist border border-sage/30 px-2.5 py-0.5 rounded-full">
                      {item.num} • {item.tag}
                    </span>
                    <h3 className="text-lg font-bold text-ink mt-2 leading-snug">{item.title}</h3>
                  </div>
                  <DesignSketch id={item.id} />
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>

                <p className="text-[11px] font-mono font-semibold text-ink pt-2 border-t border-line">
                  {item.replaces}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-stage animated launch bridge */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-mist via-paper to-paper relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                How We Launch
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight mt-1">
                From First Wireframe to Live Website
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Our team at Milestone 25, Balmatta works closely with local Mangalore businesses and remote teams with weekly previews and clean handover.
              </p>
            </div>

            <Link
              href="/#case-studies"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-ink text-cobalt hover:text-white border border-cobalt/20 text-xs font-bold shadow-xs transition-all self-start shrink-0"
            >
              <span>See Real Client Work</span>
              <Icon name="arrow_forward" className="text-base" />
            </Link>
          </div>

          <div className="relative">
            <svg
              viewBox="0 0 1200 72"
              className="hidden lg:block absolute top-4 inset-x-12 w-[calc(100%-6rem)] h-16 pointer-events-none"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M60 36 Q330 6 600 36 T1140 36"
                stroke="#2F6BCB"
                strokeWidth="2.5"
                strokeDasharray="7 5"
                opacity="0.45"
                className="energy-line"
              />
            </svg>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 relative z-10 text-center lg:text-left">
              {LAUNCH_STEPS.map((st, idx) => {
                const badgeIcons = ['palette', 'code', 'rocket_launch'];
                const nodeStyles = [
                  'bg-white text-cobalt border-2 border-cobalt/25 shadow-[0_14px_34px_-10px_rgba(10,91,190,0.28)]',
                  'bg-gradient-to-br from-cobalt to-sage-deep text-white shadow-[0_16px_38px_-10px_rgba(13,138,96,0.45)]',
                  'bg-ink text-sage-soft shadow-[0_16px_38px_-10px_rgba(15,27,51,0.38)]',
                ];
                return (
                  <div key={st.step} className="flex flex-col items-center lg:items-start gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 ${nodeStyles[idx]}`}
                      >
                        <Icon name={badgeIcons[idx]} className="text-2xl" />
                      </div>
                      <div className="text-left">
                        <span className="text-[11px] font-mono font-bold text-cobalt block">
                          STAGE {st.step}
                        </span>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-sage-mist text-[10px] font-mono font-bold uppercase tracking-wider text-sage-deep mt-0.5">
                          {st.timing}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 max-w-sm">
                      <h3 className="text-lg md:text-xl font-bold text-ink leading-snug">
                        {st.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-line flex flex-wrap items-center justify-between gap-4 text-xs font-mono font-semibold text-ink">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sage-deep" />
              100% source code &amp; design ownership
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cobalt" />
              WCAG AA contrast &amp; mobile QA included
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ink" />
              301 redirects &amp; Search Console setup at launch
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
