/** Section ids used by the nav bar, the home-screen launcher and the scroll colour shift. */
export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "achievements", label: "Awards" },
  { id: "interests", label: "Interests" },
  { id: "contact", label: "Contact" },
];

/** Every section in page order (drives the active-nav highlight and background tones). */
export const sectionIds = ["home", "about", "experience", "projects", "stack", "achievements", "credentials", "interests", "contact"];

export const launcher = [
  { id: "about", label: "About Me", icon: "smile", tone: "from-sky-300 via-sky-400 to-blue-500" },
  { id: "experience", label: "Experience", icon: "briefcase", tone: "from-cyan-300 via-teal-400 to-cyan-600" },
  { id: "projects", label: "Projects", icon: "rocket", tone: "from-indigo-300 via-blue-400 to-indigo-500" },
  { id: "stack", label: "Tech Stack", icon: "cpu", tone: "from-emerald-300 via-teal-400 to-sky-500" },
  { id: "achievements", label: "Awards", icon: "trophy", tone: "from-amber-200 via-amber-300 to-orange-400" },
  { id: "interests", label: "Interests", icon: "gamepad", tone: "from-pink-300 via-fuchsia-400 to-violet-500" },
] as const;
