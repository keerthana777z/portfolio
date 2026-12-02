import { Trophy } from "lucide-react";
import { CountUp, Reveal, SectionHeading, SpotlightCard } from "@/components/common";
import { achievements } from "@/data";
import { cn } from "@/lib/utils";

const AchievementsSection = () => {
  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading index="05" label="Achievements" title="Hackathon wins and rankings." />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.event} delay={i * 0.05}>
              <SpotlightCard className={cn("flex h-full flex-col p-5", a.highlight && "border-primary/50")}>
                <div className="flex items-center justify-between">
                  <span className="chip">{a.place}</span>
                  {a.highlight && <Trophy className="h-4 w-4 text-brand" />}
                </div>
                <CountUp
                  value={a.stat.value}
                  prefix={a.stat.prefix}
                  suffix={a.stat.suffix}
                  className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand"
                />
                <h3 className="mt-2 text-sm font-semibold">{a.event}</h3>
                <p className="mt-0.5 font-mono text-[0.68rem] leading-relaxed text-muted-foreground">
                  {a.host} · {a.context}
                </p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
