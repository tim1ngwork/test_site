import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      aria-invalid={invalid || undefined}
      className={cn(
        "flex h-11 w-full rounded-xl border bg-white/80 px-4 text-sm",
        "placeholder:text-ink-400 text-ink-800",
        "transition-colors focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-ink-200 focus-visible:border-ink-400",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        invalid ? "border-red-400" : "border-ink-100",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, ...props }, ref) => (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(
        "flex min-h-[140px] w-full rounded-xl border bg-white/80 px-4 py-3 text-sm",
        "placeholder:text-ink-400 text-ink-800 resize-y",
        "transition-colors focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-ink-200 focus-visible:border-ink-400",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        invalid ? "border-red-400" : "border-ink-100",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-medium text-ink-800 leading-none mb-2 inline-block",
      className,
    )}
    {...props}
  />
));
Label.displayName = "Label";
