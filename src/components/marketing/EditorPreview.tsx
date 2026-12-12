"use client";

import { useState } from "react";

const answers = [
  { label: "After each roast", text: "after each roast." },
  { label: "End of shift", text: "at the end of the shift." },
];

export function EditorPreview() {
  const [answer, setAnswer] = useState<string>();
  return (
    <div className="sheet">
      <figure data-ui className="editor" aria-label="Example procedure draft">
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b pb-4">
          <span className="text-xl font-bold tracking-tight">Production roasting</span>
          <span className="text-sm text-c-grey">Draft</span>
        </figcaption>
        <p className="mt-5 text-c-grey">
          <strong className="text-c-brown">You</strong> “Write a roasting procedure. We track each batch by lot
          number and drop temperature.”
        </p>
        <p id="cleo-question" className="mt-4 text-c-grey">
          <strong className="text-c-brown">Cleo</strong> “When should the team fill out the roast log?”
        </p>
        <div role="group" aria-labelledby="cleo-question" className="mt-4 flex flex-wrap gap-2">
          {answers.map(({ label, text }) => (
            <button
              key={label}
              type="button"
              aria-pressed={answer === text}
              onClick={() => setAnswer(text)}
              className="min-h-11 rounded-lg border border-c-brown px-4 font-semibold hover:bg-c-yellow-light aria-pressed:bg-c-yellow"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-6 border-t pt-5">
          <h3 className="text-xl font-bold tracking-tight">Recording a batch</h3>
          <ol className="draft-line mt-3 list-decimal space-y-2 pl-5 marker:font-bold">
            <li>Match the lot number to the bag label.</li>
            <li>Note the drop temperature for each batch.</li>
            <li aria-live="polite" aria-atomic="true">
              Enter both values in the roast log <mark key={answer}>{answer ?? "[when?]"}</mark>
            </li>
          </ol>
        </div>
      </figure>
    </div>
  );
}
