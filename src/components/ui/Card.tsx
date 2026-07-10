import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Минималистичные плоские карточки в премиальной палитре:
 * мягкая тень, тонкая граница, акцентная подсветка при наведении.
 */

export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative rounded-xl2 border border-ink-100/70 bg-white/90 backdrop-blur",
      "shadow-soft transition-shadow hover:shadow-glow",
      className,
    )}
    {...props}
  />
));
Card.displayName = "Card";

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("p-6 border-b border-ink-100/60", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

export const CardBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6", className)} {...props} />
));
CardBody.displayName = "CardBody";

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "p-6 border-t border-ink-100/60 flex items-center justify-between",
      className,
    )}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";
