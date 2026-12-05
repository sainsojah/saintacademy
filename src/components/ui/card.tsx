import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Flat ivory cards: 1px warm borders, soft lift on hover. No heavy shadows.
 */
const cardVariants = cva("rounded-lg border bg-card text-card-foreground", {
  variants: {
    variant: {
      static: "border-outline-variant",
      interactive:
        "border-outline-variant transition-[border-color,background-color,transform,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-brass/60 hover:bg-surface-bright hover:shadow-[0_12px_28px_-18px_rgb(19_24_27/0.25)]",
      featured: "border-primary border-[1.5px] bg-surface-bright shadow-[0_16px_40px_-24px_rgb(11_79_58/0.35)]",
      lift: "border-outline-variant transition-[border-color,transform,box-shadow] duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:border-brass/50 hover:shadow-[0_12px_28px_-18px_rgb(19_24_27/0.2)]",
    },
  },
  defaultVariants: { variant: "static" },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {}

const Card = React.forwardRef<HTMLDivElement, CardProps>(({ className, variant, ...props }, ref) => (
  <div ref={ref} className={cn(cardVariants({ variant }), className)} {...props} />
));
Card.displayName = "Card";

export { Card, cardVariants };
