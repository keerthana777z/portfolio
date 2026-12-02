import { ArrowUpRight, Github, Star } from "lucide-react";
import type { Project } from "@/data";
import ProjectCover from "./ProjectCover";

/** Fixed-size project card used in the scrolling train. `hidden` marks the duplicate copies used for looping. */
export default function ProjectCard({ project, onOpen, hidden }: { project: Project; onOpen: () => void; hidden?: boolean }) {
  return (
    <article
      aria-hidden={hidden || undefined}
      className="group flex h-[420px] w-[290px] shrink-0 flex-col overflow-hidden rounded-2xl border bg-gradient-to-b from-card to-card/70 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-[0_0_32px_-8px_hsl(var(--primary)/0.6)] sm:w-[320px]"
    >
      <button
        onClick={onOpen}
        tabIndex={hidden ? -1 : 0}
        className="relative block h-[176px] shrink-0 overflow-hidden border-b"
        aria-label={`Open ${project.title}`}
      >
        <ProjectCover project={project} fit="contain" />
        {project.featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/85 px-2 py-0.5 text-[0.65rem] font-medium backdrop-blur">
            <Star className="h-3 w-3 fill-amber-300 text-amber-300" /> Featured
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex flex-wrap gap-1">
          {project.filters.slice(0, 2).map((f) => (
            <span key={f} className="rounded-full bg-primary/10 px-2 py-0.5 text-[0.62rem] font-medium text-brand">
              {f}
            </span>
          ))}
        </div>
        <h3 className="line-clamp-2 text-[0.98rem] font-semibold leading-snug">{project.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground">{project.tagline}</p>

        <div className="mt-auto">
          {project.metrics ? (
            <dl className="flex gap-4">
              {project.metrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <dd className="font-display text-base font-semibold text-brand">{m.value}</dd>
                  <dt className="text-[0.6rem] text-muted-foreground">{m.label}</dt>
                </div>
              ))}
            </dl>
          ) : (
            <div className="flex flex-wrap gap-1">
              {project.stack.slice(0, 3).map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          )}
          <div className="mt-3 flex items-center justify-between border-t pt-3">
            <button
              onClick={onOpen}
              tabIndex={hidden ? -1 : 0}
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground/80 transition-colors hover:text-brand"
            >
              View details <ArrowUpRight className="h-3 w-3" />
            </button>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={hidden ? -1 : 0}
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label={`${project.title} on GitHub`}
              >
                <Github className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
