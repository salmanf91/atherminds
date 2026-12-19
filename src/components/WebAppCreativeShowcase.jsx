'use client';

import { useState } from 'react';
import PencilExplainerVideo from '@/components/PencilExplainerVideo';

const WEB_APP_ADVANTAGES = [
  {
    id: 'portal',
    num: '01',
    title: 'Customers Do Tasks Online Instead of Calling',
    desc: 'Give clients, dealers, patients, or students a private login to track orders, check balances, book appointments, and download PDF invoices 24/7.',
    replaces: 'Replaces: Endless status calls and emails to your front desk',
    tag: 'Self-Service Portals',
  },
  {
    id: 'interactive',
    num: '02',
    title: 'Interactive Tools That Rank on Google & Capture Leads',
    desc: 'Public price estimators, service calculators, and instant booking flows show up cleanly on Google Search and turn visitors into inquiries immediately.',
    replaces: 'Replaces: Plain static "Contact Us" forms visitors ignore',
    tag: 'Google Ready + Interactive',
  },
  {
    id: 'anywhere',
    num: '03',
    title: 'Works Like a Mobile App Without Any Download',
    desc: 'Opens in under 1 second directly inside iPhone, Android, or laptop browsers—so customers and field staff start using it in one tap.',
    replaces: 'Replaces: Asking busy users to install heavy app-store updates',
    tag: 'Browser App Speed',
  },
];

