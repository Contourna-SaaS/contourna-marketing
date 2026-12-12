export function Roaster() {
  return (
    <svg
      viewBox="0 0 470 235"
      className="roaster"
      fill="white"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <defs>
        <pattern id="steel" patternUnits="userSpaceOnUse" width="5" height="5">
          <circle cx="2" cy="2" r=".9" fill="currentColor" stroke="none" />
        </pattern>
      </defs>
      <ellipse cx="230" cy="207" rx="179" ry="17" stroke="none" fill="url(#steel)" />
      <path d="M88 105V47Q88 29 109 29H206V51H112V105Z" fill="currentColor" />
      <path d="M95 92V49Q95 36 109 36H144" fill="none" stroke="white" strokeWidth="2" />
      <path d="M104 85H137V202H101ZM260 85H285L292 201H259Z" fill="var(--color-c-yellow)" />
      <path d="M92 195H296V208H92Z" fill="currentColor" />
      <path d="M118 61H253V178H118C66 178 66 61 118 61Z" fill="var(--color-c-yellow)" />
      <path d="M120 65C76 66 73 172 120 174H246V147H125C99 147 96 92 120 65Z" fill="url(#steel)" stroke="none" />
      <path d="M122 61C80 61 76 178 122 178H135C88 178 93 61 135 61Z" />
      <path d="M135 72H203M128 81H189" strokeWidth="4" stroke="white" />
      <path d="M205 28L230 60V76H258V60L283 28Z" fill="var(--color-c-yellow)" />
      <path d="M260 29L247 59V73H258V60L283 28Z" fill="url(#steel)" strokeWidth="1.5" />
      <rect x="201" y="20" width="86" height="10" rx="5" />
      <circle cx="246" cy="119" r="64" fill="currentColor" />
      <circle cx="250" cy="116" r="62" />
      <circle cx="250" cy="116" r="50" fill="var(--color-c-yellow)" />
      <path d="M214 110a37 37 0 0 1 72 0" fill="url(#steel)" />
      <circle cx="250" cy="98" r="16" />
      <path className="needle" d="M250 98l6-8" />
      <circle cx="250" cy="98" r="2" fill="currentColor" />
      {Array.from({ length: 12 }, (_, n) => (
        <circle
          key={n}
          cx="250"
          cy="60"
          r="1.6"
          transform={`rotate(${n * 30} 250 116)`}
          fill="currentColor"
          stroke="none"
        />
      ))}
      <path d="M217 130Q250 114 283 130L291 161H210Z" />
      <path d="M227 133H273L277 153H220Z" fill="currentColor" />
      <path d="M275 131L322 101" strokeWidth="7" />
      <path d="M310 109L336 92" strokeWidth="15" />
      <rect x="286" y="161" width="58" height="46" rx="7" fill="currentColor" />
      <path d="M242 163V185C242 206 387 206 387 185V163Z" fill="var(--color-c-yellow)" />
      <ellipse cx="314.5" cy="163" rx="72.5" ry="15" />
      <ellipse cx="314.5" cy="163" rx="61" ry="9" fill="url(#steel)" strokeWidth="1.6" />
      <path d="M314 161V145M294 160H335" strokeWidth="5" />
      <path d="M353 194H382M236 207H401M61 207H83M55 107H37M59 90L43 79M60 124L45 133" fill="none" />
    </svg>
  );
}
