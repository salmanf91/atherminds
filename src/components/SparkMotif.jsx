import { useId } from 'react';

/**
 * Brand four-point sparkle mark using Theme A signature gradient tokens.
 */
export function SparkMark({ className = 'w-4 h-4', solid = false }) {
  const gradId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
    >
      {!solid && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2F6BCB" />
            <stop offset="52%" stopColor="#4AA3BA" />
            <stop offset="100%" stopColor="#4EA775" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
        fill={solid ? 'currentColor' : `url(#${gradId})`}
      />
    </svg>
  );
}

/**
 * Thin horizontal divider centered on the brand Spark mark.
 */
export function SparkDivider({ dark = false, className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <span className={`flex-1 h-px ${dark ? 'bg-line-dark' : 'bg-line'}`} />
      <SparkMark className="w-3.5 h-3.5 shrink-0" />
      <span className={`flex-1 h-px ${dark ? 'bg-line-dark' : 'bg-line'}`} />
    </div>
  );
}

/**
 * Signature "data flowing between systems" connector motif:
 * fine connector paths linking Spreadsheets, Tally, ERPNext, Web, and Mobile Apps
 * using four-point Spark nodes.
 */
export function SparkSystemFlow({ className = '', dark = true }) {
  const gradId = useId();
  const labelColor = dark ? '#CBD5E1' : '#0E1A33';
  const nodeBg = dark ? '#0A1326' : '#FFFFFF';
  const lineBg = dark ? 'rgba(247,249,251,0.16)' : 'rgba(14,26,51,0.12)';

  const nodes = [
    { x: 54, y: 78, label: 'Sheets' },
    { x: 148, y: 36, label: 'Tally' },
    { x: 242, y: 82, label: 'ERPNext' },
    { x: 334, y: 38, label: 'Web App' },
    { x: 422, y: 80, label: 'Mobile' },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 476 116"
      className={`spark-flow-reveal ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2F6BCB" />
          <stop offset="50%" stopColor="#4AA3BA" />
          <stop offset="100%" stopColor="#4EA775" />
        </linearGradient>
      </defs>

      {/* Base hairline */}
      <path
        d="M54 78 C96 78, 108 36, 148 36 C188 36, 200 82, 242 82 C284 82, 294 38, 334 38 C374 38, 384 80, 422 80"
        stroke={lineBg}
        strokeWidth="1.5"
      />

      {/* Signature gradient connector */}
      <path
        d="M54 78 C96 78, 108 36, 148 36 C188 36, 200 82, 242 82 C284 82, 294 38, 334 38 C374 38, 384 80, 422 80"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />

      {nodes.map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="13" fill={nodeBg} stroke={lineBg} strokeWidth="1" />
          <path
            d={`M${node.x} ${node.y - 7} L${node.x + 2} ${node.y - 2} L${node.x + 7} ${node.y} L${node.x + 2} ${node.y + 2} L${node.x} ${node.y + 7} L${node.x - 2} ${node.y + 2} L${node.x - 7} ${node.y} L${node.x - 2} ${node.y - 2} Z`}
            fill={`url(#${gradId})`}
          />
          <text
            x={node.x}
            y={node.y + 25}
            textAnchor="middle"
            fill={labelColor}
            fontSize="10"
            fontFamily="var(--font-mono), monospace"
            fontWeight="600"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
