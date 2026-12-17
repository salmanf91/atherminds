'use client';

import { useState } from 'react';

const INTERESTS = [
  'AI-Native Website',
  'Custom LLaMA 3.3 Engine',
  'Enterprise RAG Knowledge Base',
  'Generative UI Components',
  'Private On-Prem Deployment'
];

export default function ContactSection() {
  const [selectedInterests, setSelectedInterests] = useState(['AI-Native Website']);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <div className="badge-pill">
            <span className="pulse-dot"></span>
            <span>Let&apos;s Build Together</span>
          </div>
          <h2 className="section-title" id="contact-heading">
            Turn Your Vision Into An <span className="gradient-text">AI Reality</span>
          </h2>
          <p className="section-desc">
            Discuss your website requirements or schedule a private demonstration of Atherminds&apos; LLaMA-powered interactive system.
          </p>
        </div>

        <div className="contact-card">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid #10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '10px' }}>Inquiry Received</h3>
              <p style={{ color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto 24px auto' }}>
                Thank you, <strong>{formData.name || 'there'}</strong>! An Atherminds solutions engineer will review your project requirements and connect with you shortly.
              </p>
              <button className="btn btn-secondary" onClick={() => setSubmitted(false)}>
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label">Areas of Interest</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {INTERESTS.map((item) => {
                    const active = selectedInterests.includes(item);
                    return (
                      <button
                        type="button"
                        key={item}
                        onClick={() => toggleInterest(item)}
                        style={{
                          background: active ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                          borderColor: active ? 'var(--accent-cyan)' : 'var(--border-subtle)',
                          color: active ? '#38bdf8' : 'var(--text-muted)',
                          border: '1px solid',
                          padding: '8px 16px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label htmlFor="name-input" className="form-label">Your Name</label>
                  <input
                    id="name-input"
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email-input" className="form-label">Work Email</label>
                  <input
                    id="email-input"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="company-input" className="form-label">Company / Organization</label>
                <input
                  id="company-input"
                  type="text"
                  placeholder="Your Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message-input" className="form-label">Project Details / Goals</label>
                <textarea
                  id="message-input"
                  rows="4"
                  placeholder="Tell us about the website you want to build and the interactive AI experience you envision..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-textarea"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
                Submit Consultation Request
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
