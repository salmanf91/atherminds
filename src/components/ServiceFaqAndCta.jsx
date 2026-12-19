'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icon';

/**
 * Interactive FAQ selector paired with the bottom email CTA band on service pages.
 */
export default function ServiceFaqAndCta({
  faqHeading = 'Clear Answers Before We Start',
  serviceName,
  ctaHeading,
  ctaSubtext = 'Drop your email and we will send a clear, custom plan within 24 hours.',
  buttonText = 'Get Free Estimate',
  faqs,
  currentSlug,
  allServices,
}) {
  const pathname = usePathname();
  const [activeTab, setActiveTab] = useState(0);
  const [waveOffset, setWaveOffset] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Please enter your work email address.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please include a brief summary of what you need (at least 10 characters).');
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
          message: message.trim(),
          service: serviceName || 'Service Inquiry',
          sourcePage: pathname || '/',
          websiteUrl,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not send your request. Please try again.');
        return;
      }
      setSent(true);
    } catch {
      setErrorMsg('Network error while sending your request. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Interactive FAQ section */}
      <section className="py-16 md:py-22 px-4 md:px-12 bg-gradient-to-b from-paper via-mist to-paper relative overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-cobalt/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/5 w-96 h-96 rounded-full bg-sage/12 blur-[110px] pointer-events-none" />

        {/* Decorative SVG connector wave */}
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
              <stop offset="0%" stopColor="#2F6BCB" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#2F6BCB" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#4EA775" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>

        <div className="max-w-[1280px] mx-auto relative z-10 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-cobalt">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
              {faqHeading}
            </h2>
          </div>

          {/* Visible FAQ question selector */}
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
                      ? 'bg-gradient-to-r from-ink via-ink to-night text-white shadow-[0_24px_60px_-12px_rgba(3,113,214,0.45)] scale-[1.03]'
                      : 'bg-white/80 hover:bg-white text-ink shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-1'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-extrabold shrink-0 transition-colors ${
                      isSelected ? 'bg-sage text-white' : 'bg-cobalt/10 text-cobalt'
                    }`}
                  >
                    {numLabel}
                  </span>
                  <span className="text-sm font-bold leading-snug pr-2">{item.question}</span>
                </button>
              );
            })}
          </div>

          {/* Selected answer display */}
          {activeFaq && (
            <div className="max-w-4xl mx-auto relative py-6 px-4 text-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center text-[130px] md:text-[170px] font-black font-mono text-cobalt/[0.06] select-none pointer-events-none leading-none"
              >
                {activeNum}
              </span>
              <p className="relative z-10 text-xl md:text-3xl font-semibold text-ink leading-relaxed tracking-tight">
                {activeFaq.answer}
              </p>
            </div>
          )}

          {/* Question pagination dots */}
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
                        ? 'w-8 bg-cobalt'
                        : 'w-2.5 bg-cobalt/25 hover:bg-cobalt-deep/55'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA section */}
      <section
        id="final-cta"
        className="py-16 md:py-20 px-4 md:px-12 bg-night text-white relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-sage/12 rounded-full blur-[120px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-3xl mx-auto relative z-10 text-center space-y-6">
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-sage-soft block">
              24-Hour Turnaround
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              {ctaHeading || `Start Your ${serviceName} Project`}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">{ctaSubtext}</p>
          </div>

          <div className="max-w-2xl mx-auto">
            {sent ? (
              <div className="inline-flex items-center gap-2.5 text-sm font-bold px-6 py-4 rounded-2xl text-night bg-sage-soft">
                <Icon name="check_circle" className="text-lg" />
                <span>Request Received — we will reply to {email} within one business day.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full text-left bg-ink border border-line-dark p-5 sm:p-6 rounded-2xl space-y-4"
              >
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="relative">
                    <input
                      id="service-cta-name"
                      name="name"
                      type="text"
                      required
                      placeholder=" "
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="peer w-full rounded-xl bg-white/10 border border-line-dark px-4 pt-6 pb-2 text-sm text-white placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/35 outline-none"
                    />
                    <label
                      htmlFor="service-cta-name"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-sage-soft transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-sage-soft"
                    >
                      Full Name *
                    </label>
                  </div>

                  <div className="relative">
                    <input
                      id="service-cta-email"
                      name="email"
                      type="email"
                      required
                      placeholder=" "
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="peer w-full rounded-xl bg-white/10 border border-line-dark px-4 pt-6 pb-2 text-sm text-white placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/35 outline-none"
                    />
                    <label
                      htmlFor="service-cta-email"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-sage-soft transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-sage-soft"
                    >
                      Work Email *
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    id="service-cta-message"
                    name="message"
                    rows={2}
                    required
                    placeholder=" "
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="peer w-full rounded-xl bg-white/10 border border-line-dark px-4 pt-6 pb-2.5 text-sm text-white placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/35 outline-none resize-none"
                  />
                  <label
                    htmlFor="service-cta-message"
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-sage-soft transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-sage-soft"
                  >
                    Brief Project Goal *
                  </label>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-lg bg-red-950/70 border border-red-400/50 px-4 py-2.5 text-xs sm:text-sm text-red-100 flex items-center justify-between gap-3"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Icon name="error" className="text-base shrink-0 text-red-300" />
                      <span>{errorMsg}</span>
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="text-xs font-bold underline text-white hover:text-sage-soft shrink-0 cursor-pointer"
                    >
                      Retry
                    </button>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-ink-muted">
                    By submitting, you agree to our{' '}
                    <Link href="/privacy" className="underline text-white hover:text-sage-soft">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[48px] bg-cobalt hover:bg-cobalt-deep disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition-colors shrink-0 inline-flex items-center justify-center gap-2"
                  >
                    <span>{isSubmitting ? 'Sending...' : buttonText}</span>
                    <Icon name="arrow_forward" className="text-base" />
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-white/75 pt-2">
            {siblings.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="hover:text-sage-soft transition-colors"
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
