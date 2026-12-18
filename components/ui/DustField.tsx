"use client";

import { useEffect, useRef } from "react";

/**
 * Cinematic "footage" stand-in: chalk dust drifting through a single shaft of
 * light. Pure canvas, paused off-screen, one static frame under reduced motion.
 */
export function DustField({
  className = "",
  beam = { x0: 0.78, x1: 0.42 },
  intensity = 1,
}: {
  className?: string;
  beam?: { x0: number; x1: number };
  intensity?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    type P = { x: number; y: number; z: number; vx: number; vy: number; ph: number };
    let ps: P[] = [];

    const seed = () => {
      const n = Math.min(240, Math.floor((w * h) / 7000));
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.25 + Math.random() * 0.75,
        vx: -0.05 - Math.random() * 0.12,
        vy: -0.04 - Math.random() * 0.16,
        ph: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    // distance from the beam axis (top x0 → bottom x1), normalised by beam width
    const beamLight = (x: number, y: number) => {
      const t = y / h;
      const cx = (beam.x0 + (beam.x1 - beam.x0) * t) * w;
      const half = (0.06 + 0.16 * t) * w;
      const d = (x - cx) / half;
      return Math.exp(-d * d);
    };

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        if (!reduced) {
          p.x += p.vx * p.z + Math.sin(t * 0.6 + p.ph) * 0.06;
          p.y += p.vy * p.z;
          if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
          if (p.x < -4) p.x = w + 4;
        }
        const lit = beamLight(p.x, p.y);
        const a = (0.05 + 0.75 * lit) * p.z * intensity;
        if (a < 0.02) continue;
        ctx.fillStyle = `rgba(244,244,239,${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 0.4 + 1.5 * p.z * (0.5 + lit), 0, Math.PI * 2);
        ctx.fill();
      }
      t += 0.016;
    };

    const loop = () => {
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    if (reduced) draw();
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [beam.x0, beam.x1, intensity]);

  return <canvas ref={ref} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}

/** Light shaft + floor pool that sits behind the dust. */
export function LightShaft({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <div
        className="absolute -top-[10%] left-[38%] h-[125%] w-[48%] opacity-[0.16] blur-[40px]"
        style={{
          background: "linear-gradient(to bottom, rgba(244,244,239,0.9), rgba(244,244,239,0) 78%)",
          clipPath: "polygon(78% 0, 92% 0, 62% 100%, 0% 100%)",
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[18%] h-[40%] w-[50%] rounded-[50%] opacity-[0.10] blur-[60px]"
        style={{ background: "rgb(244,244,239)" }}
      />
    </div>
  );
}
