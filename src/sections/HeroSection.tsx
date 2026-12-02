import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, Cpu, Gamepad2, Github, Linkedin, Mail, Rocket, Smile, Trophy } from "lucide-react";
import NeuralCanvas from "@/components/visuals/NeuralCanvas";
import { scrollToId } from "@/lib/scroll";
import { launcher, profile } from "@/data";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.8, 0.2, 1] as const;
const icons = { smile: Smile, briefcase: Briefcase, rocket: Rocket, cpu: Cpu, trophy: Trophy, gamepad: Gamepad2 };

const HeroSection = () => {
  return (
    <section id="home" className="relative isolate flex min-h-[92svh] items-center overflow-hidden pb-16 pt-28">
      <div className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute left-1/2 top-[-25%] h-[640px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent)/0.20),transparent)]" />
        <NeuralCanvas className="absolute inset-0 h-full w-full opacity-50" />
      </div>

      <div className="container-x text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs backdrop-blur"
        >
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-signal" />
          <span className="text-muted-foreground">Currently</span>
          <span className="font-medium">
            {profile.currently.title} @ {profile.currently.company}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="text-5xl font-bold tracking-tight md:text-6xl"
        >
          {profile.fullName}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease }}
          className="text-gradient neon mt-3 text-xl font-semibold md:text-2xl"
        >
          AI / ML Engineer
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease }}
          className="mx-auto mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground"
        >
          {profile.heroIntro}
        </motion.p>

        {/* Section picker — small app-style icons */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
        >
          where would you like to go?
        </motion.p>
        <div className="mx-auto mt-6 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-5 sm:gap-x-8">
          {launcher.map((l, i) => {
            const Icon = icons[l.icon];
            return (
              <motion.button
                key={l.id}
                onClick={() => scrollToId(l.id)}
                initial={{ opacity: 0, y: 16, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.45 + i * 0.07 }}
                className="group flex w-16 flex-col items-center gap-2 outline-none sm:w-[72px]"
              >
                <motion.span
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
                  className="relative block"
                >
                  <span
                    className={cn(
                      "relative grid h-14 w-14 place-items-center overflow-hidden rounded-[18px] bg-gradient-to-br shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)] ring-1 ring-white/20 transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_28px_-4px_hsl(var(--primary)/0.8)] group-focus-visible:ring-2 group-focus-visible:ring-primary sm:h-16 sm:w-16",
                      l.tone,
                    )}
                  >
                    {/* glossy highlight */}
                    <span className="absolute -left-2 -top-3 h-9 w-16 rotate-[-18deg] rounded-full bg-white/35 blur-[6px]" />
                    <Icon
                      className="relative h-7 w-7 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] sm:h-8 sm:w-8"
                      strokeWidth={2}
                      fill="rgba(255,255,255,0.22)"
                    />
                  </span>
                  {/* little sparkle */}
                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rotate-45 rounded-[2px] bg-white opacity-0 shadow-[0_0_8px_white] transition-opacity duration-300 group-hover:opacity-90" />
                </motion.span>
                <span className="text-[0.72rem] font-medium text-foreground/80 transition-colors group-hover:text-foreground">
                  {l.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Resume <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button onClick={() => scrollToId("contact")} className="btn-ghost">
            <Mail className="h-3.5 w-3.5" /> Contact
          </button>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded-lg border text-muted-foreground transition-colors hover:border-primary hover:text-brand"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded-lg border text-muted-foreground transition-colors hover:border-primary hover:text-brand"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
