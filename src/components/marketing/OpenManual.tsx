export function OpenManual() {
  return (
    <svg
      className="open-manual"
      viewBox="0 0 560 356"
      fill="white"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <defs>
        <pattern id="book-dots" patternUnits="userSpaceOnUse" width="6" height="6">
          <circle cx="2" cy="2" r="1.2" fill="currentColor" stroke="none" />
        </pattern>
      </defs>
      <ellipse cx="289" cy="299" rx="225" ry="29" fill="url(#book-dots)" stroke="none" />
      <g transform="rotate(-6 280 180)">
        <path d="M57 80H505L525 270 315 305Q285 326 253 305L39 270Z" fill="currentColor" />
        <path d="M64 70 281 111 500 70 516 258 290 298 51 258Z" />
        <path d="M57 250 281 291 511 250M57 243 281 284 510 243" strokeWidth="2" />
        <path d="M75 53Q194 32 281 98Q363 35 485 51L507 233Q363 225 281 282Q203 227 57 233Z" />
        <path d="M281 98V281Q254 249 218 236V67Q253 76 281 98Z" fill="url(#book-dots)" stroke="none" />
        <path d="M281 98V281M72 226Q189 220 259 260M303 258Q377 219 495 225" fill="none" strokeWidth="2" />
        <path
          d="M103 91Q174 84 235 119M100 111Q166 104 231 140M97 131Q167 124 229 160M94 151Q167 145 200 168"
          fill="none"
          strokeWidth="4"
        />
        <path d="M147 229V291L167 278 186 299V235Z" fill="var(--color-c-yellow)" />
        <path d="M147 230V243L186 249V235Z" fill="currentColor" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${3 * i} ${40 * i}) rotate(-13 382 132)`}>
            <rect x="325" y="95" width="23" height="23" rx="4" fill="var(--color-c-yellow)" />
            <path d="m331 105 6 6 13-16M363 106Q413 100 454 111" fill="none" strokeWidth="4" />
          </g>
        ))}
        <path
          d="M26 153 7 138M23 185 3 188M511 99 530 81M519 122 550 116M282 54V15M257 56 244 34M307 55 321 30"
          fill="none"
          strokeWidth="4"
        />
      </g>
    </svg>
  );
}
