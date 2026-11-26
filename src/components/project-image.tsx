import Image from "next/image";

type ProjectImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export function ProjectImage({ src, alt, className = "" }: ProjectImageProps) {
  return (
    <div
      className={`relative overflow-hidden border border-dashed border-line-strong bg-surface ${className}`}
    >
      {src ? (
        <Image src={src} alt={alt} fill className="object-cover" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          [ Project image ]
        </span>
      )}
    </div>
  );
}
