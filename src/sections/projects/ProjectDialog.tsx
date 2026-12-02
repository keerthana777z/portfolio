import { ArrowUpRight, Github } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/data";
import ProjectCover from "./ProjectCover";

/** Case-study popup opened from a project card or the command menu. */
export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto rounded-2xl p-0 sm:rounded-2xl">
        {project && (
          <>
            <div className="group aspect-[16/8] overflow-hidden border-b">
              <ProjectCover project={project} fit="contain" />
            </div>
            <div className="p-5 md:p-7">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {project.filters.map((f) => (
                  <span key={f} className="chip">
                    {f}
                  </span>
                ))}
              </div>
              <DialogTitle className="font-display text-xl font-semibold tracking-tight md:text-2xl">{project.title}</DialogTitle>
              <p className="mt-1 font-mono text-xs text-brand">{project.tagline}</p>
              <DialogDescription className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </DialogDescription>

              {project.metrics && (
                <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl border bg-border">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="bg-card px-4 py-3">
                      <dd className="font-display text-xl font-semibold text-brand">{m.value}</dd>
                      <dt className="text-[0.7rem] text-muted-foreground">{m.label}</dt>
                    </div>
                  ))}
                </dl>
              )}

              {project.problem && (
                <div className="mt-5">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Problem</p>
                  <p className="text-sm leading-relaxed text-foreground/85">{project.problem}</p>
                </div>
              )}

              {project.approach && (
                <div className="mt-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Implementation</p>
                  <ol className="space-y-1.5">
                    {project.approach.map((a, i) => (
                      <li key={a} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span className="font-mono text-xs text-brand">0{i + 1}</span>
                        {a}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <Github className="h-3.5 w-3.5" /> Source code
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    Live demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
