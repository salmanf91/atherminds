'use client';

import { useState } from 'react';

const FAQS = [
  {
    q: 'How does an AI-oriented website actually help get more clients?',
    a: 'Instead of making visitors scroll through long static pages searching for answers, an AI-oriented website acts as a 24/7 technical sales consultant. It instantly answers niche questions about your services, proves credibility using live examples, recommends the best package, and qualifies leads directly.'
  },
  {
    q: 'Why use open-weights LLaMA instead of standard commercial APIs?',
    a: 'LLaMA provides enterprise data independence. With open-weights models, your company retains 100% control over weights, prompts, customer queries, and proprietary data. You can run LLaMA privately without ongoing per-token subscription vendor lock-in.'
  },
  {
    q: 'What is RAG and why is it better than just training a model on our website?',
    a: 'RAG (Retrieval-Augmented Generation) connects LLaMA directly to a verified knowledge base of your website and documents. It ensures 100% accurate, up-to-date answers with zero hallucinations, and updates in seconds whenever you add new services or pricing—without needing days of expensive model retraining.'
  },
  {
    q: 'Can this static Next.js website be easily hosted anywhere?',
    a: 'Yes. In Phase 1, Atherminds is built with Next.js App Router providing blazing-fast static pre-rendering (SSG). It can be deployed on Vercel, Netlify, Cloudflare Pages, AWS S3/CloudFront, or any standard Linux/Windows server with zero maintenance overhead.'
  },
  {
    q: 'How will Phase 2 connect the live LLaMA backend?',
    a: 'We connect a lightweight API gateway (FastAPI or Next.js API route) to an inference engine running LLaMA (such as Ollama, vLLM, or low-latency cloud endpoint). The frontend streams answers using WebSockets or Server-Sent Events (SSE).'
  }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="section-header">
          <div className="badge-pill">
            <span className="pulse-dot"></span>
            <span>Common Inquiries</span>
          </div>
          <h2 className="section-title" id="faq-heading">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-desc">
            Everything you need to understand our development workflow, LLaMA integration, and hosting models.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span>{faq.q}</span>
                  <span style={{ fontSize: '1.4rem', color: 'var(--accent-cyan)', transform: isOpen ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s ease' }}>
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer" id={`faq-answer-${index}`}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
