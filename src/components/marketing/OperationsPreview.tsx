"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { FormBuilder } from "./FormBuilder";
import { MobilePreview } from "./MobilePreview";
import { AnalyticsPreview } from "./AnalyticsPreview";
import { DEMO_READINGS } from "./spc";

export function OperationsPreview() {
  const [duration, setDuration] = useState(false);
  const [record, setRecord] = useState({ temperature: DEMO_READINGS[DEMO_READINGS.length - 1].value, version: 0 });
  return (
    <>
      <FormBuilder duration={duration} onChange={setDuration} />
      <section id="operations" className="bg-c-yellow">
        <div className="wrap band product-scene reverse" id="mobile">
          <div className="scene-copy">
            <h2>
              On the floor. <em>On your phone.</em>
            </h2>
            <p>
              Fill out forms and create records at the machine with Contourna for iOS and Android. Open the latest
              manual, read a procedure or suggest a change without leaving the floor.
            </p>
            <p>
              Open the manual to check the procedure, then submit the roast log to see the reading on the control
              chart.
            </p>
            <a href="#analytics" className="nav-link gap-2 underline underline-offset-4">
              See what the records reveal <ArrowDown size={17} aria-hidden />
            </a>
          </div>
          <MobilePreview
            key={String(duration)}
            duration={duration}
            showReading={(temperature) => setRecord({ temperature, version: record.version + 1 })}
          />
        </div>
      </section>
      <section id="analytics" className="instrument">
        <div className="wrap band">
          <div className="product-scene">
            <h2>
              Operations <em>analytics.</em>
            </h2>
            <p className="scene-lead">
              Find missed checks, spot changes in quality and forecast next week’s output. Contourna builds these
              reports from the records your team creates on shift.
            </p>
          </div>
          <AnalyticsPreview key={record.version} temperature={record.temperature} />
        </div>
      </section>
    </>
  );
}
