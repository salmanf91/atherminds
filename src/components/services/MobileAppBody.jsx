'use client';

import { useState } from 'react';
import Link from 'next/link';
import PencilExplainerVideo from '@/components/PencilExplainerVideo';

const APP_CAPABILITIES = {
  'Customer Apps': {
    title: 'Apps Your Customers Use Daily',
    subtitle: 'Let buyers, patients, or students order, book, pay, and track status straight from their phones.',
    icon: 'storefront',
    badge: 'iPhone & Android',
    items: [
      {
        title: 'Easy Login With OTP, FaceID or Fingerprint',
        desc: 'Customers sign in quickly using their phone number—no forgotten passwords.',
        tag: 'Fast Access',
      },
      {
        title: 'Online Booking, Ordering & Safe Payments',
        desc: 'Let users browse services, place orders, and pay via UPI, Card, or NetBanking.',
        tag: 'Built-In Pay',
      },
      {
        title: 'Instant Phone Notifications & Status Updates',
        desc: 'Send automatic reminders, receipts, and live updates straight to their lock screen.',
        tag: 'Push Alerts',
      },
    ],
  },
  'Staff & Field Apps': {
    title: 'Apps for Teams Outside the Office',
    subtitle: 'Give your field, delivery, or on-site staff simple tools to report work in real time.',
    icon: 'badge',
    badge: 'Works Offline',
    items: [
      {
        title: 'Saves Safely Even Without Internet',
        desc: 'Staff can enter work in low-signal areas; everything syncs once connected again.',
        tag: 'Offline Mode',
      },
      {
        title: 'Camera Scanning, Photos & Digital Signatures',
        desc: 'Scan QR/barcodes, attach site photos, log GPS visits, and capture customer sign-offs.',
        tag: 'Phone Tools',
      },
      {
        title: 'Connected Live to Your Office Software',
        desc: 'Updates flow straight into your web dashboard, office portal, or billing system automatically.',
        tag: 'Live Office Sync',
      },
    ],
  },
  'Launch & Ownership': {
    title: 'Built Once, Published Everywhere',
    subtitle: 'We handle design, both phone platforms, store approvals, and complete handover.',
    icon: 'verified',
    badge: '100% Owned',
    items: [
      {
        title: 'One App for Both iPhone & Android',
        desc: 'Built once to run smoothly on Apple iOS and Android phones—no paying twice.',
        tag: 'Save 40% Cost',
      },
      {
        title: 'Published on App Store & Google Play',
        desc: 'We prepare app visuals, pass store reviews, and launch cleanly under your brand.',
        tag: 'Store Launch',
      },
      {
        title: 'Full Source Code & Ongoing Updates',
        desc: 'You own the app accounts and data completely, with quick support as you grow.',
        tag: '100% Yours',
      },
    ],
  },
};

const MOBILE_ADVANTAGES = [
  {
    id: 'dual',
    num: '01',
    tag: 'One Build, Both Stores',
    title: 'Pay Once for iPhone & Android',
    desc: 'One clean app runs smoothly on both iPhones and Android—cutting build cost & launch time.',
    replaces: 'Replaces: Paying double for separate iOS & Android teams',
  },
  {
    id: 'offline',
    num: '02',
    tag: 'Offline Safe Sync',
    title: 'Works Without Internet Signal',
    desc: 'Your team can keep entering updates without network—everything auto-syncs safely once online.',
    replaces: 'Replaces: Paper notebooks & manual WhatsApp photos',
  },
  {
    id: 'hardware',
    num: '03',
    tag: 'Built-In Phone Tools',
    title: 'Camera, GPS & Instant Alerts',
    desc: 'Scan codes, upload site photos, verify locations, and send instant updates from anywhere.',
    replaces: 'Replaces: Waiting till evening to type updates on a PC',
  },
];

const LAUNCH_STEPS = [
  {
    step: '01',
    week: 'Week 1',
    title: 'Clickable Phone Screens',
    detail: 'Preview every screen and button on your own phone before any coding starts.',
    deliverable: 'Interactive App Preview',
  },
  {
    step: '02',
    week: 'Weeks 2–5',
    title: 'Build Dual-Platform App',
    detail: 'Build login, offline storage, camera/alert features, and connect to your office systems.',
    deliverable: 'iOS + Android Codebase',
  },
  {
    step: '03',
    week: 'Week 6',
    title: 'Real-Device & Offline Test',
    detail: 'Test smooth speed, battery safety, and offline syncing across real phones.',
    deliverable: 'TestFlight & Play Beta',
  },
  {
    step: '04',
    week: 'Weeks 7–8',
    title: 'App Store & Play Publish',
    detail: 'We prepare store visuals, handle Apple & Google approvals, and publish live.',
    deliverable: 'Live on Both App Stores ✓',
  },
];

