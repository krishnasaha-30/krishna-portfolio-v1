import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import {
  competitiveProgramming,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/lib/data";
import { btnOutline, btnPrimary } from "@/lib/styles";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}, ${profile.role}.`,
};

export default function ResumePage() {
  const whatsappNumber = profile.whatsapp.replace(/\D/g, "");
  const linkedIn =
    profile.socials.find((s) => s.label === "LinkedIn") ?? profile.socials[0];

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className={`${btnOutline} h-11 px-5`}>
          <ArrowLeft className="size-4" />
          Back to portfolio
        </Link>
        <div className="flex flex-wrap gap-3">
          <PrintButton />
          <a href={profile.resume} download className={`${btnPrimary} h-11 px-5`}>
            <ArrowDownToLine className="size-4" />
            Download PDF
          </a>
        </div>
      </div>

      <article className="resume-paper rounded-3xl border border-line-strong bg-white p-7 text-[#14111f] shadow-2xl md:p-12">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-[#14111f] pb-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6b6478]">
              {profile.role}
            </p>
            <h1 className="mt-2 font-display text-5xl font-extrabold uppercase leading-none tracking-tighter md:text-6xl">
              {profile.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#3d3748]">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2">
                <Mail className="size-3.5" />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2"
              >
                <Phone className="size-3.5" />
                {profile.phone}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-3.5" />
                {profile.availability}
              </span>
            </div>
          </div>

          <div className="relative size-24 shrink-0 overflow-hidden rounded-full border-2 border-[#14111f] bg-[#f1eefa]">
            <Image
              src={profile.image}
              alt={profile.name}
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>
        </header>

        <section className="mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
            Summary
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3d3748]">
            {profile.intro} I enjoy owning a feature end to end — data model,
            API, interface and the details that make it feel finished.
          </p>
        </section>

        <section className="print-break mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
            Skills
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.tag}>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6b6478]">
                  {group.tag}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#14111f]">
                  {group.core.map((skill) => skill.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="print-break mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
            Competitive Programming
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3d3748]">
            {competitiveProgramming.summary}
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {competitiveProgramming.platforms.map((platform) => (
              <li key={platform.name} className="text-sm text-[#3d3748]">
                <span className="font-bold text-[#14111f]">
                  {platform.name}
                </span>{" "}
                — {platform.value} {platform.label.toLowerCase()}
              </li>
            ))}
          </ul>
        </section>

        <section className="print-break mt-7">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
            Projects
          </h2>
          <ul className="mt-3 space-y-4">
            {projects.map((project) => (
              <li key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-bold">
                    {project.title}
                    <span className="ml-2 font-mono text-[10px] font-normal uppercase tracking-[0.1em] text-[#6b6478]">
                      {project.category}
                    </span>
                  </h3>
                  <span className="font-mono text-[10px] text-[#6b6478]">
                    {project.year}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#3d3748]">
                  {project.summary}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b6478]">
                  {project.stack.join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-7 grid gap-7 sm:grid-cols-2">
          <section className="print-break">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
              Education
            </h2>
            <ul className="mt-3 space-y-4">
              {education.map((item) => (
                <li key={item.title}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6b6478]">
                    {item.period}
                  </p>
                  <p className="mt-0.5 text-sm font-bold">{item.title}</p>
                  {item.meta && (
                    <p className="text-xs text-[#6b6478]">{item.meta}</p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-[#3d3748]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="print-break">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7c3aed]">
              Experience
            </h2>
            <ul className="mt-3 space-y-4">
              {experience.map((item) => (
                <li key={item.title}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6b6478]">
                    {item.period}
                  </p>
                  <p className="mt-0.5 text-sm font-bold">{item.title}</p>
                  {item.meta && (
                    <p className="text-xs text-[#6b6478]">{item.meta}</p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-[#3d3748]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#d9d3e6] pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6b6478]">
          <span>{profile.email}</span>
          <span>wa.me/{whatsappNumber}</span>
          <span>{linkedIn.href.replace(/^https?:\/\//, "")}</span>
        </footer>
      </article>
    </main>
  );
}
