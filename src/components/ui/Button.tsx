"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Кнопки в wellness-палитре: teal-gradient для главного действия,
// спокойные neutral-варианты для вторичных.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap " +
    "rounded-full text-sm font-medium tracking-tight transition-all " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 " +
    "focus-visible:ring-ink-200 disabled:opacity-50 disabled:pointer-events-none " +
    "ring-offset-cream",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-ink-800 to-ink-600 text-white shadow-soft hover:shadow-glow " +
          "hover:-translate-y-0.5 active:translate-y-0",
        secondary:
          "bg-white/85 text-ink-800 border border-ink-100 hover:bg-white hover:shadow-soft",
        ghost:
          "bg-transparent text-ink-800 hover:bg-ink-50/80",
        outline:
          "bg-transparent text-ink-600 border border-ink-200 hover:border-ink-400 hover:text-ink-800",
        teal:
          "bg-teal-accent text-ink-800 hover:brightness-105 hover:shadow-glow",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-6",
        lg: "h-14 px-8 text-base",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    if (asChild) {
      // Упрощённый asChild без зависимости @radix-ui/react-slot — просто мердж.
      const { children, ...rest } = props as ButtonProps & { children: React.ReactNode };
      return (
        <span
          className={cn(buttonVariants({ variant, size }), className)}
          // Через data-атрибут прокидываем «это Link-обёртка»; ребёнок — <Link>.
          data-as-child
          {...rest}
        >
          {children}
        </span>
      );
    }
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
