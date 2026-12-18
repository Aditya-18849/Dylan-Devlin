"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { science } from "@/content/site";
import { EASE, FadeUp, MaskLines } from "@/components/ui/Reveal";

type Pt = [number, number];
const STAND: Record<string, Pt> = {
  ankle: [240, 500],
  knee: [247, 408],
  hip: [240, 318],
  shoulder: [244, 188],
  head: [250, 150],
};
const SQUAT: Record<string, Pt> = {
  ankle: [240, 500],
  knee: [296, 430],
  hip: [176, 394],
  shoulder: [234, 262],
  head: [258, 228],
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const at = (k: string, t: number): Pt => [lerp(STAND[k][0], SQUAT[k][0], t), lerp(STAND[k][1], SQUAT[k][1], t)];

function angle(a: Pt, b: Pt, c: Pt) {
  const v1 = [a[0] - b[0], a[1] - b[1]];
  const v2 = [c[0] - b[0], c[1] - b[1]];
  const d = (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(v1[0], v1[1]) * Math.hypot(v2[0], v2[1]));
  return Math.round((Math.acos(Math.max(-1, Math.min(1, d))) * 180) / Math.PI);
}

const draw = (delay: number, duration = 1.6) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, amount: 0.3 },
  transition: { pathLength: { duration, ease: EASE, delay }, opacity: { duration: 0.2, delay } },
});

/** Sports-science figure: an illustrative squat, sagittal view, with live annotations. */
function MovementFigure() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const t = useMotionValue(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      t.set(1);
      return;
    }
    if (!inView) return;
    const c = animate(t, [0, 1, 0], {
      duration: 4.4,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 0.5,
      delay: 1.2,
    });
    return () => c.stop();
  }, [inView, reduced, t]);

  const limbs = useTransform(t, (v) => {
    const [a, k, h, s] = ["ankle", "knee", "hip", "shoulder"].map((j) => at(j, v));
    return `M${a[0]} ${a[1]} L${k[0]} ${k[1]} L${h[0]} ${h[1]} L${s[0]} ${s[1]}`;
  });
  const joint = (j: string, i: 0 | 1) => useTransform(t, (v) => at(j, v)[i]); // eslint-disable-line react-hooks/rules-of-hooks
  const kx = joint("knee", 0), ky = joint("knee", 1);
  const hx = joint("hip", 0), hy = joint("hip", 1);
  const sx = joint("shoulder", 0), sy = joint("shoulder", 1);
  const headX = joint("head", 0), headY = joint("head", 1);
  const barY = useTransform(sy, (v) => v - 8);
  const kneeAngle = useTransform(t, (v) => `${angle(at("ankle", v), at("knee", v), at("hip", v))}°`);
  const hipAngle = useTransform(t, (v) => `${angle(at("knee", v), at("hip", v), at("shoulder", v))}°`);
  const depth = useTransform(t, (v) => `${Math.round(v * 100).toString().padStart(3, "0")}`);

  return (
    <svg
      ref={ref}
      viewBox="0 0 480 560"
      className="h-auto w-full"
      role="img"
      aria-label="Illustrative line drawing of a squat from the side, showing bar path, hip and knee angles."
    >
      {/* bar path + ghost trajectory */}
      <motion.path d="M240 120 V505" stroke="#C7E36B" strokeOpacity=".55" strokeDasharray="3 6" fill="none" {...draw(0.1)} />
      <motion.path
        d="M240 318 C 214 330, 186 352, 176 394"
        stroke="#F4F4EF"
        strokeOpacity=".3"
        strokeDasharray="2 5"
        fill="none"
        {...draw(0.5)}
      />
      <motion.path
        d="M247 408 C 268 412, 288 420, 296 430"
        stroke="#F4F4EF"
        strokeOpacity=".3"
        strokeDasharray="2 5"
        fill="none"
        {...draw(0.6)}
      />
      {/* floor + base of support */}
      <motion.path d="M90 505 H390" stroke="#F4F4EF" strokeOpacity=".25" fill="none" {...draw(0)} />
      <motion.path d="M212 505 H282" stroke="#C7E36B" strokeWidth="2" fill="none" {...draw(0.3, 0.8)} />

      {/* body */}
      <motion.path d={limbs} stroke="#F4F4EF" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" fill="none" {...draw(0.4, 1.4)} />
      <motion.circle cx={headX} cy={headY} r="15" stroke="#F4F4EF" strokeWidth="1.6" fill="none" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.1 }} />
      <motion.circle cx={sx} cy={barY} r="9" fill="#C7E36B" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }} />
      {[
        [kx, ky],
        [hx, hy],
      ].map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} r="5" fill="#111315" stroke="#C7E36B" strokeWidth="1.5" />
          <motion.circle cx={x} cy={y} r="16" fill="none" stroke="#C7E36B" strokeOpacity=".3" />
        </g>
      ))}

      {/* annotations */}
      <g className="font-sans" fontSize="10" letterSpacing="2" fill="#A7B0B0">
        <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.4 }}>
          <path d="M248 132 H330" stroke="#A7B0B0" strokeOpacity=".5" />
          <text x="336" y="135">BAR PATH</text>

          <path d="M96 394 H150" stroke="#A7B0B0" strokeOpacity=".5" />
          <text x="40" y="380">HIP</text>
          <motion.text x="40" y="398" fill="#F4F4EF" fontSize="16" letterSpacing="1">{hipAngle}</motion.text>

          <path d="M330 430 H384" stroke="#A7B0B0" strokeOpacity=".5" />
          <text x="392" y="418">KNEE</text>
          <motion.text x="392" y="436" fill="#F4F4EF" fontSize="16" letterSpacing="1">{kneeAngle}</motion.text>

          <text x="212" y="528">BASE OF SUPPORT</text>
          <text x="40" y="40" fill="#C7E36B">FIG. 01</text>
          <text x="40" y="56">SQUAT / SAGITTAL VIEW</text>
          <text x="356" y="40">DEPTH</text>
          <motion.text x="356" y="58" fill="#F4F4EF" fontSize="16" letterSpacing="1">{depth}</motion.text>
        </motion.g>
      </g>
    </svg>
  );
}

