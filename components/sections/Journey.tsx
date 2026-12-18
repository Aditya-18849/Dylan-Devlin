"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useMedia } from "@/components/MediaProvider";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { INSTAGRAM_URL, journey } from "@/content/site";
import { EASE, FadeUp, MaskLines } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/Frame";
import { CTA } from "@/components/ui/CTA";

const WEEKS = 12;
const phaseOf = (w: number) => (w <= 4 ? 0 : w <= 8 ? 1 : 2);
const pad = (n: number) => n.toString().padStart(2, "0");

function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`flex max-w-sm items-start gap-3 text-[0.75rem] leading-snug text-steel ${className}`}>
      <span className="eyebrow mt-px shrink-0 border border-lime/40 px-1.5 py-0.5 text-[0.58rem] text-lime">
        Illustrative
      </span>
      {journey.disclaimer}
    </p>
  );
}

function PhasePanel({ i }: { i: number }) {
  const media = useMedia();
  const ph = journey.phases[i];
  return (
    <motion.div
      key={i}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="grid gap-6 xl:grid-cols-[1.25fr_1fr] xl:gap-10"
    >
      <motion.div
        initial={{ clipPath: "inset(0 0 0 100%)" }}
        animate={{ clipPath: "inset(0 0 0 0%)" }}
        exit={{ clipPath: "inset(0 100% 0 0)" }}
        transition={{ duration: 0.9, ease: EASE }}
        className="aspect-[16/10] max-h-[40vh] w-full"
      >
        <Frame
          src={media.journey[i]}
          label={ph.frame.label}
          note={ph.frame.note}
          index={`Phase 0${i + 1}`}
          className="h-full w-full"
        />
      </motion.div>
      <div className="flex flex-col justify-end">
        <p className="eyebrow text-lime">{ph.weeks}</p>
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            className="font-display mt-3 text-[clamp(2.2rem,3.4vw,3.4rem)]"
          >
            {ph.line}
          </motion.p>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="mt-4 text-[0.95rem] leading-relaxed text-steel"
        >
          {ph.body}
        </motion.p>
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-6 flex flex-wrap gap-2"
        >
          {ph.tags.map((t) => (
            <li key={t} className="eyebrow border border-bone/15 px-3 py-2 text-[0.6rem] text-bone/80">
              {t}
            </li>
          ))}
        </motion.ul>
      </div>
    </motion.div>
  );
}

