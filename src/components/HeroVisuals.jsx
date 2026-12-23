/**
 * Minimal abstract inline SVGs for the 4 concept hero slides.
 * At most 3 shapes plus the brand sparkle, zero text labels, under 3KB each.
 */

const SPARK_PATH =
  'M0 -14 L3.8 -3.8 L14 0 L3.8 3.8 L0 14 L-3.8 3.8 L-14 0 L-3.8 -3.8 Z';

function GradientDefs({ id }) {
  return (
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7DB0FF" />
        <stop offset="52%" stopColor="#4AA3BA" />
        <stop offset="100%" stopColor="#8CE0AE" />
      </linearGradient>
    </defs>
  );
}

function ModularBlocksVisual() {
  return (
    <svg
      viewBox="0 0 360 280"
      className="w-full max-w-[380px] max-h-[46vh] h-auto hero-visual-reveal"
      fill="none"
      aria-hidden="true"
    >
      <GradientDefs id="heroGradBlocks" />
      <rect
        x="76"
        y="44"
        width="100"
        height="192"
        rx="18"
        stroke="url(#heroGradBlocks)"
        strokeWidth="2"
        fill="rgba(47, 107, 203, 0.08)"
      />
      <rect
        x="188"
        y="44"
        width="96"
        height="90"
        rx="18"
        stroke="url(#heroGradBlocks)"
        strokeWidth="2"
        fill="rgba(74, 163, 186, 0.08)"
      />
      <rect
        x="188"
        y="146"
        width="96"
        height="90"
        rx="18"
        stroke="url(#heroGradBlocks)"
        strokeWidth="2"
        fill="rgba(78, 167, 117, 0.09)"
      />
      <path d={SPARK_PATH} transform="translate(182 140) scale(1.2)" fill="url(#heroGradBlocks)" />
    </svg>
  );
}

function ConnectedNodesVisual() {
  return (
    <svg
      viewBox="0 0 360 280"
      className="w-full max-w-[380px] max-h-[46vh] h-auto hero-visual-reveal"
      fill="none"
      aria-hidden="true"
    >
      <GradientDefs id="heroGradNodes" />
      <path
        d="M180 58 L180 140 M94 214 L180 140 M266 214 L180 140"
        stroke="url(#heroGradNodes)"
        strokeWidth="2"
        strokeDasharray="5 7"
      />
      <circle
        cx="180"
        cy="58"
        r="24"
        stroke="url(#heroGradNodes)"
        strokeWidth="2"
        fill="#0A1326"
      />
      <circle
        cx="94"
        cy="214"
        r="24"
        stroke="url(#heroGradNodes)"
        strokeWidth="2"
        fill="#0A1326"
      />
      <circle
        cx="266"
        cy="214"
        r="24"
        stroke="url(#heroGradNodes)"
        strokeWidth="2"
        fill="#0A1326"
      />
      <path d={SPARK_PATH} transform="translate(180 140) scale(1.5)" fill="url(#heroGradNodes)" />
    </svg>
  );
}

function DeviceSilhouettesVisual() {
  return (
    <svg
      viewBox="0 0 360 280"
      className="w-full max-w-[380px] max-h-[46vh] h-auto hero-visual-reveal"
      fill="none"
      aria-hidden="true"
    >
      <GradientDefs id="heroGradDevices" />
      <rect
        x="48"
        y="52"
        width="212"
        height="148"
        rx="18"
        stroke="url(#heroGradDevices)"
        strokeWidth="2"
        fill="rgba(47, 107, 203, 0.08)"
      />
      <rect
        x="224"
        y="108"
        width="88"
        height="136"
        rx="16"
        stroke="url(#heroGradDevices)"
        strokeWidth="2"
        fill="#0E1A33"
      />
      <path d={SPARK_PATH} transform="translate(138 126) scale(1.3)" fill="url(#heroGradDevices)" />
    </svg>
  );
}

function CloudSparkleVisual() {
  return (
    <svg
      viewBox="0 0 360 280"
      className="w-full max-w-[380px] max-h-[46vh] h-auto hero-visual-reveal"
      fill="none"
      aria-hidden="true"
    >
      <GradientDefs id="heroGradCloud" />
      <path
        d="M112 206 H252 C282 206 306 183 306 155 C306 129 285 107 259 105 C249 71 217 48 180 48 C136 48 99 81 95 124 C71 130 54 150 54 174 C54 192 80 206 112 206 Z"
        stroke="url(#heroGradCloud)"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="rgba(47, 107, 203, 0.08)"
      />
      <path d={SPARK_PATH} transform="translate(180 142) scale(1.55)" fill="url(#heroGradCloud)" />
    </svg>
  );
}

export default function HeroVisual({ visualType }) {
  switch (visualType) {
    case 'connected-nodes':
      return <ConnectedNodesVisual />;
    case 'device-silhouettes':
      return <DeviceSilhouettesVisual />;
    case 'cloud-sparkle':
      return <CloudSparkleVisual />;
    case 'modular-blocks':
    default:
      return <ModularBlocksVisual />;
  }
}
