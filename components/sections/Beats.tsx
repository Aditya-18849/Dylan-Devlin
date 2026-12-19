"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { beats } from "@/content/site";
import { Dumbbell } from "@/components/motion/Dumbbell";

function Beat({ i, n, text, p }: { i: number; n: number; text: string; p: MotionValue<number> }) {
  const a = i / n;
  const b = (i + 1) / n;
  const first = i === 0;
  const last = i === n - 1;
  const y = useTransform(
    p,
    [a - 0.02, a + 0.06, b - 0.06, b + 0.02],
    [first ? "0%" : "115%", "0%", "0%", last ? "0%" : "-115%"],
  );
  return (
    <span className="absolute inset-0 overflow-hidden">
      <motion.span style={{ y, willChange: "transform" }} className="block h-full whitespace-nowrap leading-[0.92]">
        {text}
      </motion.span>
    </span>
  );
}

/** 02 — Strength in motion: a dumbbell lifts, loads and turns through three scroll-linked beats. */
export function Beats() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const idx = useTransform(scrollYProgress, (v) => `0${Math.min(beats.length, Math.floor(v * beats.length) + 1)}`);

  return (
    <section ref={ref} id="motion" aria-label="Strength in motion" className="relative h-[300vh] bg-ink">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center gap-[5svh] overflow-hidden pb-[6svh] pt-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgb(42_47_51/0.75),transparent_62%)]" />
        <Dumbbell progress={scrollYProgress} className="w-[min(84vw,86svh)]" />

        <ul className="sr-only">
          {beats.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <p
          aria-hidden="true"
          className="font-display relative z-10 h-[0.92em] w-full text-center text-[12.5vw] leading-[0.92] text-bone md:text-[10.5vw]"
        >
          {beats.map((b, i) => (
            <Beat key={b} i={i} n={beats.length} text={b} p={scrollYProgress} />
          ))}
        </p>

        <div className="absolute inset-x-5 bottom-8 flex items-center gap-5 md:inset-x-10">
          <motion.span className="eyebrow w-8 text-lime">{idx}</motion.span>
          <span className="relative h-px flex-1 bg-bone/15">
            <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left bg-lime" />
          </span>
          <span className="eyebrow text-steel/70">0{beats.length}</span>
        </div>
      </div>
    </section>
  );
}
