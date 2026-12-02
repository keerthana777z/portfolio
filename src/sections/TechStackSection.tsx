import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpenCheck, Boxes, Cpu, Database, GitBranch, Layers, Network, Workflow } from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/common";
import { csFundamentals, techStack, type TechItem } from "@/data";
import { cn } from "@/lib/utils";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
const fundamentalIcons = [Layers, Boxes, Cpu, Network, Database, Workflow, GitBranch, BookOpenCheck];

function TechTile({ item }: { item: TechItem }) {
  const [broken, setBroken] = useState(false);
  const initials = item.name
    .replace(/[^A-Za-z0-9+ ]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <div className="group flex flex-col items-center gap-2.5 rounded-xl border bg-card/60 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_24px_-8px_hsl(var(--primary)/0.7)]">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-black/5">
        {item.icon && !broken ? (
          <img
            src={`${DEVICON}/${item.icon}.svg`}
            alt=""
            loading="lazy"
            className="h-7 w-7 object-contain"
            onError={() => setBroken(true)}
          />
        ) : (
          <span className="font-display text-sm font-bold text-slate-800">{initials}</span>
        )}
      </span>
      <span className="text-xs font-medium text-foreground/90">{item.name}</span>
    </div>
  );
}

const TechStackSection = () => {
  const [active, setActive] = useState(techStack[0].id);
  const cat = techStack.find((c) => c.id === active)!;

  return (
    <section id="stack" className="section">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Tech Stack"
          title="The toolkit — from CS fundamentals to production ML."
          description="Languages, frameworks and infrastructure I use, plus the computer-science foundations every engineer needs."
        />

        <Reveal>
          <div role="tablist" aria-label="Tech categories" className="mb-6 flex flex-wrap gap-2">
            {techStack.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "relative rounded-full border px-4 py-1.5 text-sm transition-colors",
                  active === c.id ? "border-transparent text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === c.id && (
                  <motion.span
                    layoutId="stack-tab"
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-[0_0_20px_-4px_hsl(var(--primary))]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative font-medium">{c.label}</span>
                <span className="relative ml-1.5 text-[0.7rem] opacity-70">{c.items.length}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <SpotlightCard className="p-5 md:p-6">
          <p className="mb-5 text-sm text-muted-foreground">{cat.blurb}</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6"
            >
              {cat.items.map((item) => (
                <TechTile key={item.name} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>

        <Reveal className="mt-12">
          <h3 className="mb-5 text-lg font-semibold">Core CS fundamentals</h3>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {csFundamentals.map((f, i) => {
            const Icon = fundamentalIcons[i % fundamentalIcons.length];
            return (
              <Reveal key={f.name} delay={0.04 * i}>
                <SpotlightCard className="group h-full p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/25 to-accent/10 ring-1 ring-primary/30 transition-transform group-hover:scale-110">
                      <Icon className="h-4 w-4 text-brand" />
                    </span>
                    <h4 className="text-sm font-semibold leading-snug">{f.name}</h4>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">{f.note}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
