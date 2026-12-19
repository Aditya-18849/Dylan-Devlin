"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";
import { useLite } from "@/lib/useLite";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

function Star() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mx-[0.35em] inline-block h-[0.32em] w-[0.32em] -translate-y-[0.12em] fill-lime">
      <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" />
    </svg>
  );
}

type RowProps = { words: string[]; speed: number; outline?: boolean };

const ROW = "font-display flex w-max text-[clamp(4rem,11vw,10rem)] leading-[0.95]";

function Run({ words, outline }: Omit<RowProps, "speed">) {
  return (
    <span className="flex shrink-0 items-center">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="flex items-center">
          <span className={outline ? "text-outline-lime" : "text-bone"}>{w}</span>
          <Star />
        </span>
      ))}
    </span>
  );
}

/** Phones: a pure CSS drift the GPU runs without any per-frame JavaScript. */
function LiteRow({ words, speed, outline, play }: RowProps & { play: boolean }) {
  return (
    <div
      className={`marquee ${ROW}`}
      style={{
        animationDuration: "26s",
        animationDirection: speed > 0 ? "reverse" : "normal",
        animationPlayState: play ? "running" : "paused",
      }}
    >
      <Run words={words} outline={outline} />
      <Run words={words} outline={outline} />
    </div>
  );
}

/** Desktop: drifts on its own and reacts to scroll speed and direction. */
function ReactiveRow({ words, speed, outline }: RowProps) {
  const reduced = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2500, 2500], [10, -10], { clamp: true });
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    let move = dir.current * speed * (delta / 1000);
    const b = boost.get();
    if (b < 0) dir.current = -1;
    else if (b > 0) dir.current = 1;
    move += dir.current * move * b;
    base.set(base.get() + move);
  });

  return (
    <motion.div style={{ x, skewX: reduced ? 0 : skew }} className={ROW}>
      <Run words={words} outline={outline} />
      <Run words={words} outline={outline} />
    </motion.div>
  );
}

function Row({ live, ...p }: RowProps & { live: boolean }) {
  const lite = useLite();
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      {/* the reactive row only mounts near the viewport, so its loop stops off-screen */}
      {lite || !live ? <LiteRow {...p} play={live} /> : <ReactiveRow {...p} />}
    </div>
  );
}

/**
 * Kinetic type band: two counter-running rows that accelerate, skew and flip
 * direction with the visitor's scroll.
 */
export function KineticBand({
  top = ["Strength", "Muscle", "Confidence"],
  bottom = ["Built", "Not given"],
  tilt = -2,
}: {
  top?: string[];
  bottom?: string[];
  tilt?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const live = useInView(ref, { margin: "100px" });
  return (
    <section ref={ref} aria-hidden="true" className="relative overflow-hidden bg-obsidian py-16 md:py-24">
      <div
        className="-mx-[5vw] border-y border-bone/10 bg-ink py-4 md:py-6"
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        <Row live={live} words={top} speed={-2.2} />
        <Row live={live} words={bottom} speed={2.2} outline />
      </div>
    </section>
  );
}
