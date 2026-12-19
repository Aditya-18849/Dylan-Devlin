"use client";

import { useLite } from "@/lib/useLite";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";

/**
 * Scroll-driven dumbbell for the three beats:
 *   1 lifts off the floor → 2 plates slam on → 3 one full turn, then locks in.
 * Plain boxes and gradients moved only by transform/opacity, so phones can
 * composite it without repainting. All sizes are cqw (% of the stage width).
 */

// Inner → outer. `at` is the scroll progress when the plate lands.
const PLATES = [
  { x: 17.5, w: 7.5, h: 42, at: 0 },
  { x: 25.6, w: 6.8, h: 35, at: 0.44 },
  { x: 33, w: 5.8, h: 27, at: 0.56 },
];

const STEEL = "linear-gradient(180deg,#0b0c0d 0%,#353c40 14%,#5a6367 27%,#2a2f33 46%,#191c1f 72%,#0b0c0d 100%)";
const CHROME = "linear-gradient(180deg,#2a2f33 0%,#a7b0b0 22%,#f4f4ef 34%,#7d8686 52%,#2a2f33 82%,#111315 100%)";

function Plate({ i, side, p }: { i: number; side: 1 | -1; p: MotionValue<number> }) {
  const { x, w, h, at } = PLATES[i];
  const first = at === 0;
  const slide = useTransform(p, [at - 0.12, at], [first ? "0cqw" : `${side * 70}cqw`, "0cqw"]);
  const opacity = useTransform(p, [at - 0.12, at - 0.08], [first ? 1 : 0, 1]);
  return (
    <motion.span
      className="absolute rounded-[0.9cqw] border border-bone/20"
      style={{
        x: slide,
        opacity,
        willChange: "transform",
        width: `${w}cqw`,
        height: `${h}cqw`,
        top: `calc(50% - ${h / 2}cqw)`,
        left: side === 1 ? `${50 + x}cqw` : `${50 - x - w}cqw`,
        background: STEEL,
      }}
    >
      {/* machined groove; lime on the heaviest plate */}
      <span className={`absolute inset-y-[5%] left-1/2 w-[0.45cqw] -translate-x-1/2 rounded-full ${i === 0 ? "bg-lime" : "bg-ink/70"}`} />
    </motion.span>
  );
}

function Cap({ side, p }: { side: 1 | -1; p: MotionValue<number> }) {
  const x = useTransform(p, [0.56, 0.64], [`${side * 40}cqw`, "0cqw"]);
  const opacity = useTransform(p, [0.56, 0.59], [0, 1]);
  return (
    <motion.span
      className="absolute top-[calc(50%-4.5cqw)] h-[9cqw] w-[2.6cqw] rounded-[0.6cqw] bg-lime"
      style={{ x, opacity, willChange: "transform", left: side === 1 ? "89.4cqw" : "8cqw" }}
    />
  );
}

export function Dumbbell({ progress, className = "" }: { progress: MotionValue<number>; className?: string }) {
  const reduced = useReducedMotion();
  const lite = useLite();
  const done = useMotionValue(1);
  const smooth = useSpring(progress, { stiffness: 140, damping: 24, mass: 0.6 });
  const p = reduced ? done : smooth;

  const y = useTransform(p, [0, 0.26], ["16cqw", "0cqw"]);
  const rotate = useTransform(p, [0, 0.26, 0.68, 0.94], [-16, 0, 0, 348]);
  // a short recoil as each pair of plates lands
  const scale = useTransform(p, [0, 0.43, 0.45, 0.49, 0.55, 0.57, 0.61, 0.68, 0.94], [0.94, 0.97, 1.03, 0.99, 0.99, 1.045, 1, 1, 1.06]);
  const shadowScale = useTransform(p, [0, 0.26], [1, 0.72]);
  const shadowOpacity = useTransform(p, [0, 0.26, 0.68, 0.76], [0.9, 0.45, 0.45, 0]);
  const ring = useTransform(p, [0.66, 0.94], [0, 1]);
  const ringOpacity = useTransform(p, [0.64, 0.7], [0, 1]);
  const ringFade = useTransform(p, [0.66, 0.94], [0, 1]);

  return (
    <div aria-hidden="true" className={`pointer-events-none relative aspect-[2/1] [container-type:inline-size] ${className}`}>
      {/* path the dumbbell sweeps: drawn on desktop, simply faded in on phones (no repaint) */}
      {lite ? (
        <motion.span
          style={{ opacity: ringFade, willChange: "opacity" }}
          className="absolute left-[1cqw] top-[calc(50%-49cqw)] h-[98cqw] w-[98cqw] rounded-full border border-lime"
        />
      ) : (
        <motion.svg viewBox="0 0 100 100" style={{ opacity: ringOpacity }} className="absolute left-0 top-1/2 w-full -translate-y-1/2 -rotate-90 overflow-visible">
          <circle cx="50" cy="50" r="49" fill="none" stroke="#F4F4EF" strokeOpacity=".1" strokeWidth=".2" />
          <motion.circle cx="50" cy="50" r="49" fill="none" stroke="#C7E36B" strokeWidth=".45" style={{ pathLength: ring }} />
        </motion.svg>
      )}

      <motion.span
        style={{ scaleX: shadowScale, opacity: shadowOpacity, willChange: "transform, opacity" }}
        className="absolute inset-x-[4%] top-[92%] h-[9cqw] bg-[radial-gradient(closest-side,#000,transparent)]"
      />

      <motion.div style={{ y, rotate, scale, willChange: "transform" }} className="absolute inset-0">
        {/* sleeves + knurled grip */}
        <span className="absolute left-[10cqw] top-[calc(50%-2.4cqw)] h-[4.8cqw] w-[80cqw] rounded-[0.6cqw]" style={{ background: CHROME }} />
        <span
          className="absolute left-[34cqw] top-[calc(50%-3cqw)] h-[6cqw] w-[32cqw] rounded-[1cqw]"
          style={{
            background: `repeating-linear-gradient(45deg,rgb(11 12 13/.5) 0 1px,transparent 1px 5px),repeating-linear-gradient(-45deg,rgb(11 12 13/.5) 0 1px,transparent 1px 5px),${CHROME}`,
          }}
        />
        {([-1, 1] as const).map((side) => (
          <span key={side}>
            <Cap side={side} p={p} />
            {PLATES.map((_, i) => (
              <Plate key={i} i={i} side={side} p={p} />
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
