import { Building2, Mountain, Trees, Waves } from "lucide-react";

/** Destinations for the Travel quest (x / y are % positions on the mini map). */
export const places = [
  { id: "mountains", label: "Mountains", icon: Mountain, x: 16, y: 28 },
  { id: "coast", label: "Coast", icon: Waves, x: 80, y: 30 },
  { id: "city", label: "City", icon: Building2, x: 66, y: 76 },
  { id: "forest", label: "Forest trail", icon: Trees, x: 24, y: 74 },
];

/** Books for the Reading quest. Change the labels to your favourite genres or titles. */
export const books = [
  { label: "Fiction", h: 92, color: "from-sky-400 to-blue-700" },
  { label: "Research", h: 108, color: "from-cyan-300 to-teal-700" },
  { label: "Tech", h: 84, color: "from-indigo-400 to-indigo-800" },
  { label: "Non-fiction", h: 100, color: "from-blue-400 to-sky-800" },
];
