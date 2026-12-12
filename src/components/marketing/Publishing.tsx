import { FilePenLine, MessageSquareText, Stamp } from "lucide-react";

const steps = [
  {
    title: "Built-in editor",
    text: "Start with a blank document or open Cleo’s draft. Edit the steps and add photos so the next person can see exactly what to do.",
    icon: FilePenLine,
  },
  {
    title: "Employee suggestions",
    text: "An operator spots a missing step. They can suggest a change on that section of the document, right where the author needs it.",
    icon: MessageSquareText,
  },
  {
    title: "Reviews and approvals",
    text: "Set the reviewer and review cycle for a whole manual or an individual document. Keep a history of revisions as the work changes.",
    icon: Stamp,
  },
];

export function Publishing() {
  return (
    <section
      className="wrap grid gap-9 border-t py-12 md:grid-cols-3 lg:gap-14 lg:py-20"
      id="reviews"
      aria-label="Editing and review"
    >
      {steps.map(({ title, text, icon: Icon }) => (
        <div key={title}>
          <div className="relative isolate w-fit">
            <span className="absolute -right-1 -bottom-1 -z-10 size-7 rounded-full bg-c-yellow" />
            <Icon size={40} strokeWidth={1.7} aria-hidden />
          </div>
          <h3 className="mt-5 text-2xl font-bold tracking-tight xl:text-3xl">{title}</h3>
          <p className="mt-3 max-w-[43ch] leading-relaxed text-c-grey lg:text-lg">{text}</p>
        </div>
      ))}
    </section>
  );
}
