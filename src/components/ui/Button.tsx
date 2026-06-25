import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber disabled:pointer-events-none disabled:opacity-50",
        {
          "bg-amber text-graphite hover:bg-amber/90": variant === "primary",
          "bg-titanium text-ivory hover:bg-titanium/90": variant === "secondary",
          "border border-amber text-amber hover:bg-amber/10": variant === "outline",
          "hover:bg-ivory/10 hover:text-ivory": variant === "ghost",
          "h-9 px-4 py-2 text-sm": size === "sm",
          "h-10 px-8 py-2": size === "md",
          "h-12 px-10 py-3 text-lg": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