function MobileSketch({ id }) {
  if (id === 'dual') {
    return (
      <svg viewBox="0 0 96 68" className="w-16 h-auto shrink-0" fill="none">
        <rect x="14" y="10" width="22" height="44" rx="4" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
        <text x="25" y="36" textAnchor="middle" fill="#0a5bbe" fontSize="8.5" fontWeight="bold">iOS</text>
        <rect x="60" y="10" width="22" height="44" rx="4" stroke="#0d8a60" strokeWidth="2" fill="#ffffff" />
        <text x="71" y="36" textAnchor="middle" fill="#0c5d43" fontSize="7.5" fontWeight="bold">AND</text>
        <path d="M38 32 L58 32" stroke="#0d8a60" strokeWidth="2.4" strokeDasharray="3 2" className="pencil-stroke" />
      </svg>
    );
  }
  if (id === 'offline') {
    return (
      <svg viewBox="0 0 96 68" className="w-16 h-auto shrink-0" fill="none">
        <path d="M18 28 Q34 12 50 28" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        <path d="M16 15 L52 34" stroke="#9a3412" strokeWidth="2" strokeLinecap="round" />
        <rect x="50" y="14" width="28" height="44" rx="5" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
        <path d="M58 36 L63 41 L72 30" stroke="#0d8a60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="pencil-stroke" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 68" className="w-16 h-auto shrink-0" fill="none">
      <rect x="18" y="14" width="40" height="40" rx="5" stroke="#1e293b" strokeWidth="2" fill="#ffffff" />
      <path d="M27 24 L27 44 M34 24 L34 44 M40 24 L40 44 M47 24 L47 44" stroke="#0a5bbe" strokeWidth="2" />
      <path d="M14 34 L62 34" stroke="#0d8a60" strokeWidth="2.2" strokeLinecap="round" className="pencil-stroke" />
      <circle cx="74" cy="24" r="9" stroke="#0d8a60" strokeWidth="2" fill="#ffffff" />
      <path d="M74 20 L74 26 M74 28.5 L74 29" stroke="#0d8a60" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function MobileAppBody() {
  const [activeTab, setActiveTab] = useState('Customer Apps');
  const current = APP_CAPABILITIES[activeTab];

  return (
    <>
      {/* BAND 1 (SILK PORCELAIN): GENERAL WHAT WE BUILD SHOWCASE (LHS) + STEP-BY-STEP VIDEO (RHS) */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#ffffff] to-[#f6f8fb]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* LHS (7 cols): Clear General Mobile App Deliverables */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6 py-2">
            <div className="space-y-4 border-b border-slate-200/90 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                  Android &amp; iPhone Apps
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                  Run Your Business From Your Pocket
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                {Object.keys(APP_CAPABILITIES).map((tab) => {
                  const active = tab === activeTab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`pb-2 text-xs sm:text-sm font-bold transition-all cursor-pointer border-b-2 inline-flex items-center gap-1.5 ${
                        active
                          ? 'text-[#0a5bbe] border-[#0a5bbe]'
                          : 'text-slate-500 border-transparent hover:text-[#0f1b33]'
                      }`}
                    >
                      <span className="material-symbols-outlined text-base">
                        {APP_CAPABILITIES[tab].icon}
                      </span>
                      <span>{tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-5 flex-1 flex flex-col justify-center">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0f1b33]">
                    {current.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{current.subtitle}</p>
                </div>

                <span className="px-3.5 py-1.5 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-xs font-mono font-bold text-[#0c5d43] shrink-0">
                  ✓ {current.badge}
                </span>
              </div>

              <div className="divide-y divide-slate-200/80 border-y border-slate-200/80">
                {current.items.map((row, idx) => (
                  <div key={row.title} className="py-4 flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="text-base font-mono font-extrabold text-[#0a5bbe]/70 pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <p className="text-sm sm:text-base font-bold text-[#0f1b33]">{row.title}</p>
                        <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                          {row.desc}
                        </p>
                      </div>
                    </div>

                    <span className="px-3 py-1 rounded-full bg-[#e9f7f2] text-[11px] font-mono font-bold text-[#0c5d43] shrink-0 mt-0.5">
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs font-mono text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0d8a60]" />
                <span>Custom designed for your customers or internal team</span>
              </div>
              <span>Syncs with Web Portals &amp; ERP</span>
            </div>
          </div>

          {/* RHS (5 cols): Self-Explaining Step-by-Step Video */}
          <div className="lg:col-span-5">
            <PencilExplainerVideo serviceSlug="mobile-app-development" />
          </div>
        </div>
      </section>

      {/* BAND 2 (COMPACT VELLUM BAND): ZERO BOXES */}
      <section
        className="py-12 md:py-16 px-5 sm:px-6 md:px-12 bg-[#faf8f5] border-y border-[#e7e2da] relative overflow-hidden"
        style={{
          backgroundImage: 'radial-gradient(#d6d0c6 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/80 via-[#faf8f5]/35 to-[#faf8f5]/80 pointer-events-none" />

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                Why Businesses Go Mobile
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0f1b33] tracking-tight mt-0.5">
                Work Anywhere — Never Wait for the Office PC
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold self-start">
              <span className="px-3 py-1 rounded-full bg-[#fdf7f0] border border-[#e7d6c3] text-[#8a4b1f]">
                Paper + Evening Entry
              </span>
              <span className="text-slate-400">➔</span>
              <span className="px-3 py-1 rounded-full bg-[#ebf7f2] border border-[#b7e4d3] text-[#0c5d43]">
                1 Pocket App • Live Sync
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e2dcd2] border-t border-[#e2dcd2] pt-8">
            {MOBILE_ADVANTAGES.map((item, idx) => (
              <div
                key={item.id}
                className={`py-5 lg:py-0 ${idx > 0 ? 'lg:pl-8' : ''} ${idx < 2 ? 'lg:pr-8' : ''} flex flex-col justify-between gap-3`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0c5d43] bg-[#ebf7f2] border border-[#b7e4d3] px-2.5 py-0.5 rounded-full">
                      {item.num} • {item.tag}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#0f1b33] mt-2 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <MobileSketch id={item.id} />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>

                <p className="text-[11px] font-mono font-semibold text-[#8a4b1f]">
                  {item.replaces}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3 (PROGRESSIVE SWISS EDITORIAL TRACK): ZERO BOXES & DISTINCT FROM WAVE FAQ */}
      <section className="py-14 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#eef3fa] via-[#f3f6fc] to-[#f7f9fb]">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0a5bbe]">
                App Store &amp; Play Store Launch
              </span>
              <h2 className="text-2xl md:text-4xl font-extrabold text-[#0f1b33] tracking-tight mt-1">
                From First Sketch to Verified Store Release
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f1b33]">
                <span className="material-symbols-outlined text-base text-[#0a5bbe]">phone_iphone</span>
                Apple App Store
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f1b33]">
                <span className="material-symbols-outlined text-base text-[#0d8a60]">android</span>
                Google Play
              </span>
              <Link
                href="/#case-studies"
                className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 hover:bg-[#162442] text-[#0a5bbe] hover:text-white border border-[#0a5bbe]/20 text-xs font-bold shadow-xs transition-all"
              >
                <span>See Client Work</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {LAUNCH_STEPS.map((st, idx) => {
              const barWidths = ['w-1/4', 'w-1/2', 'w-3/4', 'w-full'];
              const barColors = [
                'bg-[#0a5bbe]',
                'bg-[#0a5bbe]',
                'bg-gradient-to-r from-[#0a5bbe] to-[#0d8a60]',
                'bg-[#0d8a60]',
              ];
              return (
                <div key={st.step} className="flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <div className="h-1.5 w-full rounded-full bg-[#dce5f2] overflow-hidden">
                      <div className={`h-full rounded-full ${barWidths[idx]} ${barColors[idx]}`} />
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-4xl font-black font-mono tracking-tight text-[#0a5bbe]/25">
                        {st.step}
                      </span>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0c5d43]">
                        {st.week}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-bold text-[#0f1b33] leading-snug">{st.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {st.detail}
                      </p>
                    </div>
                  </div>

                  <p className="text-[11px] font-mono font-semibold text-[#0a5bbe] flex items-center gap-1.5 pt-2 border-t border-[#dce5f2]">
                    <span className="material-symbols-outlined text-sm text-[#0d8a60]">check</span>
                    <span>{st.deliverable}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
