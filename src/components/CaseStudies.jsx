'use client';

import { useState } from 'react';
import Link from 'next/link';

const FEATURED_CASES = [
  {
    num: '01',
    tag: 'ERP & Operations',
    title: 'ERPNext Implementation',
    teaser: 'Unified sales, warehouse stock, purchasing, and GST billing with zero per-seat SaaS rent.',
    icon: 'inventory_2',
    accent: '#004f2c',
    href: '/services/erpnext-implementation',
    cta: 'Explore ERPNext',
  },
  {
    num: '02',
    tag: 'Accounting Sync',
    title: 'Tally ERP Sync',
    teaser: 'Two-way automatic bridge keeping web orders, invoices, and Tally ledgers aligned 24/7.',
    icon: 'sync_alt',
    accent: '#0371D6',
    href: '/services/api-integration-automation',
    cta: 'See Tally Integration',
  },
  {
    num: '03',
    tag: 'Education AI',
    title: 'Curriculum & Lesson Planner with AI',
    teaser: 'Turns syllabus outlines into structured weekly lesson plans and schedules in minutes.',
    icon: 'auto_stories',
    accent: '#13AA70',
    href: '/case-studies',
    cta: 'Read Case Study',
  },
  {
    num: '04',
    tag: 'SEO & Sales CRM',
    title: 'Lead Follow-Up Dashboard',
    teaser: 'HubSpot-style lead pipeline tracking SEO pages, ad ROI, and sales follow-ups.',
    icon: 'trending_up',
    accent: '#0a5bbe',
    href: '/case-studies',
    cta: 'Read Case Study',
  },
  {
    num: '05',
    tag: 'Storefront & Search',
    title: 'SEO-Ready E-Commerce',
    teaser: 'Fast, Google-rankable online storefront with mobile checkout and live inventory sync.',
    icon: 'shopping_bag',
    accent: '#3c4459',
    href: '/case-studies',
    cta: 'Read Case Study',
  },
];

export default function CaseStudies() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FEATURED_CASES[activeIdx] || FEATURED_CASES[0];

  return (
    <section
      id="case-studies"
      className="py-16 md:py-20 px-5 sm:px-6 md:px-12 relative overflow-hidden bg-[#f7f9fb] text-on-surface"
    >
      <div className="max-w-[1440px] mx-auto relative z-10 space-y-10">
        {/* Compact Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#0371D6] block">
              Case Studies
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-on-surface">
              Selected Client Work
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              Practical builds across ERP, accounting automation, AI tools, CRM, and SEO-ready e-commerce.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0f1b33] hover:bg-[#0a5bbe] text-white text-xs sm:text-sm font-bold transition-colors self-start md:self-auto shrink-0"
          >
            <span>Explore Full Case Studies</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>

        {/* Compact Asymmetric Preview (Left) + Tight 5-Row Index (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Compact Preview Stage */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-black/5 shadow-[0_18px_45px_-18px_rgba(15,27,51,0.12)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span
                  className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: current.accent }}
                >
                  {current.num} · {current.tag}
                </span>

                <span
                  className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#f7f9fb]"
                  style={{ color: current.accent }}
                >
                  <span className="material-symbols-outlined text-3xl">{current.icon}</span>
                </span>
              </div>

              <div className="relative z-10 space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-on-surface tracking-tight">
                  {current.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {current.teaser}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between gap-4 pt-2 border-t border-slate-100">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold transition-opacity hover:opacity-80"
                  style={{ color: current.accent }}
                >
                  <span>{current.cta}</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </Link>

                <Link
                  href="/case-studies"
                  className="text-xs font-semibold text-slate-500 hover:text-on-surface transition-colors"
                >
                  All 5 Projects →
                </Link>
              </div>
            </div>
          </div>

          {/* Tight 5-Row Teaser List */}
          <div className="lg:col-span-7 divide-y divide-slate-200/85 border-y border-slate-200/85">
            {FEATURED_CASES.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  style={{ outline: 'none', boxShadow: 'none' }}
                  className={`w-full py-3.5 px-3 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors border-0 outline-none focus:outline-none ${
                    isSelected ? 'bg-white/90' : 'hover:bg-white/50 bg-transparent'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className="text-xs font-mono font-extrabold shrink-0"
                      style={{ color: isSelected ? item.accent : '#94a3b8' }}
                    >
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block text-sm sm:text-base font-bold truncate transition-colors ${
                          isSelected ? 'text-on-surface' : 'text-on-surface/80'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="block text-xs text-slate-500 truncate">
                        {item.teaser}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`material-symbols-outlined text-base shrink-0 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-[#0a5bbe]' : 'text-slate-300'
                    }`}
                  >
                    arrow_forward
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
