import { monoLabel } from "@/lib/styles";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: React.ReactNode;
};

export function SectionHeading({ index, label, title }: SectionHeadingProps) {
  return (
    <div className="mb-14">
      <p className={monoLabel}>
        {index} — {label}
      </p>
      <h2 className="mt-5 font-display text-[length:clamp(2.5rem,5.5vw,4.75rem)] font-extrabold leading-[0.95] tracking-tighter">
        {title}
      </h2>
    </div>
  );
}
