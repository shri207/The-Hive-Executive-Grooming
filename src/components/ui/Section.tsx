import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  children: React.ReactNode;
}

export function Section({ className, id, children, ...props }: SectionProps) {
  return (
    <section id={id} className={cn("py-24 md:py-32", className)} {...props}>
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  className,
}: {
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-16 md:mb-24 flex flex-col gap-4", className)}>
      <h2 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-ivory uppercase">
        {title}
      </h2>
      {subtitle && (
        <p className="text-steel max-w-2xl text-lg md:text-xl">
          {subtitle}
        </p>
      )}
      <div className="h-px w-full bg-gradient-to-r from-amber/50 to-transparent mt-4" />
    </div>
  );
}
