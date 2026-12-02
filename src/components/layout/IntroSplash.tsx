import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const ease = [0.2, 0.8, 0.2, 1] as const;
const NAME = "KEERTHANA";
const ZOOM_AT = 2500; // ms — when the name starts zooming through the screen
const DONE_AT = 3400; // ms — when the site takes over

const palette = ["#22e5ff", "#1fb6ff", "#2f8bff", "#3b5bff", "#6d5bff", "#0ea5e9", "#38bdf8", "#1d4ed8"];

/**
 * Cinematic intro: light ribbons rise, the name assembles in a tall condensed
 * typeface with a neon-blue gradient, then the camera zooms through it.
 */
const IntroSplash = ({ onDone }: { onDone: () => void }) => {
  const [phase, setPhase] = useState<"in" | "zoom">("in");

  const ribbons = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        left: 3 + (i / 33) * 94 + (Math.random() - 0.5) * 2,
        width: 2 + Math.random() * 10,
        color: palette[i % palette.length],
        delay: 0.05 + Math.random() * 0.6,
        opacity: 0.25 + Math.random() * 0.55,
      })),
    [],
  );

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => setPhase("zoom"), reduce ? 1400 : ZOOM_AT);
    const t2 = setTimeout(onDone, reduce ? 1500 : DONE_AT);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, [onDone]);

  const zoom = phase === "zoom";

  return (
    <motion.div
      key="intro"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-[100] overflow-hidden bg-[#02040a]"
      aria-label="Intro"
      role="presentation"
    >
      {/* light ribbons */}
      <motion.div
        className="absolute inset-0"
        animate={zoom ? { scale: 3, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.7, 0, 0.84, 0] }}
      >
        {ribbons.map((r, i) => (
          <motion.span
            key={i}
            className="absolute top-0 h-full origin-bottom rounded-full"
            style={{
              left: `${r.left}%`,
              width: r.width,
              background: `linear-gradient(to top, transparent, ${r.color} 35%, ${r.color} 65%, transparent)`,
              boxShadow: `0 0 18px ${r.color}`,
              filter: "blur(0.5px)",
            }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: [0, 1, 1], opacity: [0, r.opacity, r.opacity * 0.35] }}
            transition={{ duration: 1.6, delay: r.delay, ease, times: [0, 0.5, 1] }}
          />
        ))}
      </motion.div>

      {/* vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#02040a_75%)]" />

      {/* name */}
      <motion.div
        className="absolute inset-0 grid place-items-center"
        initial={{ scale: 1.06 }}
        animate={zoom ? { scale: 14, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={zoom ? { duration: 0.9, ease: [0.7, 0, 0.84, 0] } : { duration: 2.4, ease: "easeOut" }}
      >
        <div className="text-center">
          <h1 className="flex select-none font-cinema leading-[0.82] tracking-[0.06em] text-[clamp(2.75rem,9vw,5.5rem)]">
            {NAME.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block origin-bottom bg-[linear-gradient(180deg,#b9fbff_0%,#22e5ff_30%,#2f8bff_62%,#1b2fb8_100%)] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(34,229,255,0.45)]"
                initial={{ scaleY: 0, opacity: 0, filter: "brightness(3)" }}
                animate={{ scaleY: 1, opacity: 1, filter: "brightness(1)" }}
                transition={{ delay: 0.35 + i * 0.07, duration: 0.6, ease }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, letterSpacing: "1.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.55em" }}
            transition={{ delay: 1.25, duration: 1, ease }}
            className="mt-2 pl-[0.55em] font-cinema text-[clamp(0.75rem,1.4vw,1rem)] text-white/85"
          >
            AI / ML ENGINEER
          </motion.p>
        </div>
      </motion.div>

      {/* flash on zoom */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,229,255,0.55),transparent_60%)]"
        initial={{ opacity: 0 }}
        animate={zoom ? { opacity: [0, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 0.9, times: [0, 0.6, 1] }}
      />
    </motion.div>
  );
};

export default IntroSplash;
