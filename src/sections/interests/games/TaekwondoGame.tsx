import { AnimatePresence, motion } from "framer-motion";
import TaekwondoKick from "@/components/visuals/TaekwondoKick";

/** Taekwondo quest: hit KICK! to make the figure kick and build a combo. */
export default function TaekwondoGame({
  kicks,
  combo,
  fast,
  onKick,
}: {
  kicks: number;
  combo: number;
  fast: boolean;
  onKick: () => void;
}) {
  const stats: [string, string | number][] = [
    ["belt", "BLACK"],
    ["kicks", kicks],
    ["combo", `×${combo}`],
  ];
  return (
    <div className="grid items-center gap-4 sm:grid-cols-[1.2fr_1fr]">
      <TaekwondoKick fast={fast} className="h-52 w-full" />
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2 text-center">
          {stats.map(([k, v]) => (
            <div key={k} className="rounded-lg border bg-background/50 py-2">
              <p className="font-mono text-[0.6rem] uppercase text-muted-foreground">{k}</p>
              <p className="font-display text-base font-bold">{v}</p>
            </div>
          ))}
        </div>
        <motion.button
          onClick={onKick}
          whileTap={{ scale: 0.94 }}
          className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-accent to-primary py-3 font-display text-lg font-bold tracking-wider text-primary-foreground shadow-[0_0_30px_-6px_hsl(var(--primary))]"
        >
          KICK!
        </motion.button>
        <p className="text-xs text-muted-foreground">Hit 5 in a row for a combo.</p>
        <AnimatePresence>
          {combo >= 2 && (
            <motion.p
              key={combo}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              className="neon absolute right-5 top-14 font-display text-2xl font-extrabold italic text-brand"
            >
              {combo} HIT COMBO!
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
