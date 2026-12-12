import { ArrowRight, Plus } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { TRIAL_DAYS, faqs } from "./content";
import { ManualArtwork } from "./ManualArtwork";
import { OpenManual } from "./OpenManual";
import { PricingPlans } from "./PricingPlans";
import { appUrl, loginUrl } from "./primitives";
import { SignupLink } from "./SignupLink";
import { SiteHeader } from "./SiteHeader";
import { Walkthrough } from "./Walkthrough";

function Hero() {
  return (
    <section className="cover">
      <div className="wrap hero">
        <h1>
          From a prompt
          <br />
          to a manual.
        </h1>
        <div className="drawing">
          <ManualArtwork />
        </div>
        <div className="intro">
          <p>
            Cleo, Contourna’s AI assistant, drafts your operations manual or a single document. Run checks on
            mobile and spot quality issues as the records come in.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
            <SignupLink from="hero" className="action-dark">
              Start free trial <ArrowRight size={20} aria-hidden="true" />
            </SignupLink>
            <p className="text-[15px] font-medium">{TRIAL_DAYS} days free. No card needed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white">
      <div className="wrap band grid items-start gap-8 lg:grid-cols-[2fr_3fr]">
        <div>
          <h2>Questions?</h2>
          <a className="nav-link underline underline-offset-4" href="mailto:info@contourna.com">
            info@contourna.com
          </a>
        </div>
        <div>
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group open:bg-white open:rounded-lg">
              <summary className="flex items-center justify-between gap-6 py-4 px-2 text-lg font-medium marker:content-none hover:underline">
                {question}
                <Plus className="shrink-0 group-open:rotate-45" size={20} aria-hidden="true" />
              </summary>
              <p className="max-w-[60ch] px-2 pb-5 leading-7 text-c-grey">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-c-yellow">
      <div className="wrap">
        <div className="sendoff">
          <div>
            <h2>Put Contourna to work.</h2>
            <p className="mt-5 text-lg sm:text-xl">Try Control free for {TRIAL_DAYS} days. No card needed.</p>
            <SignupLink from="closing" className="action-dark mt-7">
              Start free trial <ArrowRight size={20} aria-hidden />
            </SignupLink>
          </div>
          <OpenManual />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-y border-c-brown/30 py-6">
          <div className="brightness-0">
            <BrandLogo />
          </div>
          <nav
            aria-label="Product"
            className="grid w-full grid-cols-2 gap-x-6 sm:flex sm:w-auto sm:flex-wrap xl:gap-7"
          >
            <a className="nav-link" href="#manuals">
              Manuals
            </a>
            <a className="nav-link" href="#documents">
              Cleo AI
            </a>
            <a className="nav-link" href="#reviews">
              Reviews
            </a>
            <a className="nav-link" href="#forms">
              Forms
            </a>
            <a className="nav-link" href="#mobile">
              Mobile app
            </a>
            <a className="nav-link" href="#analytics">
              Analytics
            </a>
            <a className="nav-link" href="#pricing">
              Pricing
            </a>
            <a className="nav-link" href="#faq">
              FAQ
            </a>
            <a className="nav-link" href={loginUrl}>
              Log in
            </a>
            <a className="nav-link" href="mailto:info@contourna.com">
              Contact
            </a>
          </nav>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 py-4 text-sm">
          <span className="mr-auto">© {new Date().getFullYear()} Contourna</span>
          <a className="nav-link" href={appUrl + "/terms"}>
            Terms
          </a>
          <a className="nav-link" href={appUrl + "/privacy"}>
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}

export function MarketingHome() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Walkthrough />
        <PricingPlans />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
