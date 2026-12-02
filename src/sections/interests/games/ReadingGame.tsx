import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { books } from "../quests";

/** Reading quest: pull books off the shelf. */
export default function ReadingGame({ read, onRead }: { read: Set<number>; onRead: (i: number) => void }) {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex h-32 items-end justify-center gap-2 border-b-4 border-primary/30 pb-0.5">
        {books.map((b, i) => (
          <motion.button
            key={b.label}
            onClick={() => onRead(i)}
            animate={{ y: read.has(i) ? -10 : 0 }}
            whileHover={{ y: read.has(i) ? -12 : -4 }}
            className={cn(
              "relative grid w-9 place-items-center rounded-sm bg-gradient-to-b shadow-md",
              b.color,
              read.has(i) && "shadow-[0_0_16px_hsl(var(--primary)/0.8)]",
            )}
            style={{ height: b.h }}
            aria-label={`Read ${b.label}`}
          >
            <span className="font-mono text-[0.58rem] font-semibold uppercase tracking-wider text-white [writing-mode:vertical-rl]">
              {b.label}
            </span>
            {read.has(i) && <Check className="absolute -top-5 h-3.5 w-3.5 text-brand" />}
          </motion.button>
        ))}
      </div>
      <div>
        <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
          <motion.div className="h-full rounded-full bg-primary" animate={{ width: `${(read.size / books.length) * 100}%` }} />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Pull a book off the shelf — {read.size}/{books.length} read.</p>
      </div>
    </div>
  );
}