/** Desktop: pinned, scroll-scrubbed 12-week timeline (GSAP ScrollTrigger). */
function JourneyDesktop() {
  const section = useRef<HTMLElement>(null);
  const pinEl = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const curve = useRef<SVGPathElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const [week, setWeek] = useState(1);
  const [pinned, setPinned] = useState(false);
  const phase = phaseOf(week);

  const paint = useCallback((p: number) => {
    if (fill.current) fill.current.style.transform = `scaleX(${p})`;
    if (curve.current) curve.current.style.strokeDashoffset = `${1 - p}`;
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      st.current = ScrollTrigger.create({
        trigger: section.current,
        pin: pinEl.current,
        start: "top top",
        end: () => `+=${window.innerHeight * 2.6}`,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (s) => {
          paint(s.progress);
          setWeek(Math.min(WEEKS, Math.floor(s.progress * WEEKS) + 1));
        },
      });
      return () => {
        setPinned(false);
        st.current = null;
      };
    });
    return () => mm.revert();
  }, [paint]);

  useEffect(() => {
    if (!pinned) paint(week / WEEKS);
  }, [pinned, week, paint]);

  const goTo = (w: number) => {
    const s = st.current;
    if (s) {
      const y = s.start + ((w - 0.5) / WEEKS) * (s.end - s.start);
      window.scrollTo({ top: y, behavior: "smooth" });
    } else setWeek(w);
  };

  return (
    <section ref={section} aria-label="The 12-week journey" className="relative hidden bg-obsidian lg:block">
      <div ref={pinEl} className="relative flex h-[100svh] min-h-[720px] flex-col overflow-hidden px-10 pb-8 pt-24">
        <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col">
          {/* header */}
          <div className="flex items-end justify-between gap-10 border-b border-bone/10 pb-5">
            <div>
              <p className="eyebrow mb-3 flex items-center gap-3 text-steel">
                <span className="h-px w-8 bg-lime" />
                {journey.eyebrow}
              </p>
              <h2 className="font-display text-[clamp(2.6rem,3.6vw,3.8rem)]">{journey.title}</h2>
            </div>
            <Disclaimer />
          </div>

          {/* body */}
          <div className="grid flex-1 grid-cols-12 items-center gap-6 py-6">
            <div className="col-span-4">
              <p className="eyebrow text-steel">Week</p>
              <div className="font-display relative flex h-[min(15vw,28vh)] items-start overflow-hidden text-[min(15vw,28vh)] leading-[0.86]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={week}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="block"
                  >
                    {pad(week)}
                  </motion.span>
                </AnimatePresence>
                <span className="font-display text-outline-lime ml-4 self-start pt-[0.06em] text-[0.3em]">/12</span>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <span className="eyebrow text-lime">Phase 0{phase + 1}</span>
                <span className="h-px w-10 bg-bone/20" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={phase}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.35 }}
                    className="font-display text-4xl"
                  >
                    {journey.phases[phase].name}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
            <div className="col-span-8">
              <AnimatePresence mode="wait" initial={false}>
                <PhasePanel key={phase} i={phase} />
              </AnimatePresence>
            </div>
          </div>

          {/* track */}
          <div className="relative">
            <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -top-[78px] h-[70px] w-full" aria-hidden="true">
              <path
                ref={curve}
                d="M0 66 C 140 64, 220 60, 300 52 S 470 44, 560 36 S 760 26, 900 16 S 1100 6, 1200 3"
                pathLength={1}
                fill="none"
                stroke="#C7E36B"
                strokeOpacity=".8"
                strokeWidth="1.5"
                strokeDasharray="1"
                strokeDashoffset="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="grid grid-cols-3 gap-px">
              {journey.phases.map((p, i) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => goTo(i * 4 + 1)}
                  aria-current={phase === i ? "step" : undefined}
                  className={`eyebrow flex items-center gap-3 pb-3 text-left transition-colors ${
                    phase === i ? "text-bone" : "text-steel/50 hover:text-steel"
                  }`}
                >
                  <span>0{i + 1} — {p.name}</span>
                  <span className="text-steel/40">{p.weeks.replace("Weeks ", "W")}</span>
                </button>
              ))}
            </div>

            <div className="relative h-[2px] bg-bone/15">
              <span ref={fill} style={{ transform: "scaleX(0)" }} className={`absolute inset-0 origin-left bg-lime ${pinned ? "" : "transition-transform duration-500 ease-out"}`} />
            </div>

            <ol className="grid grid-cols-12" aria-label="Weeks">
              {Array.from({ length: WEEKS }, (_, i) => {
                const w = i + 1;
                const active = w <= week;
                return (
                  <li key={w} className="relative">
                    <button
                      type="button"
                      onClick={() => goTo(w)}
                      aria-label={`Week ${w}`}
                      aria-current={w === week ? "step" : undefined}
                      className="group flex w-full flex-col items-start pt-0"
                    >
                      <span
                        className={`block w-px transition-all duration-500 ${
                          w % 4 === 1 ? "h-5" : "h-3"
                        } ${active ? "bg-lime" : "bg-bone/25 group-hover:bg-bone/60"}`}
                      />
                      <span
                        className={`mt-2 text-[0.65rem] tracking-[0.14em] transition-colors ${
                          w === week ? "text-bone" : "text-steel/50 group-hover:text-steel"
                        }`}
                      >
                        W{pad(w)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-steel">Want to know how the 12 weeks would work for you?</p>
            <CTA href={INSTAGRAM_URL} external variant="text">
              Ask Dylan directly
            </CTA>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mobile / tablet: a vertical chaptered timeline with a scroll-filled spine. */
function JourneyMobile() {
  const media = useMedia();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const spine = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section aria-label="The 12-week journey" className="relative bg-obsidian px-5 py-28 md:px-10 lg:hidden">
      <p className="eyebrow mb-8 flex items-center gap-3 text-steel">
        <span className="h-px w-8 bg-lime" />
        {journey.eyebrow}
      </p>
      <MaskLines className="font-display text-[clamp(3.2rem,13vw,6rem)]" lines={["Twelve weeks.", "Three chapters."]} lineClassName={(i) => (i ? "text-steel" : "")} />
      <Disclaimer className="mt-8" />

      <ol ref={ref} className="relative mt-16 space-y-20 pl-8 md:pl-14">
        <span className="absolute bottom-0 left-0 top-0 w-px bg-bone/15" aria-hidden="true">
          <motion.span style={{ scaleY: spine }} className="absolute inset-0 origin-top bg-lime" />
        </span>
        {journey.phases.map((p, i) => (
          <li key={p.name} className="relative">
            <span className="absolute -left-8 top-2 h-px w-5 bg-lime md:-left-14 md:w-10" aria-hidden="true" />
            <FadeUp>
              <p className="eyebrow text-lime">
                Phase 0{i + 1} · {p.weeks}
              </p>
              <h3 className="font-display mt-3 text-[clamp(3rem,14vw,5.5rem)]">{p.name}</h3>
              <p className="font-display mt-2 text-3xl text-steel">{p.line}</p>
              <p className="mt-5 max-w-lg leading-relaxed text-steel">{p.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="eyebrow border border-bone/15 px-3 py-2 text-[0.6rem] text-bone/80">
                    {t}
                  </li>
                ))}
              </ul>
            </FadeUp>
            <FadeUp delay={0.1} className="mt-8 aspect-[4/3] md:aspect-[16/9]">
              <Frame src={media.journey[i]} label={p.frame.label} note={p.frame.note} index={`Phase 0${i + 1}`} className="h-full w-full" />
            </FadeUp>
          </li>
        ))}
      </ol>

      <div className="mt-16">
        <CTA href={INSTAGRAM_URL} external className="w-full justify-between sm:w-auto">
          Ask Dylan about the 12 weeks
        </CTA>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <div id="journey">
      <JourneyDesktop />
      <JourneyMobile />
    </div>
  );
}
