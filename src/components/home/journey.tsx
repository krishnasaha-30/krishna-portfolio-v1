import { competitiveProgramming, education, experience } from "@/lib/data";
import type { TimelineItem } from "@/lib/types";
import { SectionHeading } from "@/components/section-heading";
import { TechIcon } from "@/components/tech-icon";

type TimelineProps = {
  heading: string;
  items: TimelineItem[];
};

function Timeline({ heading, items }: TimelineProps) {
  return (
    <div className="flex-1 border-l-2 border-line-strong pl-8">
      <p className="mb-7 font-mono text-xs uppercase tracking-[0.12em] text-[#bdb8cf]">
        {heading}
      </p>
      <ol className="space-y-10">
        {items.map((item, index) => (
          <li key={`${item.period}-${item.title}`} className="relative">
            <span
              className={`absolute -left-10.25 top-1.5 size-4 rounded-full border-2 border-accent ${
                index === 0 ? "bg-accent" : "bg-bg"
              }`}
            />
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
              {item.period}
            </p>
            <h3 className="my-2.5 font-display text-[1.75rem] font-extrabold leading-tight tracking-tight md:text-3xl">
              {item.title}
            </h3>
            {item.meta && (
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                {item.meta}
              </p>
            )}
            <p className="leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Journey() {
  return (
    <section
      id="journey"
      className="mx-auto max-w-7xl border-t border-line px-6 py-24 md:py-28"
    >
      <SectionHeading
        index="03"
        label="Journey"
        title="Learning & experience."
      />
      <div className="flex flex-col gap-14 lg:flex-row lg:gap-20">
        <Timeline heading="Education" items={education} />
        <Timeline heading="Experience" items={experience} />
      </div>

      <div className="mt-14 rounded-3xl border border-line-strong bg-surface/50 p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
            Competitive programming
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Problem solving
          </p>
        </div>

        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">
          {competitiveProgramming.summary}
        </p>

        <ul className="mt-7 grid gap-4 sm:grid-cols-2">
          {competitiveProgramming.platforms.map((platform) => {
            const inner = (
              <>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong bg-surface">
                  <TechIcon name={platform.name} className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-2xl font-extrabold leading-none">
                    {platform.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    {platform.name} · {platform.label}
                  </p>
                </div>
              </>
            );

            return platform.href ? (
              <li key={platform.name}>
                <a
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line-strong bg-bg/40 px-5 py-4 transition-colors hover:border-accent/60 hover:bg-surface/70"
                >
                  {inner}
                  <span
                    aria-hidden
                    className="font-display text-xl text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ) : (
              <li
                key={platform.name}
                className="flex items-center gap-4 rounded-2xl border border-line-strong bg-bg/40 px-5 py-4"
              >
                {inner}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
