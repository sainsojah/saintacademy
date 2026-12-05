import { ArrowUpRight } from "lucide-react";
import fbkImg from "@/assets/images/fbk-trading.jpg";
import truckana from "@/assets/images/truckana-dashboard.webp";
import tobaccoImg from "@/assets/images/tobacco-field.jpg";
import zimsecImg from "@/assets/images/zimsec-study.jpg";
import { Card } from "@/components/ui/card";
import { TiltCard } from "@/components/motion/TiltCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

const images: Record<string, { src: string; alt: string }> = {
  fbk: { src: fbkImg, alt: "FBK Traders trading platform interface" },
  truckana: {
    src: truckana,
    alt: "Truckana fleet dashboard showing trip mix, trips awaiting approval, completed trips, available drivers and trucks",
  },
  tobacco: { src: tobaccoImg, alt: "Tobacco field — context for the Tobacco AI leaf diagnosis bot" },
  zimsec: { src: zimsecImg, alt: "Study setting for the ZIMSEC Maths WhatsApp assistant" },
};

export function ProjectCard({ p }: { p: Project }) {
  const img = images[p.key];
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor={p.href.includes("wa.me") ? "Chat" : "Open"}
      className="group block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <TiltCard>
        <Card variant="interactive" className="flex h-full flex-col overflow-hidden">
          {img && (
            <div className="relative overflow-hidden border-b border-outline-variant bg-surface-container p-gutter-md">
              <div className="mx-auto max-w-lg overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest shadow-[0_18px_40px_-24px_rgb(19_24_27/0.35)]">
                <div className="flex items-center gap-1.5 border-b border-outline-variant bg-surface-container px-3 py-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
                  <span className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
                  <span className="h-1.5 w-1.5 rounded-full bg-outline-variant" />
                </div>
                <img
                  src={img.src}
                  alt={img.alt}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] h-auto w-full object-cover object-top sepia-[0.12] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          )}
          <div className="flex flex-1 flex-col justify-between gap-gutter-md p-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  className={cn(
                    "font-mono text-mono-sm uppercase tracking-[0.12em]",
                    p.eyebrowTone === "secondary" ? "text-secondary" : "text-primary",
                  )}
                >
                  {p.eyebrow}
                </span>
                <ArrowUpRight className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-title-lg text-on-surface">{p.title}</h3>
              <p className="font-body text-body-md text-on-surface-variant">{p.body}</p>
              {(p.result || p.stack) && (
                <div className="mt-gutter-xs flex flex-wrap gap-gutter-sm">
                  {p.result && (
                    <span className="rounded-full border border-outline-variant bg-surface-container-low px-3 py-1 font-body text-body-sm text-on-surface">
                      {p.result}
                    </span>
                  )}
                  {p.stack && (
                    <span className="rounded-full border border-brass/30 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-brass">
                      {p.stack}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-md">
              <span className="font-mono text-mono-sm text-on-surface-variant">{p.meta}</span>
              <span className="font-body text-label-lg text-primary">{p.cta}</span>
            </div>
          </div>
        </Card>
      </TiltCard>
    </a>
  );
}

export function Work() {
  const list = [projects.fbk, projects.truckana, projects.tobacco, projects.zimsec];
  return (
    <Reveal as="section" id="work" className="border-y border-outline-variant bg-surface-container-lowest/65 py-section-mobile md:py-section">
      <div className="mx-auto max-w-7xl px-page-margin-mobile md:px-page-margin">
        <SectionHeading
          index="04"
          eyebrow="Selected work"
          title="Systems already in use."
          lede="Live platforms and WhatsApp assistants for trading, logistics, farming and education."
        />
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
          {list.map((p, i) => (
            <Reveal key={p.key} delay={(i % 2) * 60} className="h-full">
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
