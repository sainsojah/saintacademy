import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

const DEFAULTS = [
  "Websites that win clients.",
  "Chatbots that sell while you sleep.",
  "Software built around your business.",
];

interface Props {
  phrases?: string[];
  className?: string;
  /** Full static headline kept in DOM for SEO / screen readers. */
  seoText: string;
}

/**
 * Delete-and-retype cycle with a thin caret.
 * Never leaves a long blank gap: swaps to the next phrase after a brief pause at empty.
 * Fixed min-height prevents layout shift.
 */
export function TextRewrite({ phrases = DEFAULTS, className, seoText }: Props) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0]);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("holding");

  useEffect(() => {
    if (prefersReducedMotion()) {
      setText(phrases[0]);
      return;
    }
    let timer = 0;

    if (phase === "holding") {
      timer = window.setTimeout(() => setPhase("deleting"), 2600);
    } else if (phase === "deleting") {
      if (text.length <= 1) {
        // Jump to next phrase quickly so the line never sits empty
        const next = (index + 1) % phrases.length;
        setIndex(next);
        setText("");
        setPhase("typing");
      } else {
        timer = window.setTimeout(() => setText((t) => t.slice(0, -1)), 22);
      }
    } else {
      const target = phrases[index];
      if (text === target) {
        setPhase("holding");
      } else {
        timer = window.setTimeout(() => setText(target.slice(0, text.length + 1)), 38);
      }
    }
    return () => clearTimeout(timer);
  }, [phase, text, index, phrases]);

  // Longest phrase reserves vertical space so layout never jumps
  const spacer = phrases.reduce((a, b) => (a.length >= b.length ? a : b), "");

  return (
    <div className={cn("relative", className)}>
      <h1 className="sr-only">{seoText}</h1>
      <p
        aria-hidden="true"
        className="font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.2] tracking-[-0.02em] text-on-surface"
      >
        <span className="invisible block select-none" aria-hidden="true">
          {spacer}
        </span>
        <span className="absolute inset-0">
          <span>{text || "\u00a0"}</span>
          <span
            className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.08em] bg-brass align-baseline"
            style={{ animation: "caret-blink 1s step-end infinite" }}
          />
        </span>
      </p>
    </div>
  );
}
