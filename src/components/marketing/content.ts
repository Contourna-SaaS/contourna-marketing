export const description =
  "Generate manuals and documents with Cleo AI. Complete forms on mobile, track records and forecast production with Contourna’s operations analytics.";

export const TRIAL_DAYS = 14;
export const INCLUDED_EDITOR_SEATS = 3;
export const EXTRA_SEAT_MONTHLY = 39;
export const EXTRA_SEAT_ANNUAL = 374;
export const ANNUAL_DISCOUNT_PERCENT = 20;

export const plans = [
  {
    name: "Generate",
    monthly: 199,
    annualTotal: 1910,
    signupFrom: "pricing-generate",
    description: "Use AI to generate manuals and documents your team can review and publish.",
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
    description: "Everything in Generate, plus mobile forms, records and operations analytics.",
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
    question: "Can Cleo generate just one document?",
    answer:
      "Yes. Ask for a policy, procedure, work instruction or training document. Cleo asks about missing details and drafts the sections for you to review. For a full manual, you choose which documents to reuse and which ones Cleo should write.",
  },
  {
    question: "What can my team do on a phone?",
    answer:
      "Read manuals and documents and suggest changes in the Contourna app for iOS and Android. With Control, your team can also fill out forms, create records and check analytics on shift.",
  },
  {
    question: "Can we bring the documents we already have?",
    answer:
      "Yes. Import from Notion or Google Drive, or upload PDF, DOC, DOCX, Markdown, JPG or PNG files. Contourna can then suggest a manual structure for everything you brought in, saving you from sorting each file by hand.",
  },
  {
    question: "Does Contourna certify us to ISO 9001?",
    answer:
      "No. Certification comes from your auditor. Contourna helps you prepare by keeping document owners, review dates, version history and completed records with each procedure.",
  },
  {
    question: "Who needs a paid seat?",
    answer: `Admins use editor seats. Every plan includes ${INCLUDED_EDITOR_SEATS} editor seats, and extra seats are $${EXTRA_SEAT_MONTHLY} CAD billed monthly or $${EXTRA_SEAT_ANNUAL} CAD billed annually. Readers are free. On Control, team members can fill in forms without an editor seat.`,
  },
  {
    question: "Can Cleo publish a procedure?",
    answer:
      "No. Cleo drafts text and suggests changes. You can accept or reject each suggestion, and a person approves the document before publication.",
  },
  {
    question: "How does the free trial work?",
    answer: `Try Control for ${TRIAL_DAYS} days without a card. If you subscribe with at least 48 hours left, your first charge is due when the trial ends. If you subscribe later, you pay at checkout.`,
  },
] as const;
