"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { beats } from "@/content/site";
import { DustField, LightShaft } from "@/components/ui/DustField";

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
      <motion.span style={{ y }} className="block h-full whitespace-nowrap leading-[0.92]">
        {text}
      </motion.span>
    </span>
  );
}

/** 02 — Strength in motion: three scroll-linked beats over a slow-scaling frame. */
export function Beats() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const idx = useTransform(scrollYProgress, (v) => `0${Math.min(beats.length, Math.floor(v * beats.length) + 1)}`);

  return (
    <section ref={ref} id="motion" aria-label="Strength in motion" className="relative h-[240vh] bg-ink">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0">
          <LightShaft className="opacity-70" />
          <DustField beam={{ x0: 0.3, x1: 0.62 }} intensity={0.8} className="absolute inset-0" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(11_12_13/0.9)_100%)]" />
        </motion.div>

        <ul className="sr-only">
          {beats.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <p
          aria-hidden="true"
          className="font-display relative h-[0.92em] w-full text-center text-[12.5vw] leading-[0.92] text-bone md:text-[10.5vw]"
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
