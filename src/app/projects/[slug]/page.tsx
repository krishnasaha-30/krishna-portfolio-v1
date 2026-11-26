import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/lib/data";
import { btnOutline, btnPrimary, monoLabel } from "@/lib/styles";
import { ProjectCover } from "@/components/project-cover";
import { ProjectGallery } from "@/components/project-gallery";
import { TechChip } from "@/components/tech-icon";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? `${project.title} — Case study` : "Project not found",
    description: project?.summary,
  };
}

export default async function ProjectDetailsPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-10 md:pt-14">
      <Link href="/#projects" className={`${btnOutline} h-11 px-5`}>
        <ArrowLeft className="size-4" />
        All projects
      </Link>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div>
          <p className={monoLabel}>
            Project {String(index + 1).padStart(2, "0")} — {project.category}
          </p>
          <h1 className="mb-6 mt-5 font-display text-[length:clamp(3rem,9vw,7.5rem)] font-extrabold uppercase leading-[0.92] tracking-tighter">
            {project.title}
            <span className="ml-1 inline-block h-[0.78em] w-[0.1em] animate-blink bg-pink" />
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
            {project.summary}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line-strong pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {[
            { label: "Year", value: project.year },
            { label: "Role", value: project.role },
            { label: "Type", value: project.category },
            { label: "Stack", value: `${project.stack.length} technologies` },
          ].map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-sm font-semibold">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mb-12 mt-9 flex flex-wrap gap-3.5">
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={btnPrimary}
        >
          Live project
          <ExternalLink className="size-4" />
        </a>
        <a
          href={project.client}
          target="_blank"
          rel="noopener noreferrer"
          className={btnOutline}
        >
          GitHub · Client
          <ExternalLink className="size-4" />
        </a>
        {project.server && (
          <a
            href={project.server}
            target="_blank"
            rel="noopener noreferrer"
            className={btnOutline}
          >
            GitHub · Server
            <ExternalLink className="size-4" />
          </a>
        )}
      </div>

      <ProjectCover
        slug={project.slug}
        title={project.title}
        src={project.image}
        large
        priority
        className="aspect-[16/9] w-full rounded-3xl border border-line-strong"
      />

      <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className={`${monoLabel} mb-5`}>Overview</p>
          <p className="text-lg leading-relaxed text-muted">
            {project.description}
          </p>

          <p className={`${monoLabel} mb-5 mt-12`}>Main tech stack</p>
          <ul className="flex flex-wrap gap-2.5">
            {project.stack.map((tech) => (
              <li key={tech}>
                <TechChip name={tech} />
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-line-strong bg-surface/40 p-6 md:p-7">
          <p className={`${monoLabel} mb-5`}>What it does</p>
          <ul className="space-y-4">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.screens && project.screens.length > 0 && (
        <ProjectGallery screens={project.screens} />
      )}

      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div className="border-t border-line-strong pt-8">
          <p className={`${monoLabel} mb-5`}>Challenges faced</p>
          <ul className="space-y-4">
            {project.challenges.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-muted">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-pink" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line-strong pt-8">
          <p className={`${monoLabel} mb-5`}>Improvements &amp; future plans</p>
          <ul className="space-y-4">
            {project.improvements.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-muted">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#5eead4]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link
        href={`/projects/${nextProject.slug}`}
        className="group mt-20 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line-strong bg-surface/40 p-7 transition-colors hover:border-accent/60 hover:bg-surface/70"
      >
        <span>
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Next project
          </span>
          <span className="mt-2 block font-display text-3xl font-extrabold tracking-tight transition-colors group-hover:text-accent md:text-4xl">
            {nextProject.title}
          </span>
        </span>
        <span className="flex size-12 items-center justify-center rounded-full border border-line-strong text-accent transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRight className="size-5" />
        </span>
      </Link>
    </main>
  );
}
