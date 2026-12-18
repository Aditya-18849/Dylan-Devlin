"use client";

import { stories, INSTAGRAM_URL, site } from "@/content/site";
import { useMedia } from "@/components/MediaProvider";
import { ClipReveal, FadeUp, MaskLines } from "@/components/ui/Reveal";
import { Frame } from "@/components/ui/Frame";
import { CompareSlider } from "@/components/motion/CompareSlider";

const placeholderLayout = [
  "md:col-span-4 aspect-[4/5] md:aspect-[4/5]",
  "md:col-span-4 aspect-[4/5] md:aspect-[4/5] md:mt-16",
  "md:col-span-4 aspect-[4/5] md:aspect-[4/5]",
];

/** Client stories — real before/after pairs where supplied, labelled slots otherwise. */
export function Stories() {
  const media = useMedia();
  const pairs = media.stories;
  const views = ["Front", "Back", "Side", "Detail", "Progress", "Progress"];
  const remaining = Math.max(0, 3 - Math.max(0, pairs.length - 2));

  return (
    <section id="stories" className="relative border-t border-bone/[0.07] bg-obsidian py-28 md:py-40">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <p className="eyebrow mb-10 flex items-center gap-3 text-steel">
          <span className="h-px w-8 bg-lime" />
          {stories.eyebrow}
        </p>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <MaskLines
            className="font-display text-[clamp(3.2rem,9vw,8rem)]"
            lines={stories.title.split(". ").map((l, i, a) => (i < a.length - 1 ? `${l}.` : l))}
            lineClassName={(i) => (i ? "text-steel" : "")}
          />
          <FadeUp className="max-w-sm">
            <p className="leading-relaxed text-steel">{stories.body}</p>
          </FadeUp>
        </div>

        {pairs.length > 0 && (
          <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-6">
            <FadeUp className="md:col-span-3 md:pt-10">
              <p className="font-display text-[clamp(5rem,9vw,8.5rem)] leading-[0.8] text-lime">8</p>
              <p className="font-display text-4xl">Weeks.</p>
              <p className="mt-6 max-w-[26ch] text-sm leading-relaxed text-steel">
                One client&rsquo;s eight weeks of training with Dylan, front and back. Drag the handle to compare.
              </p>
              <p className="eyebrow mt-8 text-[0.6rem] leading-relaxed text-steel/60">
                As posted by{" "}
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-steel underline decoration-bone/20 underline-offset-4 hover:text-bone">
                  {site.handle}
                </a>
                <br />
                Individual results vary.
              </p>
            </FadeUp>
            {pairs.slice(0, 2).map((p, i) => (
              <ClipReveal
                key={p.before}
                delay={i * 0.12}
                className={`aspect-[3/5] md:col-span-4 md:aspect-[3/5] ${i === 1 ? "md:mt-28" : ""}`}
              >
                <CompareSlider before={p.before} after={p.after} label={`Client story — ${views[i]}`} className="h-full w-full" />
                <span className="sr-only">{views[i]} view</span>
              </ClipReveal>
            ))}
          </div>
        )}

        {pairs.length > 2 && (
          <div className="mt-6 grid gap-6 md:grid-cols-12">
            {pairs.slice(2).map((p, i) => (
              <FadeUp key={p.before} delay={i * 0.06} className="aspect-[3/5] md:col-span-4">
                <CompareSlider before={p.before} after={p.after} label={`Client story ${i + 3}`} className="h-full w-full" />
              </FadeUp>
            ))}
          </div>
        )}
      </div>

      {remaining > 0 && (
        <div className="mt-20 md:mx-auto md:mt-28 md:max-w-[1600px] md:px-10">
          <p className="eyebrow mb-6 px-5 text-steel/60 md:px-0">More stories — awaiting approved assets</p>
          <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:grid md:grid-cols-12 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
            {Array.from({ length: remaining }, (_, i) => (
              <li key={i} className={`w-[70vw] shrink-0 snap-start sm:w-[45vw] md:w-auto ${placeholderLayout[i]}`}>
                <FadeUp delay={i * 0.06} className="h-full">
                  <Frame
                    label={`Client story 0${pairs.length + i + 1}`}
                    note="Approved progress image — published with permission"
                    index="Awaiting approval"
                    className="h-full min-h-[18rem] w-full"
                  />
                </FadeUp>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mx-auto mt-20 max-w-[1600px] px-5 md:mt-28 md:px-10">
        <FadeUp className="grid gap-8 border-t border-bone/10 pt-10 md:grid-cols-12">
          <span aria-hidden="true" className="font-display text-outline-lime text-[7rem] leading-[0.6] md:col-span-2">
            &ldquo;
          </span>
          <figure className="md:col-span-8">
            <blockquote className="font-display text-[clamp(2rem,4.4vw,4rem)] text-steel/60">
              [ Approved client testimonial will appear here, in the client&rsquo;s own words. ]
            </blockquote>
            <figcaption className="eyebrow mt-6 text-steel/60">— Client name · shared with permission</figcaption>
          </figure>
        </FadeUp>
      </div>
    </section>
  );
}
