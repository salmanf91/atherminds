'use client';

import { useState } from 'react';

export default function ServiceLeadForm({ defaultService = 'Custom Software Development' }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-white/10 border border-[#9df5ba]/30 backdrop-blur-md text-left flex flex-col gap-3">
        <div className="flex items-center gap-2 text-[#9df5ba] font-bold text-sm uppercase tracking-wider">
          <span className="material-symbols-outlined text-xl">check_circle</span>
          <span>Request Received</span>
        </div>
        <p className="text-white text-lg font-semibold">
          Thank you, {name}. Our architect will reply to {email} within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="self-start text-xs font-semibold text-blue-300 hover:text-white transition-colors cursor-pointer"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-3 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          required
          aria-label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name *"
          className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#13AA70] focus:ring-1 focus:ring-[#13AA70] outline-none"
        />
        <input
          type="email"
          required
          aria-label="Work Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work Email *"
          className="w-full rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#13AA70] focus:ring-1 focus:ring-[#13AA70] outline-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          aria-label="Project Goal"
          value={brief}
          onChange={(e) => setBrief(e.target.value)}
          placeholder={`Goal for ${defaultService} (optional)`}
          className="flex-1 rounded-xl bg-white/10 border border-white/15 px-4 py-3.5 text-sm text-white placeholder:text-slate-400 focus:border-[#13AA70] focus:ring-1 focus:ring-[#13AA70] outline-none"
        />
        <button
          type="submit"
          className="bg-[#0371D6] hover:bg-[#0a5bbe] text-white px-7 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-[0_0_25px_rgba(3,113,214,0.4)] active:scale-95 cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
        >
          <span>Get Free Estimate</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>
      </div>
    </form>
  );
}
