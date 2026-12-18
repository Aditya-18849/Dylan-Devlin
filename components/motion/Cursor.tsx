"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** Thin lime line across the top of the viewport tracking page progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[61] h-[2px] origin-left bg-lime"
    />
  );
}

/**
 * Trailing cursor ring (desktop, fine pointer, motion allowed). The native
 * cursor stays — this only adds feedback: it grows over interactive elements
 * and reads "DM" over Instagram links.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState("");
  const [hot, setHot] = useState(false);

  useEffect(() => {
    const ok =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setOn(ok);
  }, []);

  useEffect(() => {
    if (!on || !ring.current) return;
    const el = ring.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      el.style.opacity = "1";
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as Element).closest("a, button, label, [role=img]");
      if (!t) {
        setHot(false);
        setLabel("");
        return;
      }
      setHot(true);
      const href = t instanceof HTMLAnchorElement ? t.href : "";
      if (href.includes("instagram.com")) setLabel("DM");
      else if (t.getAttribute("role") === "img") setLabel("Soon");
      else setLabel("");
    };
    const leave = () => (el.style.opacity = "0");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [on]);

  if (!on) return null;

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] opacity-0 transition-opacity duration-300"
    >
      <div
        className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-expo)] ${
          label
            ? "h-16 w-16 border-lime bg-lime text-obsidian"
            : hot
              ? "h-14 w-14 border-lime/80 bg-lime/10"
              : "h-8 w-8 border-bone/40"
        }`}
      >
        <span className={`text-[0.6rem] font-semibold uppercase tracking-[0.18em] transition-opacity ${label ? "opacity-100" : "opacity-0"}`}>
          {label}
        </span>
      </div>
    </div>
  );
}
