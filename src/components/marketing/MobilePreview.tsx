"use client";

import { BookOpen, Check, ClipboardList } from "lucide-react";
import { useState } from "react";
import { Roaster } from "./Roaster";

const temperature = 212.4;

export function MobilePreview({
  duration,
  showReading,
}: {
  duration: boolean;
  showReading: (temperature: number) => void;
}) {
  const [manual, setManual] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <figure className="handset" data-ui aria-label="Mobile app preview">
      <div className="phone">
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>Northline</span>
          <span className="font-medium text-c-grey">07:30</span>
        </div>
        <div role="group" aria-label="Mobile preview" className="mt-5 flex border-b">
          {["Form", "Manual"].map((label, i) => {
            const Icon = i ? BookOpen : ClipboardList;
            return (
              <button
                key={label}
                type="button"
                className="flex min-h-11 flex-1 items-center justify-center gap-2 border-b-[3px] border-transparent font-semibold hover:bg-c-yellow-light aria-pressed:border-c-brown"
                aria-pressed={manual === Boolean(i)}
                onClick={() => setManual(Boolean(i))}
              >
                <Icon size={18} aria-hidden />
                {label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-1 flex-col" aria-live="polite">
          {manual ? (
            <>
              <h3 className="mt-6 text-2xl font-bold tracking-tight">Production roasting</h3>
              <Roaster />
              <p>Check the lot number on the bag. Record it with the drop temperature for each batch.</p>
              <div className="mt-4 border-l-4 border-c-yellow pl-3 text-sm">
                <strong>Team suggestion</strong>
                <p>Can we add a photo showing where to find the lot number?</p>
              </div>
            </>
          ) : (
            <>
              <h3 className="mt-6 text-2xl font-bold tracking-tight">Roast log</h3>
              <Roaster />
              <dl className="mb-5 divide-y">
                <div className="flex justify-between gap-2 py-3">
                  <dt>Lot number</dt>
                  <dd className="font-bold">NR-025</dd>
                </div>
                <div className="flex justify-between gap-2 py-3">
                  <dt>Drop temperature</dt>
                  <dd className="font-bold">{temperature}°C</dd>
                </div>
                {duration && (
                  <div className="flex justify-between gap-2 py-3">
                    <dt>Roast time</dt>
                    <dd className="font-bold">12 min</dd>
                  </div>
                )}
              </dl>
              {saved ? (
                <p className="mt-auto flex min-h-14 items-center justify-center gap-2 font-semibold">
                  <Check size={19} aria-hidden /> Record submitted
                </p>
              ) : (
                <button
                  className="action-dark mt-auto w-full"
                  onClick={() => {
                    showReading(temperature);
                    setSaved(true);
                  }}
                  type="button"
                >
                  Submit record <Check size={19} aria-hidden />
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </figure>
  );
}
