import { Brain, Briefcase, GraduationCap, Languages, MapPin, Network, Server, Sparkles } from "lucide-react";
import CodeTyping from "@/components/visuals/CodeTyping";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/common";
import { profile, strengths } from "@/data";

const strengthIcons = { sparkles: Sparkles, brain: Brain, network: Network, server: Server };

const facts = [
  { icon: Briefcase, text: <>AI/ML Intern at <b className="font-semibold text-foreground">Welldoc</b> — AI automation & AI development</> },
  { icon: GraduationCap, text: <>Integrated M.Tech CSE (Business Analytics), <b className="font-semibold text-foreground">VIT Chennai</b> · 2022–27</> },
  { icon: Languages, text: <>Speaks English, Tamil, Hindi & French</> },
  { icon: MapPin, text: <>Based in {profile.location}</> },
];

const AboutSection = () => {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading index="01" label="About" title="Engineering AI from first principles." />

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <div className="space-y-4 text-[0.98rem] leading-relaxed text-muted-foreground">
                {profile.about.map((p, i) => (
                  <p key={i} className={i === 0 ? "text-foreground/90" : undefined}>
                    {p.split(/\*\*(.+?)\*\*/g).map((part, j) =>
                      j % 2 ? (
                        <b key={j} className="font-semibold text-brand">
                          {part}
                        </b>
                      ) : (
                        part
                      ),
                    )}
                  </p>
                ))}
              </div>
            </Reveal>
            <ul className="mt-8 space-y-3">
              {facts.map((f, i) => (
                <Reveal key={i} delay={0.04 * i}>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border bg-card">
                      <f.icon className="h-4 w-4 text-brand" />
                    </span>
                    <span>{f.text}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <Reveal delay={0.1}>
              <CodeTyping />
            </Reveal>
            <Reveal delay={0.18}>
              <figure className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-card to-accent/10 p-6">
                <span aria-hidden className="pointer-events-none absolute right-5 top-2 font-display text-[5.5rem] leading-[0.9] text-primary/20">
                  &rdquo;
                </span>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-brand">{profile.quote.original}</p>
                <blockquote className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight md:text-2xl">
                  &ldquo;{profile.quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-px w-6 bg-primary/60" />
                  {profile.quote.source}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* What I'm good at */}
        <Reveal className="mt-16">
          <h3 className="mb-5 text-lg font-semibold">What I'm good at</h3>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((s, i) => {
            const Icon = strengthIcons[s.icon];
            return (
              <Reveal key={s.title} delay={0.05 * i}>
                <SpotlightCard className="group h-full p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/10 ring-1 ring-primary/30 transition-transform group-hover:scale-110">
                    <Icon className="h-5 w-5 text-brand" />
                  </span>
                  <h4 className="mt-4 font-semibold">{s.title}</h4>
                  <ul className="mt-3 space-y-1.5">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-[0.82rem] text-muted-foreground">
                        <span className="h-1 w-1 rounded-full bg-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
