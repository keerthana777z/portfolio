import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/use-theme";

type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean; phase: number };

/**
 * Interactive "neural network" background.
 * Nodes drift, connect when close, and lean toward the pointer.
 * Signals (pulses) travel along edges near the cursor.
 * Pauses when off-screen or when the tab is hidden; static under reduced motion.
 */
const NeuralCanvas = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styles = getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue("--primary").trim();
    const fg = styles.getPropertyValue("--foreground").trim();
    const accent = styles.getPropertyValue("--accent").trim();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    const pulses: { a: number; b: number; t: number; speed: number }[] = [];
    const LINK = 150;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(38, (width * height) / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.8,
        hub: Math.random() < 0.08,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // physics
      for (const n of nodes) {
        if (!reduce) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d = Math.hypot(dx, dy);
          if (pointer.active && d < 220 && d > 1) {
            n.vx += (dx / d) * 0.012;
            n.vy += (dy / d) * 0.012;
          }
          n.vx *= 0.985;
          n.vy *= 0.985;
          n.vx += (Math.random() - 0.5) * 0.01;
          n.vy += (Math.random() - 0.5) * 0.01;
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
      }

      // edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK * LINK) continue;
          const d = Math.sqrt(d2);
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const near = pointer.active ? Math.max(0, 1 - Math.hypot(mx - pointer.x, my - pointer.y) / 240) : 0;
          const alpha = (1 - d / LINK) * (0.14 + near * 0.55);
          ctx.strokeStyle = near > 0.05 ? `hsl(${primary} / ${alpha})` : `hsl(${fg} / ${alpha * 0.9})`;
          ctx.lineWidth = near > 0.05 ? 1 : 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          if (!reduce && near > 0.35 && pulses.length < 26 && Math.random() < 0.004) {
            pulses.push({ a: i, b: j, t: 0, speed: 0.012 + Math.random() * 0.018 });
          }
        }
      }

      // pulses (signals travelling along edges)
      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.t += p.speed;
        const a = nodes[p.a];
        const b = nodes[p.b];
        if (p.t >= 1 || !a || !b || Math.hypot(a.x - b.x, a.y - b.y) > LINK) {
          pulses.splice(k, 1);
          continue;
        }
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.fillStyle = `hsl(${primary} / 0.95)`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // nodes
      for (const n of nodes) {
        const near = pointer.active ? Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / 200) : 0;
        const twinkle = reduce ? 1 : 0.65 + Math.sin(time * 0.0015 + n.phase) * 0.35;
        if (n.hub) {
          ctx.fillStyle = `hsl(${accent} / ${0.15 * twinkle})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = near > 0.05 ? `hsl(${primary} / ${0.5 + near * 0.5})` : `hsl(${n.hub ? accent : fg} / ${0.35 * twinkle + 0.15})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + near * 1.6 + (n.hub ? 1 : 0), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y > -50 && pointer.y < rect.height + 50;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) start();
    });
    io.observe(canvas);

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) start();
    };

    resize();
    start();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) start();
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [theme]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
};

export default NeuralCanvas;
