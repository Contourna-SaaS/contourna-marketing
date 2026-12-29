export const description =
  "Write procedures with Cleo, schedule checks for each shift and collect results on mobile. See missed checks and track unusual readings in Contourna.";

export const TRIAL_DAYS = 14;
export const INCLUDED_EDITOR_SEATS = 5;
export const EXTRA_SEAT_MONTHLY = 39;
export const EXTRA_SEAT_ANNUAL = 374;
export const ANNUAL_DISCOUNT_PERCENT = 20;

export const plans = [
  {
    name: "Generate",
    monthly: 199,
    annualTotal: 1910,
    signupFrom: "pricing-generate",
    description: "Draft manuals with Cleo and review them with your team before you publish.",
    features: [
      "Import files from your device, Notion or Google Drive",
      "Build a manual around existing documents",
      "Draft policies, procedures and training with Cleo",
      "Schedule reviews and track every revision",
      "Read documents and suggest edits on mobile",
    ],
  },
  {
    name: "Control",
    monthly: 399,
    annualTotal: 3830,
    signupFrom: "pricing-control",
    description: "Everything in Generate, plus forms, scheduled checks and reports.",
    features: [
      "Create forms with Cleo’s field suggestions",
      "Assign checks by location, equipment or product",
      "Submit records on mobile and track missed checks",
      "Flag unusual readings on control charts",
      "Forecast weekly output from completed records",
    ],
  },
] as const;

export const faqs = [
  {
    question: "Can I write a single procedure without creating a manual?",
    answer:
      "Yes. Tell Cleo how you do the job and it’ll draft the procedure. You can also ask for a policy, a work instruction or a training document.",
  },
  {
    question: "What can my team do on a phone?",
    answer:
      "On either plan, your team can read documents and suggest changes in the iOS or Android app. Control also lets them fill out forms, submit records and view reports.",
  },
  {
    question: "Can we use our existing documents?",
    answer:
      "Yes. Import from Notion or Google Drive, or upload PDF, DOC, DOCX, Markdown, JPG or PNG files. Contourna can suggest how to organize those files into a manual.",
  },
  {
    question: "Does Contourna certify us to ISO 9001?",
    answer:
      "No. Contourna helps you prepare for your audit. You can look up who owns each procedure, when it’s due for review and what’s changed. You can also pull up completed records.",
  },
  {
    question: "Who needs a paid seat?",
    answer: `Managers and Admins need a paid seat. Members are free, and on Control they don’t need a seat to fill out forms. Each plan includes ${INCLUDED_EDITOR_SEATS} Manager or Admin seats, in any mix. Each extra seat costs $${EXTRA_SEAT_MONTHLY} CAD a month or $${EXTRA_SEAT_ANNUAL} CAD a year.`,
  },
  {
    question: "Can Cleo publish a procedure?",
    answer:
      "No. You decide which edits to accept. Someone on your team has to approve the procedure before it goes live.",
  },
  {
    question: "How does the free trial work?",
    answer: `You can try Control for ${TRIAL_DAYS} days without a credit card. Subscribe with at least 48 hours left and you’ll pay when the trial ends. After that cutoff, you’ll pay at checkout.`,
  },
] as const;
