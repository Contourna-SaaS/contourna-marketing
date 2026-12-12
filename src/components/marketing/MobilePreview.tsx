"use client";

import { BookOpen, Check, ClipboardList } from "lucide-react";
import { useState } from "react";
import { Roaster } from "./Roaster";
import { DEMO_READINGS } from "./spc";

const reading = DEMO_READINGS[DEMO_READINGS.length - 1].value;

export function MobilePreview({
  duration,
  showReading,
}: {
  duration: boolean;
  showReading: (temperature: number) => void;
}) {
  const [temperature, setTemperature] = useState(reading);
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
              <h3 className="mt-6 text-2xl font-bold tracking-tight">{saved ? "Record created" : "Roast log"}</h3>
              <Roaster />
              <dl className="mb-5 divide-y">
                <div className="flex justify-between gap-2 py-3">
                  <dt>Lot number</dt>
                  <dd className="font-bold">NR-025</dd>
                </div>
                <div className="flex items-center justify-between gap-1 py-1">
                  <dt>{saved ? "Drop temperature" : <label htmlFor="sample-temp">Drop temperature</label>}</dt>
                  <dd className="font-bold">
                    {saved ? (
                      temperature + "°C"
                    ) : (
                      <select
                        className="min-h-11 rounded border border-c-brown/30 bg-c-yellow-light px-1"
                        id="sample-temp"
                        value={temperature}
                        onChange={(event) => setTemperature(Number(event.target.value))}
                      >
                        {[208.7, 212.4, reading].map((value) => (
                          <option value={value} key={value}>
                            {value}°C
                          </option>
                        ))}
                      </select>
                    )}
                  </dd>
                </div>
                {duration && (
                  <div className="flex justify-between gap-2 py-3">
                    <dt>Roast time</dt>
                    <dd className="font-bold">12 min</dd>
                  </div>
                )}
              </dl>
              <button
                className="action-dark mt-auto w-full"
                onClick={() => {
                  if (!saved) showReading(temperature);
                  setSaved(!saved);
                }}
                type="button"
              >
                {saved ? (
                  "Edit record"
                ) : (
                  <>
                    Submit record <Check size={19} aria-hidden />
                  </>
                )}
              </button>
              {saved && (
                <a
                  href="#quality"
                  onClick={() => showReading(temperature)}
                  className="nav-link mt-1 justify-center underline underline-offset-4"
                >
                  View on chart
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </figure>
  );
}
