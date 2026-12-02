import { useMemo, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/common";
import { projectFilters, projects, type Project, type ProjectFilter } from "@/data";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";

const ProjectsSection = ({ onOpen }: { onOpen: (slug: string) => void }) => {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const list = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.filters.includes(filter))),
    [filter],
  );

  // Repeat short lists so the train always fills the screen, then double it for a seamless loop.
  const base = useMemo(() => {
    const out: Project[] = [];
    while (out.length < 6) out.push(...list);
    return out;
  }, [list]);
  const loop = [...base, ...base];

  return (
    <section id="projects" className="section overflow-hidden">
      <style>{`@keyframes project-train { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Projects"
          title="Things I've built."
          description="GenAI, healthcare AI, graph ML and systems — hover to pause, click any card for the full case study."
        />
      </div>

      {/* The train */}
      <Reveal>
        <div className="mask-fade-x group/train relative overflow-hidden motion-reduce:overflow-x-auto">
          <div
            key={filter}
            className="flex w-max gap-5 py-4 pr-5 [animation:project-train_var(--dur)_linear_infinite] group-hover/train:[animation-play-state:paused] group-focus-within/train:[animation-play-state:paused]"
            style={{ "--dur": `${base.length * 6}s` } as CSSProperties}
          >
            {loop.map((p, i) => (
              <ProjectCard key={`${p.slug}-${i}`} project={p} onOpen={() => onOpen(p.slug)} hidden={i >= list.length} />
            ))}
          </div>
        </div>
      </Reveal>

      {/* Filters below the train */}
      <div className="container-x">
        <div className="mt-6 flex flex-col items-center gap-3">
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap justify-center gap-2">
            {projectFilters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative rounded-full border px-4 py-1.5 text-sm transition-colors",
                  filter === f ? "border-transparent text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary shadow-[0_0_20px_-4px_hsl(var(--primary))]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative font-medium">{f}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Showing {list.length} {list.length === 1 ? "project" : "projects"} ·{" "}
            <a
              href="https://github.com/keerthana777z?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline"
            >
              all repositories on GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
