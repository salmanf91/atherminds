'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProcessExplainer from '@/components/ProcessExplainer';
import Icon from '@/components/Icon';

const CHANNELS = {
  search: {
    label: 'Search Ads',
    tagline: 'High-Intent Enquiries',
    focus: 'Google Search',
    tracking: 'Form + Call + WhatsApp',
    accounts: 'Your Own Ad Account',
    note: 'Capture buyers actively searching for your services with focused keyword groups, negative keyword hygiene, and tailored landing pages.',
    items: [
      { icon: 'manage_search', label: 'Keyword Research' },
      { icon: 'ads_click', label: 'Focused Ad Copy' },
      { icon: 'dashboard_customize', label: 'Matched Landing Page' },
      { icon: 'analytics', label: 'Conversion Tracking' },
    ],
  },
  social: {
    label: 'Social Campaigns',
    tagline: 'Reach & Retargeting',
    focus: 'Meta & LinkedIn',
    tracking: 'UTM + Event Pixels',
    accounts: 'Your Own Ad Account',
    note: 'Build awareness and bring back warm visitors with clear creative direction, audience segmentation, and direct enquiry flows.',
    items: [
      { icon: 'campaign', label: 'Audience Targeting' },
      { icon: 'palette', label: 'Creative Briefs' },
      { icon: 'sync', label: 'Retargeting Flows' },
      { icon: 'query_stats', label: 'Monthly Reviews' },
    ],
  },
  content: {
    label: 'Content & Email',
    tagline: 'Trust & Follow-Up',
    focus: 'Editorial + Sequences',
    tracking: 'Opens & Lead Replies',
    accounts: 'Full Data Ownership',
    note: 'Support sales conversations with helpful service explainers, social calendars, and automated email follow-ups linked to your forms.',
    items: [
      { icon: 'auto_stories', label: 'Topic Planning' },
      { icon: 'mail', label: 'Follow-Up Sequences' },
      { icon: 'forum', label: 'Messaging Consistency' },
      { icon: 'trending_up', label: 'Funnel Refinements' },
    ],
  },
};

const MARKETING_PILLARS = [
  {
    id: 'targeting',
    num: '01',
    tag: 'Intent First',
    title: 'Reach Buyers Ready to Enquire',
    desc: 'Keyword hygiene, location filters, and negative lists focus your ad budget on relevant searches instead of broad browsing clicks.',
    replaces: 'Replaces: Broad campaigns wasting spend on irrelevant clicks',
  },
  {
    id: 'pages',
    num: '02',
    tag: 'Conversion Pages',
    title: 'Ads Paired With Fast Landing Pages',
    desc: 'Because we build websites in-house, every campaign can point to a focused, fast-loading page built specifically for that offer.',
    replaces: 'Replaces: Sending paid traffic to a crowded generic homepage',
  },
  {
    id: 'tracking',
    num: '03',
    tag: 'Clear Reporting',
    title: 'Measure Real Calls, Forms & Chats',
    desc: 'GA4 and tag tracking focus reports on real enquiries—forms, phone clicks, and WhatsApp taps—inside accounts you own directly.',
    replaces: 'Replaces: Vanity impression reports with zero lead visibility',
  },
];

const CAMPAIGN_STEPS = [
  {
    step: '01',
    timing: 'Audit & Setup',
    title: 'Account Ownership, Tracking & Offer Plan',
    detail: 'We configure GA4, conversion events, and UTM tags inside your own ad and analytics accounts before spending a rupee.',
  },
  {
    step: '02',
    timing: 'Launch & Match',
    title: 'Targeted Campaigns & Landing Pages',
    detail: 'Ads go live alongside focused landing pages and clear contact paths across phone, form, and WhatsApp.',
  },
  {
    step: '03',
    timing: 'Optimize Monthly',
    title: 'Plain-English Reviews & Budget Tuning',
    detail: 'We prune underperforming queries, refresh messaging, and share clear monthly summaries tied to qualified enquiries.',
  },
];

