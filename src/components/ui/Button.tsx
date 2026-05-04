import React from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex tracking-wide items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-rose-gold text-white hover:bg-rose-gold-light": variant === "primary",
            "bg-charcoal text-white hover:bg-charcoal/90": variant === "secondary",
            "border border-rose-gold text-rose-gold hover:bg-rose-gold/10": variant === "outline",
            "hover:bg-rose-gold/10 text-charcoal": variant === "ghost",
            "h-9 px-4 text-sm": size === "sm",
            "h-11 px-6 text-base": size === "md",
            "h-12 px-8 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
