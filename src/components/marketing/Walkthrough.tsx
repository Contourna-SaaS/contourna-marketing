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
            Build <em>your manual.</em>
          </h2>
          <p>
            Tell Cleo, Contourna’s AI assistant, what your team does. If you already have policies or
            procedures, upload them too.
          </p>
          <p>Cleo suggests an outline. You choose which documents to keep and which ones Cleo should draft.</p>
          <a className="nav-link gap-2 underline underline-offset-4" href="#documents">
            See how Cleo writes a procedure <ArrowDown size={17} aria-hidden />
          </a>
        </div>
        <ManualPlan />
      </section>
      <section className="wrap band product-scene border-t" id="documents">
        <div className="scene-copy">
          <h2>
            Draft a <em>procedure.</em>
          </h2>
          <p>
            Describe the job the way you would to a new hire. Cleo asks about any missing steps and writes up
            the procedure for you to review.
          </p>
          <a className="nav-link gap-2 underline underline-offset-4" href="#reviews">
            How reviews work <ArrowDown size={17} aria-hidden />
          </a>
        </div>
        <EditorPreview />
      </section>
      <Publishing />
      <OperationsPreview />
    </div>
  );
}
