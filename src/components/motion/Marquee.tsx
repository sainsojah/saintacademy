import { cn } from "@/lib/utils";

interface Props {
  items: readonly string[];
  className?: string;
}

export function Marquee({ items, className }: Props) {
  const row = [...items, ...items];
  return (
    <div className={cn("relative overflow-hidden border-y border-outline-variant/80", className)} aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 py-4 md:gap-14 md:py-5">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 font-mono text-mono-sm uppercase tracking-[0.18em] text-on-surface-variant"
          >
            <span className="mr-10 text-brass md:mr-14">·</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
