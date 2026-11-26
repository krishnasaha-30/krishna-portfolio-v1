import Image from "next/image";
import { ArrowDownToLine, ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/lib/data";
import { btnOutline, btnPrimary, monoLabel } from "@/lib/styles";
import { SocialLinks } from "@/components/social-links";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pt-20"
    >
      <p className={`${monoLabel} mb-7 flex flex-wrap items-center gap-x-3 gap-y-2`}>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 animate-blink rounded-full bg-[#5eead4]" />
          {profile.availability}
        </span>
        <span className="text-line-strong" aria-hidden>
          /
        </span>
        <span>{profile.role}</span>
      </p>

      <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:gap-10">
      <div className="min-w-0 flex-1">
        <h1 className="font-display text-[length:clamp(3.25rem,10.5vw,9.25rem)] font-extrabold uppercase leading-[0.95] tracking-tighter">
          Full
          <br />
          Stack
          <br />
          <span className="text-stroke">Dev.</span>
          <span className="ml-1 inline-block h-[0.78em] w-[0.1em] animate-blink bg-pink" />
        </h1>

        <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted">
          {profile.intro}
        </p>

        <div className="mt-9 flex flex-wrap gap-3.5">
          <a href={profile.resume} download className={btnPrimary}>
            <ArrowDownToLine className="size-4" />
            Download Resume
          </a>
          <a href="#projects" className={btnOutline}>
            See my work
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <a
          href={profile.resumePage}
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent"
        >
          <FileText className="size-3.5" />
          or read the resume online
        </a>

        <div className="mt-9">
          <SocialLinks />
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[22rem] shrink-0 lg:mx-0 lg:w-[22rem]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-2 border-accent bg-surface">
          {profile.image ? (
            <Image
              src={profile.image}
              alt={`${profile.name}, ${profile.role}`}
              fill
              priority
              sizes="(min-width: 1024px) 352px, 90vw"
              className="object-cover"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center px-6 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              [ Your professional photo ]
            </span>
          )}
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/80 to-transparent"
          />
          <p className="absolute bottom-5 left-5 right-5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
            {profile.name} · {profile.role}
          </p>
        </div>

        <div className="absolute -right-2 -top-8 flex size-28 items-center justify-center rounded-full bg-accent sm:-right-6 sm:-top-10 sm:size-32">
          <svg
            viewBox="0 0 140 140"
            className="size-full animate-badge"
            aria-hidden="true"
          >
            <defs>
              <path
                id="badge-path"
                d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
              />
            </defs>
            <text
              fontSize="10.5"
              fontWeight="500"
              letterSpacing="2"
              fill="#0b0913"
              className="font-mono"
            >
              <textPath href="#badge-path">
                FULL STACK DEVELOPER · OPEN TO WORK ·
              </textPath>
            </text>
          </svg>
          <span className="absolute font-display text-2xl font-extrabold text-bg sm:text-3xl">
            ↗
          </span>
        </div>
      </div>
      </div>
    </section>
  );
}
