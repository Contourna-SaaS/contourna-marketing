"use client";

import { useState } from "react";
import { SpcChartDemo } from "./SpcChartDemo";

const reports = [
  {
    label: "Forecasting",
    title: "Coffee packed",
    value: "480 kg",
    caption: "Next week’s forecast",
    detail: "Use weekly totals from packing records to estimate how many bags to order for the next run.",
    bars: [
      ["3 weeks ago", 450],
      ["2 weeks ago", 480],
      ["Last week", 510],
      ["Forecast", 480],
    ],
    unit: "kg",
  },
  {
    label: "Routines",
    title: "Scheduled checks this week",
    value: "2 missed",
    caption: "Roaster cleaning",
    detail: "See which checks are overdue and who completed the rest. Here, the team missed two cleaning checks.",
    bars: [
      ["Roast logs", 7],
      ["Cleaning", 5],
      ["Scale checks", 7],
      ["Closing checks", 7],
    ],
    unit: "of 7",
  },
  {
    label: "Responses",
    title: "Why did a bag need repacking?",
    value: "12 bags",
    caption: "Loose seals this week",
    detail:
      "Count answers across forms to find recurring problems. Loose seals account for more rework than all the other issues combined.",
    bars: [
      ["Loose seal", 12],
      ["Underweight", 5],
      ["Wrong label", 3],
      ["Torn bag", 1],
    ],
    unit: "",
  },
  {
    label: "Observations",
    title: "Reports by location",
    value: "8 reports",
    caption: "Packing area this month",
    detail:
      "Compare what staff and customers report by location. Start with the packing area and read the original observations.",
    bars: [
      ["Packing", 8],
      ["Warehouse", 4],
      ["Roastery", 3],
      ["Café", 2],
    ],
    unit: "",
  },
] as const;

function SampleReport({ report }: { report: (typeof reports)[number] }) {
  const largest = Math.max(...report.bars.map(([, amount]) => amount));
  return (
    <figure className="experiment" data-ui aria-live="polite">
      <figcaption>
        <span className="text-base">{report.caption}</span>
        <strong className="my-3 block text-[clamp(2.6rem,5vw,5rem)] leading-none tracking-tight text-c-yellow">
          {report.value}
        </strong>
        <p className="mt-5 text-base">{report.detail}</p>
      </figcaption>
      <div>
        <h3 className="mb-7 font-semibold">{report.title}</h3>
        <dl className="grid gap-5 text-base">
          {report.bars.map(([name, amount]) => (
            <div
              key={name}
              className="grid grid-cols-[7rem_1fr_auto] items-center gap-3 sm:grid-cols-[8rem_1fr_5rem]"
            >
              <dt>{name}</dt>
              <dd className="col-span-2 grid grid-cols-subgrid items-center text-right tabular-nums">
                <span
                  aria-hidden
                  className={
                    name === "Forecast" ? "h-5 border-2 border-dashed border-c-yellow" : "h-5 bg-c-yellow"
                  }
                  style={{ width: (amount / largest) * 100 + "%" }}
                />
                {amount} {report.unit}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </figure>
  );
}

export function AnalyticsPreview({ temperature }: { temperature: number }) {
  const [selected, setSelected] = useState("SPC charts");
  const report = reports.find((r) => r.label === selected);
  return (
    <div className="mt-10" id="quality">
      <div role="group" aria-label="Analytics reports" className="report-options">
        {["SPC charts", ...reports.map((r) => r.label)].map((label) => (
          <button key={label} type="button" aria-pressed={selected === label} onClick={() => setSelected(label)}>
            {label}
          </button>
        ))}
      </div>
      <div id="records">
        {report ? <SampleReport report={report} /> : <SpcChartDemo initialTemperature={temperature} />}
      </div>
    </div>
  );
}
