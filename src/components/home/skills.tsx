import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { TechIcon } from "@/components/tech-icon";

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl border-t border-line px-6 py-24 md:py-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          index="02"
          label="Skills"
          title="Skills, by category."
        />
        <p className="mb-14 max-w-xs text-sm leading-relaxed text-muted">
          From semantic markup to auth, payments and deployment — grouped by
          where each piece sits in the product.
        </p>
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.tag}
            className="relative overflow-hidden rounded-3xl border border-line-strong bg-surface/50 p-6 transition-colors hover:border-accent/60 sm:p-7"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${group.accent}, transparent)`,
              }}
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p
                className="font-mono text-xs uppercase tracking-[0.12em]"
                style={{ color: group.accent }}
              >
                {group.tag}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                {group.core.length} skills
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {group.label}
            </p>

            <ul className="mt-7 space-y-3.5">
              {group.core.map((skill) => (
                <li key={skill.name}>
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2.5 text-sm font-semibold">
                      <TechIcon name={skill.name} className="size-4" />
                      <span className="truncate">{skill.name}</span>
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {skill.level}%
                    </span>
                  </div>
                  <div
                    className="h-1.5 overflow-hidden rounded-full bg-line"
                    role="meter"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency`}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${group.accent}, ${group.accent}66)`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
