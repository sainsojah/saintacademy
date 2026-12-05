import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Primary: solid emerald + ivory text, brass hairline on hover.
 * Rounded-full pills for a premium agency feel.
 */
const buttonVariants = cva(
  "group/btn inline-flex items-center justify-center gap-gutter-sm whitespace-nowrap rounded-full font-body font-medium " +
    "transition-[transform,background-color,border-color,color,opacity,box-shadow] duration-state-change ease-state-change " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface " +
    "active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-on-primary hover:bg-primary/90 hover:shadow-[inset_0_0_0_1px_rgb(var(--brass)/0.55)]",
        secondary:
          "bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-brass/70 hover:bg-surface-bright",
        tonal:
          "bg-surface-container-low text-on-surface border border-outline-variant hover:border-primary/50 hover:bg-surface-container",
        outline: "border border-outline-variant bg-transparent text-on-surface hover:border-primary hover:text-primary",
        ghost: "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
        link: "text-primary underline-offset-4 hover:underline px-0 rounded-none",
        forest:
          "bg-on-forest text-forest hover:bg-on-forest/90 hover:shadow-[inset_0_0_0_1px_rgb(var(--brass)/0.55)]",
      },
      size: {
        sm: "px-3.5 py-1.5 text-label-sm",
        md: "px-5 py-2.5 text-label-lg",
        lg: "px-6 py-3.5 text-label-lg",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";

/** Icon that nudges right when its parent Button is hovered. */
const nudge = "transition-transform duration-state-change ease-state-change group-hover/btn:translate-x-0.5";

export { Button, buttonVariants, nudge };
