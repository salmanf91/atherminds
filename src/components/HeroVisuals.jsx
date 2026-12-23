import Icon from '@/components/Icon';
import { servicesList } from '@/data/servicesData';

/**
 * Stylised HTML/CSS/SVG product visuals for the 4 concept hero slides.
 * Generic labels only — zero fake figures or customer names.
 * TODO(owner): Replace illustrative mockups with real product screenshots.
 */

function FrameChrome({ label, status = 'Ready' }) {
  return (
    <div className="px-4 py-2.5 border-b border-white/10 bg-ink/80 flex items-center justify-between gap-3">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-white/20" />
        <span className="w-2 h-2 rounded-full bg-white/20" />
        <span className="w-2 h-2 rounded-full bg-sage-soft/75" />
      </div>
      <span className="font-mono text-[10px] text-ink-muted truncate">{label}</span>
      <span className="font-mono text-[10px] font-semibold text-sage-soft uppercase tracking-wider shrink-0">
        {status}
      </span>
    </div>
  );
}

const OVERVIEW_NODE_POSITIONS = [
  { x: 108, y: 62, fallbackLabel: 'Custom Software' },
  { x: 352, y: 62, fallbackLabel: 'Web Apps' },
  { x: 74, y: 152, fallbackLabel: 'Mobile Apps' },
  { x: 386, y: 152, fallbackLabel: 'Product Eng.' },
  { x: 108, y: 242, fallbackLabel: 'Cloud Setup' },
  { x: 352, y: 242, fallbackLabel: 'API & Tally' },
  { x: 230, y: 256, fallbackLabel: 'ERPNext' },
];

const SHORT_NODE_LABELS = {
  'custom-software-development': 'Custom Software',
  'web-applications': 'Web Apps',
  'mobile-app-development': 'Mobile Apps',
  'product-engineering': 'Product Eng.',
  'cloud-solutions': 'Cloud Setup',
  'api-integration-automation': 'API & Tally',
  'erpnext-implementation': 'ERPNext',
};

