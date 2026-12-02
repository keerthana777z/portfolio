import { useEffect } from "react";
import { sectionIds } from "@/data";


/**
 * Fixed background that shifts shade as you scroll: whichever section crosses
 * the middle of the viewport becomes html[data-tone], and the CSS tokens for
 * that tone fade in (background-color transitions, so it's a smooth blend).
 */
const AmbientBackdrop = () => {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.tone = "home";
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) root.dataset.tone = e.target.id;
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      io.disconnect();
      delete root.dataset.tone;
    };
  }, []);

  const fade = "transition-[background-color] duration-[1200ms] ease-out";
  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[hsl(var(--amb-bg,var(--background)))] ${fade}`}>
      <div
        className={`absolute -left-[15%] -top-[20%] h-[70vh] w-[70vw] rounded-full blur-[110px] ${fade}`}
        style={{ backgroundColor: "hsl(var(--amb-1, var(--primary)) / var(--amb-o, 0.2))" }}
      />
      <div
        className={`absolute -bottom-[25%] -right-[15%] h-[75vh] w-[65vw] rounded-full blur-[120px] ${fade}`}
        style={{ backgroundColor: "hsl(var(--amb-2, var(--accent)) / var(--amb-o, 0.2))" }}
      />
      <div
        className={`absolute left-1/3 top-1/3 h-[40vh] w-[40vw] rounded-full blur-[100px] ${fade}`}
        style={{ backgroundColor: "hsl(var(--amb-1, var(--primary)) / calc(var(--amb-o, 0.2) * 0.45))" }}
      />
    </div>
  );
};

export default AmbientBackdrop;
