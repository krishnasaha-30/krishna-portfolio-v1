import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { btnOutline, btnPrimary, monoLabel } from "@/lib/styles";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 py-24">
      <p className={monoLabel}>Error 404</p>
      <h1 className="mt-5 font-display text-[length:clamp(4rem,16vw,12rem)] font-extrabold uppercase leading-[0.9] tracking-tighter">
        Lost
        <br />
        <span className="text-stroke">page.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
        The page you were looking for does not exist, or it has moved somewhere
        else.
      </p>
      <div className="mt-9 flex flex-wrap gap-3.5">
        <Link href="/" className={btnPrimary}>
          <ArrowLeft className="size-4" />
          Back home
        </Link>
        <Link href="/#projects" className={btnOutline}>
          See my work
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </main>
  );
}
