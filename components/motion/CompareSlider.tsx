"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Before / after comparison. A native range input drives it, so it works with
 * mouse, touch and keyboard. On first view it sweeps once to show it can move.
 */
export function CompareSlider({
  before,
  after,
  label,
  className = "",
}: {
  before: string;
  after: string;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const pos = useMotionValue(50);
  const [value, setValue] = useState(50);
  const touched = useRef(false);

  const clip = useTransform(pos, (v) => `inset(0 0 0 ${v}%)`);
  const left = useTransform(pos, (v) => `${v}%`);
  useMotionValueEvent(pos, "change", (v) => setValue(Math.round(v)));

  useEffect(() => {
    if (!inView || reduced || touched.current) return;
    const c = animate(pos, [50, 18, 82, 50], { duration: 2.6, ease: "easeInOut", delay: 0.4 });
    return () => c.stop();
  }, [inView, reduced, pos]);

  return (
    <div ref={ref} className={`group relative select-none overflow-hidden bg-graphite ${className}`}>
      <Image src={before} alt={`${label} — before`} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover object-top contrast-[1.05] saturate-[0.85]" />
      <motion.div style={{ clipPath: clip }} className="absolute inset-0">
        <Image src={after} alt={`${label} — after`} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover object-top contrast-[1.05] saturate-[0.85]" />
      </motion.div>

      <span className="eyebrow absolute left-4 top-4 bg-obsidian/80 px-2 py-1 text-[0.6rem] text-bone">Before</span>
      <span className="eyebrow absolute right-4 top-4 bg-lime px-2 py-1 text-[0.6rem] text-obsidian">After</span>

      {/* handle */}
      <motion.div style={{ left }} className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-lime">
        <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-lime bg-obsidian/85 text-lime transition-transform duration-300 group-hover:scale-110">
          <svg viewBox="0 0 24 12" className="h-3 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M6 1 1 6l5 5M18 1l5 5-5 5" />
          </svg>
        </span>
      </motion.div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={`${label}: drag to compare before and after`}
        onChange={(e) => {
          touched.current = true;
          pos.stop();
          pos.set(Number(e.target.value));
        }}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
