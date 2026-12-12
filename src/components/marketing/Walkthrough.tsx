import { ArrowDown, FileText, Link2 } from "lucide-react";
import { EditorPreview } from "./EditorPreview";
import { Publishing } from "./Publishing";
import { OperationsPreview } from "./OperationsPreview";

function ManualPlan() {
  return (
    <figure className="binder" aria-label="Example manual plan">
      <figcaption className="text-2xl font-bold tracking-tight sm:text-3xl">Roastery manual</figcaption>
      <p className="mt-2 text-c-grey">“We roast, pack and ship coffee. We already have a food safety policy.”</p>
      <ul className="mt-6">
        {["Food safety policy", "Production roasting", "Packing orders", "Shipping orders"].map((name, i) => (
          <li key={name} className="flex items-center gap-2 border-t py-4 sm:gap-4">
            {i === 0 ? <Link2 size={20} aria-hidden /> : <FileText size={20} aria-hidden />}
            <span className="font-semibold">{name}</span>
            <span className="ml-auto text-sm text-c-grey">{i === 0 ? "Reuse" : "Draft"}</span>
          </li>
        ))}
      </ul>
      <div className="binding" aria-hidden>
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </figure>
  );
}

export function Walkthrough() {
  return (
    <div id="how-it-works">
      <section className="wrap band product-scene reverse" id="manuals">
        <div className="scene-copy">
          <h2>
            Generate a <em>full manual.</em>
          </h2>
          <p>
            Describe what your team does or upload the files you already use. Cleo, Contourna’s AI assistant, maps
            out the policies, procedures and work instructions your operation needs.
          </p>
          <p>Review the plan, keep the documents that still work and let Cleo draft the missing ones.</p>
          <a className="nav-link gap-2 underline underline-offset-4" href="#documents">
            See how Cleo writes a procedure <ArrowDown size={17} aria-hidden />
          </a>
        </div>
        <ManualPlan />
      </section>
      <section className="wrap band product-scene border-t" id="documents">
        <div className="scene-copy">
          <h2>
            Draft one <em>document</em> with Cleo.
          </h2>
          <p>
            Need a single procedure? Tell Cleo how the job gets done. When a detail is missing, Cleo asks you about
            it and works your answer into the draft.
          </p>
          <a className="nav-link gap-2 underline underline-offset-4" href="#reviews">
            See how reviews work <ArrowDown size={17} aria-hidden />
          </a>
        </div>
        <EditorPreview />
      </section>
      <Publishing />
      <OperationsPreview />
    </div>
  );
}
