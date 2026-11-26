import Image from "next/image";

type ProjectCoverProps = {
  slug: string;
  title: string;
  src?: string;
  className?: string;
  priority?: boolean;
  large?: boolean;
};

const palettes = [
  { base: "#171029", from: "#a58bff", to: "#ff5fa2" },
  { base: "#0d1a1f", from: "#5eead4", to: "#38bdf8" },
  { base: "#1e1408", from: "#fbbf24", to: "#fb7185" },
  { base: "#101a12", from: "#86efac", to: "#22d3ee" },
  { base: "#1a1020", from: "#f472b6", to: "#a78bfa" },
];

function hash(value: string) {
  let result = 0;

  for (let index = 0; index < value.length; index += 1) {
    result = (result * 31 + value.charCodeAt(index)) >>> 0;
  }

  return result;
}

/**
 * Renders the uploaded project screenshot when one exists, otherwise a
 * deterministic browser mockup so every card still looks finished.
 */
export function ProjectCover({
  slug,
  title,
  src,
  className = "",
  priority = false,
  large = false,
}: ProjectCoverProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-surface ${className}`}>
        <Image
          src={src}
          alt={title}
          fill
          priority={priority}
          sizes={
            large
              ? "(min-width: 768px) 90vw, 100vw"
              : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          }
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const palette = palettes[hash(slug) % palettes.length];

  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(130% 120% at 8% 0%, ${palette.from}2e 0%, transparent 58%), radial-gradient(110% 110% at 100% 100%, ${palette.to}2e 0%, transparent 58%), ${palette.base}`,
      }}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-30" />
      <div
        aria-hidden
        className="absolute -left-12 top-1/3 size-44 rounded-full blur-3xl"
        style={{ background: palette.from, opacity: 0.22 }}
      />
      <div
        aria-hidden
        className="absolute -bottom-16 right-0 size-52 rounded-full blur-3xl"
        style={{ background: palette.to, opacity: 0.2 }}
      />

      <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-white/10 bg-black/25 px-4 py-2.5 backdrop-blur-sm">
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="ml-2 truncate rounded-full bg-black/25 px-3 py-1 font-mono text-[10px] text-white/50">
          {slug}.app
        </span>
      </div>

      <div
        aria-hidden
        className="absolute inset-x-3.5 bottom-3.5 top-11 flex flex-col rounded-lg border border-white/10 bg-black/20 p-2.5 md:inset-x-5 md:bottom-5 md:top-14 md:p-4"
      >
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-10 rounded-full bg-white/35 md:h-2 md:w-16" />
          <span className="flex gap-1.5 md:gap-2">
            <span className="h-1 w-5 rounded-full bg-white/20 md:h-1.5 md:w-8" />
            <span className="h-1 w-5 rounded-full bg-white/20 md:h-1.5 md:w-8" />
            <span className="h-1 w-5 rounded-full bg-white/20 md:h-1.5 md:w-8" />
          </span>
        </div>

        <div className="mt-2.5 space-y-1.5 md:mt-4 md:space-y-2.5">
          <span className="block h-2 w-3/5 rounded-full bg-white/40 md:h-3.5 md:w-2/3" />
          <span className="block h-2 w-2/5 rounded-full bg-white/20 md:h-3.5 md:w-1/3" />
          <span className="block h-1 w-4/5 rounded-full bg-white/10 md:h-1.5 md:w-3/5" />
        </div>

        <div className="mt-2.5 grid flex-1 grid-cols-3 gap-1.5 pt-1 md:mt-4 md:gap-3 md:pt-2">
          {[0, 1, 2].map((card) => (
            <span
              key={card}
              className="rounded-md border border-white/10 md:rounded-lg"
              style={{
                background: `linear-gradient(160deg, ${palette.from}30, ${palette.to}12)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
