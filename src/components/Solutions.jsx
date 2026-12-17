export default function Solutions() {
  const solutions = [
    {
      title: 'AI-Native Web Applications',
      description: 'We build ultra-fast, responsive Next.js platforms with integrated AI copilots that actively guide users, explain services, and maximize lead conversion.',
      tags: ['Next.js App Router', 'Vanilla CSS Modules', 'Generative UI', 'SEO Architecture']
    },
    {
      title: 'Custom LLaMA 3 Integration',
      description: 'Deploy open-weight LLaMA models (1B to 70B) customized to your company tone, product documentation, and specific customer workflows.',
      tags: ['LLaMA 3.3', 'Ollama / vLLM', 'LoRA Fine-Tuning', 'Edge & Cloud AI']
    },
    {
      title: 'Enterprise RAG & Knowledge Sync',
      description: 'Ensure 100% grounded answers without hallucinations. We vectorize your PDFs, databases, and website content for instant contextual retrieval.',
      tags: ['Vector Embeddings', 'ChromaDB / pgvector', 'Hybrid Search', 'Zero Hallucination']
    },
    {
      title: 'Interactive Generative UI',
      description: 'Move beyond basic chatbots. Allow your AI to render interactive forms, data tables, product cards, and booking widgets directly in the page.',
      tags: ['Dynamic Widgets', 'Contextual UI', 'Live Estimators', 'Interactive Flow']
    },
    {
      title: 'Autonomous AI Sales Agents',
      description: 'AI agents that qualify inbound prospects, schedule appointments, handle technical vetting, and sync data directly into your CRM.',
      tags: ['Multi-Agent Systems', 'Lead Qualification', 'Automated Scheduling', 'CRM Sync']
    },
    {
      title: 'Private & Sovereign Deployments',
      description: 'Deploy inside your own private cloud or on-prem servers. Full privacy compliance with HIPAA, GDPR, and enterprise SOC2 standards.',
      tags: ['100% Data Sovereignty', 'On-Premises', 'Private VPC', 'Zero Data Leakage']
    }
  ];

  return (
    <section className="solutions-section" id="solutions" aria-labelledby="solutions-heading">
      <div className="container">
        <div className="section-header">
          <div className="badge-pill">
            <span className="pulse-dot"></span>
            <span>Core Capabilities</span>
          </div>
          <h2 className="section-title" id="solutions-heading">
            Enterprise Solutions for the <span className="gradient-text">AI Era</span>
          </h2>
          <p className="section-desc">
            Everything you need to turn your digital presence into an intelligent, autonomous growth engine.
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((item, index) => (
            <article key={index} className="card-glass" id={`solution-card-${index}`}>
              <div className="solution-icon-wrap" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h3 className="solution-title">{item.title}</h3>
              <p className="solution-desc">{item.description}</p>
              <div className="feature-tag-list">
                {item.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="feature-tag">{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
