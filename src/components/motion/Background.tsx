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
};

/**
 * Premium light network: floating page cards + interconnecting nodes.
 * Clean ivory base — no grey radial washes. Pointer brightens nearby links.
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
      const density = lowPower || w < 768 ? 0.000018 : 0.000028;
      const count = Math.max(18, Math.min(56, Math.floor(area * density)));
      nodes = Array.from({ length: count }, (_, i) => {
        const kind: Node["kind"] = i % 7 === 0 ? "page" : "dot";
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          r: kind === "page" ? 0 : 1.2 + Math.random() * 1.6,
          kind,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.004,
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
      // Champagne parchment — warm, never grey
      ctx.fillStyle = isDark() ? "#0E1A17" : "#FFF8F0";
      ctx.fillRect(0, 0, w, h);
    };

    const linkDist = () => Math.min(180, Math.max(110, Math.min(w, h) * 0.18));

    const drawPage = (n: Node, dark: boolean) => {
      const pw = 28;
      const ph = 36;
      ctx.save();
      ctx.translate(n.x, n.y);
      ctx.rotate(n.rot);
      ctx.fillStyle = dark ? "rgba(255,248,240,0.05)" : "rgba(255,252,248,0.85)";
      ctx.strokeStyle = dark ? "rgba(196,164,110,0.35)" : "rgba(184,138,72,0.45)";
      ctx.lineWidth = 1;
      roundRect(ctx, -pw / 2, -ph / 2, pw, ph, 3);
      ctx.fill();
      ctx.stroke();
      // hairline “lines” on the page — warm cocoa, not grey
      ctx.strokeStyle = dark ? "rgba(255,248,240,0.14)" : "rgba(92,74,55,0.22)";
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const yy = -ph / 2 + 8 + i * 6;
        ctx.moveTo(-pw / 2 + 5, yy);
        ctx.lineTo(pw / 2 - 5, yy);
      }
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      if (!running) return;
      const dark = isDark();
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      fillBase();

      const maxD = linkDist();
      const maxD2 = maxD * maxD;

      // Drift + soft pointer attraction
      for (const n of nodes) {
        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 220 * 220 && d2 > 1) {
            const f = 0.00035;
            n.vx += dx * f;
            n.vy += dy * f;
          }
        }
        n.x += n.vx;
        n.y += n.vy;
        n.rot += n.vr;
        n.vx *= 0.995;
        n.vy *= 0.995;
        // Idle drift so the field never freezes
        n.vx += (Math.random() - 0.5) * 0.008;
        n.vy += (Math.random() - 0.5) * 0.008;
        const speed = Math.hypot(n.vx, n.vy);
        if (speed > 0.45) {
          n.vx = (n.vx / speed) * 0.45;
          n.vy = (n.vy / speed) * 0.45;
        }
        if (n.x < -40) n.x = w + 40;
        if (n.x > w + 40) n.x = -40;
        if (n.y < -40) n.y = h + 40;
        if (n.y > h + 40) n.y = -40;
      }

      // Connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > maxD2) continue;
          const d = Math.sqrt(d2);
          let alpha = (1 - d / maxD) * (dark ? 0.28 : 0.22);

          if (pointer.active) {
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            const pd = Math.hypot(pointer.x - mx, pointer.y - my);
            if (pd < 160) alpha += (1 - pd / 160) * 0.35;
          }

          const nearPage = a.kind === "page" || b.kind === "page";
          // Emerald + brass only — never cool grey
          ctx.strokeStyle = dark
            ? nearPage
              ? `rgba(196,164,110,${alpha})`
              : `rgba(122,186,158,${alpha})`
            : nearPage
              ? `rgba(184,138,72,${Math.min(1, alpha + 0.08)})`
              : `rgba(11,79,58,${Math.min(1, alpha + 0.06)})`;
          ctx.lineWidth = nearPage ? 1.15 : 0.9;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Nodes / pages
      for (const n of nodes) {
        if (n.kind === "page") {
          drawPage(n, dark);
        } else {
          let boost = 0;
          if (pointer.active) {
            const pd = Math.hypot(pointer.x - n.x, pointer.y - n.y);
            if (pd < 120) boost = (1 - pd / 120) * 0.45;
          }
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + boost * 1.2, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(122,186,158,${0.4 + boost})`
            : `rgba(11,79,58,${0.42 + boost})`;
          ctx.fill();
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
      // Static sparse constellation for reduced motion
      const dark = isDark();
      ctx.fillStyle = dark ? "rgba(122,186,158,0.25)" : "rgba(11,79,58,0.2)";
      for (let i = 0; i < 24; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      raf = requestAnimationFrame(draw);
    }

    addEventListener("resize", resize, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("pointerleave", onLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    const mo = new MutationObserver(() => {
      if (reduced) {
        fillBase();
      }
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
