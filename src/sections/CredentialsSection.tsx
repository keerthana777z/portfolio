import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/common";
import { certifications, education } from "@/data";

const CredentialsSection = () => {
  return (
    <section id="credentials" className="section">
      <div className="container-x">
        <SectionHeading index="06" label="Education" title="Education & certifications." />

        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <SpotlightCard className="h-full p-5">
              <p className="mb-4 font-mono text-[0.7rem] text-muted-foreground">// education</p>
              <ol className="space-y-4">
                {education.map((e) => (
                  <li key={e.school} className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-semibold">{e.school}</h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">{e.degree}</p>
                    </div>
                    <div className="shrink-0 text-right font-mono text-[0.68rem] text-muted-foreground">
                      <p>{e.period}</p>
                      {"score" in e && e.score && <p className="text-foreground/80">{e.score}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.05}>
            <SpotlightCard className="h-full p-5">
              <p className="mb-4 font-mono text-[0.7rem] text-muted-foreground">// certifications</p>
              <ul className="space-y-3">
                {certifications.map((c) => {
                  const body = (
                    <>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold leading-snug">{c.name}</p>
                        <p className="font-mono text-[0.68rem] text-muted-foreground">{c.issuer}</p>
                      </div>
                      {c.url ? (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                      ) : (
                        <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />
                      )}
                    </>
                  );
                  return (
                    <li key={c.name}>
                      {c.url ? (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand">
                          {body}
                        </a>
                      ) : (
                        <div className="flex items-center gap-3">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default CredentialsSection;
