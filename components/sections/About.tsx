"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMedia } from "@/components/MediaProvider";
import { useRef } from "react";
import { about } from "@/content/site";
import { ClipReveal, FadeUp, MaskLines } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/Frame";

/** About — portrait-led, known facts only. */
export function About() {
  const media = useMedia();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const nameX = useTransform(scrollYProgress, [0, 1], ["4%", "-14%"]);

  return (
    <section ref={ref} id="about" className="relative overflow-hidden bg-obsidian px-5 py-28 md:px-10 md:py-40">
      <motion.p
        aria-hidden="true"
        style={{ x: nameX }}
        className="font-display text-outline pointer-events-none absolute left-0 top-16 whitespace-nowrap text-[28vw] opacity-60"
      >
        Dylan Devlin
      </motion.p>

      <div className="relative mx-auto grid max-w-[1600px] gap-14 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <ClipReveal className="aspect-[3/4] w-full">
            <motion.div style={{ y: media.portrait ? y : 0 }} className={media.portrait ? "h-[112%] w-full -translate-y-[6%]" : "h-full w-full"}>
              <Frame
                src={media.portrait}
                alt="Dylan Devlin"
                label="Portrait — Dylan"
                note="Direct, confident, natural light. Dylan's own photograph only."
                index="IMG 06"
                className="h-full w-full"
              />
            </motion.div>
          </ClipReveal>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:pt-24">
          <p className="eyebrow mb-8 flex items-center gap-3 text-steel">
            <span className="h-px w-8 bg-lime" />
            {about.eyebrow}
          </p>
          <MaskLines className="font-display text-[clamp(3.4rem,8vw,7.5rem)]" lines={[about.title]} />
          <FadeUp delay={0.15} className="mt-10 space-y-5 text-lg leading-relaxed text-bone/90">
            {about.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </FadeUp>

          <dl className="mt-14 grid border-t border-bone/10 sm:grid-cols-2">
            {about.facts.map((f, i) => (
              <FadeUp
                key={f.k}
                delay={i * 0.05}
                className={`border-b border-bone/10 py-5 ${i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:pl-6"}`}
              >
                <dt className="eyebrow text-steel/70">{f.k}</dt>
                <dd className="mt-2 text-bone">{f.v}</dd>
              </FadeUp>
            ))}
          </dl>
          <p className="eyebrow mt-6 text-steel/50">{about.pending}</p>
        </div>
      </div>
    </section>
  );
}
