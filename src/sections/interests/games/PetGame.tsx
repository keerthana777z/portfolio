import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Dog, Heart } from "lucide-react";

/** Pets quest: tap the dog and hearts float up. */
export default function PetGame({ pets, onPet }: { pets: number; onPet: () => void }) {
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);
  const pet = () => {
    onPet();
    const id = Date.now() + Math.random();
    setHearts((h) => [...h, { id, x: (Math.random() - 0.5) * 60 }]);
    setTimeout(() => setHearts((h) => h.filter((v) => v.id !== id)), 1100);
  };
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3">
      <div className="relative">
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.span
              key={h.id}
              className="pointer-events-none absolute left-1/2 top-0"
              initial={{ opacity: 1, y: 0, x: h.x, scale: 0.6 }}
              animate={{ opacity: 0, y: -60, scale: 1.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
            </motion.span>
          ))}
        </AnimatePresence>
        <motion.button
          onClick={pet}
          whileTap={{ scale: 0.9, rotate: -6 }}
          className="grid h-24 w-24 place-items-center rounded-full border-2 border-primary/40 bg-gradient-to-br from-primary/20 to-accent/10 shadow-[0_0_30px_-8px_hsl(var(--primary))]"
          aria-label="Pet the dog"
        >
          <Dog className="h-12 w-12 text-brand" strokeWidth={1.5} />
        </motion.button>
      </div>
      <p className="text-xs text-muted-foreground">
        Tap to pet · <span className="text-foreground">{pets}</span> {pets === 1 ? "pat" : "pats"}
      </p>
    </div>
  );
}
