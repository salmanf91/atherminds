'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import SectionHeader from '@/components/ui/SectionHeader';
import Card from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';

const FEATURED_CASES = [
  {
    num: '01',
    tag: 'ERP & Operations',
    title: 'ERPNext Implementation',
    teaser: 'Unified sales, warehouse stock, purchasing, and GST billing with zero per-seat SaaS rent.',
    icon: 'inventory_2',
    badgeClass: 'bg-sage-deep text-white',
    textAccent: 'text-sage-deep',
    href: '/services/erpnext-implementation',
    cta: 'Explore ERPNext',
  },
  {
    num: '02',
    tag: 'Accounting Sync',
    title: 'Tally ERP Sync',
    teaser: 'Two-way automatic bridge keeping web orders, invoices, and Tally ledgers aligned 24/7.',
    icon: 'sync_alt',
    badgeClass: 'bg-cobalt text-white',
    textAccent: 'text-cobalt',
    href: '/services/api-integration-automation',
    cta: 'See Tally Integration',
  },
  {
    num: '03',
    tag: 'Education AI',
    title: 'Curriculum & Lesson Planner with AI',
    teaser: 'Turns syllabus outlines into structured weekly lesson plans and schedules in minutes.',
    icon: 'auto_stories',
    badgeClass: 'bg-sage-deep text-white',
    textAccent: 'text-sage-deep',
    href: '/case-studies',
    cta: 'Read Case Study',
  },
  {
    num: '04',
    tag: 'SEO & Sales CRM',
    title: 'Lead Follow-Up Dashboard',
    teaser: 'HubSpot-style lead pipeline tracking SEO pages, ad ROI, and sales follow-ups.',
    icon: 'trending_up',
    badgeClass: 'bg-cobalt-deep text-white',
    textAccent: 'text-cobalt-deep',
    href: '/case-studies',
    cta: 'Read Case Study',
  },
  {
    num: '05',
    tag: 'Storefront & Search',
    title: 'SEO-Ready E-Commerce',
    teaser: 'Fast, Google-rankable online storefront with mobile checkout and live inventory sync.',
    icon: 'shopping_bag',
    badgeClass: 'bg-ink text-white',
    textAccent: 'text-ink',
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
      className="section-pad relative bg-paper text-ink border-b border-line"
    >
      <div className="container-page space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Case Studies"
            title="Selected"
            highlight="Client Work"
            description="Practical builds across ERP, accounting automation, AI tools, CRM, and SEO-ready e-commerce."
          />

          <ButtonLink
            href="/case-studies"
            variant="primary"
            icon="arrow_forward"
            className="self-start md:self-auto shrink-0"
          >
            Explore All Case Studies
          </ButtonLink>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Active preview card */}
          <div className="lg:col-span-5">
            <Card variant="elevated" className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full ${current.badgeClass}`}
                >
                  {current.num} · {current.tag}
                </span>

                <span
                  className={`w-11 h-11 rounded-[10px] flex items-center justify-center bg-mist ${current.textAccent}`}
                >
                  <Icon name={current.icon} className="text-2xl" />
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="type-h3 text-ink">{current.title}</h3>
                <p className="type-small text-slate-ink">{current.teaser}</p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-line">
                <Link
                  href={current.href}
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline underline-offset-4 ${current.textAccent}`}
                >
                  <span>{current.cta}</span>
                  <Icon name="arrow_forward" className="text-base" />
                </Link>

                <Link
                  href="/case-studies"
                  className="text-xs font-semibold text-slate-ink hover:text-ink transition-colors"
                >
                  All 5 Projects →
                </Link>
              </div>
            </Card>
          </div>

          {/* Interactive 5-row index */}
          <div className="lg:col-span-7 divide-y divide-line border-y border-line">
            {FEATURED_CASES.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`w-full py-4 px-4 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                    isSelected ? 'bg-white' : 'hover:bg-white/60 bg-transparent'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono font-bold shrink-0 ${
                        isSelected ? item.textAccent : 'text-slate-ink'
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-sm sm:text-base font-bold text-ink truncate">
                        {item.title}
                      </span>
                      <span className="block text-xs text-slate-ink truncate">
                        {item.teaser}
                      </span>
                    </div>
                  </div>

                  <Icon
                    name="arrow_forward"
                    className={`text-base shrink-0 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-cobalt' : 'text-slate-ink/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
