import { about } from "@/lib/data";
import { monoLabel } from "@/lib/styles";

const principles = [
  "Design-minded",
  "API-first",
  "Performance aware",
  "AI-assisted",
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:py-28">
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
        <div className="lg:flex-1">
          <p className={monoLabel}>01 — About</p>
          <h2 className="mt-5 font-display text-[length:clamp(2.5rem,5.5vw,4.75rem)] font-extrabold leading-[0.95] tracking-tighter">
            Part engineer.
            <br />
            Part product thinker.
          </h2>

          <p className="mt-7 max-w-md text-[17px] leading-relaxed text-muted">
            I care about how a product feels as much as how it works. Most of my
            time goes into turning a rough idea into something people can click,
            read and trust.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {principles.map((principle) => (
              <li
                key={principle}
                className="rounded-full border border-line-strong px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
              >
                {principle}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:flex-[1.2]">
          {about.map((item) => (
            <div
              key={item.label}
              className="border-t border-line-strong py-7 first:pt-0 last:border-b"
            >
              <p className={`${monoLabel} mb-3`}>{item.label}</p>
              <p className="text-[17px] leading-relaxed text-muted">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
