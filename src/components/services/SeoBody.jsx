'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProcessExplainer from '@/components/ProcessExplainer';
import Icon from '@/components/Icon';

const SEO_AREAS = {
  technical: {
    label: 'Technical SEO',
    tagline: 'Clean Crawling & Speed',
    focus: 'Indexing + Core Web Vitals',
    output: 'Fixed Directly in Code',
    property: 'Your Search Console',
    note: 'We inspect robots.txt, XML sitemaps, canonical tags, redirect chains, and mobile speed—and fix technical issues directly when we manage your stack.',
    items: [
      { icon: 'manage_search', label: 'Crawl & Index Audit' },
      { icon: 'speed', label: 'Core Web Vitals' },
      { icon: 'sync', label: '301 Redirect Maps' },
      { icon: 'code', label: 'Sitemap & Robots' },
    ],
  },
  onpage: {
    label: 'On-Page & Schema',
    tagline: 'Clear Structure & Intent',
    focus: 'Headings + JSON-LD',
    output: 'Service & FAQ Markup',
    property: 'Semantic HTML',
    note: 'Every page gets focused titles, meta descriptions, clean H1–H3 hierarchy, internal links, and Organization/Service/FAQ schema markup.',
    items: [
      { icon: 'edit', label: 'Titles & Meta Copy' },
      { icon: 'hub', label: 'JSON-LD Schema' },
      { icon: 'layers', label: 'Internal Linking' },
      { icon: 'auto_stories', label: 'Intent Topic Map' },
    ],
  },
  local: {
    label: 'Local SEO',
    tagline: 'Regional Discovery',
    focus: 'NAP Consistency + Local',
    output: 'City & Service Pages',
    property: 'Google Business Aligned',
    note: 'Keep your business name, street address, phone, and service areas aligned across your website, LocalBusiness schema, and local profiles.',
    items: [
      { icon: 'domain', label: 'NAP Hygiene' },
      { icon: 'verified', label: 'LocalBusiness Schema' },
      { icon: 'travel_explore', label: 'City Service Copy' },
      { icon: 'query_stats', label: 'Local Query Tracking' },
    ],
  },
};

const SEO_PILLARS = [
  {
    id: 'foundation',
    num: '01',
    tag: 'Technical First',
    title: 'Fix Crawl & Indexing Blockers Cleanly',
    desc: 'Duplicate URLs, missing canonicals, and broken links keep good pages out of search results—we resolve them at the code level.',
    replaces: 'Replaces: Generic PDF audits nobody implements',
  },
  {
    id: 'schema',
    num: '02',
    tag: 'Structured Data',
    title: 'Help Search Engines Read Every Page',
    desc: 'Semantic headings paired with Service, Breadcrumb, FAQ, and LocalBusiness JSON-LD communicate exactly what you offer and where.',
    replaces: 'Replaces: Thin pages missing metadata & clear context',
  },
  {
    id: 'honest',
    num: '03',
    tag: 'White-Hat Growth',
    title: 'Sustainable Visibility, Zero Shortcuts',
    desc: 'No spammy link schemes or misleading promises—steady progress tracked openly inside your own Google Search Console account.',
    replaces: 'Replaces: Risky tactics & guaranteed-ranking hype',
  },
];

const SEO_STEPS = [
  {
    step: '01',
    timing: 'Baseline Audit',
    title: 'Crawl Health, Speed & Search Console Check',
    detail: 'We benchmark current indexing, query visibility, mobile speed, and metadata gaps across your key service pages.',
  },
  {
    step: '02',
    timing: 'Code & Content',
    title: 'Technical Fixes, Schema & On-Page Alignment',
    detail: 'Clean canonicals, sitemaps, titles, headings, internal links, and local schema are implemented directly on your site.',
  },
  {
    step: '03',
    timing: 'Steady Iteration',
    title: 'Content Expansion & Monthly Tracking',
    detail: 'Review Search Console clicks, queries, and indexing monthly to prioritize the next highest-value pages and improvements.',
  },
];

function SeoSketch({ id }) {
  if (id === 'foundation') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(47, 107, 203, 0.08)" />
        <circle cx="48" cy="36" r="18" stroke="#2F6BCB" strokeWidth="2.5" fill="#ffffff" />
        <path d="M62 50 L76 62" stroke="#2F6BCB" strokeWidth="4" strokeLinecap="round" className="sketch-stroke" />
        <path d="M41 36 L46 41 L55 31" stroke="#2E7D55" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 'schema') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(46, 125, 85, 0.09)" />
        <rect x="20" y="20" width="70" height="38" rx="6" stroke="#0E1A33" strokeWidth="2" fill="#ffffff" />
        <text x="55" y="43" textAnchor="middle" fill="#2E7D55" fontSize="11" fontWeight="bold" fontFamily="monospace">
          {'{ } JSON-LD'}
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
      <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(47, 107, 203, 0.08)" />
      <path d="M22 54 L42 42 L60 46 L84 22" stroke="#2E7D55" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="sketch-stroke" />
      <circle cx="84" cy="22" r="5" fill="#2F6BCB" />
    </svg>
  );
}

export default function SeoBody() {
  const [area, setArea] = useState('technical');
  const current = SEO_AREAS[area];

  return (
    <>
      {/* Interactive SEO pillar switcher + 4-step explainer */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-white to-paper">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                  Explore SEO Pillars
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-ink tracking-tight mt-1">
                  {current.label}
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-full bg-slate-100 border border-slate-200/80 self-start shrink-0">
                {[
                  { key: 'technical', text: 'Technical' },
                  { key: 'onpage', text: 'On-Page' },
                  { key: 'local', text: 'Local SEO' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setArea(item.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      area === item.key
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
                  Key Optimization Tasks
                </span>
                <span className="px-3 py-1 rounded-full bg-sage-mist border border-sage/30 text-sage-deep font-bold">
                  {current.tagline}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {current.items.map((d) => (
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
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Focus Area</p>
                </div>
                <div className="py-2 sm:py-0 sm:px-5">
                  <p className="text-lg font-extrabold text-cobalt">{current.output}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Execution</p>
                </div>
                <div className="py-2 sm:py-0 sm:pl-5">
                  <p className="text-lg font-extrabold text-ink">{current.property}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Ownership</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 pt-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage-deep" />
                <span>White-hat technical, on-page &amp; local SEO foundations</span>
              </div>
              <span className="font-bold text-sage-deep">Search Console Verified</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProcessExplainer serviceSlug="seo" />
          </div>
        </div>
      </section>

      {/* Core SEO pillars */}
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
                Engineering-Led SEO
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight mt-1">
                Technical Foundations That Last
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3.5 py-1.5 rounded-full bg-paper border border-line text-ink">
                Hidden &amp; Slow
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3.5 py-1.5 rounded-full bg-sage-mist border border-sage/30 text-sage-deep">
                Clean &amp; Searchable
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line border-t border-line pt-8">
            {SEO_PILLARS.map((item, idx) => (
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
                  <SeoSketch id={item.id} />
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

      {/* 3-stage SEO rollout bridge */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-mist via-paper to-paper relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                How SEO Progresses
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight mt-1">
                Fix First, Then Grow Steadily
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                We remove technical blockers first, align page structure and schema, and track real query progress openly in Search Console.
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
              {SEO_STEPS.map((st, idx) => {
                const badgeIcons = ['manage_search', 'code', 'trending_up'];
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
              No black-hat shortcuts or misleading guarantees
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cobalt" />
              Technical fixes implemented directly in code
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ink" />
              Full access to your own Search Console data
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
