'use client';

import { useState } from 'react';
import Link from 'next/link';

/**
 * Approved Organic Kinetic Wave FAQ (3-capsule sliding wave supporting any # of FAQs)
 * paired with a distinct Deep Slate-Ink (#131b2e) bottom CTA section.
 */
export default function ServiceWaveFaqAndCta({
  faqHeading = 'Clear Answers Before We Start',
  serviceName,
  ctaHeading,
  ctaSubtext = 'Drop your email and we will send a clear, custom plan within 24 hours.',
  buttonText = 'Get Free Estimate',
  faqs,
  currentSlug,
  allServices,
}) {
  const [activeTab, setActiveTab] = useState(0);
  const [waveOffset, setWaveOffset] = useState(0);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const allFaqs = faqs || [];
  const windowSize = Math.min(3, allFaqs.length);
  const maxOffset = Math.max(0, allFaqs.length - windowSize);
  const safeOffset = Math.min(waveOffset, maxOffset);
  const visibleWaveFaqs = allFaqs.slice(safeOffset, safeOffset + windowSize);
  const activeFaq = allFaqs[activeTab] || allFaqs[0];
  const activeNum = activeTab + 1 < 10 ? `0${activeTab + 1}` : `${activeTab + 1}`;
  const siblings = (allServices || []).filter((s) => s.slug !== currentSlug).slice(0, 4);

  const jumpToQuestion = (idx) => {
    setActiveTab(idx);
    if (idx < safeOffset) {
      setWaveOffset(idx);
    } else if (idx >= safeOffset + windowSize) {
      setWaveOffset(Math.min(maxOffset, idx - windowSize + 1));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <>
      {/* SECTION A: ORGANIC KINETIC WAVE FAQ */}
      <section className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-[#f7f9fb] via-[#eef6ff] to-[#f4f8fc] relative overflow-hidden">
        {/* Organic Floating Ambient Blobs */}
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#0371D6]/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/5 w-96 h-96 rounded-full bg-[#13AA70]/12 blur-[110px] pointer-events-none" />

        {/* Flowing Curved SVG Energy Wave Background */}
        <svg
          className="hidden lg:block absolute inset-x-0 top-24 w-full h-44 pointer-events-none opacity-45"
          preserveAspectRatio="none"
          viewBox="0 0 1440 200"
        >
          <path
            className="energy-line"
            d="M-50,120 C280,20 560,190 880,70 C1120,-10 1280,140 1500,60"
            fill="none"
            stroke="url(#faqWaveGrad)"
            strokeWidth="2.5"
          />
          <defs>
            <linearGradient id="faqWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0371D6" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#0371D6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#13AA70" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>

        <div className="max-w-[1440px] mx-auto relative z-10 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#0371D6]">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight">
              {faqHeading}
            </h2>
          </div>

          {/* 3-Slot Staggered Wave Capsules */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-center pt-2">
            {visibleWaveFaqs.map((item, localIdx) => {
              const realIdx = safeOffset + localIdx;
              const isSelected = realIdx === activeTab;
              const waveOffsetClass = localIdx === 1 ? 'lg:-translate-y-5' : 'lg:translate-y-2';
              const numLabel = realIdx + 1 < 10 ? `0${realIdx + 1}` : `${realIdx + 1}`;
              return (
                <button
                  key={realIdx}
                  type="button"
                  onClick={() => jumpToQuestion(realIdx)}
                  className={`text-left p-6 rounded-full transition-all duration-500 cursor-pointer flex items-center gap-4 backdrop-blur-xl focus:outline-none ${waveOffsetClass} ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#001a41] via-[#0a5bbe] to-[#0371D6] text-white shadow-[0_24px_60px_-12px_rgba(3,113,214,0.45)] scale-[1.03]'
                      : 'bg-white/80 hover:bg-white text-on-surface shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-1'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-extrabold shrink-0 transition-colors ${
                      isSelected ? 'bg-[#13AA70] text-white' : 'bg-[#0371D6]/10 text-[#0371D6]'
                    }`}
                  >
                    {numLabel}
                  </span>
                  <span className="text-sm font-bold leading-snug pr-2">{item.question}</span>
                </button>
              );
            })}
          </div>

          {/* Open Floating Typographic Spotlight Answer */}
          {activeFaq && (
            <div className="max-w-4xl mx-auto relative py-6 px-4 text-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center text-[130px] md:text-[170px] font-black font-mono text-[#0371D6]/[0.06] select-none pointer-events-none leading-none"
              >
                {activeNum}
              </span>
              <p className="relative z-10 text-xl md:text-3xl font-semibold text-on-surface leading-relaxed tracking-tight">
                {activeFaq.answer}
              </p>
            </div>
          )}

          {/* Dots-Only Slider Pointer at Bottom of FAQ Section */}
          {allFaqs.length > 3 && (
            <div className="flex items-center justify-center pt-1">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-xs">
                {allFaqs.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => jumpToQuestion(idx)}
                    aria-label={`Select question ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                      idx === activeTab
                        ? 'w-8 bg-[#0371D6]'
                        : 'w-2.5 bg-[#0371D6]/25 hover:bg-[#0371D6]/55'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION B: SEPARATED CTA BAND IN DISTINCT STITCH SLATE-INK CONTRAST (#131b2e) */}
      <section
        id="final-cta"
        className="py-16 md:py-20 px-5 sm:px-6 md:px-12 bg-[#131b2e] text-white relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-[#13AA70]/12 rounded-full blur-[120px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-3xl mx-auto relative z-10 text-center space-y-6">
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#9df5ba] block">
              24-Hour Turnaround
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              {ctaHeading || `Start Your ${serviceName} Project`}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">{ctaSubtext}</p>
          </div>

          <div className="max-w-xl mx-auto">
            {sent ? (
              <div className="inline-flex items-center gap-2 text-sm font-bold px-5 py-3 rounded-full text-[#00210f] bg-[#9df5ba]">
                <span className="material-symbols-outlined text-lg">check_circle</span>
                <span>Sent — we will reply to {email} within 24 hours.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white p-1.5 rounded-2xl sm:rounded-full border border-[#0371D6]/20 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.22)]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address *"
                  aria-label="Work email"
                  className="flex-1 bg-transparent border-0 px-4 py-2.5 text-sm text-on-surface placeholder:text-slate-400 focus:ring-0 outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#004f2c] hover:bg-[#13AA70] text-white px-5 py-2.5 rounded-xl sm:rounded-full font-bold text-xs sm:text-sm cursor-pointer transition-all shrink-0 inline-flex items-center justify-center gap-1.5"
                >
                  <span>{buttonText}</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-white/75 pt-2">
            {siblings.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="hover:text-[#9df5ba] transition-colors"
              >
                {srv.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
