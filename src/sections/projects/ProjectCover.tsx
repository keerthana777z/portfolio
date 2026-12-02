import { Dna, HeartPulse, ScanSearch, ShieldAlert, Wallet } from "lucide-react";
import type { Project } from "@/data";
import { cn } from "@/lib/utils";

const icons = {
  heart: HeartPulse,
  shield: ShieldAlert,
  wallet: Wallet,
  dna: Dna,
  scan: ScanSearch,
};

/** Image cover, or a generated abstract cover when a project has no screenshot. */
const ProjectCover = ({
  project,
  className,
  fit = "cover",
}: {
  project: Project;
  className?: string;
  /** "contain" shows the whole image over a blurred backdrop of itself */
  fit?: "cover" | "contain";
}) => {
  if (project.image && fit === "contain") {
    return (
      <div className={cn("relative h-full w-full overflow-hidden bg-secondary", className)}>
        <img src={project.image} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl" />
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="relative h-full w-full object-contain drop-shadow-xl transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  if (project.image) {
    return (
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn("h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]", className)}
      />
    );
  }
  const Icon = icons[project.cover ?? "dna"];
  // deterministic pseudo-random dots per project
  const seed = [...project.slug].reduce((a, c) => a + c.charCodeAt(0), 0);
  const dots = Array.from({ length: 18 }, (_, i) => {
    const r = Math.sin(seed * (i + 1)) * 10000;
    const r2 = Math.cos(seed * (i + 3)) * 10000;
    return { x: (r - Math.floor(r)) * 100, y: (r2 - Math.floor(r2)) * 100 };
  });
  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-secondary", className)}>
      <div className="grid-bg absolute inset-0 opacity-80" />
      <div className="absolute -left-1/4 -top-1/2 h-[140%] w-[90%] rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent)/0.35),transparent)]" />
      <div className="absolute -bottom-1/2 -right-1/4 h-[120%] w-[80%] rounded-full bg-[radial-gradient(closest-side,hsl(var(--primary)/0.25),transparent)]" />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        {dots.map((d, i) =>
          dots.slice(i + 1, i + 3).map((e, j) => (
            <line
              key={`${i}-${j}`}
              x1={d.x}
              y1={d.y}
              x2={e.x}
              y2={e.y}
              stroke="hsl(var(--foreground) / 0.12)"
              strokeWidth="0.25"
              vectorEffect="non-scaling-stroke"
            />
          )),
        )}
      </svg>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/30"
          style={{ left: `${d.x}%`, top: `${d.y}%` }}
        />
      ))}
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-12 w-12 place-items-center rounded-xl border bg-background/70 backdrop-blur transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
          <Icon className="h-6 w-6 text-brand" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
};

export default ProjectCover;
