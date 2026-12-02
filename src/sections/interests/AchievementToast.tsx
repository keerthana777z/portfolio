import { AnimatePresence, motion } from "framer-motion";
import { Trophy } from "lucide-react";

/** Pop-up at the bottom of the screen when a badge is unlocked. */
export default function AchievementToast({ name }: { name: string | null }) {
  return (
    <AnimatePresence>
      {name && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          className="neon-box fixed inset-x-0 bottom-6 z-[80] mx-auto flex w-fit items-center gap-3 rounded-xl border bg-card/95 px-4 py-3 backdrop-blur"
          role="status"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary/20">
            <Trophy className="h-4 w-4 text-brand" />
          </span>
          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">achievement unlocked</p>
            <p className="text-sm font-semibold">{name}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
