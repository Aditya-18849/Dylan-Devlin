"use client";

import { tribe, TRIBE_URL } from "@/content/site";
import { useMedia } from "@/components/MediaProvider";
import { ClipReveal, FadeUp, MaskLines } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/Frame";
import { CTA } from "@/components/ui/CTA";

/** Tribe Belfast affiliation — context without overclaiming. */
export function Tribe() {
  const media = useMedia();
  return (
    <section id="tribe" className="relative bg-graphite px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <ClipReveal from="left" className="aspect-[4/3] w-full md:aspect-[21/8]">
          <Frame
            src={media.tribe}
            label="Gym environment"
            note="Training floor — image to be supplied and approved"
            index="IMG 05"
            sizes="100vw"
            className="h-full w-full !bg-obsidian"
          />
        </ClipReveal>

        <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5">
            <p className="eyebrow mb-8 flex items-center gap-3 text-steel">
              <span className="h-px w-8 bg-lime" />
              {tribe.eyebrow}
            </p>
            <MaskLines className="font-display text-[clamp(3rem,7vw,6.5rem)]" lines={tribe.title} lineClassName={(i) => (i ? "text-lime" : "")} />
            <FadeUp delay={0.15}>
              <p className="mt-8 max-w-sm leading-relaxed text-steel">{tribe.body}</p>
              <div className="mt-8">
                <CTA href={TRIBE_URL} variant="ghost" external>
                  Visit Tribe Belfast
                </CTA>
              </div>
            </FadeUp>
          </div>

          <dl className="md:col-span-6 md:col-start-7 md:self-end">
            {tribe.split.map((s, i) => (
              <FadeUp key={s.who} delay={i * 0.1} className="grid gap-3 border-t border-bone/15 py-8 sm:grid-cols-[12rem_1fr]">
                <dt className="font-display text-3xl">{s.who}</dt>
                <dd className="leading-relaxed text-steel">{s.what}</dd>
              </FadeUp>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
