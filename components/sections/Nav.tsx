"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { INSTAGRAM_URL, nav, site } from "@/content/site";
import { CTA } from "@/components/ui/CTA";
import { EASE } from "@/components/ui/Reveal";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={reduced ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE, delay: reduced ? 0 : 2.7 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
          scrolled && !open
            ? "border-b border-bone/[0.07] bg-obsidian/95 lg:bg-obsidian/85 lg:backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10">
          <a href="#top" className="group flex items-center gap-3" aria-label="Dylan Devlin — back to top">
            <span className="font-display grid h-8 w-8 place-items-center border border-bone/30 pt-[3px] text-lg transition-colors group-hover:border-lime group-hover:text-lime">
              DD
            </span>
            <span className="eyebrow hidden text-bone sm:inline">{site.name}</span>
            <span className="eyebrow hidden border border-lime/40 px-2 py-1 text-[0.6rem] text-lime md:inline">
              Concept
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="eyebrow relative text-steel transition-colors hover:text-bone after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-lime after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <CTA href={INSTAGRAM_URL} external className="hidden !px-5 !py-3 md:inline-flex">
              Message Dylan
            </CTA>
            <button
              ref={btnRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-[70] grid h-11 w-11 place-items-center lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span
                className={`absolute h-px w-6 bg-bone transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`}
              />
              <span
                className={`absolute h-px w-6 bg-bone transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="fixed inset-0 z-[45] flex flex-col justify-between bg-obsidian px-5 pb-10 pt-28"
          >
            <nav aria-label="Mobile">
              <ul>
                {nav.map((n, i) => (
                  <li key={n.href} className="overflow-hidden border-b border-bone/10">
                    <motion.a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                      className="font-display flex items-baseline justify-between py-4 text-[16vw] sm:text-7xl"
                    >
                      {n.label}
                      <span className="eyebrow text-steel">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-5">
              <CTA href={INSTAGRAM_URL} external className="w-full justify-between">
                Message Dylan on Instagram
              </CTA>
              <p className="eyebrow text-steel/70">Independent concept — not an official website</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
