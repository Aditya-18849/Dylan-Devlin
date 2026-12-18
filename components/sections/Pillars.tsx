"use client";

import { INSTAGRAM_URL, pillars } from "@/content/site";
import { useMedia } from "@/components/MediaProvider";
import { ClipReveal, FadeUp, MaskLines } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/Frame";
import { CTA } from "@/components/ui/CTA";
import { BarbellLoad } from "@/components/motion/BarbellLoad";

/** Three editorial pillars — asymmetric, image-led, never a card grid. */
export function Pillars() {
  const media = useMedia();
  return (
    <section id="pillars" className="relative border-t border-bone/[0.07] bg-obsidian px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-20 flex flex-col justify-between gap-8 md:mb-32 md:flex-row md:items-end">
          <MaskLines
            className="font-display text-[clamp(3rem,8vw,7.5rem)]"
            lines={["Three pillars.", <span key="b" className="text-steel">One standard.</span>]}
          />
          <FadeUp className="max-w-sm">
            <p className="eyebrow mb-4 text-lime">Coaching focus</p>
            <p className="leading-relaxed text-steel">
              Personal training built around three outcomes — and the work it takes to reach them.
            </p>
          </FadeUp>
        </div>

        <BarbellLoad className="-mt-6 mb-24 md:-mt-12 md:mb-36" />

        <ol className="space-y-28 md:space-y-44">
          {pillars.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={p.no} className="group grid items-end gap-8 md:grid-cols-12 md:gap-6">
                <div
                  className={`relative md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""} ${
                    i === 1 ? "md:col-span-6 md:col-start-7" : ""
                  }`}
                >
                  <ClipReveal
                    from={flip ? "right" : "left"}
                    className={i === 2 ? "aspect-[4/5] md:aspect-[4/3]" : "aspect-[4/5] md:aspect-[16/11]"}
                  >
                    <Frame
                      src={media.pillars[i]}
                      label={p.frame.label}
                      note={p.frame.note}
                      index={`IMG 0${i + 2}`}
                      className="h-full w-full"
                    />
                  </ClipReveal>
                  <span
                    aria-hidden="true"
                    className={`font-display text-outline pointer-events-none absolute -top-[0.42em] text-[clamp(6rem,16vw,15rem)] ${
                      flip ? "-left-2 md:-left-[0.35em]" : "-right-2 md:-right-[0.3em]"
                    }`}
                  >
                    {p.no}
                  </span>
                </div>

                <div
                  className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-9"} md:pb-6`}
                >
                  <p className="eyebrow mb-5 flex items-center gap-3 text-lime">
                    <span className="h-px w-6 bg-lime" /> Pillar {p.no}
                  </p>
                  <MaskLines className="font-display text-[clamp(3rem,6vw,5.5rem)]" lines={p.title.split(" ")} />
                  <FadeUp delay={0.15}>
                    <p className="mt-6 max-w-sm leading-relaxed text-steel">{p.body}</p>
                  </FadeUp>
                </div>
              </li>
            );
          })}
        </ol>

        <FadeUp className="mt-28 flex flex-col items-start justify-between gap-6 border-t border-bone/10 pt-10 md:mt-40 md:flex-row md:items-center">
          <p className="font-display text-4xl md:text-5xl">
            Ready to build? <span className="text-steel">Start with a message.</span>
          </p>
          <CTA href={INSTAGRAM_URL} external>
            Message Dylan
          </CTA>
        </FadeUp>
      </div>
    </section>
  );
}
