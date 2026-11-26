"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { profile } from "@/lib/data";
import { btnPrimary } from "@/lib/styles";

const navLinks = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#skills", id: "skills", label: "Skills" },
  { href: "/#journey", id: "journey", label: "Journey" },
  { href: "/#projects", id: "projects", label: "Work" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-sm print:hidden">
      <nav className="mx-auto flex h-19 max-w-7xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="font-display text-2xl font-extrabold tracking-tight"
          onClick={() => setOpen(false)}
        >
          KRISHNA
          <span className="hidden sm:inline"> SAHA</span>
          <span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active === link.id ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-2 transition-colors hover:text-accent ${
                  active === link.id ? "text-accent" : "text-[#bdb8cf]"
                }`}
              >
                {link.label}
                {active === link.id && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={profile.resume}
            download
            aria-label="Download resume"
            className={`${btnPrimary} h-11 px-4 md:px-5`}
          >
            <ArrowDownToLine className="size-4" />
            <span className="hidden sm:inline">Resume</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="flex size-12 items-center justify-center rounded-full border border-line-strong md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-bg px-6 pb-8 pt-4 md:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link, index) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-mono text-sm uppercase tracking-[0.12em]"
                >
                  <span className={active === link.id ? "text-accent" : ""}>
                    {link.label}
                  </span>
                  <span className="text-[11px] text-muted">
                    0{index + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            download
            onClick={() => setOpen(false)}
            className={`${btnPrimary} mt-6 w-full`}
          >
            <ArrowDownToLine className="size-4" />
            Download Resume
          </a>
        </div>
      )}
    </header>
  );
}
