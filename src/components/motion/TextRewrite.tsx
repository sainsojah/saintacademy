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

/** Delete-and-retype headline cycle with a thin caret. Fixed min-height prevents layout shift. */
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
    const current = phrases[index];

    if (phase === "holding") {
      timer = window.setTimeout(() => setPhase("deleting"), 2200);
    } else if (phase === "deleting") {
      if (text.length === 0) {
        setIndex((i) => (i + 1) % phrases.length);
        setPhase("typing");
      } else {
        timer = window.setTimeout(() => setText((t) => t.slice(0, -1)), 28);
      }
    } else {
      if (text === current) {
        setPhase("holding");
      } else {
        timer = window.setTimeout(() => setText(current.slice(0, text.length + 1)), 42);
      }
    }
    return () => clearTimeout(timer);
  }, [phase, text, index, phrases]);

  useEffect(() => {
    if (phase === "typing" && text === "") {
      // ensure we start from empty when switching phrase
    }
  }, [phase, text]);

  return (
    <div className={cn("relative", className)}>
      <h1 className="sr-only">{seoText}</h1>
      <p
        aria-hidden="true"
        className="min-h-[2.6em] font-display text-display-lg-mobile text-on-surface md:min-h-[2.2em] md:text-display-lg"
      >
        <span>{text}</span>
        <span
          className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.1em] bg-brass align-baseline"
          style={{ animation: "caret-blink 1s step-end infinite" }}
        />
      </p>
    </div>
  );
}
