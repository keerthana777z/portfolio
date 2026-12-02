import { Reveal, SectionHeading, SpotlightCard } from "@/components/common";
import { experience } from "@/data";
import { cn } from "@/lib/utils";

const ExperienceSection = () => {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading index="02" label="Experience" title="Shipping ML in production environments." />

        <ol className="relative space-y-4 border-l pl-6 md:ml-2">
          {experience.map((job, i) => (
            <li key={job.company} className="relative">
              <span
                className={cn(
                  "absolute -left-[31px] top-5 grid h-3 w-3 place-items-center rounded-full border-2 bg-background",
                  job.current ? "border-primary" : "border-muted-foreground/50",
                )}
                aria-hidden
              />
              <Reveal delay={i * 0.05}>
                <SpotlightCard as="article" className={cn("p-5 md:p-6", job.current && "border-primary/40")}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold">
                      {job.role} <span className="text-brand">@ {job.company}</span>
                    </h3>
                    <p className="font-mono text-xs text-muted-foreground">
                      {job.current && (
                        <span className="mr-2 rounded bg-signal px-1.5 py-0.5 text-[0.62rem] font-semibold uppercase text-signal-foreground">
                          now
                        </span>
                      )}
                      {job.period}
                      {job.location && ` · ${job.location}`}
                    </p>
                  </div>
                  {job.companyNote && <p className="mt-0.5 font-mono text-[0.7rem] text-muted-foreground">{job.companyNote}</p>}
                  <p className="mt-3 text-sm text-foreground/85">{job.summary}</p>
                  <ul className="mt-3 space-y-1.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-[0.55rem] h-px w-2.5 shrink-0 bg-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
