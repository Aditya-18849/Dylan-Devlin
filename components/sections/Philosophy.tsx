"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMedia } from "@/components/MediaProvider";
import { useRef } from "react";
import { philosophy } from "@/content/site";
import { ClipReveal, FadeUp, MaskLines } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/Frame";

/** STRENGTH ISN'T GIVEN. IT'S BUILT. — the second line fills as you scroll. */
export function Philosophy() {
  const media = useMedia();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "center 0.45"] });
  const fill = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const { scrollYProgress: py } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(py, [0, 1], ["8%", "-8%"]);

  return (
    <section ref={ref} id="philosophy" className="relative bg-obsidian px-5 py-28 md:px-10 md:py-44">
      <div className="mx-auto max-w-[1600px]">
        <p className="eyebrow mb-10 flex items-center gap-3 text-steel md:mb-16">
          <span className="h-px w-8 bg-lime" />
          {philosophy.eyebrow}
        </p>

        <h2 className="font-display text-[clamp(3.6rem,13vw,13rem)]">
          <MaskLines as="span" className="block" lines={[philosophy.lines[0]]} />
          <motion.span
            className="relative block"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            <span className="block overflow-hidden">
              <motion.span
                variants={{
                  hidden: { y: "110%" },
                  show: { y: "0%", transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 } },
                }}
                className="relative block"
              >
                <span className="text-outline-lime block">{philosophy.lines[1]}</span>
                <motion.span
                  aria-hidden="true"
                  style={{ clipPath: fill }}
                  className="absolute inset-0 block text-lime"
                >
                  {philosophy.lines[1]}
                </motion.span>
              </motion.span>
            </span>
          </motion.span>
        </h2>

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-6">
          <FadeUp className="md:col-span-4 md:col-start-2 md:pt-24">
            <p className="text-lg leading-relaxed text-bone/90 md:text-xl">{philosophy.body}</p>
            <div className="mt-10 h-px w-16 bg-bone/20" />
          </FadeUp>
          <div className="md:col-span-6 md:col-start-7">
            <ClipReveal className="aspect-[4/5] w-full md:aspect-[5/6]">
              <motion.div style={{ y: media.philosophy ? imgY : 0 }} className={media.philosophy ? "h-[116%] w-full -translate-y-[8%]" : "h-full w-full"}>
                <Frame
                  src={media.philosophy}
                  label={philosophy.frame.label}
                  note={philosophy.frame.note}
                  index="IMG 01"
                  className="h-full w-full"
                />
              </motion.div>
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
