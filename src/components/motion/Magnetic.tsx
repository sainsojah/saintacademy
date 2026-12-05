import { useRef, type ReactNode, type MouseEvent } from "react";
import { prefersReducedMotion } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/** Pulls the visual shell toward the pointer; the click target stays in place. */
export function Magnetic({ children, className, strength = 0.28 }: Props) {
  const shell = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || !matchMedia("(pointer: fine)").matches) return;
    const el = shell.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
  };

  const onLeave = () => {
    if (shell.current) shell.current.style.transform = "translate3d(0,0,0)";
  };

  return (
    <div className={cn("relative inline-flex", className)} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div ref={shell} className="inline-flex transition-transform duration-200 ease-out will-change-transform">
        {children}
      </div>
    </div>
  );
}
