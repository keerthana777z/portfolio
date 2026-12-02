import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card with a soft glow that follows the cursor. */
export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
} & Record<string, unknown>) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onPointerMove={onMove} className={cn("card-surface spotlight", className)} {...rest}>
      {children}
    </Tag>
  );
}
