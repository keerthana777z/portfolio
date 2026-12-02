import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card frame for one interest mini-game ("quest · Chess" header + status pill). */
export default function QuestCard({
  title,
  tag,
  done,
  children,
  className,
}: {
  title: string;
  tag: string;
  done?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-card to-card/60 transition-colors",
        done && "border-primary/50",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b px-4 py-2.5">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
          quest · <span className="text-foreground">{title}</span>
        </p>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-wider",
            done ? "bg-primary text-primary-foreground" : "border text-muted-foreground",
          )}
        >
          {done ? "complete" : tag}
        </span>
      </div>
      <div className="relative flex-1 p-4">{children}</div>
    </div>
  );
}
