import { useState } from "react";
import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import { cn } from "@/lib/utils";
import { places } from "../quests";

/** Travel quest: fly the plane to each destination pin. */
export default function TravelGame({ visited, onVisit }: { visited: Set<string>; onVisit: (id: string) => void }) {
  const [at, setAt] = useState({ x: 48, y: 50 });
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="relative h-40 overflow-hidden rounded-xl border bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.10),transparent_70%)]">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
          {places.map((p) => (
            <line key={p.id} x1="48" y1="50" x2={p.x} y2={p.y} stroke="hsl(var(--primary) / 0.3)" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {places.map((p) => {
          const seen = visited.has(p.id);
          return (
            <button
              key={p.id}
              onClick={() => {
                setAt({ x: p.x, y: p.y });
                onVisit(p.id);
              }}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              aria-label={`Travel to ${p.label}`}
            >
              <span
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border bg-background transition-all group-hover:scale-110",
                  seen ? "border-primary shadow-[0_0_14px_hsl(var(--primary)/0.8)]" : "border-border",
                )}
              >
                <p.icon className={cn("h-4 w-4", seen ? "text-brand" : "text-muted-foreground")} />
              </span>
            </button>
          );
        })}
        <motion.span
          className="pointer-events-none absolute"
          style={{ x: "-50%", y: "-50%" }}
          animate={{ left: `${at.x}%`, top: `${at.y}%` }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <Plane className="h-5 w-5 rotate-45 text-brand drop-shadow-[0_0_6px_hsl(var(--primary))]" />
        </motion.span>
      </div>
      <p className="text-xs text-muted-foreground">
        Fly to every destination — {visited.size}/{places.length} visited.
      </p>
    </div>
  );
}