function OverviewVisual() {
  const nodes = OVERVIEW_NODE_POSITIONS.map((pos, idx) => {
    const srv = servicesList[idx];
    return {
      x: pos.x,
      y: pos.y,
      label: (srv && SHORT_NODE_LABELS[srv.slug]) || srv?.name || pos.fallbackLabel,
    };
  });

  return (
    <div className="w-full rounded-[16px] border border-white/10 bg-night/80 p-4 sm:p-5 shadow-[var(--shadow-elevated)]">
      <svg
        viewBox="0 0 460 308"
        className="w-full max-h-[46vh] h-auto spark-flow-reveal"
        fill="none"
        role="img"
        aria-label="Diagram connecting all software services around one core system"
      >
        <defs>
          <linearGradient id="heroOverviewGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2F6BCB" />
            <stop offset="52%" stopColor="#4AA3BA" />
            <stop offset="100%" stopColor="#4EA775" />
          </linearGradient>
        </defs>

        {nodes.map((node) => (
          <line
            key={`line-${node.label}`}
            x1="230"
            y1="150"
            x2={node.x}
            y2={node.y}
            stroke="url(#heroOverviewGrad)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
            opacity="0.7"
          />
        ))}

        {/* Center hub */}
        <circle cx="230" cy="150" r="34" fill="#0E1A33" stroke="url(#heroOverviewGrad)" strokeWidth="2" />
        <path
          d="M230 130 L235.5 144.5 L250 150 L235.5 155.5 L230 170 L224.5 155.5 L210 150 L224.5 144.5 Z"
          fill="url(#heroOverviewGrad)"
        />

        {/* Service sparkle nodes */}
        {nodes.map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="18" fill="#0A1326" stroke="rgba(247,249,251,0.18)" strokeWidth="1" />
            <path
              d={`M${node.x} ${node.y - 8} L${node.x + 2.2} ${node.y - 2.2} L${node.x + 8} ${node.y} L${node.x + 2.2} ${node.y + 2.2} L${node.x} ${node.y + 8} L${node.x - 2.2} ${node.y + 2.2} L${node.x - 8} ${node.y} L${node.x - 2.2} ${node.y - 2.2} Z`}
              fill="url(#heroOverviewGrad)"
            />
            <text
              x={node.x}
              y={node.y + 30}
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="11"
              fontFamily="var(--font-mono), monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function CustomSoftwareVisual() {
  const modules = ['Orders', 'Approvals', 'Billing', 'Reports'];
  return (
    <div className="w-full rounded-[16px] border border-white/10 bg-night overflow-hidden shadow-[var(--shadow-elevated)]">
      <FrameChrome label="portal / workspace" status="Modular" />
      <div className="p-5 grid grid-cols-12 gap-3.5">
        <div className="col-span-4 rounded-[10px] border border-white/10 bg-ink/70 p-3 space-y-2">
          <span className="block font-mono text-[10px] text-sage-soft uppercase">Modules</span>
          {modules.map((mod, idx) => (
            <div
              key={mod}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium ${
                idx === 0 ? 'bg-cobalt text-white' : 'text-ink-muted bg-white/5'
              }`}
            >
              {mod}
            </div>
          ))}
        </div>
        <div className="col-span-8 space-y-3">
          <div className="rounded-[10px] border border-white/10 bg-ink/70 p-3.5 space-y-2">
            <span className="block font-mono text-[10px] text-cobalt-soft uppercase">Active Workflow</span>
            <div className="h-2.5 w-3/4 rounded-full bg-white/15" />
            <div className="h-2.5 w-1/2 rounded-full bg-white/10" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[10px] border border-white/10 bg-ink/70 p-3 space-y-1.5">
              <span className="block font-mono text-[10px] text-ink-muted uppercase">Access</span>
              <span className="block text-xs font-bold text-white">Role-based</span>
            </div>
            <div className="rounded-[10px] border border-white/10 bg-ink/70 p-3 space-y-1.5">
              <span className="block font-mono text-[10px] text-ink-muted uppercase">Ownership</span>
              <span className="block text-xs font-bold text-sage-soft">Your Repo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WebAppsVisual() {
  return (
    <div className="w-full rounded-[16px] border border-white/10 bg-night overflow-hidden shadow-[var(--shadow-elevated)]">
      <FrameChrome label="portal.example.app" status="Responsive" />
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 rounded-[10px] border border-white/10 bg-ink/70 p-4 space-y-2.5">
            <span className="inline-block font-mono text-[10px] text-sage-soft uppercase">Desktop View</span>
            <div className="h-3 w-2/3 rounded-full bg-cobalt-soft/45" />
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-12 rounded-md bg-white/10" />
              <div className="h-12 rounded-md bg-white/10" />
              <div className="h-12 rounded-md bg-white/10" />
            </div>
          </div>
          <div className="w-24 rounded-[12px] border border-white/15 bg-ink p-2.5 space-y-2 shrink-0">
            <span className="block font-mono text-[9px] text-cobalt-soft uppercase text-center">Mobile</span>
            <div className="h-2.5 w-full rounded-full bg-sage-soft/45" />
            <div className="h-8 rounded bg-white/10" />
            <div className="h-8 rounded bg-white/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CloudVisual() {
  return (
    <div className="w-full rounded-[16px] border border-white/10 bg-night overflow-hidden shadow-[var(--shadow-elevated)]">
      <FrameChrome label="cloud / your-account" status="Managed" />
      <div className="p-5">
        <div className="rounded-[14px] border border-dashed border-cobalt-soft/45 bg-ink/50 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-cobalt-soft uppercase font-bold">
              Your Cloud Boundary
            </span>
            <span className="font-mono text-[10px] text-sage-soft">Encrypted</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: 'dns', label: 'App Server' },
              { icon: 'storage', label: 'Database' },
              { icon: 'backup', label: 'Daily Backup' },
            ].map((node) => (
              <div
                key={node.label}
                className="rounded-[10px] border border-white/10 bg-night p-3 flex flex-col items-center text-center gap-1.5"
              >
                <Icon name={node.icon} className="text-lg text-sage-soft" />
                <span className="text-[11px] font-semibold text-white">{node.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroVisual({ visualType }) {
  switch (visualType) {
    case 'custom-software':
      return <CustomSoftwareVisual />;
    case 'web-apps':
      return <WebAppsVisual />;
    case 'cloud':
      return <CloudVisual />;
    case 'overview':
    default:
      return <OverviewVisual />;
  }
}
