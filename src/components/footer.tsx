import Link from "next/link";
import { profile } from "@/lib/data";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#journey", label: "Journey" },
  { href: "/#projects", label: "Work" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-bg py-12 print:hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-extrabold tracking-tight">
            KRISHNA
            <span className="hidden sm:inline"> SAHA</span>
            <span className="text-accent">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {profile.role} building fast, accessible products from interface to
            database.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Sections
          </p>
          <ul className="grid grid-cols-2 gap-y-2.5 font-mono text-[11px] uppercase tracking-[0.12em]">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Elsewhere
          </p>
          <ul className="grid grid-cols-2 gap-y-2.5 font-mono text-[11px] uppercase tracking-[0.12em]">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  {social.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-line px-6 pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        <span>© 2026 {profile.name} — Designed &amp; built with care</span>
        <a href="#top" className="text-accent">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
