"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { FormBuilder } from "./FormBuilder";
import { MobileAppGallery, StoreBadges } from "./MobileAppShowcase";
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
            <h2>Log results on your phone.</h2>
            <p>
              With Contourna for iOS, iPadOS and Android, your team can check the latest procedure, ask
              Cleo, and fill out forms right on the floor.
            </p>
            <p>
              Try submitting the sample roast log. You’ll see the temperature appear on the chart below.
            </p>
            <StoreBadges className="mt-6" />
            <a href="#analytics" className="nav-link gap-2 underline underline-offset-4">
              View the chart <ArrowDown size={17} aria-hidden />
            </a>
          </div>
          <MobilePreview
            key={String(duration)}
            duration={duration}
            showReading={(temperature) => setRecord({ temperature, version: record.version + 1 })}
          />
        </div>
        <MobileAppGallery />
      </section>
      <section id="analytics" className="instrument">
        <div className="wrap band">
          <div className="product-scene">
            <h2>
              How did <em>the week go?</em>
            </h2>
            <p className="scene-lead">
              Check the cleaning schedule for missed jobs or see why bags needed repacking. You can also use
              packing records to forecast next week’s output.
            </p>
          </div>
          <AnalyticsPreview key={record.version} temperature={record.temperature} />
        </div>
      </section>
    </>
  );
}
