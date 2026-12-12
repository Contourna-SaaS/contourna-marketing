export function BrandLogo({ monochrome = false, onClick }: { monochrome?: boolean; onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="inline-flex size-11 shrink-0 items-center"
      aria-label="Contourna home"
    >
      <svg className="w-10 sm:w-11" viewBox="0 0 45.2 36.15" aria-hidden="true">
        <path
          fill={monochrome ? "currentColor" : "var(--color-c-yellow)"}
          d="M36.15,18.08A18.08,18.08,0,1,0,18.08,36.15h9v-9h-9a9,9,0,1,1,9-9Z"
        />
        <rect fill="currentColor" x="36.17" y="27.11" width="9.03" height="9.04" />
      </svg>
    </a>
  );
}
