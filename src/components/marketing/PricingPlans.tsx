"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState } from "react";

import {
  ANNUAL_DISCOUNT_PERCENT,
  EXTRA_SEAT_ANNUAL,
  EXTRA_SEAT_MONTHLY,
  INCLUDED_EDITOR_SEATS,
  TRIAL_DAYS,
  plans,
} from "./content";
import { primaryLinkClass } from "./primitives";
import { SignupLink } from "./SignupLink";

function PlanArtwork({ control }: { control: boolean }) {
  return (
    <svg
      viewBox="0 0 110 92"
      className="w-16 shrink-0 xl:w-20"
      fill="white"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g transform={control ? "translate(0 16)" : "translate(0 2)"}>
        <path d="M6 42v10q0 4 4 6l36 19 55-29V36" fill="currentColor" />
        <path d="M12 38v15l34 19 53-28v-8Z" />
        <path d="M46 72v-9" />
        <path d="M10 34 63 6l41 22v8L47 66 8 45q-7-5 2-11Z" fill="var(--color-c-yellow)" />
        <path d="M10 34 47 54l57-26M47 54v12M18 30l35 19" />
        {!control && <path d="m42 32 21-11m-14 15 12-6" />}
      </g>
      {control && (
        <g>
          <path d="M6 29v6l41 22 57-30v-6Z" fill="currentColor" />
          <path d="M6 29 63 1l41 20-57 30Z" />
          <path d="m27 29 16 1 15-14 11 3 10-8" fill="none" strokeWidth="3.2" />
          <circle cx="82" cy="50" r="17" fill="var(--color-c-yellow)" />
          <path d="m74 50 5 5 10-11" strokeWidth="4" fill="none" />
        </g>
      )}
    </svg>
  );
}

export function PricingPlans() {
  const [annual, setAnnual] = useState(false);

  const seatPrice = annual ? EXTRA_SEAT_ANNUAL : EXTRA_SEAT_MONTHLY;

  return (
    <section id="pricing" className="band" aria-labelledby="pricing-heading">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="pricing-heading">Pricing</h2>
            <p className="mt-4 text-c-grey sm:text-lg">
              Both plans include Cleo, {INCLUDED_EDITOR_SEATS} Manager or Admin seats (in any mix) and unlimited Members.
            </p>
          </div>
          <div
            role="group"
            aria-label="Billing period"
            className="inline-flex items-center rounded-xl border border-c-brown/25 bg-white p-1"
          >
            {["Monthly", "Annual"].map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={annual === (i === 1)}
                onClick={() => setAnnual(i === 1)}
                className="min-h-11 rounded-lg px-3 text-[15px] font-semibold hover:bg-c-yellow-light aria-pressed:bg-c-brown aria-pressed:text-white sm:px-5"
              >
                {label}
                {i === 1 && (
                  <span aria-hidden="true" className="ml-2 text-sm font-normal">
                    −{ANNUAL_DISCOUNT_PERCENT}%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-8 divide-y border-y border-c-brown/30 lg:mt-12">
          {plans.map((plan) => {
            const control = plan.name === "Control";
            const savings = plan.monthly * 12 - plan.annualTotal;
            return (
              <article key={plan.name} aria-label={plan.name} className="plan">
                <div>
                  <div className="flex items-center gap-4">
                    <PlanArtwork control={control} />
                    <h3 className="text-[clamp(2rem,2.8vw,3rem)] font-bold tracking-tight">{plan.name}</h3>
                  </div>
                  <p className="mt-3 max-w-[33ch] leading-relaxed text-c-grey lg:text-lg">{plan.description}</p>
                </div>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check
                        size={18}
                        strokeWidth={2.6}
                        className="mt-0.5 shrink-0 rounded bg-c-yellow p-0.5"
                        aria-hidden
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="plan-price">
                  <div aria-live="polite" aria-atomic="true">
                    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-[clamp(2.6rem,3.6vw,4rem)] font-semibold leading-none tracking-tight">
                        ${annual ? (plan.annualTotal / 12).toFixed(2) : plan.monthly}
                      </span>
                      <span className="text-c-grey">CAD / month</span>
                    </p>
                    <p className="mt-2 text-sm text-c-grey">
                      {annual
                        ? `$${plan.annualTotal.toLocaleString("en-CA")} CAD billed annually`
                        : `Save $${savings} CAD a year with annual billing`}
                    </p>
                  </div>
                  <SignupLink from={plan.signupFrom} className={control ? primaryLinkClass : "action-dark w-full"}>
                    Start {TRIAL_DAYS}-day free trial <ArrowRight size={18} aria-hidden />
                  </SignupLink>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 leading-relaxed text-c-grey" aria-live="polite">
          Each additional Manager or Admin seat costs ${seatPrice} CAD per {annual ? "year" : "month"}. Prices exclude tax.
        </p>
      </div>
    </section>
  );
}
