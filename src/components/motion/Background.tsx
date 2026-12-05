import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/hooks/use-scroll";

/**
 * Soft flowing ivory / sage / brass gradient (option a).
 * Kept very subtle so copy stays fully legible. Canvas-only, capped DPR,
 * paused when hidden, static fallback for reduced motion.
 */
export function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };
    let t0 = performance.now();
    const lowPower =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory !== undefined &&
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8) <= 4;

    const isDark = () => document.documentElement.classList.contains("dark");

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, lowPower || w < 768 ? 1 : 1.25);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paintStatic = () => {
      const dark = isDark();
      const g = ctx.createLinearGradient(0, 0, w, h);
      if (dark) {
        g.addColorStop(0, "#0E1A17");
        g.addColorStop(1, "#14231F");
      } else {
        g.addColorStop(0, "#F6F3EC");
        g.addColorStop(1, "#F3F0E7");
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    const draw = (now: number) => {
      if (!running) return;
      const dark = isDark();
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const t = (now - t0) * 0.00008;

      const base = ctx.createLinearGradient(0, 0, w, h);
      if (dark) {
        base.addColorStop(0, "#0E1A17");
        base.addColorStop(0.55, "#12201C");
        base.addColorStop(1, "#14231F");
      } else {
        base.addColorStop(0, "#F6F3EC");
        base.addColorStop(0.5, "#F5F2EA");
        base.addColorStop(1, "#F3F0E7");
      }
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // Very soft silk washes — opacity kept low to avoid muddy grey blobs
      const blobs = dark
        ? [
            { cx: 0.22 + Math.sin(t) * 0.03, cy: 0.28, r: 0.45, c: "rgba(11,79,58,0.10)" },
            { cx: 0.78 + Math.cos(t * 0.7) * 0.025, cy: 0.68, r: 0.4, c: "rgba(176,141,87,0.06)" },
          ]
        : [
            { cx: 0.2 + Math.sin(t) * 0.03, cy: 0.22, r: 0.48, c: "rgba(196,220,208,0.22)" },
            { cx: 0.8 + Math.cos(t * 0.7) * 0.025, cy: 0.72, r: 0.42, c: "rgba(214,196,160,0.14)" },
            { cx: 0.55 + Math.sin(t * 0.5) * 0.04, cy: 0.48, r: 0.35, c: "rgba(252,251,248,0.4)" },
          ];

      for (const b of blobs) {
        const px = (b.cx + (pointer.x - 0.5) * 0.05) * w;
        const py = (b.cy + (pointer.y - 0.5) * 0.05) * h;
        const radius = Math.max(w, h) * b.r;
        const g = ctx.createRadialGradient(px, py, 0, px, py, radius);
        g.addColorStop(0, b.c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      const gx = pointer.x * w;
      const gy = pointer.y * h;
      const glow = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.min(w, h) * 0.22);
      glow.addColorStop(0, dark ? "rgba(122,186,158,0.05)" : "rgba(252,251,248,0.35)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / Math.max(w, 1);
      pointer.ty = e.clientY / Math.max(h, 1);
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        t0 = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    if (reduced) paintStatic();
    else raf = requestAnimationFrame(draw);

    addEventListener("resize", resize, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const mo = new MutationObserver(() => {
      if (reduced) paintStatic();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      mo.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
