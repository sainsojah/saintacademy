import type { ReactNode } from "react";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "h2" | "h3" | "p" | "div" | "span";
}

/** Line-by-line mask reveal: content slides up from a clipped line. */
export function MaskReveal({ children, className, delay = 0, as: Tag = "div" }: Props) {
  const { ref, visible } = useReveal<HTMLElement>();
  return (
    <Tag
      ref={ref as never}
      data-visible={visible}
      className={cn("mask-reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      <span>{children}</span>
    </Tag>
  );
}
