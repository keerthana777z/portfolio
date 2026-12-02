/** Smooth-scrolls to a section by id ("home" scrolls to the very top). */
export const scrollToId = (id: string) => {
  if (id === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};
