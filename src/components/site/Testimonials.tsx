import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const prev = () => setI((v) => (v - 1 + testimonials.length) % testimonials.length);
  const next = () => setI((v) => (v + 1) % testimonials.length);

  return (
    <Reveal as="section" id="testimonials" className="mx-auto max-w-7xl px-page-margin-mobile py-section-mobile md:px-page-margin md:py-section">
      <SectionHeading
        index="05"
        tone="brass"
        eyebrow="Testimonials"
        title="What clients say."
        lede="Early client notes. Swap in real names and metrics when you have them."
      />
      <div className="relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest p-gutter-lg md:p-gutter-xl">
        <blockquote key={i} className="animate-fade-up">
          <p className="max-w-3xl font-display text-headline-lg-mobile text-on-surface md:text-headline-lg">
            “{t.quote}”
          </p>
          <footer className="mt-gutter-lg flex flex-col gap-0.5">
            <cite className="font-title text-title-md not-italic text-on-surface">{t.name}</cite>
            <span className="font-body text-body-sm text-on-surface-variant">{t.role}</span>
          </footer>
        </blockquote>
        <div className="mt-gutter-xl flex items-center gap-gutter-sm">
          <Button variant="secondary" size="icon" onClick={prev} aria-label="Previous testimonial">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="secondary" size="icon" onClick={next} aria-label="Next testimonial">
            <ChevronRight className="h-4 w-4" />
          </Button>
          <span className="ml-gutter-sm font-mono text-mono-sm text-on-surface-variant">
            {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </Reveal>
  );
}
