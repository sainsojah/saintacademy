import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/hooks/use-scroll";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  kind: "dot" | "page";
  rot: number;
  vr: number;
  size: number;
};

/**
 * Soft sage-mist gallery base + clearly visible floating pages
 * and interconnecting emerald/brass nodes. No cream, no grey wash.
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
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let nodes: Node[] = [];
    const lowPower =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory !== undefined &&
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory || 8) <= 4;

    const isDark = () => document.documentElement.classList.contains("dark");

    const seed = () => {
      const area = w * h;
      // Denser field so the animation reads clearly (not a flat color slab)
      const density = lowPower || w < 768 ? 0.000032 : 0.000048;
      const count = Math.max(28, Math.min(72, Math.floor(area * density)));
      nodes = Array.from({ length: count }, (_, i) => {
        const kind: Node["kind"] = i % 5 === 0 ? "page" : "dot";
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: kind === "page" ? 0 : 1.6 + Math.random() * 2.2,
          kind,
          rot: (Math.random() - 0.5) * 0.35,
          vr: (Math.random() - 0.5) * 0.006,
          size: 0.85 + Math.random() * 0.55,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, lowPower || window.innerWidth < 768 ? 1 : 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const fillBase = () => {
      // Soft sage-mist white — fresh, not cream / beige / grey
      ctx.fillStyle = isDark() ? "#0E1A17" : "#F5F9F7";
      ctx.fillRect(0, 0, w, h);
    };

    const linkDist = () => Math.min(210, Math.max(130, Math.min(w, h) * 0.22));

    const drawPage = (n: Node, dark: boolean) => {
      const pw = 36 * n.size;
      const ph = 46 * n.size;
      ctx.save();
      ctx.translate(n.x, n.y);
      ctx.rotate(n.rot);
      // Soft shadow so pages float
      if (!dark) {
        ctx.fillStyle = "rgba(11,79,58,0.08)";
        roundRect(ctx, -pw / 2 + 2, -ph / 2 + 3, pw, ph, 4);
        ctx.fill();
      }
      ctx.fillStyle = dark ? "rgba(20,40,34,0.55)" : "rgba(255,255,255,0.92)";
      ctx.strokeStyle = dark ? "rgba(196,164,110,0.45)" : "rgba(11,79,58,0.35)";
      ctx.lineWidth = 1.25;
      roundRect(ctx, -pw / 2, -ph / 2, pw, ph, 4);
      ctx.fill();
      ctx.stroke();
      // Title bar accent
      ctx.fillStyle = dark ? "rgba(122,186,158,0.25)" : "rgba(11,79,58,0.1)";
      roundRect(ctx, -pw / 2, -ph / 2, pw, 8, 4);
      ctx.fill();
      ctx.fillRect(-pw / 2, -ph / 2 + 4, pw, 4);
      // Content lines — emerald, not grey
      ctx.strokeStyle = dark ? "rgba(196,164,110,0.35)" : "rgba(11,79,58,0.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const yy = -ph / 2 + 14 + i * 7;
        const end = i === 3 ? pw * 0.2 : pw / 2 - 6;
        ctx.moveTo(-pw / 2 + 6, yy);
        ctx.lineTo(end, yy);
      }
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      if (!running) return;
      const dark = isDark();
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;

      fillBase();

      const maxD = linkDist();
      const maxD2 = maxD * maxD;

      for (const n of nodes) {
        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 260 * 260 && d2 > 1) {
            n.vx += dx * 0.00045;
            n.vy += dy * 0.00045;
          }
        }
        n.x += n.vx;
        n.y += n.vy;
        n.rot += n.vr;
        n.vx *= 0.994;
        n.vy *= 0.994;
        n.vx += (Math.random() - 0.5) * 0.012;
        n.vy += (Math.random() - 0.5) * 0.012;
        const speed = Math.hypot(n.vx, n.vy);
        const cap = n.kind === "page" ? 0.55 : 0.65;
        if (speed > cap) {
          n.vx = (n.vx / speed) * cap;
          n.vy = (n.vy / speed) * cap;
        }
        if (n.x < -50) n.x = w + 50;
        if (n.x > w + 50) n.x = -50;
        if (n.y < -50) n.y = h + 50;
        if (n.y > h + 50) n.y = -50;
      }

      // Connections first (under nodes)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > maxD2) continue;
          const d = Math.sqrt(d2);
          let alpha = (1 - d / maxD) * (dark ? 0.4 : 0.38);

          if (pointer.active) {
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            const pd = Math.hypot(pointer.x - mx, pointer.y - my);
            if (pd < 180) alpha += (1 - pd / 180) * 0.45;
          }

          const nearPage = a.kind === "page" || b.kind === "page";
          ctx.strokeStyle = dark
            ? nearPage
              ? `rgba(196,164,110,${alpha})`
              : `rgba(122,186,158,${alpha})`
            : nearPage
              ? `rgba(184,138,72,${alpha})`
              : `rgba(11,79,58,${alpha})`;
          ctx.lineWidth = nearPage ? 1.35 : 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        if (n.kind === "page") {
          drawPage(n, dark);
        } else {
          let boost = 0;
          if (pointer.active) {
            const pd = Math.hypot(pointer.x - n.x, pointer.y - n.y);
            if (pd < 140) boost = (1 - pd / 140) * 0.55;
          }
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + boost * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(122,186,158,${0.55 + boost})`
            : `rgba(11,79,58,${0.55 + boost})`;
          ctx.fill();
          // Tiny brass ring on boosted nodes
          if (boost > 0.15) {
            ctx.strokeStyle = dark ? `rgba(196,164,110,${0.5 + boost})` : `rgba(184,138,72,${0.45 + boost})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r + 3 + boost * 2, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
      pointer.tx = -9999;
      pointer.ty = -9999;
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    if (reduced) {
      fillBase();
      const dark = isDark();
      // Static pages + nodes so reduced-motion still feels designed
      for (let i = 0; i < 8; i++) {
        const n: Node = {
          x: (w * (i + 1)) / 9,
          y: h * (0.25 + (i % 3) * 0.22),
          vx: 0,
          vy: 0,
          r: 2,
          kind: i % 2 === 0 ? "page" : "dot",
          rot: -0.08 + (i % 3) * 0.06,
          vr: 0,
          size: 1,
        };
        if (n.kind === "page") drawPage(n, dark);
        else {
          ctx.fillStyle = dark ? "rgba(122,186,158,0.5)" : "rgba(11,79,58,0.5)";
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      raf = requestAnimationFrame(draw);
    }

    addEventListener("resize", resize, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerleave", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const mo = new MutationObserver(() => {
      if (reduced) fillBase();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerleave", onLeave);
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

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
