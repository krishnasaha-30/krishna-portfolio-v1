"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { monoLabel } from "@/lib/styles";

const AUTOPLAY_MS = 5000;

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

type Screen = {
  src: string;
  alt: string;
  caption?: string;
};

type ProjectGalleryProps = {
  screens: Screen[];
  label?: string;
};

export function ProjectGallery({
  screens,
  label = "Inside the app",
}: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  // null follows the motion preference; true/false is an explicit user choice.
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const startX = useRef<number | null>(null);
  const count = screens.length;
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
  const pageHidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false,
  );
  const paused = userPaused ?? reducedMotion;

  // Only advance while the carousel is actually on screen.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const autoPlaying =
    count > 1 && !paused && !hovered && !keyboardFocused && !pageHidden && inView;

  useEffect(() => {
    if (!autoPlaying) {
      return;
    }
    const timer = window.setTimeout(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoPlaying, index, count]);

  if (count === 0) {
    return null;
  }

  const go = (direction: number) => {
    setIndex((current) => (current + direction + count) % count);
  };

  const current = screens[index];

  return (
    <div ref={rootRef} className="mt-16">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <p className={monoLabel}>{label}</p>
        {count > 1 && (
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </p>
        )}
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={`${label} screenshots`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            go(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            go(1);
          }
        }}
        onFocus={(event) => {
          // Pause for keyboard navigation, but let mouse clicks pass through.
          if ((event.target as HTMLElement).matches(":focus-visible")) {
            setKeyboardFocused(true);
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setKeyboardFocused(false);
          }
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onPointerDown={(event) => {
          startX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (startX.current === null) {
            return;
          }
          const delta = event.clientX - startX.current;
          if (Math.abs(delta) > 40) {
            go(delta < 0 ? 1 : -1);
          }
          startX.current = null;
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
        className="group relative aspect-[16/9] w-full touch-pan-y overflow-hidden rounded-3xl border border-line-strong bg-surface outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
      >
        <div
          className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {screens.map((screen, slide) => (
            <div
              key={screen.src}
              aria-hidden={slide !== index}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={screen.src}
                alt={screen.alt}
                fill
                draggable={false}
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="select-none object-cover"
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 to-transparent"
            />

            <div className="absolute bottom-4 left-5 flex items-center gap-1.5">
              {screens.map((screen, slide) => (
                <button
                  key={screen.src}
                  type="button"
                  onClick={() => setIndex(slide)}
                  aria-label={`Go to screenshot ${slide + 1}`}
                  aria-current={slide === index}
                  className={`h-1.5 rounded-full transition-all ${
                    slide === index
                      ? "w-6 bg-accent"
                      : "w-1.5 bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>

            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUserPaused(!paused)}
                aria-label={paused ? "Play slideshow" : "Pause slideshow"}
                aria-pressed={paused}
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                {paused ? (
                  <Play className="size-4" />
                ) : (
                  <Pause className="size-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous screenshot"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next screenshot"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </>
        )}
      </div>

      {current.caption && (
        <p
          aria-live={autoPlaying ? "off" : "polite"}
          className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted"
        >
          {current.caption}
        </p>
      )}
    </div>
  );
}
