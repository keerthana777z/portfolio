# A.R. Keerthana — Portfolio

Live: https://keerthana-portfolio-sigma.vercel.app/

Built with Vite, React 18, TypeScript, Tailwind CSS and Framer Motion.

## Run it

```bash
npm install
npm run dev       # http://localhost:8080
npm run build     # production build in dist/
npm run lint
```

## Editing content

All text, links and projects live in `src/data/`. No design code needs to change.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, links, resume path, photo, home intro, About story, quote |
| `experience.ts` | Work experience timeline |
| `projects.ts` | Projects, filters and case-study details |
| `skills.ts` | "What I'm good at" cards, Tech Stack tabs, CS fundamentals |
| `achievements.ts` | Hackathon results |
| `credentials.ts` | Education and certifications |
| `navigation.ts` | Nav links, section order, home-screen launcher icons |

In the About text, wrap words in `**double asterisks**` to highlight them.
Project images go in `public/projects/` (WebP); the resume PDF goes in `public/resume/`.

## Folder structure

```
src/
├─ App.tsx                 page layout and section order
├─ main.tsx                entry point
├─ index.css               theme colours, per-section tones, utilities
├─ data/                   all site content (see above)
├─ sections/               one file or folder per page section
│  ├─ HeroSection.tsx
│  ├─ AboutSection.tsx
│  ├─ ExperienceSection.tsx
│  ├─ TechStackSection.tsx
│  ├─ AchievementsSection.tsx
│  ├─ CredentialsSection.tsx
│  ├─ ContactSection.tsx
│  ├─ projects/            ProjectsSection, ProjectCard, ProjectDialog, ProjectCover
│  └─ interests/           InterestsSection, PlayerCard, QuestCard, AchievementToast,
│                          quests.ts (data) and games/ (one file per mini-game)
├─ components/
│  ├─ layout/              IntroSplash, Navigation, Footer, CommandMenu,
│  │                       ScrollProgress, AmbientBackdrop
│  ├─ common/              Reveal, SectionHeading, CountUp, SpotlightCard
│  ├─ visuals/             NeuralCanvas, CodeTyping, TaekwondoKick
│  └─ ui/                  dialog, command (shadcn/ui primitives)
├─ hooks/use-theme.ts      dark / light theme
└─ lib/                    utils (cn), scroll helper
```
