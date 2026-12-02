import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

/** "01 · About" eyebrow + title + optional description used at the top of every section. */
export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 md:mb-12", className)}>
      <Reveal>
        <p className="mb-4 inline-flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brand">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-primary" />
          {index} · {label}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
