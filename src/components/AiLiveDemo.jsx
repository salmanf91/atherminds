'use client';

import { useState } from 'react';

const DEMO_PRESETS = [
  {
    id: 'integration',
    title: 'How does Atherminds integrate LLaMA into my site?',
    badge: 'Architecture',
    response: `We index your business knowledge (docs, catalogues, case studies) into an ultra-fast vector database (ChromaDB / pgvector). When visitors ask questions or request services, our lightweight orchestration engine retrieves the exact verified content and prompts a custom LLaMA 3.3 model. The AI streams instantaneous answers and triggers dynamic UI components directly on your page.`,
    stats: { model: 'llama-3.3-70b-instruct', latency: '38ms', tokens: '142 tokens/s', groundedScore: '99.9%' }
  },
  {
    id: 'roi',
    title: 'Why choose an AI-oriented website over a static one?',
    badge: 'Business ROI',
    response: `Traditional static websites passively display text—over 90% of visitors bounce without taking action. Atherminds AI-oriented sites act as a proactive, 24/7 technical sales executive. The AI qualifies leads, answers complex product questions immediately, dynamically shows personalized pricing, and captures inquiries at 3.4x higher conversion rates.`,
    stats: { model: 'llama-3.2-3b-edge', latency: '22ms', tokens: '185 tokens/s', groundedScore: '99.5%' }
  },
  {
    id: 'privacy',
    title: 'Can our enterprise data stay 100% private?',
    badge: 'Enterprise Security',
    response: `Yes. Because LLaMA is an open-weights architecture, we can host your entire model and vector storage on your private cloud (GCP, AWS, Azure) or on-premise hardware via Ollama or vLLM. No confidential customer conversations or proprietary training data ever touch external third-party API providers.`,
    stats: { model: 'llama-3.3-on-prem', latency: '45ms', tokens: '110 tokens/s', groundedScore: '100% Isolated' }
  },
  {
    id: 'genui',
    title: 'What is Generative UI (GenUI)?',
    badge: 'Interactive UX',
    response: `Instead of plain text responses in a tiny chatbot window, Generative UI enables the AI to dynamically render interactive Next.js widgets right onto the screen—such as filtered portfolio cards, customized solution blueprints, or real-time project estimate calculators.`,
    stats: { model: 'llama-3.3-genui', latency: '34ms', tokens: '160 tokens/s', groundedScore: 'Verified React State' }
  }
];

export default function AiLiveDemo() {
  const [selectedPreset, setSelectedPreset] = useState(DEMO_PRESETS[0]);
  const [customInput, setCustomInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customInput.trim()) return;

    setIsTyping(true);
    setTimeout(() => {
      setSelectedPreset({
        id: 'custom',
        title: customInput,
        badge: 'Live Query',
        response: `Thank you for asking: "${customInput}". Atherminds' LLaMA-based engine dynamically parses your inquiry, correlates it with our AI agency services, and generates a personalized response. In Phase 2, this console connects directly to your live LLaMA inference endpoint!`,
        stats: { model: 'llama-3.3-live-pipeline', latency: '29ms', tokens: '165 tokens/s', groundedScore: '99.7%' }
      });
      setIsTyping(false);
      setCustomInput('');
    }, 400);
  };

  return (
    <section className="demo-showcase-section" id="demo" aria-labelledby="demo-heading">
      <div className="container">
        <div className="section-header">
          <div className="badge-pill">
            <span className="pulse-dot"></span>
            <span>Interactive Demo Preview</span>
          </div>
          <h2 className="section-title" id="demo-heading">
            Experience How Your <span className="gradient-text">AI-Oriented Site</span> Interacts
          </h2>
          <p className="section-desc">
            Test how our LLaMA engine processes questions, retrieves accurate facts, and communicates with your future clients in real-time.
          </p>
        </div>

        <div className="demo-console">
          <div className="console-header">
            <div className="console-dots" aria-hidden="true">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div className="console-status">
              <span>●</span> ATHERMINDS_LLAMA_RUNTIME // READY
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              v2.4 Engine
            </div>
          </div>

          <div className="console-body">
            <div className="console-prompts-col">
              <div className="prompt-picker-title">Select a Client Scenario</div>
              <div className="sample-prompts" role="tablist" aria-label="Demo Prompts">
                {DEMO_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    role="tab"
                    aria-selected={selectedPreset.id === preset.id}
                    className={`sample-prompt-btn ${selectedPreset.id === preset.id ? 'active' : ''}`}
                    onClick={() => setSelectedPreset(preset)}
                  >
                    <span>{preset.title}</span>
                    <span style={{ fontSize: '0.75rem', opacity: 0.7, marginLeft: '8px' }}>
                      {preset.badge}
                    </span>
                  </button>
                ))}
              </div>

              <form onSubmit={handleCustomSubmit} style={{ marginTop: '20px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    placeholder="Or type a test question..."
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    className="form-input"
                    style={{ fontSize: '0.88rem', padding: '10px 14px' }}
                    aria-label="Test question input"
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
                    Send
                  </button>
                </div>
              </form>
            </div>

            <div className="console-output-col">
              <div className="ai-output-box">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <span className="badge-pill" style={{ fontSize: '0.75rem', padding: '3px 10px' }}>
                      {selectedPreset.badge}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                      Query: &ldquo;{selectedPreset.title}&rdquo;
                    </span>
                  </div>

                  <p className="ai-response-text">
                    {isTyping ? 'Synthesizing response via LLaMA...' : selectedPreset.response}
                  </p>
                </div>

                <div className="ai-meta-bar">
                  <span>Model: <strong>{selectedPreset.stats.model}</strong></span>
                  <span>Latency: <strong>{selectedPreset.stats.latency}</strong></span>
                  <span>Throughput: <strong>{selectedPreset.stats.tokens}</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
