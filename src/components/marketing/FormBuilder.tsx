import { ArrowDown, Minus, Hash, Plus, Timer, Type } from "lucide-react";

import styles from "./FormBuilder.module.css";

function ClipboardClip() {
  return (
    <svg
      className={styles.clip}
      viewBox="0 0 180 92"
      aria-hidden="true"
      fill="white"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <path d="M6 71V48Q6 39 15 39H54C70 39 61 6 90 6S110 39 126 39H165Q174 39 174 48V79H6Z" fill="currentColor" />
      <path d="M4 68V45Q4 35 16 35H52C67 35 60 2 89 2S111 35 126 35H162Q172 35 172 45V68Z" />
      <circle cx="89" cy="19" r="7" fill="currentColor" />
      <path d="M4 62H172V74H4Z" />
      <path d="M15 44H49M111 44H160" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Pencil() {
  return (
    <svg
      className={styles.pencil}
      viewBox="0 0 142 322"
      fill="white"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <defs>
        <pattern id="pencil-dots" patternUnits="userSpaceOnUse" width="5" height="5">
          <circle cx="2" cy="2" r="1" fill="currentColor" stroke="none" />
        </pattern>
      </defs>
      <g transform="rotate(18 71 161)">
        <path d="M56 26Q56 15 66 15H88Q98 15 98 26V270L77 317 56 270Z" fill="currentColor" />
        <rect x="50" y="8" width="42" height="54" rx="10" />
        <path d="M50 46H92V264L71 311 50 264Z" />
        <path d="M50 46H92V264L78 255 70 266 61 255 50 264Z" fill="var(--color-c-yellow)" />
        <path d="M80 47V255L92 264V47Z" fill="url(#pencil-dots)" />
        <path d="M61 48V255M51 33H92V48H51ZM51 40H92" fill="white" />
        <path d="M63 293H79L71 311Z" fill="currentColor" />
        <path d="M66 61V143" stroke="white" />
      </g>
    </svg>
  );
}

export function FormBuilder({ duration, onChange }: { duration: boolean; onChange: (value: boolean) => void }) {
  return (
    <section id="forms" className="overflow-clip bg-c-yellow-light">
      <div className="wrap band product-scene">
        <div className="scene-copy">
          <h2>
            Build a form <em>for the job.</em>
          </h2>
          <p>
            Choose the fields yourself or ask Cleo to suggest them. Collect a photo, a measurement or a checklist
            response. Decide which readings to track on a control chart.
          </p>
          <p>Schedule checks by location, product or equipment so the right team knows what’s due.</p>
          <a href="#mobile" className="nav-link gap-2 underline underline-offset-4">
            Open the form on mobile <ArrowDown size={17} aria-hidden />
          </a>
        </div>
        <div className={styles.board}>
          <figure aria-label="Form builder" className={styles.form} data-ui>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-c-brown pb-4">
              <span className="text-2xl font-bold tracking-tight sm:text-3xl">Roast log</span>
              <span className="font-semibold">Form builder</span>
            </figcaption>
            <ClipboardClip />
            <div className="flex items-center gap-3 border-b py-5">
              <Type aria-hidden />
              <strong>Lot number</strong>
              <span className="ml-auto text-c-grey">Text</span>
            </div>
            <div className="flex items-center gap-3 border-b py-5">
              <Hash aria-hidden />
              <strong>Drop temperature</strong>
              <span className="ml-auto text-c-grey">°C</span>
            </div>
            {duration && (
              <div className="flex items-center gap-3 border-b py-5">
                <Timer aria-hidden />
                <strong>Roast time</strong>
                <span className="ml-auto text-c-grey">Minutes</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => onChange(!duration)}
              className="mt-5 flex min-h-12 items-center gap-2 rounded-lg border border-c-brown px-4 bg-c-yellow font-semibold hover:bg-c-yellow-light"
            >
              {duration ? (
                <>
                  <Minus size={18} aria-hidden />
                  Remove roast time
                </>
              ) : (
                <>
                  <Plus size={18} aria-hidden />
                  Add roast time
                </>
              )}
            </button>
            <p role="status" className="mt-3 text-sm text-c-grey">
              {duration
                ? "Roast time now appears on the mobile form."
                : "Add a field to see it on the mobile form below."}
            </p>
          </figure>
          <Pencil />
        </div>
      </div>
    </section>
  );
}
