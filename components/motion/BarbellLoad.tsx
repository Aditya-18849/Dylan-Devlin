"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

// Side-on barbell. Plates load inner → outer, one per pillar, scrubbed by scroll.
const PLATES = [
  { h: 176, w: 18, gap: 0 },
  { h: 150, w: 16, gap: 21 },
  { h: 124, w: 14, gap: 40 },
];
const CY = 110;
const INNER_L = 178; // inner face of left collar
const INNER_R = 622;

function Plate({
  i,
  side,
  p,
  reduced,
}: {
  i: number;
  side: "l" | "r";
  p: MotionValue<number>;
  reduced: boolean | null;
}) {
  const pl = PLATES[i];
  const start = 0.08 + i * 0.22;
  const end = start + 0.24;
  const off = side === "l" ? -260 : 260;
  const x = useTransform(p, [start, end], [reduced ? 0 : off, 0], { clamp: true });
  const opacity = useTransform(p, [start, start + 0.08], [reduced ? 1 : 0, 1], { clamp: true });
  const xPos = side === "l" ? INNER_L - pl.gap - pl.w : INNER_R + pl.gap;
  return (
    <motion.g style={{ x, opacity }}>
      <rect
        x={xPos}
        y={CY - pl.h / 2}
        width={pl.w}
        height={pl.h}
        rx="3"
        fill="#202427"
        stroke={i === 0 ? "#C7E36B" : "#F4F4EF"}
        strokeOpacity={i === 0 ? 0.9 : 0.45}
        strokeWidth="1.4"
      />
      <line
        x1={xPos + pl.w / 2}
        x2={xPos + pl.w / 2}
        y1={CY - pl.h / 2 + 8}
        y2={CY + pl.h / 2 - 8}
        stroke="#F4F4EF"
        strokeOpacity=".12"
      />
      {side === "r" && (
        <text x={xPos + pl.w / 2} y={CY + pl.h / 2 + 22} textAnchor="middle" fontSize="10" letterSpacing="2" fill="#C7E36B">
          0{i + 1}
        </text>
      )}
    </motion.g>
  );
}

/** "One plate at a time": the bar loads as the pillars come into view. */
export function BarbellLoad({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.35"] });
  const barDraw = useTransform(scrollYProgress, [0, 0.12], [reduced ? 1 : 0, 1], { clamp: true });
  const shake = useTransform(scrollYProgress, [0.74, 0.8, 0.86, 0.92], [0, -3, 1.5, 0], { clamp: true });

  return (
    <div ref={ref} className={`relative ${className}`}>
      <svg viewBox="0 0 800 240" className="h-auto w-full" role="img" aria-label="Line drawing of a barbell being loaded with three plates, one for each coaching pillar.">
        {/* floor + measurement ticks */}
        <line x1="0" x2="800" y1="226" y2="226" stroke="#F4F4EF" strokeOpacity=".12" />
        {Array.from({ length: 41 }, (_, i) => (
          <line key={i} x1={i * 20} x2={i * 20} y1="226" y2={i % 5 === 0 ? 216 : 221} stroke="#F4F4EF" strokeOpacity=".15" />
        ))}

        <motion.g style={{ y: reduced ? 0 : shake }}>
          {/* bar + sleeves */}
          <motion.line x1="40" x2="760" y1={CY} y2={CY} stroke="#F4F4EF" strokeOpacity=".8" strokeWidth="5" strokeLinecap="round" style={{ pathLength: barDraw }} />
          {/* knurling */}
          {Array.from({ length: 30 }, (_, i) => (
            <motion.line
              key={i}
              x1={250 + i * 10}
              x2={254 + i * 10}
              y1={CY - 6}
              y2={CY + 6}
              stroke="#A7B0B0"
              strokeOpacity=".35"
              style={{ opacity: barDraw }}
            />
          ))}
          {/* collars */}
          <motion.rect x={INNER_L} y={CY - 16} width="10" height="32" rx="2" fill="#111315" stroke="#F4F4EF" strokeOpacity=".6" style={{ opacity: barDraw }} />
          <motion.rect x={INNER_R - 10} y={CY - 16} width="10" height="32" rx="2" fill="#111315" stroke="#F4F4EF" strokeOpacity=".6" style={{ opacity: barDraw }} />

          {PLATES.map((_, i) => (
            <Plate key={`l${i}`} i={i} side="l" p={scrollYProgress} reduced={reduced} />
          ))}
          {PLATES.map((_, i) => (
            <Plate key={`r${i}`} i={i} side="r" p={scrollYProgress} reduced={reduced} />
          ))}
        </motion.g>

        <g fontSize="10" letterSpacing="2" fill="#A7B0B0">
          <text x="0" y="16" fill="#C7E36B">FIG. 02</text>
          <text x="0" y="32">PROGRESSIVE OVERLOAD</text>
          <text x="800" y="16" textAnchor="end">ONE PLATE</text>
          <text x="800" y="32" textAnchor="end">AT A TIME</text>
        </g>
      </svg>
    </div>
  );
}
