'use client';

/**
 * Shared animated character illustration for the 4-step service explainers.
 */
function ProcessCharacter({ mood = 'happy', cx = 160, cy = 128, scale = 1, className = 'explainer-bounce' }) {
  const tx = cx - 160 * scale;
  const ty = cy - 126 * scale;

  return (
    <g transform={`translate(${tx}, ${ty}) scale(${scale})`}>
      <g className={className}>
        <path d="M148 158 L144 182" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
        <path d="M172 158 L176 182" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="160" cy="126" rx="24" ry="32" fill="#ffffff" />
        <ellipse cx="160" cy="78" rx="30" ry="26" fill="#ffffff" />
        <circle cx="150" cy="76" r="3.8" fill="#0A1326" />
        <circle cx="170" cy="76" r="3.8" fill="#0A1326" />

        {mood === 'puzzled' ? (
          <>
            <ellipse cx="160" cy="89" rx="4.5" ry="3.5" fill="#0A1326" />
            <path d="M136 118 Q118 112 116 98" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M184 118 Q202 112 204 98" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
            <text x="195" y="64" fill="#fbbf24" fontSize="15" fontWeight="bold">
              ?
            </text>
          </>
        ) : mood === 'cheer' ? (
          <>
            <path d="M150 86 Q160 96 170 86" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M136 118 Q116 98 112 82" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M184 118 Q204 98 208 82" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M151 87 Q160 95 169 87" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M136 118 L114 112" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M184 118 L206 112" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
}

function SpeechBubble({ text, x = 172, y = 14, width = 128, pointerX = 186 }) {
  return (
    <g>
      <rect x={x} y={y} width={width} height="28" rx="14" fill="#ffffff" />
      <polygon points={`${pointerX},${y + 27} ${pointerX + 10},${y + 27} ${pointerX - 8},${y + 38}`} fill="#ffffff" />
      <text
        x={x + width / 2}
        y={y + 18}
        textAnchor="middle"
        fill="#0A1326"
        fontSize="10.5"
        fontWeight="bold"
      >
        {text}
      </text>
    </g>
  );
}

function ApiAutomationScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="16" y="92" width="76" height="58" rx="12" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="2" />
        <text x="36" y="118" fill="#ffffff" fontSize="10" fontWeight="bold">APP A</text>
        <text x="27" y="135" fill="#94a3b8" fontSize="8">ERP / CRM</text>
        <rect x="228" y="92" width="76" height="58" rx="12" fill="#0E1A33" stroke="#fbbf24" strokeWidth="2" />
        <text x="248" y="118" fill="#ffffff" fontSize="10" fontWeight="bold">APP B</text>
        <text x="236" y="135" fill="#94a3b8" fontSize="8">Billing / Apps</text>
        <path d="M98 121 L122 121 M198 121 L222 121" stroke="#f87171" strokeWidth="2.5" strokeDasharray="4 4" />
        <SpeechBubble text={bubble} x={178} width={114} pointerX={192} />
        <ProcessCharacter mood="puzzled" />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="14" y="96" width="66" height="50" rx="10" fill="#2F6BCB" />
        <text x="29" y="125" fill="#ffffff" fontSize="10" fontWeight="bold">APP A</text>
        <rect x="240" y="96" width="66" height="50" rx="10" fill="#4EA775" />
        <text x="255" y="125" fill="#ffffff" fontSize="10" fontWeight="bold">APP B</text>
        <path d="M82 122 L236 122" stroke="#4EA775" strokeWidth="3.5" strokeDasharray="6 4" className="energy-line" />
        <SpeechBubble text={bubble} x={182} width={104} pointerX={194} />
        <ProcessCharacter mood="happy" />
        <rect x="136" y="114" width="48" height="20" rx="10" fill="#4EA775" />
        <text x="160" y="128" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">API</text>
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="16" y="72" width="110" height="72" rx="12" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="2.5" />
        <text x="30" y="92" fill="#d8e2ff" fontSize="9" fontWeight="bold">YOUR ERP / WEB</text>
        <rect x="28" y="102" width="86" height="30" rx="6" fill="#ffffff" />
        <text x="38" y="121" fill="#0A1326" fontSize="10" fontWeight="bold">Order #104 ✓</text>
        <rect x="194" y="72" width="110" height="72" rx="12" fill="#0E1A33" stroke="#4EA775" strokeWidth="2.5" />
        <text x="212" y="92" fill="#8CE0AE" fontSize="9.5" fontWeight="bold">ACCOUNTING</text>
        <rect x="206" y="102" width="86" height="30" rx="6" fill="#ffffff" />
        <text x="214" y="121" fill="#4EA775" fontSize="10" fontWeight="bold">Saved Auto ✓</text>
        <path d="M128 112 L192 112" stroke="#4EA775" strokeWidth="3.5" strokeDasharray="6 4" className="energy-line" />
        <SpeechBubble text={bubble} x={174} width={118} pointerX={186} />
        <ProcessCharacter mood="happy" cy={138} scale={0.82} className="explainer-rush" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="14" y="72" width="76" height="58" rx="10" fill="#2F6BCB" />
      <text x="24" y="98" fill="#ffffff" fontSize="9" fontWeight="bold">ERP / PORTAL</text>
      <text x="30" y="116" fill="#8CE0AE" fontSize="9" fontWeight="bold">Matched ✓</text>
      <rect x="230" y="72" width="76" height="58" rx="10" fill="#4EA775" />
      <text x="242" y="98" fill="#ffffff" fontSize="9.5" fontWeight="bold">ACCOUNTS</text>
      <text x="239" y="116" fill="#ffffff" fontSize="9" fontWeight="bold">CRM / Billing ✓</text>
      <path d="M94 92 L226 92" stroke="#4EA775" strokeWidth="3" strokeDasharray="5 4" className="energy-line" />
      <path d="M226 112 L94 112" stroke="#ffffff" strokeWidth="3" strokeDasharray="5 4" className="energy-line" />
      <SpeechBubble text={bubble} x={176} width={120} pointerX={186} />
      <ProcessCharacter mood="cheer" cy={136} scale={0.88} />
    </svg>
  );
}

function CustomSoftwareScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        {/* Scattered messy sheets */}
        <rect x="16" y="74" width="70" height="46" rx="8" fill="#0E1A33" stroke="#f87171" strokeWidth="2" transform="rotate(-6 51 97)" />
        <text x="26" y="96" fill="#fca5a5" fontSize="9" fontWeight="bold">Sheet_v7</text>
        <text x="26" y="110" fill="#f87171" fontSize="8">#REF ERROR!</text>
        <rect x="232" y="80" width="70" height="46" rx="8" fill="#0E1A33" stroke="#fbbf24" strokeWidth="2" transform="rotate(7 267 103)" />
        <text x="242" y="102" fill="#fde68a" fontSize="9" fontWeight="bold">Register</text>
        <text x="242" y="116" fill="#94a3b8" fontSize="8">Re-typing...</text>
        <SpeechBubble text={bubble} x={166} width={132} pointerX={184} />
        <ProcessCharacter mood="puzzled" />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="180" y="66" width="118" height="84" rx="12" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="2" />
        <text x="194" y="84" fill="#8CE0AE" fontSize="8.5" fontWeight="bold">YOUR WORKFLOW</text>
        <rect x="194" y="92" width="90" height="14" rx="4" fill="#2F6BCB" />
        <text x="202" y="102" fill="#ffffff" fontSize="8" fontWeight="bold">1. Daily Orders</text>
        <rect x="194" y="110" width="90" height="14" rx="4" fill="#4EA775" />
        <text x="202" y="120" fill="#ffffff" fontSize="8" fontWeight="bold">2. Auto Bills ✓</text>
        <rect x="194" y="128" width="90" height="14" rx="4" fill="#0A1326" />
        <text x="202" y="138" fill="#8CE0AE" fontSize="8" fontWeight="bold">3. Stock Live</text>
        <SpeechBubble text={bubble} x={156} width={128} pointerX={172} />
        <ProcessCharacter mood="happy" cx={96} cy={130} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="18" y="62" width="76" height="32" rx="8" fill="#2F6BCB" />
        <text x="56" y="82" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">OWNER</text>
        <rect x="18" y="108" width="76" height="32" rx="8" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="1.5" />
        <text x="56" y="128" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">MANAGER</text>
        <rect x="226" y="86" width="76" height="36" rx="8" fill="#4EA775" />
        <text x="264" y="108" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">ACCOUNTS</text>
        <path d="M96 78 L142 108 M96 124 L142 114 M224 104 L178 112" stroke="#4EA775" strokeWidth="2.5" strokeDasharray="4 4" className="energy-line" />
        <SpeechBubble text={bubble} x={168} width={132} pointerX={184} />
        <ProcessCharacter mood="cheer" cy={136} scale={0.86} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="186" y="76" width="112" height="68" rx="14" fill="#4EA775" />
      <text x="242" y="105" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">100% YOURS</text>
      <text x="242" y="125" textAnchor="middle" fill="#0A1326" fontSize="9.5" fontWeight="bold">Zero Monthly Fee ✓</text>
      <SpeechBubble text={bubble} x={164} width={126} pointerX={176} />
      <ProcessCharacter mood="cheer" cx={102} cy={130} scale={0.95} />
    </svg>
  );
}

function WebAppsScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="18" y="68" width="112" height="74" rx="10" fill="#0E1A33" stroke="#fbbf24" strokeWidth="2" />
        <text x="74" y="98" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">STATIC PAGE</text>
        <text x="74" y="118" textAnchor="middle" fill="#fde68a" fontSize="8.5">Call Office to Book...</text>
        <SpeechBubble text={bubble} x={164} width={138} pointerX={182} />
        <ProcessCharacter mood="puzzled" cx={216} cy={132} scale={0.9} />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="180" y="64" width="118" height="84" rx="12" fill="#0A1326" stroke="#2F6BCB" strokeWidth="2.2" />
        <text x="194" y="84" fill="#8CE0AE" fontSize="8.5" fontWeight="bold">WEB PORTAL</text>
        <rect x="194" y="92" width="90" height="16" rx="4" fill="#2F6BCB" />
        <text x="204" y="103" fill="#ffffff" fontSize="8" fontWeight="bold">Instant Quote ✓</text>
        <rect x="194" y="114" width="90" height="16" rx="4" fill="#4EA775" />
        <text x="204" y="125" fill="#ffffff" fontSize="8" fontWeight="bold">Track &amp; Pay ✓</text>
        <SpeechBubble text={bubble} x={156} width={114} pointerX={168} />
        <ProcessCharacter mood="cheer" cx={96} cy={132} scale={0.9} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="176" y="64" width="126" height="78" rx="12" fill="#ffffff" />
        <text x="190" y="84" fill="#4EA775" fontSize="9" fontWeight="bold">0.8s • GOOGLE READY</text>
        <text x="190" y="103" fill="#2F6BCB" fontSize="11" fontWeight="bold">Online Booking &amp; Portal</text>
        <text x="190" y="120" fill="#475569" fontSize="8.5">Instant Calculators &amp; Tools</text>
        <rect x="190" y="127" width="82" height="8" rx="4" fill="#e2e8f0" />
        <SpeechBubble text={bubble} x={156} width={136} pointerX={170} />
        <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} className="explainer-rush" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="18" y="84" width="84" height="46" rx="10" fill="#2F6BCB" />
      <text x="60" y="111" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">1 WEB LINK</text>
      <rect x="218" y="84" width="84" height="46" rx="10" fill="#4EA775" />
      <text x="260" y="104" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="bold">PHONE &amp; PC ✓</text>
      <text x="260" y="118" textAnchor="middle" fill="#0A1326" fontSize="8" fontWeight="bold">No Install Needed</text>
      <path d="M104 107 L214 107" stroke="#4EA775" strokeWidth="3.5" strokeDasharray="5 4" className="energy-line" />
      <SpeechBubble text={bubble} x={170} width={124} pointerX={182} />
      <ProcessCharacter mood="cheer" cy={136} scale={0.86} />
    </svg>
  );
}

function MobileAppScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="18" y="76" width="86" height="58" rx="10" fill="#0E1A33" stroke="#fbbf24" strokeWidth="2" />
        <text x="61" y="102" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">OFFICE PC</text>
        <text x="61" y="118" textAnchor="middle" fill="#fbbf24" fontSize="8">Far Away!</text>
        <SpeechBubble text={bubble} x={160} width={136} pointerX={176} />
        <ProcessCharacter mood="puzzled" cx={210} cy={132} scale={0.9} />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="20" y="64" width="60" height="94" rx="12" fill="#0A1326" stroke="#2F6BCB" strokeWidth="2.5" />
        <text x="50" y="114" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">iPhone</text>
        <rect x="240" y="64" width="60" height="94" rx="12" fill="#0A1326" stroke="#4EA775" strokeWidth="2.5" />
        <text x="270" y="114" textAnchor="middle" fill="#8CE0AE" fontSize="9.5" fontWeight="bold">Android</text>
        <path d="M84 112 L236 112" stroke="#4EA775" strokeWidth="3" strokeDasharray="5 4" className="energy-line" />
        <SpeechBubble text={bubble} x={172} width={120} pointerX={184} />
        <ProcessCharacter mood="happy" cy={136} scale={0.86} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="192" y="60" width="96" height="94" rx="14" fill="#0A1326" stroke="#fbbf24" strokeWidth="2.5" />
        <text x="240" y="84" textAnchor="middle" fill="#fbbf24" fontSize="8.5" fontWeight="bold">NO SIGNAL</text>
        <rect x="206" y="96" width="68" height="36" rx="8" fill="#4EA775" />
        <text x="240" y="118" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">Saved Safe ✓</text>
        <SpeechBubble text={bubble} x={156} width={140} pointerX={170} />
        <ProcessCharacter mood="happy" cx={96} cy={132} scale={0.92} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="184" y="68" width="114" height="32" rx="10" fill="#2F6BCB" />
      <text x="241" y="88" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Apple App Store ✓</text>
      <rect x="184" y="110" width="114" height="32" rx="10" fill="#4EA775" />
      <text x="241" y="130" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Google Play ✓</text>
      <SpeechBubble text={bubble} x={162} width={126} pointerX={174} />
      <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
    </svg>
  );
}

function ProductEngineeringScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <circle cx="66" cy="96" r="24" fill="#fbbf24" opacity="0.22" stroke="#fbbf24" strokeWidth="2" />
        <text x="66" y="102" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="bold">IDEA</text>
        <SpeechBubble text={bubble} x={162} width={136} pointerX={178} />
        <ProcessCharacter mood="puzzled" cx={206} cy={132} scale={0.9} />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="182" y="66" width="114" height="82" rx="12" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="2" />
        <text x="196" y="86" fill="#8CE0AE" fontSize="8.5" fontWeight="bold">SCREEN SKETCH</text>
        <rect x="196" y="96" width="86" height="16" rx="4" fill="#2F6BCB" />
        <text x="206" y="107" fill="#ffffff" fontSize="8" fontWeight="bold">1. Logins + Pay</text>
        <rect x="196" y="118" width="86" height="16" rx="4" fill="#4EA775" />
        <text x="206" y="129" fill="#ffffff" fontSize="8" fontWeight="bold">2. Dashboard ✓</text>
        <SpeechBubble text={bubble} x={166} width={118} pointerX={178} />
        <ProcessCharacter mood="happy" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="184" y="72" width="114" height="70" rx="14" fill="#4EA775" />
        <text x="241" y="104" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold">V1 LIVE!</text>
        <text x="241" y="124" textAnchor="middle" fill="#0A1326" fontSize="9.5" fontWeight="bold">Ready for Buyers ✓</text>
        <SpeechBubble text={bubble} x={166} width={118} pointerX={178} />
        <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} className="explainer-rush" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="184" y="124" width="22" height="28" rx="4" fill="#2F6BCB" />
      <rect x="214" y="104" width="22" height="48" rx="4" fill="#2F6BCB" />
      <rect x="244" y="82" width="22" height="70" rx="4" fill="#4EA775" />
      <rect x="274" y="62" width="22" height="90" rx="4" fill="#8CE0AE" />
      <SpeechBubble text={bubble} x={164} width={126} pointerX={176} />
      <ProcessCharacter mood="cheer" cx={96} cy={132} scale={0.92} />
    </svg>
  );
}

function CloudSolutionsScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="18" y="76" width="84" height="62" rx="10" fill="#7f1d1d" stroke="#f87171" strokeWidth="2.5" />
        <text x="60" y="104" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">1 SERVER</text>
        <text x="60" y="122" textAnchor="middle" fill="#fca5a5" fontSize="9" fontWeight="bold">100% FULL!</text>
        <SpeechBubble text={bubble} x={166} width={132} pointerX={180} />
        <ProcessCharacter mood="puzzled" cx={212} cy={132} scale={0.9} />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        {[66, 94, 122].map((yPos, i) => (
          <g key={yPos}>
            <rect x="190" y={yPos} width="106" height="22" rx="6" fill="#4EA775" />
            <text x="243" y={yPos + 14} textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">
              CLOUD SERVER #{i + 1} ✓
            </text>
          </g>
        ))}
        <SpeechBubble text={bubble} x={162} width={126} pointerX={174} />
        <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="190" y="74" width="108" height="26" rx="6" fill="#4EA775" />
        <text x="244" y="91" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">ACTIVE • LOW COST</text>
        <rect x="190" y="108" width="108" height="24" rx="6" fill="#0E1A33" stroke="#475569" strokeWidth="1.5" />
        <text x="244" y="124" textAnchor="middle" fill="#94a3b8" fontSize="8.5">IDLE SERVERS SLEEP</text>
        <SpeechBubble text={bubble} x={162} width={120} pointerX={174} />
        <ProcessCharacter mood="happy" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="188" y="68" width="110" height="74" rx="14" fill="#2F6BCB" stroke="#4EA775" strokeWidth="2.5" />
      <text x="243" y="100" textAnchor="middle" fill="#8CE0AE" fontSize="12" fontWeight="bold">LOCKED SAFE</text>
      <text x="243" y="122" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Daily Backup ✓</text>
      <SpeechBubble text={bubble} x={162} width={124} pointerX={174} />
      <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
    </svg>
  );
}

function ErpNextScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="20" y="90" width="76" height="54" rx="10" fill="#0E1A33" stroke="#fbbf24" strokeWidth="2" />
        <text x="58" y="114" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">SHEETS</text>
        <text x="58" y="130" textAnchor="middle" fill="#fbbf24" fontSize="8">Stock?</text>
        <rect x="224" y="90" width="76" height="54" rx="10" fill="#0E1A33" stroke="#f87171" strokeWidth="2" />
        <text x="262" y="114" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">BILLS</text>
        <text x="262" y="130" textAnchor="middle" fill="#f87171" fontSize="8">Mismatched!</text>
        <SpeechBubble text={bubble} x={172} width={120} pointerX={186} />
        <ProcessCharacter mood="puzzled" />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="184" y="66" width="114" height="82" rx="14" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="2" />
        <text x="241" y="92" textAnchor="middle" fill="#8CE0AE" fontSize="10" fontWeight="bold">ERPNEXT HUB</text>
        <rect x="198" y="102" width="86" height="14" rx="4" fill="#4EA775" />
        <text x="241" y="112" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">SALES &amp; STOCK</text>
        <rect x="198" y="122" width="86" height="14" rx="4" fill="#2F6BCB" />
        <text x="241" y="132" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="bold">GST &amp; ACCOUNTS</text>
        <SpeechBubble text={bubble} x={162} width={118} pointerX={174} />
        <ProcessCharacter mood="happy" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="188" y="72" width="108" height="28" rx="8" fill="#2F6BCB" />
        <text x="242" y="90" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">ERPNEXT ⇄ TALLY</text>
        <rect x="188" y="110" width="108" height="28" rx="8" fill="#4EA775" />
        <text x="242" y="128" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">WEB &amp; CRM SYNC ✓</text>
        <SpeechBubble text={bubble} x={162} width={118} pointerX={174} />
        <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="186" y="68" width="112" height="74" rx="14" fill="#004f2c" stroke="#4EA775" strokeWidth="2.5" />
      <text x="242" y="98" textAnchor="middle" fill="#8CE0AE" fontSize="12" fontWeight="bold">₹0 SEAT RENT</text>
      <text x="242" y="120" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Unlimited Staff ✓</text>
      <SpeechBubble text={bubble} x={162} width={118} pointerX={174} />
      <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
    </svg>
  );
}

function WebDesignScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="190" y="66" width="106" height="76" rx="10" fill="#0E1A33" stroke="#f87171" strokeWidth="2" strokeDasharray="4 4" />
        <rect x="204" y="82" width="78" height="8" rx="4" fill="#334155" />
        <rect x="204" y="98" width="52" height="8" rx="4" fill="#334155" />
        <text x="243" y="128" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="bold">SLOW / DATED</text>
        <SpeechBubble text={bubble} x={170} width={112} pointerX={184} />
        <ProcessCharacter mood="puzzled" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="186" y="62" width="112" height="82" rx="12" fill="#0E1A33" stroke="#7DB0FF" strokeWidth="2" />
        <rect x="200" y="76" width="50" height="8" rx="4" fill="#7DB0FF" />
        <rect x="200" y="92" width="84" height="20" rx="5" fill="#1e293b" stroke="#4AA3BA" strokeWidth="1.2" />
        <rect x="200" y="120" width="44" height="14" rx="5" fill="#2F6BCB" />
        <SpeechBubble text={bubble} x={168} width={114} pointerX={182} />
        <ProcessCharacter mood="happy" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="186" y="66" width="112" height="74" rx="12" fill="#0E1A33" stroke="#4EA775" strokeWidth="2.2" />
        <text x="242" y="96" textAnchor="middle" fill="#8CE0AE" fontSize="11" fontWeight="bold">NEXT.JS + SEO</text>
        <text x="242" y="116" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Mobile-First ✓</text>
        <SpeechBubble text={bubble} x={168} width={114} pointerX={182} />
        <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="186" y="68" width="112" height="74" rx="14" fill="#004f2c" stroke="#4EA775" strokeWidth="2.5" />
      <text x="242" y="98" textAnchor="middle" fill="#8CE0AE" fontSize="12" fontWeight="bold">LIVE &amp; OWNED</text>
      <text x="242" y="120" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Forms &amp; Chat ✓</text>
      <SpeechBubble text={bubble} x={160} width={124} pointerX={176} />
      <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
    </svg>
  );
}

function DigitalMarketingScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="188" y="68" width="108" height="74" rx="12" fill="#0E1A33" stroke="#f87171" strokeWidth="2" strokeDasharray="4 4" />
        <text x="242" y="100" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="bold">AD BUDGET</text>
        <text x="242" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9">No Tracking ✗</text>
        <SpeechBubble text={bubble} x={166} width={116} pointerX={182} />
        <ProcessCharacter mood="puzzled" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <circle cx="242" cy="105" r="36" stroke="#7DB0FF" strokeWidth="2" fill="#0E1A33" />
        <circle cx="242" cy="105" r="21" stroke="#4AA3BA" strokeWidth="2" fill="none" />
        <circle cx="242" cy="105" r="7" fill="#8CE0AE" />
        <SpeechBubble text={bubble} x={162} width={120} pointerX={176} />
        <ProcessCharacter mood="happy" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="186" y="66" width="112" height="74" rx="12" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="2.2" />
        <rect x="200" y="80" width="84" height="22" rx="6" fill="#2F6BCB" />
        <text x="242" y="95" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">AD → LANDING PAGE</text>
        <rect x="200" y="110" width="84" height="18" rx="6" fill="#4EA775" />
        <text x="242" y="122" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">ENQUIRE NOW ✓</text>
        <SpeechBubble text={bubble} x={166} width={114} pointerX={180} />
        <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="186" y="68" width="112" height="74" rx="14" fill="#004f2c" stroke="#4EA775" strokeWidth="2.5" />
      <path d="M206 122 L226 108 L246 114 L274 86" stroke="#8CE0AE" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="274" cy="86" r="4.5" fill="#8CE0AE" />
      <text x="242" y="133" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="bold">TRACKED LEADS ✓</text>
      <SpeechBubble text={bubble} x={168} width={112} pointerX={182} />
      <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
    </svg>
  );
}