/** 03 — Science meets strength. */
export function Science() {
  return (
    <section id="science" className="tech-grid relative overflow-hidden bg-graphite px-5 py-28 md:px-10 md:py-40">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian opacity-70" />
      <div className="relative mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-12 lg:items-center lg:gap-6">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-10 flex items-center gap-3 text-steel">
            <span className="h-px w-8 bg-lime" />
            {science.eyebrow}
          </p>
          <MaskLines className="font-display text-[clamp(3.4rem,8vw,7.5rem)]" lines={science.title} lineClassName={(i) => (i === 2 ? "text-lime" : "")} />
          <FadeUp delay={0.2}>
            <p className="mt-10 max-w-md text-lg leading-relaxed text-bone/90">{science.body}</p>
            <p className="eyebrow mt-5 text-steel/60">{science.note}</p>
          </FadeUp>

          <dl className="mt-14 border-t border-bone/10">
            {science.understanding.map((u, i) => (
              <FadeUp key={u.k} delay={0.1 * i} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-bone/10 py-5 sm:grid-cols-[3rem_9rem_1fr]">
                <span className="eyebrow text-lime">0{i + 1}</span>
                <dt className="font-display text-3xl">{u.k}</dt>
                <dd className="col-start-2 text-sm text-steel sm:col-start-3">{u.v}</dd>
              </FadeUp>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <div className="relative border border-bone/10 bg-obsidian/60 p-4 md:p-8">
            <MovementFigure />
            <p className="eyebrow mt-2 text-right text-steel/50">Illustrative diagram</p>
          </div>
        </div>
      </div>
    </section>
  );
}
