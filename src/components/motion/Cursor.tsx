import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/hooks/use-scroll";

/** Desktop ink-dot cursor with trailing ring and contextual label. Never blocks clicks. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);
  const pos = useRef({ x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;

    setOn(true);
    let raf = 0;
    const p = pos.current;

    const tick = () => {
      p.rx += (p.x - p.rx) * 0.18;
      p.ry += (p.y - p.ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      p.x = e.clientX;
      p.y = e.clientY;
      const el = (e.target as HTMLElement | null)?.closest?.("a,button,[data-cursor]");
      if (el) {
        const custom = el.getAttribute("data-cursor");
        if (custom) setLabel(custom);
        else if (el.tagName === "A" && (el as HTMLAnchorElement).target === "_blank") setLabel("Open");
        else if (el.closest?.('a[href*="wa.me"]')) setLabel("Chat");
        else setLabel("View");
        ring.current?.setAttribute("data-active", "true");
      } else {
        setLabel("");
        ring.current?.removeAttribute("data-active");
      }
    };

    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  if (!on) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden="true">
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-on-surface will-change-transform"
      />
      <div
        ref={ring}
        data-active="false"
        className="absolute left-0 top-0 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-on-surface/35 transition-[width,height,border-color] duration-200 will-change-transform data-[active=true]:h-16 data-[active=true]:w-16 data-[active=true]:border-primary/50"
      >
        {label && (
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-on-surface/80">{label}</span>
        )}
      </div>
    </div>
  );
}
