'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/Icon';

export default function ServiceLeadForm({ defaultService = 'Custom Software Development' }) {
  const pathname = usePathname();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Please enter your work email address.');
      return;
    }
    if (brief.trim().length < 10) {
      setErrorMsg('Please share a brief 1–2 sentence description of your goal.');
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
          message: brief.trim(),
          service: defaultService,
          sourcePage: pathname || '/',
          websiteUrl,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not send your request. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg('Network error while sending your request. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-white/10 border border-sage-soft/30 text-left flex flex-col gap-3">
        <div className="flex items-center gap-2 text-sage-soft font-bold text-sm uppercase tracking-wider">
          <Icon name="check_circle" className="text-xl" />
          <span>Request Received</span>
        </div>
        <p className="text-white text-lg font-semibold">
          Thank you, {name}. Our architect will reply to {email} within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setBrief('');
          }}
          className="self-start text-xs font-semibold text-cobalt-soft hover:text-white transition-colors cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full space-y-4 text-left">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="relative">
          <input
            id="lead-name"
            name="name"
            type="text"
            required
            placeholder=" "
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="peer w-full rounded-xl bg-white/10 border border-white/20 px-4 pt-6 pb-2 text-sm text-white placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/35 outline-none transition-colors"
          />
          <label
            htmlFor="lead-name"
            className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-sage-soft transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-sage-soft"
          >
            Your Name *
          </label>
        </div>

        <div className="relative">
          <input
            id="lead-email"
            name="email"
            type="email"
            required
            placeholder=" "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="peer w-full rounded-xl bg-white/10 border border-white/20 px-4 pt-6 pb-2 text-sm text-white placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/35 outline-none transition-colors"
          />
          <label
            htmlFor="lead-email"
            className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-sage-soft transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-sage-soft"
          >
            Work Email *
          </label>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3.5 items-stretch">
        <div className="relative flex-1">
          <input
            id="lead-brief"
            name="brief"
            type="text"
            required
            placeholder=" "
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            className="peer w-full rounded-xl bg-white/10 border border-white/20 px-4 pt-6 pb-2 text-sm text-white placeholder-transparent focus:border-cobalt focus:ring-2 focus:ring-cobalt/35 outline-none transition-colors"
          />
          <label
            htmlFor="lead-brief"
            className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono font-semibold text-sage-soft transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:text-sage-soft"
          >
            Goal for {defaultService} *
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-[48px] bg-cobalt hover:bg-cobalt-deep disabled:opacity-60 disabled:cursor-not-allowed text-white px-7 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
        >
          <span>{isSubmitting ? 'Sending...' : 'Get Free Estimate'}</span>
          <Icon name="arrow_forward" className="text-base" />
        </button>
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

      <p className="text-xs text-ink-muted">
        By submitting, you agree to our{' '}
        <Link href="/privacy" className="underline text-white hover:text-sage-soft">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
