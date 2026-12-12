import { FilePenLine, MessageSquareText, Stamp } from "lucide-react";

const steps = [
  {
    title: "Built-in editor",
    text: "Write the steps yourself or edit Cleo’s draft. Add a photo to show where to find the lot number on a bag.",
    icon: FilePenLine,
  },
  {
    title: "Employee suggestions",
    text: "If someone on shift spots a missing step, they can suggest a change right there in the procedure.",
    icon: MessageSquareText,
  },
  {
    title: "Reviews and approvals",
    text: "Choose who reviews each document and how often. You can also set one review schedule for the whole manual.",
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
