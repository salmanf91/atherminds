'use client';

import { useState } from 'react';

const FEATURES = [
  { id: 'nextjs', label: 'AI-Native Next.js Frontend & Visual Design', weeks: 1.5, base: true, desc: 'High-speed modern responsive UI, dark glassmorphic styling, semantic HTML' },
  { id: 'llama', label: 'Custom LLaMA Model Integration & RAG Pipeline', weeks: 2, defaultChecked: true, desc: 'Vector database setup, knowledge grounding, zero hallucination guardrails' },
  { id: 'genui', label: 'Generative UI & Dynamic Interactive Widgets', weeks: 1.5, defaultChecked: true, desc: 'Live interactive cards, dynamic forms, contextual UI state generation' },
  { id: 'onprem', label: 'Private Cloud / On-Premise Deployment (Ollama / vLLM)', weeks: 1, defaultChecked: false, desc: '100% data sovereignty, air-gapped or private VPC setup' },
  { id: 'seo', label: 'Full Technical SEO Suite & Schema.org JSON-LD', weeks: 0.5, defaultChecked: true, desc: 'Automated sitemaps, OpenGraph metadata, structured data for rich Google snippets' }
];

export default function Estimator() {
  const [selected, setSelected] = useState(['nextjs', 'llama', 'genui', 'seo']);

  const toggleFeature = (id) => {
    if (id === 'nextjs') return; // Core requirement
    if (selected.includes(id)) {
      setSelected(selected.filter(item => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const totalWeeks = selected.reduce((acc, id) => {
    const f = FEATURES.find(item => item.id === id);
    return acc + (f ? f.weeks : 0);
  }, 0);

  return (
    <section className="estimator-section" id="estimator" aria-labelledby="estimator-heading">
      <div className="container">
        <div className="section-header">
          <div className="badge-pill">
            <span className="pulse-dot"></span>
            <span>Interactive Tool</span>
          </div>
          <h2 className="section-title" id="estimator-heading">
            Interactive Project <span className="gradient-text">Scope & Architecture Calculator</span>
          </h2>
          <p className="section-desc">
            Select the capabilities you want to integrate into your website to see the recommended architecture and delivery timeline.
          </p>
        </div>

        <div className="estimator-box">
          <div className="estimator-options">
            {FEATURES.map((item) => {
              const isChecked = selected.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`checkbox-tile ${isChecked ? 'checked' : ''}`}
                  onClick={() => toggleFeature(item.id)}
                  role="checkbox"
                  aria-checked={isChecked}
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') toggleFeature(item.id); }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        readOnly
                        aria-label={item.label}
                        style={{ accentColor: 'var(--accent-cyan)', width: '18px', height: '18px' }}
                      />
                      <span style={{ fontWeight: 600, color: '#fff', fontSize: '1rem' }}>{item.label}</span>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '4px', marginLeft: '28px' }}>
                      {item.desc}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', whiteSpace: 'nowrap', marginLeft: '12px' }}>
                    +{item.weeks} wks
                  </span>
                </div>
              );
            })}
          </div>

          <div className="estimator-summary-panel">
            <div>
              <div style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-dim)', marginBottom: '8px' }}>
                Estimated Delivery Sprint
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                {totalWeeks} <span style={{ fontSize: '1.2rem', color: 'var(--accent-cyan)' }}>Weeks</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
                Rapid iterative sprints from prototype to production-grade deployment with full documentation.
              </p>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '20px', marginBottom: '24px' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginBottom: '8px' }}>
                  INCLUDED ARCHITECTURE LAYERS:
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', color: '#e2e8f0' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: 'var(--accent-cyan)' }}>✓</span> Next.js App Router (Static & Fast)
                  </li>
                  {selected.includes('llama') && (
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--accent-cyan)' }}>✓</span> LLaMA 3 Orchestration & Vector DB
                    </li>
                  )}
                  {selected.includes('genui') && (
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--accent-cyan)' }}>✓</span> Dynamic Generative React Components
                    </li>
                  )}
                  {selected.includes('onprem') && (
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--accent-cyan)' }}>✓</span> Private On-Prem Host / VPC Guardrails
                    </li>
                  )}
                  {selected.includes('seo') && (
                    <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--accent-cyan)' }}>✓</span> Automated Schema.org & OpenGraph
                    </li>
                  )}
                </ul>
              </div>
            </div>

            <a href="#contact" className="btn btn-primary" style={{ width: '100%' }}>
              Lock In Architecture & Schedule Sprint
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
