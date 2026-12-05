import { useRef, type ReactNode, type MouseEvent } from "react";
import { prefersReducedMotion } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/** Subtle 3D tilt with a soft light sheen that follows the pointer. */
export function TiltCard({ children, className, maxTilt = 5 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * maxTilt;
    const ry = (px - 0.5) * maxTilt;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    el.style.setProperty("--sheen-x", `${px * 100}%`);
    el.style.setProperty("--sheen-y", `${py * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn(
        "relative h-full transition-transform duration-200 ease-out will-change-transform [transform-style:preserve-3d]",
        "before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-200",
        "before:bg-[radial-gradient(circle_at_var(--sheen-x,50%)_var(--sheen-y,50%),rgba(252,251,248,0.35),transparent_55%)]",
        "hover:before:opacity-100",
        className,
      )}
    >
      {children}
    </div>
  );
}