function SeoScene({ stepIdx, bubble }) {
  if (stepIdx === 0) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="188" y="68" width="108" height="74" rx="12" fill="#0E1A33" stroke="#f87171" strokeWidth="2" strokeDasharray="4 4" />
        <text x="242" y="100" textAnchor="middle" fill="#fca5a5" fontSize="10.5" fontWeight="bold">PAGE 3+</text>
        <text x="242" y="120" textAnchor="middle" fill="#94a3b8" fontSize="9">Crawl Gaps ✗</text>
        <SpeechBubble text={bubble} x={168} width={112} pointerX={182} />
        <ProcessCharacter mood="puzzled" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 1) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <circle cx="236" cy="100" r="28" stroke="#7DB0FF" strokeWidth="3" fill="#0E1A33" />
        <path d="M256 120 L276 140" stroke="#7DB0FF" strokeWidth="5" strokeLinecap="round" />
        <text x="236" y="104" textAnchor="middle" fill="#8CE0AE" fontSize="10" fontWeight="bold">AUDIT</text>
        <SpeechBubble text={bubble} x={162} width={120} pointerX={176} />
        <ProcessCharacter mood="happy" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  if (stepIdx === 2) {
    return (
      <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
        <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
        <rect x="186" y="66" width="112" height="74" rx="12" fill="#0E1A33" stroke="#2F6BCB" strokeWidth="2.2" />
        <text x="242" y="96" textAnchor="middle" fill="#7DB0FF" fontSize="10.5" fontWeight="bold">JSON-LD SCHEMA</text>
        <text x="242" y="118" textAnchor="middle" fill="#8CE0AE" fontSize="9.5" fontWeight="bold">Clean H1–H3 ✓</text>
        <SpeechBubble text={bubble} x={162} width={122} pointerX={176} />
        <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 210" className="w-full max-w-[300px] h-auto" fill="none">
      <ellipse cx="160" cy="186" rx="100" ry="10" fill="rgba(0,0,0,0.3)" />
      <rect x="186" y="68" width="112" height="74" rx="14" fill="#004f2c" stroke="#4EA775" strokeWidth="2.5" />
      <text x="242" y="98" textAnchor="middle" fill="#8CE0AE" fontSize="11" fontWeight="bold">SEARCH READY</text>
      <text x="242" y="120" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">Local + Organic ✓</text>
      <SpeechBubble text={bubble} x={162} width={122} pointerX={176} />
      <ProcessCharacter mood="cheer" cx={98} cy={132} scale={0.92} />
    </svg>
  );
}

const SCENE_MAP = {
  'api-integration-automation': ApiAutomationScene,
  'custom-software-development': CustomSoftwareScene,
  'web-applications': WebAppsScene,
  'mobile-app-development': MobileAppScene,
  'product-engineering': ProductEngineeringScene,
  'cloud-solutions': CloudSolutionsScene,
  'erpnext-implementation': ErpNextScene,
  'web-design-development': WebDesignScene,
  'digital-marketing': DigitalMarketingScene,
  seo: SeoScene,
};

export default function ServiceExplainerScenes({ serviceSlug, stepIdx, bubble }) {
  const Scene = SCENE_MAP[serviceSlug] || ApiAutomationScene;
  return <Scene stepIdx={stepIdx} bubble={bubble} />;
}
