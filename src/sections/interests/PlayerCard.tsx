import { motion } from "framer-motion";
import { Lock, Zap, type LucideIcon } from "lucide-react";
import { profile } from "@/data";
import { cn } from "@/lib/utils";

export type Badge = { id: string; name: string; desc: string; icon: LucideIcon; ok: boolean };

/** "Player 1" banner: avatar with level, XP bar and achievement badges. */
export default function PlayerCard({ xp, xpMax, level, badges }: { xp: number; xpMax: number; level: number; badges: Badge[] }) {
  const unlocked = badges.filter((b) => b.ok).length;
  return (
    <div className="neon-box mb-4 grid gap-5 rounded-2xl border bg-gradient-to-r from-card via-card to-primary/10 p-5 md:grid-cols-[auto_1fr_auto] md:items-center">
      <div className="flex items-center gap-4">
        <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent font-display text-lg font-bold text-primary-foreground">
          {profile.initials}
          <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-background px-1.5 py-0.5 font-mono text-[0.55rem] font-bold text-brand ring-1 ring-primary/50">
            LV {level}
          </span>
        </div>
        <div>
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">player 1</p>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="text-xs text-muted-foreground">Class: AI Engineer · Martial Artist</p>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between font-mono text-[0.7rem]">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Zap className="h-3.5 w-3.5 text-brand" /> XP
          </span>
          <span>
            <span className="text-brand">{xp}</span> / {xpMax}
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-primary shadow-[0_0_12px_hsl(var(--primary))]"
            animate={{ width: `${(xp / xpMax) * 100}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </div>
      </div>

      <div>
        <p className="mb-1.5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
          achievements {unlocked}/{badges.length}
        </p>
        <div className="flex gap-1.5">
          {badges.map((b) => (
            <span
              key={b.id}
              title={`${b.name} — ${b.desc}`}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-lg border transition-all duration-500",
                b.ok ? "border-primary bg-primary/15 shadow-[0_0_14px_-2px_hsl(var(--primary))]" : "opacity-50",
              )}
            >
              {b.ok ? <b.icon className="h-4 w-4 text-brand" /> : <Lock className="h-3.5 w-3.5 text-muted-foreground" />}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
