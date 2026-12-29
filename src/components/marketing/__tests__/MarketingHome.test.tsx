import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MarketingHome } from "../MarketingHome";

afterEach(cleanup);

describe("marketing homepage", () => {
  it("changes the example instruction without publishing it", () => {
    render(<MarketingHome />);
    const editor = within(screen.getByRole("figure", { name: "Example procedure draft" }));
    expect(screen.getByText(/Cleo, Contourna’s AI assistant/)).toBeInTheDocument();
    expect(editor.getByRole("group", { name: /Cleo.*When should/ })).toBeInTheDocument();
    const first = editor.getByRole("button", { name: "After each roast" });
    fireEvent.click(first);
    expect(editor.getByText("after each roast.")).toBeInTheDocument();
    fireEvent.click(editor.getByRole("button", { name: "End of shift" }));
    expect(editor.getByText("at the end of the shift.")).toBeInTheDocument();
    expect(first).toHaveAttribute("aria-pressed", "false");
  });

  it("keeps the mobile preview in sync with the form builder", () => {
    render(<MarketingHome />);
    const phone = () => within(screen.getByRole("figure", { name: "Mobile app preview" }));
    expect(phone().queryByText("Roast time")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add roast time" }));
    expect(phone().getByText("12 min")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove roast time" }));
    expect(phone().queryByText("Roast time")).not.toBeInTheDocument();
    for (const link of screen.getAllByRole("link", { name: /info@contourna.com|^Contact$/ })) {
      expect(link).toHaveAttribute("href", "mailto:info@contourna.com");
    }
  });

  it("uses the mobile record in the chart and keeps it when exploring analytics", () => {
    render(<MarketingHome />);
    const phone = within(screen.getByRole("figure", { name: "Mobile app preview" }));
    fireEvent.click(phone.getByRole("button", { name: "Manual" }));
    expect(phone.getByText("Team suggestion")).toBeInTheDocument();
    fireEvent.click(phone.getByRole("button", { name: "Form" }));
    expect(phone.queryByRole("combobox")).not.toBeInTheDocument();
    expect(phone.getByText("212.4°C")).toBeInTheDocument();
    fireEvent.click(phone.getByRole("button", { name: "Submit record" }));
    expect(phone.getByText("Record submitted")).toBeInTheDocument();
    expect(phone.getAllByRole("button")).toHaveLength(2);
    expect(phone.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText("Within the usual range")).toBeInTheDocument();
    fireEvent.click(phone.getByRole("button", { name: "Manual" }));
    fireEvent.click(phone.getByRole("button", { name: "Form" }));
    expect(phone.getByText("Record submitted")).toBeInTheDocument();
    for (const [label, title] of [
      ["Forecasting", "Coffee packed"],
      ["Routines", "Scheduled checks this week"],
      ["Responses", "Why did a bag need repacking?"],
      ["Observations", "Reports by location"],
    ]) {
      fireEvent.click(screen.getByRole("button", { name: label }));
      expect(screen.getByText(title)).toBeInTheDocument();
    }
    fireEvent.click(screen.getByRole("button", { name: "SPC charts" }));
    expect(screen.getByRole("slider")).toHaveValue("212.4");
  });

  it("plots an example reading against the usual range and resets simulated drift", () => {
    render(<MarketingHome />);
    const slider = screen.getByRole("slider", { name: "Drop temperature" });
    expect(screen.getByText("6.1°C above the usual range")).toBeInTheDocument();
    fireEvent.change(slider, { target: { value: "211.2" } });
    expect(screen.getByText("Within the usual range")).toBeInTheDocument();
    fireEvent.change(slider, { target: { value: "208.7" } });
    expect(screen.getByText("0.7°C below the usual range")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Simulate drift" }));
    expect(screen.getByText(/readings in a row above the mean/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset chart" }));
    expect(slider).toHaveValue("221.4");
  });

  it("explains the plan difference and keeps editor fees in the selected period", () => {
    render(<MarketingHome />);
    const pricing = within(screen.getByRole("region", { name: "Pricing" }));
    const generate = pricing.getByRole("article", { name: "Generate" });
    const control = pricing.getByRole("article", { name: "Control" });
    expect(generate).toHaveTextContent("Draft policies, procedures and training with Cleo");
    expect(generate).not.toHaveTextContent("forms");
    expect(control).toHaveTextContent("Everything in Generate");
    expect(control).toHaveTextContent("Create forms with Cleo");
    expect(generate).toHaveTextContent("Save $478 CAD");
    expect(control).toHaveTextContent("Save $958 CAD");
    expect(
      pricing.getByText(/Both plans include Cleo, 5 Manager or Admin seats \(in any mix\) and unlimited Members\./),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Managers and Admins need a paid seat\. Members are free, and on Control they don’t need a seat to fill out forms\. Each plan includes 5 Manager or Admin seats, in any mix\./,
      ),
    ).toBeInTheDocument();
    expect(pricing.getByText(/Each additional Manager or Admin seat/)).toHaveTextContent("$39 CAD per month");
    fireEvent.click(pricing.getByRole("button", { name: "Annual" }));
    expect(pricing.getByText(/Each additional Manager or Admin seat/)).toHaveTextContent("$374 CAD per year");
    expect(pricing.queryByText(/Save /)).not.toBeInTheDocument();
  });

  it("keeps both price periods and the trial source for each plan", () => {
    render(<MarketingHome />);
    fireEvent.click(screen.getByRole("button", { name: "Annual" }));
    const plans = screen.getAllByRole("article");
    expect(plans[0]).toHaveTextContent("$159.17");
    expect(plans[0]).toHaveTextContent("$1,910 CAD billed annually");
    expect(plans[1]).toHaveTextContent("$319.17");
    expect(plans[1]).toHaveTextContent("$3,830 CAD billed annually");
    fireEvent.click(screen.getByRole("button", { name: "Monthly" }));
    expect(plans[0]).toHaveTextContent("$199");
    expect(plans[1]).toHaveTextContent("$399");
    expect(within(plans[0]).getByRole("link")).toHaveAttribute(
      "href",
      expect.stringContaining("from=pricing-generate"),
    );
    expect(within(plans[1]).getByRole("link")).toHaveAttribute(
      "href",
      expect.stringContaining("from=pricing-control"),
    );
  });

  it("links both logos to the top and closes the mobile menu on home navigation", () => {
    render(<MarketingHome />);
    const logos = screen.getAllByRole("link", { name: "Contourna home" });
    expect(logos).toHaveLength(2);
    for (const logo of logos) expect(logo).toHaveAttribute("href", "#top");
    const menu = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(menu);
    expect(menu).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(logos[0]);
    expect(menu).toHaveAttribute("aria-expanded", "false");
  });

  it("shows App Store and Google Play links alongside the real app mockups", () => {
    render(<MarketingHome />);
    const appStore = screen.getByRole("link", { name: "Download on the App Store — Contourna" });
    const googlePlay = screen.getByRole("link", { name: "Get it on Google Play — Contourna" });
    expect(appStore).toHaveAttribute("href", "https://apps.apple.com/app/contourna/id6809119330");
    expect(appStore).toHaveAttribute("target", "_blank");
    expect(appStore).toHaveAttribute("rel", "noopener noreferrer");
    expect(googlePlay).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=com.contourna.mobile",
    );
    expect(googlePlay).toHaveAttribute("target", "_blank");
    expect(googlePlay).toHaveAttribute("rel", "noopener noreferrer");
    expect(screen.getByAltText(/iPhone app Home screen/i)).toBeInTheDocument();
    expect(screen.getByAltText(/iPhone app showing Cleo/i)).toBeInTheDocument();
    expect(screen.getByAltText(/iPad app showing the operations manual/i)).toBeInTheDocument();
    expect(screen.getByAltText(/iPad app showing a two-column daily cleaning checklist/i)).toBeInTheDocument();
  });

  it("retains legacy deep links and gives each on-page link a destination", () => {
    render(<MarketingHome />);
    for (const id of [
      "manuals",
      "mobile",
      "analytics",
      "documents",
      "reviews",
      "forms",
      "operations",
      "quality",
      "how-it-works",
      "pricing",
      "faq",
    ]) {
      expect(document.getElementById(id)).toBeInTheDocument();
    }
    for (const link of document.links) {
      if (link.hash) expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument();
    }
  });
});
