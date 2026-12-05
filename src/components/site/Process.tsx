import { useEffect, useRef } from "react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export function Process({
  steps,
  tone = "secondary",
  title = "From first conversation to live system.",
}: {
  steps: readonly { title: string; body: string }[];
  tone?: "primary" | "secondary";
  title?: string;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!line.current) return;
    line.current.style.transform = visible ? "scaleX(1)" : "scaleX(0)";
  }, [visible]);

  return (
    <Reveal as="section" id="process" className="border-y border-outline-variant bg-surface-container-lowest/70 py-section-mobile md:py-section">
      <div className="mx-auto max-w-7xl px-page-margin-mobile md:px-page-margin">
        <SectionHeading index="02" tone={tone === "primary" ? "primary" : "brass"} eyebrow="Process" title={title} />
        <div ref={ref} className="relative">
          <div
            ref={line}
            aria-hidden="true"
            className="absolute left-0 right-0 top-5 hidden h-px origin-left bg-brass/70 transition-transform duration-1000 ease-out md:block"
            style={{ transform: "scaleX(0)" }}
          />
          <ol className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="relative h-full list-none">
                <div className="mb-gutter-md flex items-center gap-gutter-sm">
                  <span
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full border border-brass/50 bg-surface-container-lowest font-mono text-mono-sm text-brass",
                    )}
                  >
                    0{i + 1}
                  </span>
                  <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-on-surface-variant">
                    Step
                  </span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">{s.title}</h3>
                <p className="mt-gutter-sm font-body text-body-md text-on-surface-variant">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
}
