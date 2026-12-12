"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { DEMO_LIMITS, DEMO_READINGS, detectViolations, driftReading, type Reading } from "./spc";

const { mean, lcl, ucl } = DEMO_LIMITS;
const history = DEMO_READINGS.slice(0, -1);
const initial = DEMO_READINGS[history.length];
const low = 206;
const high = 223;
const y = (value: number) => 238 - ((value - low) / (high - low)) * 224;
const x = (index: number) => 8 + index * 23;

function Plot({ readings }: { readings: Reading[] }) {
  const last = readings.length - 1;
  const points = readings.map(({ value }, i) => `${x(i)},${y(value)}`).join(" ");
  return (
    <svg viewBox="0 0 576 250" className="w-full overflow-visible" fill="none" aria-hidden="true">
      <rect x="0" width="576" y={y(ucl)} height={y(lcl) - y(ucl)} fill="var(--color-c-yellow)" fillOpacity=".13" />
      {[ucl, mean, lcl].map((value) => (
        <path
          key={value}
          stroke="var(--color-c-yellow)"
          strokeOpacity=".7"
          strokeDasharray={value === mean ? "5 6" : undefined}
          d={`M0 ${y(value)}h576`}
        />
      ))}
      <polyline points={points} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      {readings.map(({ id, value }, i) => (
        <circle
          key={id}
          cx={x(i)}
          cy={y(value)}
          r={i === last ? 8 : 4.5}
          stroke="currentColor"
          strokeWidth="2"
          fill={i === last ? "var(--color-c-yellow)" : "var(--color-c-brown)"}
        />
      ))}
      <circle cx={x(last)} cy={y(readings[last].value)} r="16" stroke="var(--color-c-yellow)" strokeWidth="2" />
    </svg>
  );
}

export function SpcChartDemo({ initialTemperature }: { initialTemperature: number }) {
  const [temperature, setTemperature] = useState(initialTemperature);
  const [drift, setDrift] = useState<Reading[]>([]);
  const readings = [...history, { ...initial, value: temperature }, ...drift].slice(-DEMO_READINGS.length);
  const current = readings[readings.length - 1];
  const simulated = drift.length > 0;
  const trend = detectViolations(readings, DEMO_LIMITS).find((v) => v.rule === 2 && v.ids.includes(current.id));
  const outside = current.value > ucl || current.value < lcl;

  function simulateDrift() {
    setDrift(Array.from({ length: 9 }, (_, i) => ({ id: initial.id + i + 1, value: driftReading(i + 1, 9) })));
  }

  function reset() {
    setTemperature(initialTemperature);
    setDrift([]);
  }

  return (
    <div className="experiment" data-ui>
      <div className="dial">
        <label htmlFor="temperature">Roast log</label>
        <output htmlFor="temperature">
          {current.value.toFixed(1)}
          <span>°C</span>
        </output>
        <input
          type="range"
          id="temperature"
          min={low}
          max={high}
          step={0.1}
          value={current.value}
          aria-label="Drop temperature"
          aria-valuetext={current.value.toFixed(1) + " degrees Celsius"}
          onChange={(event) => {
            setTemperature(event.currentTarget.valueAsNumber);
            setDrift([]);
          }}
        />
        <p>Control charts flag unusual measurements. Move the slider to change the last roast.</p>
      </div>
      <figure>
        <figcaption className="flex flex-wrap justify-between items-baseline gap-2">
          <span className="font-semibold">Drop temperature</span>
          <span className="text-base text-c-yellow">
            Usual range {lcl}–{ucl}°C
          </span>
        </figcaption>
        <div className="mt-6" key={simulated ? "drift" : "reading"}>
          <Plot readings={readings} />
        </div>
        <div className="flex flex-wrap justify-between items-center gap-4 border-t border-white/30 pt-5">
          <p className="text-base" aria-live="polite">
            {trend
              ? trend.title
              : outside
                ? `${Math.abs(current.value - (current.value > ucl ? ucl : lcl)).toFixed(1)}°C ${current.value > ucl ? "above" : "below"} the usual range`
                : "Within the usual range"}
          </p>
          <button
            className="min-h-11 flex items-center gap-2 text-base font-semibold underline underline-offset-4 hover:text-c-yellow"
            type="button"
            onClick={simulated ? reset : simulateDrift}
          >
            {simulated && <RotateCcw size={17} aria-hidden="true" />}
            {simulated ? "Reset chart" : "Simulate drift"}
          </button>
        </div>
      </figure>
    </div>
  );
}
