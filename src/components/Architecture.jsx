export default function Architecture() {
  const comparisonData = [
    {
      feature: 'User Interaction Model',
      traditional: 'Passive reading of static paragraphs',
      atherminds: 'Bidirectional, conversational & context-aware',
      status: true
    },
    {
      feature: 'Knowledge Answering',
      traditional: 'Hardcoded FAQ lists that quickly get outdated',
      atherminds: 'Real-time LLaMA RAG pipeline indexing all docs',
      status: true
    },
    {
      feature: 'Lead Qualification',
      traditional: 'Static contact forms with high drop-off rates',
      atherminds: 'Interactive AI Consultant that scopes project needs',
      status: true
    },
    {
      feature: 'Component Rendering',
      traditional: 'Fixed layouts for all visitors',
      atherminds: 'Generative UI adapting components based on intent',
      status: true
    },
    {
      feature: 'Data Sovereignty',
      traditional: 'Dependent on third-party SaaS widgets',
      atherminds: 'Open-weights LLaMA run locally or on private cloud',
      status: true
    },
    {
      feature: 'SEO & Performance',
      traditional: 'Standard static meta tags',
      atherminds: 'Automated JSON-LD, instant SSG rendering, dynamic sitemaps',
      status: true
    }
  ];

  return (
    <section className="comparison-section" id="architecture" aria-labelledby="architecture-heading">
      <div className="container">
        <div className="section-header">
          <div className="badge-pill">
            <span className="pulse-dot"></span>
            <span>Strategic Comparison</span>
          </div>
          <h2 className="section-title" id="architecture-heading">
            Traditional Websites vs. <span className="gradient-text">Atherminds AI Architecture</span>
          </h2>
          <p className="section-desc">
            See the transformative difference between a legacy brochure site and an intelligent AI web application.
          </p>
        </div>

        <div className="comparison-table-wrapper">
          <table className="comp-table">
            <thead>
              <tr>
                <th scope="col">Dimension</th>
                <th scope="col">Traditional Static Website</th>
                <th scope="col" className="highlight-col">Atherminds AI-Native Website</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: '#fff' }}>{row.feature}</td>
                  <td style={{ color: 'var(--text-dim)' }}>{row.traditional}</td>
                  <td className="highlight-col">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {row.atherminds}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
