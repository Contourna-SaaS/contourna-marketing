const measurements = [
  [36, 214],
  [81, 190],
  [126, 226],
  [171, 205],
  [216, 238],
  [261, 202],
  [306, 215],
  [351, 192],
  [396, 114],
];

function Manual() {
  return (
    <g transform="matrix(.88 -.425 .79 .49 29 478)">
      <rect width="444" height="338" x="0" y="0" rx="19" fill="currentColor" />
      <rect width="434" height="330" x="0" y="0" rx="16" transform="translate(19 -23)" fill="white" />
      {[0, 7, 14, 21, 28, 35].map((i) => (
        <rect
          key={i}
          x={i * 0.85}
          y={-i}
          width="439"
          height="330"
          rx="15"
          fill="var(--color-c-off-white)"
          strokeWidth="1.6"
        />
      ))}
      <g transform="translate(31 -41)">
        <rect width="444" height="338" rx="18" fill="var(--color-c-yellow)" />
        <path d="M35 0v338" strokeWidth="2" />
        <path d="M45 0v338" strokeWidth="1" />
        <path d="M60 238H424M60 315H424" strokeWidth="1.8" />
        <text x="66" y="287" fontSize="32" letterSpacing="-1.4" fontWeight="780">
          Operations manual
        </text>
        <g transform="translate(365 257)">
          <path
            d="M34 17A17 17 0 1 0 17 34h8.5v-8.5H17a8.5 8.5 0 1 1 8.5-8.5Z"
            fill="currentColor"
            stroke="none"
          />
          <rect x="34" y="25.5" width="8.5" height="8.5" stroke="none" fill="currentColor" />
        </g>
      </g>
    </g>
  );
}

function Checklist() {
  return (
    <g transform="matrix(.88 -.425 .79 .49 48 333)">
      <rect x="-6" y="7" width="432" height="318" rx="15" fill="currentColor" />
      <rect width="432" height="318" rx="15" fill="white" />
      <path d="M0 151H432M0 225H432" strokeWidth="1.7" />
      {["Drop temperature", "Roast time"].map((label, i) => (
        <g key={label} transform={`translate(33 ${177 + 77 * i})`}>
          <rect width="35" height="35" fill="var(--color-c-yellow)" rx="6" />
          <path d="m8 16 8 9 19-26" strokeWidth="5" />
          <text x="57" y="26" fontSize="27" fontWeight="650" letterSpacing="-.8">
            {label}
          </text>
          <path d="M334 10l9 9-9 9" />
        </g>
      ))}
    </g>
  );
}

function Chart() {
  return (
    <g transform="matrix(.88 -.425 .79 .49 48 209)">
      <rect x="-8" y="9" width="432" height="318" rx="18" fill="currentColor" />
      <rect width="432" height="318" rx="18" fill="white" />
      <path d="M0 77H432" />
      <g transform="translate(33 22)">
        <path d="M0 31V0M0 31h36M7 19l8-9 6 5L33 1" strokeWidth="4" />
      </g>
      <text x="87" y="51" fontWeight="750" fontSize="29" letterSpacing="-1.1">
        Drop temperature
      </text>
      <circle cx="388" cy="39" r="12" fill="var(--color-c-yellow)" />
      <path d="M36 120H396M36 164H396M36 210H396M36 256H396" strokeWidth="1.2" strokeDasharray="4 6" />
      <path d="M36 283H396M36 109V283" strokeWidth="1.6" />
      <rect x="36" y="166" width="360" height="85" fill="url(#plotDots)" stroke="none" />
      <g className="plot-trace">
        <polyline points={measurements.join(" ")} pathLength="1" strokeWidth="5.5" />
        {measurements.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="7" fill="white" strokeWidth="4" />
        ))}
      </g>
      <circle cx="396" cy="114" r="14" fill="var(--color-c-yellow)" strokeWidth="4" />
      <circle cx="396" cy="114" r="23" strokeWidth="1.6" />
    </g>
  );
}

export function ManualArtwork() {
  return (
    <svg
      className="manual-art"
      viewBox="0 -24 742 720"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinejoin="round"
      strokeLinecap="round"
      role="img"
      aria-label="An operations manual opens into a completed roast log and a temperature chart with one high reading"
    >
      <defs>
        <pattern id="plotDots" patternUnits="userSpaceOnUse" width="7" height="7">
          <circle cx="2" cy="2" r="1.25" fill="var(--color-c-brown)" stroke="none" />
        </pattern>
        <pattern id="castShadow" patternUnits="userSpaceOnUse" width="5.5" height="5.5">
          <circle cx="2" cy="2" r="1.35" fill="currentColor" stroke="none" />
        </pattern>
      </defs>
      <path d="m76 510 381-182 268 167L343 679z" fill="url(#castShadow)" stroke="none" />
      <g strokeWidth="1.6" strokeDasharray="5 8">
        <path d="M67 210V472M424 33V285M661 184V441M300 358V611" />
      </g>
      <g className="manual-volume">
        <Manual />
      </g>
      <g className="manual-form">
        <Checklist />
      </g>
      <g className="manual-report">
        <Chart />
      </g>
      <g className="manual-seal">
        <g transform="translate(605 381) rotate(-12)">
          <circle r="71" cy="9" cx="-4" fill="currentColor" />
          <circle r="71" fill="white" strokeWidth="3" />
          <circle r="60" fill="var(--color-c-yellow)" strokeWidth="2" />
          <path d="m-32 0 21 22L34-21" strokeWidth="15" />
        </g>
      </g>
    </svg>
  );
}