function AdvantageSketch({ id }) {
  if (id === 'portal') {
    return (
      <svg viewBox="0 0 120 84" className="w-28 h-auto" fill="none">
        <ellipse cx="58" cy="44" rx="42" ry="26" fill="rgba(10, 91, 190, 0.08)" />
        <rect x="24" y="18" width="68" height="48" rx="7" stroke="#1e293b" strokeWidth="2.2" fill="#ffffff" />
        <circle cx="42" cy="36" r="8" stroke="#0a5bbe" strokeWidth="2" />
        <path d="M32 54 C32 47 52 47 52 54" stroke="#0a5bbe" strokeWidth="2" strokeLinecap="round" />
        <path d="M60 32 L82 32 M60 44 L78 44" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M62 54 L67 59 L79 47" stroke="#0d8a60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pencil-stroke" />
      </svg>
    );
  }
  if (id === 'interactive') {
    return (
      <svg viewBox="0 0 120 84" className="w-28 h-auto" fill="none">
        <ellipse cx="58" cy="44" rx="42" ry="26" fill="rgba(13, 138, 96, 0.09)" />
        <rect x="26" y="16" width="52" height="54" rx="7" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
        <rect x="34" y="24" width="36" height="12" rx="3" stroke="#0a5bbe" strokeWidth="1.8" fill="#eef5fc" />
        <circle cx="40" cy="46" r="3" fill="#1e293b" />
        <circle cx="52" cy="46" r="3" fill="#1e293b" />
        <circle cx="64" cy="46" r="3" fill="#0d8a60" />
        <circle cx="40" cy="58" r="3" fill="#1e293b" />
        <rect x="49" y="55" width="18" height="6" rx="3" fill="#0d8a60" />
        <path d="M84 30 L98 16 M90 16 L98 16 L98 24" stroke="#0d8a60" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="pencil-stroke" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 84" className="w-28 h-auto" fill="none">
      <ellipse cx="58" cy="44" rx="42" ry="26" fill="rgba(10, 91, 190, 0.08)" />
      <rect x="18" y="22" width="54" height="38" rx="5" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <path d="M12 60 L78 60" stroke="#1e293b" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="82" y="26" width="22" height="38" rx="5" stroke="#0a5bbe" strokeWidth="2.2" fill="#ffffff" className="pencil-stroke" />
      <path d="M89 44 L93 48 L98 40" stroke="#0d8a60" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WebAppCreativeShowcase() {
  const [activeMode, setActiveMode] = useState('speed');
  const [viewport, setViewport] = useState('desktop');

  const modes = [
    { id: 'speed', icon: 'bolt', label: 'Instant Speed' },
    { id: 'portal', icon: 'dashboard_customize', label: 'Customer Portal' },
    { id: 'quote', icon: 'calculate', label: 'Quote & Google Tool' },
  ];

  return (
    <>
      {/* BAND 1 (SILK PORCELAIN): STEP-BY-STEP VIDEO (LHS) + LIVE MORPHING WEB APP PREVIEW (RHS) */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] to-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LHS (5 cols): Self-Explaining Step-by-Step Video */}
          <div className="lg:col-span-5">
            <PencilExplainerVideo serviceSlug="web-applications" />
          </div>

          {/* RHS (7 cols): Interactive Laptop / Mobile Web App Preview */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/90 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                  Interactive Live Preview
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-0.5">
                  Software Power Inside Any Browser
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                {modes.map((m) => {
                  const isActive = activeMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMode(m.id)}
                      className={`pb-1.5 text-xs font-bold transition-all cursor-pointer border-b-2 inline-flex items-center gap-1.5 ${
                        isActive
                          ? 'text-[#0a5bbe] border-[#0a5bbe]'
                          : 'text-slate-500 border-transparent hover:text-[#0f1b33]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">{m.icon}</span>
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Morphing Interactive Browser Frame */}
            <div className="flex justify-center flex-1 items-center">
              <div
                className={`transition-all duration-500 ease-out rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_65px_-16px_rgba(15,27,51,0.12)] overflow-hidden ${
                  viewport === 'mobile' ? 'w-full max-w-[360px]' : 'w-full'
                }`}
              >
                {/* Browser Top Chrome */}
                <div className="px-5 py-3 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
                  </div>

                  <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-mono text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0d8a60] animate-pulse" />
                    <span>portal.yourbusiness.com</span>
                  </div>

                  <div className="inline-flex p-0.5 rounded-lg bg-slate-200/70">
                    <button
                      type="button"
                      onClick={() => setViewport('desktop')}
                      title="Laptop View"
                      className={`p-1.5 rounded-md transition-all cursor-pointer ${
                        viewport === 'desktop' ? 'bg-white text-[#0a5bbe] shadow-xs' : 'text-slate-500'
                      }`}
                    >
                      <span className="material-symbols-outlined text-base block">desktop_windows</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewport('mobile')}
                      title="Mobile Phone View"
                      className={`p-1.5 rounded-md transition-all cursor-pointer ${
                        viewport === 'mobile' ? 'bg-white text-[#0a5bbe] shadow-xs' : 'text-slate-500'
                      }`}
                    >
                      <span className="material-symbols-outlined text-base block">smartphone</span>
                    </button>
                  </div>
                </div>

                {/* Dynamic Stage Body */}
                <div className="p-6 md:p-8 min-h-[310px] flex flex-col justify-center bg-gradient-to-br from-white via-[#f8fafc] to-[#eef5fc]">
                  {activeMode === 'speed' && (
                    <div className="space-y-6">
                      <div className={`grid gap-5 ${viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'}`}>
                        {[
                          { label: 'App Speed', score: 99, stroke: '#0d8a60', sub: 'Opens in 0.8s' },
                          { label: 'Google Ready', score: 100, stroke: '#0a5bbe', sub: 'Clean Structure' },
                          { label: 'Mobile UX', score: 99, stroke: '#162442', sub: 'No App Install' },
                        ].map((gauge, gIdx) => (
                          <div
                            key={gIdx}
                            className="p-4 rounded-2xl bg-white border border-slate-200/70 shadow-xs flex flex-col items-center text-center"
                          >
                            <div className="relative w-18 h-18 flex items-center justify-center mb-2.5">
                              <svg className="w-18 h-18 -rotate-90" viewBox="0 0 80 80">
                                <circle cx="40" cy="40" r="32" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                                <circle
                                  cx="40"
                                  cy="40"
                                  r="32"
                                  fill="none"
                                  stroke={gauge.stroke}
                                  strokeWidth="6"
                                  strokeDasharray="201"
                                  strokeDashoffset={201 - (201 * gauge.score) / 100}
                                  strokeLinecap="round"
                                />
                              </svg>
                              <span className="absolute text-lg font-extrabold text-[#0f1b33]">{gauge.score}</span>
                            </div>
                            <p className="text-sm font-bold text-[#0f1b33]">{gauge.label}</p>
                            <p className="text-[11px] font-mono text-slate-500 mt-0.5">{gauge.sub}</p>
                          </div>
                        ))}
                      </div>

                      <div className="px-4 py-3 rounded-xl bg-[#162442] text-white flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#9df5ba] animate-ping" />
                          <span className="text-slate-200">INSTANT BROWSER LOADING</span>
                        </div>
                        <span className="text-[#9df5ba] font-bold">Fast on any mobile data</span>
                      </div>
                    </div>
                  )}

                  {activeMode === 'portal' && (
                    <div className="space-y-4">
                      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#0c5d43] font-bold">
                            24/7 Self-Service Client Login
                          </span>
                          <p className="text-base font-bold text-[#0f1b33] mt-0.5">
                            Order #4821 • Dispatched Today
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-[#e9f7f2] text-[#0c5d43] text-xs font-mono font-bold">
                          Invoice Paid ✓
                        </span>
                      </div>

                      <div className={`grid gap-3 ${viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'}`}>
                        {[
                          { icon: 'receipt_long', title: 'Download Bills', sub: '1-click GST PDF' },
                          { icon: 'local_shipping', title: 'Live Order Status', sub: 'Zero support calls' },
                          { icon: 'payments', title: 'Online Payments', sub: 'Card, UPI & Bank' },
                        ].map((card) => (
                          <div
                            key={card.title}
                            className="p-3.5 rounded-xl bg-white border border-slate-200/75 space-y-1"
                          >
                            <span className="material-symbols-outlined text-[#0a5bbe] text-xl">{card.icon}</span>
                            <p className="text-xs font-bold text-[#0f1b33]">{card.title}</p>
                            <p className="text-[11px] text-slate-500">{card.sub}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeMode === 'quote' && (
                    <div className="space-y-5">
                      <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1.5">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="material-symbols-outlined text-sm text-[#0d8a60]">public</span>
                          <span>https://yourbusiness.com › instant-quote</span>
                        </div>
                        <p className="text-base sm:text-lg font-bold text-[#0a5bbe]">
                          Instant Online Price Calculator &amp; Appointment Booking
                        </p>
                        <p className="text-xs text-slate-600">
                          ★★★★★ Ranks cleanly on Google Search &amp; lets buyers calculate pricing or book slots immediately.
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-gradient-to-r from-[#162442] to-[#0a5bbe] text-white">
                        <div className="text-center sm:text-left">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#9df5ba]">
                            Interactive Tool + Google Discoverability
                          </span>
                          <p className="text-base sm:text-lg font-extrabold mt-0.5">Turns Visitors Into Active Users</p>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono">
                          <span className="px-3 py-1.5 rounded-lg bg-white/10">Google Search</span>
                          <span className="material-symbols-outlined text-[#9df5ba]">arrow_forward</span>
                          <span className="px-3 py-1.5 rounded-lg bg-[#0d8a60] text-white font-bold">
                            Booked Online
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2 (WARM VELLUM DRAFTING CANVAS): WHY INTERACTIVE WEB APPS BEAT STATIC WEBSITES (ZERO BOXES) */}
      <section
        className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-[#faf8f5] border-y border-[#e7e2da] relative overflow-hidden"
        style={{
          backgroundImage: 'radial-gradient(#d6d0c6 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/80 via-[#faf8f5]/35 to-[#faf8f5]/80 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Why Build a Web Application
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                Go Beyond Static Pages — Let Customers Take Action
              </h2>
              <svg viewBox="0 0 280 12" className="w-48 h-2.5 mt-1 block" preserveAspectRatio="none" fill="none">
                <path
                  d="M2 8 Q85 2 175 7 T278 4"
                  stroke="#0d8a60"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="pencil-stroke"
                />
              </svg>
              <p className="text-sm text-slate-600 mt-2">
                A regular website only displays information. A custom web application lets customers log in, order, book, and get answers 24/7.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3.5 py-1.5 rounded-full bg-[#fdf7f0] border border-[#e7d6c3] text-[#8a4b1f]">
                Static Site: Info Only
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[#0c5d43]">
                Web App: Self-Service + 0.8s
              </span>
            </div>
          </div>

          {/* 3 Open Pillars Divided Cleanly by Hairlines */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e2dcd2] border-t border-[#e2dcd2] pt-10">
            {WEB_APP_ADVANTAGES.map((pillar, idx) => (
              <div
                key={pillar.id}
                className={`py-6 lg:py-0 ${idx > 0 ? 'lg:pl-10' : ''} ${idx < 2 ? 'lg:pr-10' : ''} flex flex-col justify-between gap-4`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#0a5bbe] block">
                      {pillar.num}
                    </span>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[10px] font-mono font-bold text-[#0c5d43] mt-1">
                      {pillar.tag}
                    </span>
                  </div>
                  <AdvantageSketch id={pillar.id} />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg md:text-xl font-bold text-[#0f1b33] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>

                <p className="text-[11px] font-mono font-semibold text-[#8a4b1f] pt-2 border-t border-[#e7e2da]">
                  {pillar.replaces}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
