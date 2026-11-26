import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCover } from "@/components/project-cover";
import { TechChip } from "@/components/tech-icon";

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl border-t border-line px-6 py-24 md:py-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          index="04"
          label="Work"
          title="Selected projects."
        />
        <p className="mb-14 max-w-xs text-sm leading-relaxed text-muted">
          Three builds, each with the stack, the problems I ran into and what I
          would do next.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-line-strong bg-surface/40 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface/70"
          >
            <ProjectCover
              slug={project.slug}
              title={project.title}
              src={project.image}
              className="aspect-[16/11] sm:aspect-[4/3] md:aspect-[16/10] w-full min-h-[260px] sm:min-h-[300px] md:min-h-[320px] border-b border-line"
            />

            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                <span className="text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span aria-hidden>·</span>
                <span>{project.year}</span>
                <span aria-hidden>·</span>
                <span className="truncate">{project.category}</span>
              </div>

              <h3 className="font-display text-3xl font-extrabold leading-none tracking-tight">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors group-hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mb-5 mt-3 flex-1 text-[15px] leading-relaxed text-muted">
                {project.summary}
              </p>

              <ul className="mb-6 flex flex-wrap gap-2">
                {project.stack.slice(0, 3).map((tech) => (
                  <li key={tech}>
                    <TechChip name={tech} />
                  </li>
                ))}
                {project.stack.length > 3 && (
                  <li className="inline-flex items-center rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-muted">
                    +{project.stack.length - 3}
                  </li>
                )}
              </ul>

              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 self-start border-b border-line-strong pb-1 font-mono text-xs uppercase tracking-[0.12em] transition-colors group-hover:border-accent group-hover:text-accent"
              >
                View details
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
