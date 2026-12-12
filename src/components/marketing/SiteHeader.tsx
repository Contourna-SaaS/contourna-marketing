"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";

import { BrandLogo } from "@/components/BrandLogo";
import { loginUrl } from "./primitives";
import { SignupLink } from "./SignupLink";

const navigation = [
  ["manuals", "Manuals"],
  ["documents", "Cleo AI"],
  ["reviews", "Reviews"],
  ["forms", "Forms"],
  ["mobile", "Mobile"],
  ["analytics", "Analytics"],
  ["pricing", "Pricing"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-40 bg-white"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex items-center gap-3 py-3 lg:gap-6 lg:py-4 xl:gap-14">
        <BrandLogo onClick={() => setOpen(false)} />
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
          className="order-last grid size-11 ml-auto place-items-center rounded-lg hover:bg-c-yellow-light lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          onClick={() => setOpen(false)}
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto lg:max-h-none lg:overflow-visible flex-col bg-white px-[5%] pb-5 shadow-md lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:gap-4 xl:gap-7 lg:p-0 lg:shadow-none`}
        >
          {navigation.map(([id, label]) => (
            <a className="nav-link" key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
          <a className="nav-link lg:ml-auto" href={loginUrl}>
            Log in
          </a>
          <SignupLink from="header" className="nav-link gap-1 font-semibold">
            Start free trial <ArrowUpRight size={17} aria-hidden="true" />
          </SignupLink>
        </nav>
      </div>
    </header>
  );
}
