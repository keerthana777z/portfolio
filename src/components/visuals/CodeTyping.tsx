import { useEffect, useState } from "react";

const codeLines = [
  { t: "from transformers import AutoModel", c: "text-sky-400" },
  { t: "from retrieval import VectorStore", c: "text-sky-400" },
  { t: "", c: "" },
  { t: "class Keerthana(Engineer):", c: "text-cyan-300" },
  { t: '    focus = ["GenAI", "Graph ML", "CV"]', c: "text-slate-200" },
  { t: "", c: "" },
  { t: "    def build(self, problem):", c: "text-cyan-300" },
  { t: "        data = self.pipeline(problem)", c: "text-slate-200" },
  { t: "        model = self.train(data).evaluate()", c: "text-slate-200" },
  { t: "        return model.deploy()  # ✓ shipped", c: "text-slate-200" },
];

/** Mini code editor that types out a snippet on a loop. */
const CodeTyping = ({ filename = "keerthana.py" }: { filename?: string }) => {
  const full = codeLines.map((l) => l.t).join("\n");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(full.length);
      return;
    }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      i += 1;
      setN(i);
      if (i < full.length) t = setTimeout(step, full[i] === "\n" ? 180 : 22 + Math.random() * 38);
      else
        t = setTimeout(() => {
          i = 0;
          step();
        }, 2600);
    };
    t = setTimeout(step, 500);
    return () => clearTimeout(t);
  }, [full]);

  let remaining = n;
  return (
    <div className="overflow-hidden rounded-2xl border bg-[hsl(228_50%_5%)] shadow-2xl shadow-black/30 neon-box">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[0.7rem] text-slate-400">{filename}</span>
      </div>
      <pre className="min-h-[260px] overflow-hidden px-4 py-4 font-mono text-[0.78rem] leading-[1.7] text-slate-200">
        {codeLines.map((l, i) => {
          const shown = Math.max(0, Math.min(l.t.length, remaining));
          const typing = remaining >= 0 && remaining <= l.t.length;
          remaining -= l.t.length + 1;
          return (
            <div key={i} className="flex">
              <span className="mr-4 w-4 select-none text-right text-slate-600">{i + 1}</span>
              <span className={l.c}>
                {l.t.slice(0, shown)}
                {typing && <span className="ml-px inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] animate-pulse bg-primary" />}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
};

export default CodeTyping;
