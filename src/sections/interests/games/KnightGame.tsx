import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** Chess quest: move a knight around a 5×5 board using legal L-shaped jumps. */
const N = 5;
const jumps = [
  [1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1],
];

export default function KnightGame({ onMove }: { onMove: () => void }) {
  const [pos, setPos] = useState({ c: 0, r: 4 });
  const legal = jumps
    .map(([dc, dr]) => ({ c: pos.c + dc, r: pos.r + dr }))
    .filter((p) => p.c >= 0 && p.c < N && p.r >= 0 && p.r < N);
  const cell = 34;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative rounded-lg ring-1 ring-primary/30" style={{ width: cell * N, height: cell * N }}>
        {Array.from({ length: N * N }, (_, k) => {
          const c = k % N;
          const r = Math.floor(k / N);
          const isLegal = legal.some((p) => p.c === c && p.r === r);
          return (
            <button
              key={k}
              aria-label={isLegal ? `Move knight to ${"abcde"[c]}${N - r}` : undefined}
              disabled={!isLegal}
              onClick={() => {
                setPos({ c, r });
                onMove();
              }}
              className={cn(
                "absolute grid place-items-center",
                (c + r) % 2 ? "bg-primary/20" : "bg-secondary",
                isLegal && "cursor-pointer hover:bg-primary/50",
              )}
              style={{ width: cell, height: cell, left: c * cell, top: r * cell }}
            >
              {isLegal && <span className="h-2 w-2 animate-pulse rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />}
            </button>
          );
        })}
        <motion.span
          className="pointer-events-none absolute grid place-items-center text-2xl leading-none text-foreground drop-shadow-[0_0_8px_hsl(var(--primary))]"
          style={{ width: cell, height: cell }}
          animate={{ left: pos.c * cell, top: pos.r * cell }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          ♞
        </motion.span>
      </div>
      <p className="text-center text-xs text-muted-foreground">Click a glowing square to move the knight.</p>
    </div>
  );
}
