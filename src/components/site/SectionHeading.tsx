import type { ReactNode } from "react";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "primary" | "secondary" | "brass";
  className?: string;
  action?: ReactNode;
  index?: string;
}

export function SectionHeading({ eyebrow, title, lede, tone = "primary", className, action, index }: Props) {
  const toneClass =
    tone === "brass" ? "text-brass" : tone === "secondary" ? "text-secondary" : "text-primary";

  return (
    <div className={cn("mb-gutter-xl flex items-end justify-between gap-gutter-lg", className)}>
      <div className="flex max-w-2xl flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          {index && <span className="font-mono text-mono-sm text-brass">{index}</span>}
          <span className={cn("font-mono text-mono-sm uppercase tracking-[0.16em]", toneClass)}>{eyebrow}</span>
        </div>
        <MaskReveal as="h2" className="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
          {title}
        </MaskReveal>
        {lede && <p className="max-w-prose font-body text-body-md text-on-surface-variant md:text-body-lg">{lede}</p>}
      </div>
      {action}
    </div>
  );
}
