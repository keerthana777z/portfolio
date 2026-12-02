import { useCallback, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import IntroSplash from "@/components/layout/IntroSplash";
import Navigation from "@/components/layout/Navigation";
import CommandMenu from "@/components/layout/CommandMenu";
import ScrollProgress from "@/components/layout/ScrollProgress";
import AmbientBackdrop from "@/components/layout/AmbientBackdrop";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import ExperienceSection from "@/sections/ExperienceSection";
import ProjectsSection, { ProjectDialog } from "@/sections/projects";
import TechStackSection from "@/sections/TechStackSection";
import AchievementsSection from "@/sections/AchievementsSection";
import CredentialsSection from "@/sections/CredentialsSection";
import InterestsSection from "@/sections/interests";
import ContactSection from "@/sections/ContactSection";
import Footer from "@/components/layout/Footer";
import { projects } from "@/data";

function App() {
  const [introDone, setIntroDone] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [projectSlug, setProjectSlug] = useState<string | null>(null);
  const activeProject = projects.find((p) => p.slug === projectSlug) ?? null;
  const finishIntro = useCallback(() => setIntroDone(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!introDone && <IntroSplash onDone={finishIntro} />}</AnimatePresence>

      {introDone && (
        <>
          <a
            href="#about"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
          >
            Skip to content
          </a>
          <AmbientBackdrop />
          <ScrollProgress />
          <Navigation onOpenCommand={() => setCommandOpen(true)} />
          <CommandMenu open={commandOpen} setOpen={setCommandOpen} onOpenProject={setProjectSlug} />

          <main className="relative">
            <HeroSection />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection onOpen={setProjectSlug} />
            <TechStackSection />
            <AchievementsSection />
            <CredentialsSection />
            <InterestsSection />
            <ContactSection />
          </main>
          <Footer />

          <ProjectDialog project={activeProject} onClose={() => setProjectSlug(null)} />
        </>
      )}
    </MotionConfig>
  );
}

export default App;
