import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "./Reveal";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <Reveal as="section" className="bg-forest text-on-forest">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-gutter-xl px-page-margin-mobile py-section-mobile sm:grid-cols-3 md:px-page-margin md:py-section">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-gutter-sm border-t border-on-forest/15 pt-gutter-md">
            <CountUp
              value={s.value}
              suffix={s.suffix}
              className="font-display text-display-md-mobile text-on-forest md:text-display-md"
            />
            <span className="font-mono text-mono-sm uppercase tracking-[0.16em] text-brass">{s.label}</span>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
