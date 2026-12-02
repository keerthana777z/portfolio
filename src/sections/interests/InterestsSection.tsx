import { useEffect, useRef, useState } from "react";
import { BookOpen, Crown, Flame, Globe, Heart, Swords } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/common";
import AchievementToast from "./AchievementToast";
import PlayerCard, { type Badge } from "./PlayerCard";
import QuestCard from "./QuestCard";
import KnightGame from "./games/KnightGame";
import PetGame from "./games/PetGame";
import ReadingGame from "./games/ReadingGame";
import TaekwondoGame from "./games/TaekwondoGame";
import TravelGame from "./games/TravelGame";
import { books, places } from "./quests";

const XP_MAX = 250;

/** Gamified interests: each mini-game earns XP and unlocks badges. */
const InterestsSection = () => {
  const [kicks, setKicks] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [fast, setFast] = useState(false);
  const [pets, setPets] = useState(0);
  const [knightMoves, setKnightMoves] = useState(0);
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [read, setRead] = useState<Set<number>>(new Set());
  const [toast, setToast] = useState<string | null>(null);
  const comboTimer = useRef<ReturnType<typeof setTimeout>>();
  const fastTimer = useRef<ReturnType<typeof setTimeout>>();

  const xp = Math.min(XP_MAX, kicks * 10 + pets * 5 + knightMoves * 8 + visited.size * 15 + read.size * 12);
  const level = 1 + Math.floor(xp / 50);

  const badges: Badge[] = [
    { id: "strike", name: "First Strike", desc: "Land a kick", icon: Swords, ok: kicks >= 1 },
    { id: "combo", name: "Combo ×5", desc: "5 kicks in a row", icon: Flame, ok: maxCombo >= 5 },
    { id: "knight", name: "Knight Rider", desc: "Move the knight 3 times", icon: Crown, ok: knightMoves >= 3 },
    { id: "goodboy", name: "Good Boy", desc: "Pet the dog 3 times", icon: Heart, ok: pets >= 3 },
    { id: "globe", name: "Globetrotter", desc: "Visit every destination", icon: Globe, ok: visited.size >= places.length },
    { id: "bookworm", name: "Bookworm", desc: "Read every book", icon: BookOpen, ok: read.size >= books.length },
  ];

  // Show a toast the first time each badge unlocks.
  const seen = useRef(new Set<string>());
  const unlockedKey = badges.filter((b) => b.ok).map((b) => b.id).join(",");
  useEffect(() => {
    for (const b of badges) {
      if (b.ok && !seen.current.has(b.id)) {
        seen.current.add(b.id);
        setToast(b.name);
        const t = setTimeout(() => setToast(null), 2400);
        return () => clearTimeout(t);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlockedKey]);

  const kick = () => {
    setKicks((k) => k + 1);
    setCombo((c) => {
      const next = c + 1;
      setMaxCombo((m) => Math.max(m, next));
      return next;
    });
    clearTimeout(comboTimer.current);
    comboTimer.current = setTimeout(() => setCombo(0), 1500);
    setFast(true);
    clearTimeout(fastTimer.current);
    fastTimer.current = setTimeout(() => setFast(false), 1600);
  };

  return (
    <section id="interests" className="section">
      <div className="container-x">
        <SectionHeading
          index="07"
          label="Interests"
          title="Side quests — play through my interests."
          description="Interact with each card to earn XP and unlock achievements."
        />

        <Reveal>
          <PlayerCard xp={xp} xpMax={XP_MAX} level={level} badges={badges} />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <QuestCard title="Taekwondo" tag="black belt" done={maxCombo >= 5}>
              <TaekwondoGame kicks={kicks} combo={combo} fast={fast} onKick={kick} />
            </QuestCard>
          </Reveal>

          <Reveal delay={0.05}>
            <QuestCard title="Chess" tag="strategy" done={knightMoves >= 3}>
              <KnightGame onMove={() => setKnightMoves((m) => m + 1)} />
            </QuestCard>
          </Reveal>

          <Reveal delay={0.05}>
            <QuestCard title="Travel & hiking" tag="explorer" done={visited.size >= places.length}>
              <TravelGame visited={visited} onVisit={(id) => setVisited((v) => new Set(v).add(id))} />
            </QuestCard>
          </Reveal>

          <Reveal delay={0.1}>
            <QuestCard title="Pets" tag="dog person" done={pets >= 3}>
              <PetGame pets={pets} onPet={() => setPets((p) => p + 1)} />
            </QuestCard>
          </Reveal>

          <Reveal delay={0.15}>
            <QuestCard title="Reading" tag="bookworm" done={read.size >= books.length}>
              <ReadingGame read={read} onRead={(i) => setRead((r) => new Set(r).add(i))} />
            </QuestCard>
          </Reveal>
        </div>
      </div>

      <AchievementToast name={toast} />
    </section>
  );
};

export default InterestsSection;
