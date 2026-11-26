import { stackTicker } from "@/lib/data";
import { TechIcon } from "@/components/tech-icon";

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 my-6  overflow-hidden bg-accent py-4"
    >
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {stackTicker.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-3 whitespace-nowrap px-5 font-display text-[22px] font-extrabold uppercase text-bg"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-fg shadow-[0_2px_0_rgba(0,0,0,0.12)]">
                  <TechIcon name={tech} className="size-6" />
                </span>
                {tech}
                <span className="pl-5">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