function MarketingSketch({ id }) {
  if (id === 'targeting') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(47, 107, 203, 0.08)" />
        <circle cx="54" cy="38" r="24" stroke="#2F6BCB" strokeWidth="2" fill="#ffffff" />
        <circle cx="54" cy="38" r="14" stroke="#4AA3BA" strokeWidth="2" fill="none" />
        <circle cx="54" cy="38" r="5" fill="#2E7D55" className="sketch-stroke" />
      </svg>
    );
  }
  if (id === 'pages') {
    return (
      <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
        <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(46, 125, 85, 0.09)" />
        <rect x="20" y="18" width="68" height="42" rx="6" stroke="#0E1A33" strokeWidth="2" fill="#ffffff" />
        <rect x="28" y="26" width="32" height="6" rx="3" fill="#2F6BCB" />
        <rect x="28" y="38" width="52" height="14" rx="4" fill="#2E7D55" className="sketch-stroke" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 110 76" className="w-24 h-auto shrink-0" fill="none">
      <ellipse cx="54" cy="40" rx="38" ry="22" fill="rgba(47, 107, 203, 0.08)" />
      <rect x="24" y="42" width="12" height="18" rx="3" fill="#2F6BCB" />
      <rect x="44" y="32" width="12" height="28" rx="3" fill="#4AA3BA" />
      <rect x="64" y="20" width="12" height="40" rx="3" fill="#2E7D55" className="sketch-stroke" />
      <path d="M22 34 L48 24 L76 14" stroke="#0E1A33" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
    </svg>
  );
}

export default function DigitalMarketingBody() {
  const [channel, setChannel] = useState('search');
  const current = CHANNELS[channel];

  return (
    <>
      {/* Interactive channel switcher + 4-step explainer */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-white to-paper">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                  Explore Growth Channels
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-ink tracking-tight mt-1">
                  {current.label}
                </h2>
              </div>

              <div className="inline-flex p-1 rounded-full bg-slate-100 border border-slate-200/80 self-start shrink-0">
                {[
                  { key: 'search', text: 'Search Ads' },
                  { key: 'social', text: 'Social' },
                  { key: 'content', text: 'Content' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setChannel(item.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      channel === item.key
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
                  Channel Workflow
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
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Primary Channel</p>
                </div>
                <div className="py-2 sm:py-0 sm:px-5">
                  <p className="text-lg font-extrabold text-cobalt">{current.tracking}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Tracked Actions</p>
                </div>
                <div className="py-2 sm:py-0 sm:pl-5">
                  <p className="text-lg font-extrabold text-ink">{current.accounts}</p>
                  <p className="text-[11px] font-mono text-slate-500 uppercase mt-0.5">Billing &amp; Data</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 pt-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sage-deep" />
                <span>Ad spend is paid directly to platforms from your own account</span>
              </div>
              <span className="font-bold text-sage-deep">Transparent Reporting</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProcessExplainer serviceSlug="digital-marketing" />
          </div>
        </div>
      </section>

      {/* Core marketing pillars */}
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
                Accountable Digital Marketing
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight mt-1">
                Built Around Enquiries, Not Vanity Clicks
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3.5 py-1.5 rounded-full bg-paper border border-line text-ink">
                Broad Boosted Posts
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3.5 py-1.5 rounded-full bg-sage-mist border border-sage/30 text-sage-deep">
                Tracked Lead Funnel
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line border-t border-line pt-8">
            {MARKETING_PILLARS.map((item, idx) => (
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
                  <MarketingSketch id={item.id} />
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

      {/* 3-stage campaign rollout bridge */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-mist via-paper to-paper relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-cobalt">
                Campaign Execution
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight mt-1">
                Launch Safely, Track Clearly &amp; Refine
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Start with one focused channel, verify what turns into real enquiries, and scale budgets only once tracking confirms it.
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
              {CAMPAIGN_STEPS.map((st, idx) => {
                const badgeIcons = ['manage_search', 'campaign', 'trending_up'];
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
              All ad accounts &amp; audiences stay 100% yours
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cobalt" />
              In-house landing pages built on fast code
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-ink" />
              Monthly reporting tied to tracked enquiries
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
