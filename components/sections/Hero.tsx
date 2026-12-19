"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMedia } from "@/components/MediaProvider";
import { hero, INSTAGRAM_URL } from "@/content/site";
import { isLite } from "@/lib/useLite";
import { CTA } from "@/components/ui/CTA";
import { DustField, LightShaft } from "@/components/ui/DustField";

const NAME = ["Dylan", "Devlin"];

/** Running film timecode (HH:MM:SS:FF @ 24fps), written straight to the DOM. */
function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = performance.now();
    let raf = 0;
    const p = (n: number) => n.toString().padStart(2, "0");
    let last = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const s = (performance.now() - t0) / 1000;
      const f = Math.floor((s % 1) * 24);
      if (f === last) return;
      last = f;
      if (ref.current)
        ref.current.textContent = `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(Math.floor(s) % 60)}:${p(f)}`;
    };
    // Only runs while on screen (it is display:none on phones, so never there).
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <span ref={ref} className="tabular-nums">
      00:00:00:00
    </span>
  );
}

/**
 * 01 — The reveal.
 * Black frame + grain → label → DISCIPLINE through a clipping mask with a light
 * sweep → the frame opens like a cinemascope shutter onto footage that pulls
 * focus → DYLAN DEVLIN resolves letter by letter.
 * GSAP owns this sequence because it needs precise timeline control.
 */
export function Hero() {
  const media = useMedia();
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [introDone, setIntroDone] = useState(false);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const set = () => setDesktop(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lite = isLite(); // no animated blur or scroll parallax on phones/tablets

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      el.classList.remove("hero-pre");

      if (reduced) {
        gsap.set(q("[data-intro]"), { autoAlpha: 0 });
        gsap.set(q("[data-bar]"), { scaleY: 0 });
        setIntroDone(true);
        return;
      }

      gsap.set(q("[data-rise]"), { autoAlpha: 0, y: 26 });
      gsap.set(q("[data-footage]"), {
        autoAlpha: 0,
        scale: lite ? 1.12 : 1.28,
        ...(lite ? {} : { filter: "blur(22px) brightness(0.35)" }),
      });
      gsap.set(q("[data-char]"), { yPercent: 115, ...(lite ? {} : { filter: "blur(10px)" }) });
      gsap.set(q("[data-name-outline]"), { autoAlpha: 0 });
      gsap.set(q("[data-bar]"), { scaleY: 0.505 });
      gsap.set(q("[data-flare]"), { scaleX: 0, autoAlpha: 0 });

      const t = gsap.timeline({
        defaults: { ease: "expo.out" },
        onComplete: () => {
          // Drop finished filters so the browser stops compositing them.
          gsap.set(q("[data-footage], [data-char]"), { clearProps: "filter,willChange" });
          setIntroDone(true);
        },
      });
      tl.current = t;
      if (lite) t.timeScale(1.35);

      t.fromTo(q("[data-intro-label]"), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.25)
        .fromTo(
          q("[data-discipline]"),
          { clipPath: "inset(100% 0% 0% 0%)", yPercent: 18 },
          { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, duration: 1.15, ease: "expo.inOut" },
          0.5,
        )
        .fromTo(
          q("[data-shine]"),
          { backgroundPosition: "160% 0" },
          { backgroundPosition: "-60% 0", duration: 1.3, ease: "power2.inOut" },
          1.05,
        )
        .to(q("[data-discipline]"), { letterSpacing: lite ? "0.005em" : "0.07em", duration: 1.4, ease: "power2.inOut" }, 1.2)
        .to(q("[data-intro-label]"), { autoAlpha: 0, duration: 0.3 }, 1.95)
        .to(
          q("[data-discipline]"),
          { clipPath: "inset(0% 0% 100% 0%)", yPercent: -14, duration: 0.75, ease: "expo.in" },
          2.0,
        )
        .set(q("[data-intro]"), { autoAlpha: 0 })
        // the shutter opens to cinemascope while the footage pulls focus
        .to(q("[data-footage]"), { autoAlpha: 1, duration: 0.6, ease: "power1.out" }, 2.55)
        .to(q("[data-bar]"), { scaleY: 0.09, duration: 1.4, ease: "expo.inOut" }, 2.55)
        .to(
          q("[data-footage]"),
          { scale: lite ? 1 : 1.04, ...(lite ? {} : { filter: "blur(0px) brightness(1)" }), duration: 2.8, ease: "power3.out" },
          2.6,
        )
        .to(q("[data-flare]"), { scaleX: 1, autoAlpha: 1, duration: 0.5, ease: "power2.out" }, 2.9)
        .to(q("[data-flare]"), { autoAlpha: 0.35, duration: 1.6, ease: "power2.inOut" }, 3.4)
        .to(
          q("[data-char]"),
          { yPercent: 0, ...(lite ? {} : { filter: "blur(0px)" }), duration: 1.3, stagger: 0.045 },
          3.0,
        )
        .fromTo(
          q("[data-name-outline]"),
          { autoAlpha: 0, x: 0, y: 0 },
          { autoAlpha: 1, x: "0.045em", y: "-0.045em", duration: 1.5 },
          3.5,
        )
        .to(q("[data-rise]"), { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 }, 3.3)
        .to(q("[data-bar]"), { scaleY: 0, duration: 1.4, ease: "expo.inOut" }, 3.9);

      // Scroll-out: the scene closes — bars return, the frame pushes in and darkens.
      const out = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      if (lite) return;
      gsap.to(q("[data-parallax-name]"), { yPercent: -28, ease: "none", scrollTrigger: out });
      gsap.to(q("[data-parallax-bg]"), { yPercent: 14, scale: 1.1, ease: "none", scrollTrigger: out });
      gsap.fromTo(q("[data-scrim]"), { opacity: 0 }, { opacity: 0.75, ease: "none", scrollTrigger: out });
      gsap.fromTo(
        q("[data-bar-scroll]"),
        { scaleY: 0 },
        { scaleY: 0.09, ease: "none", scrollTrigger: { ...out, start: "top+=10 top", end: "60% top" } },
      );

      // Pointer parallax: the light and dust drift against the type (desktop only).
      if (window.matchMedia("(pointer: fine)").matches) {
        const bgX = gsap.quickTo(q("[data-pointer]"), "x", { duration: 1.6, ease: "power3.out" });
        const bgY = gsap.quickTo(q("[data-pointer]"), "y", { duration: 1.6, ease: "power3.out" });
        const flX = gsap.quickTo(q("[data-flare-wrap]"), "x", { duration: 1.2, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          bgX(nx * -28);
          bgY(ny * -18);
          flX(nx * 60);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        return () => window.removeEventListener("pointermove", onMove);
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const skip = () => tl.current?.progress(1);
  const useVideo = Boolean(media.heroVideo && desktop);
  const photo = media.heroImage;

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="hero-pre relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* ── Footage layer ── */}
      <div data-parallax-bg className="absolute inset-0 -z-10">
        <div data-footage className="absolute inset-0">
          <div data-pointer className="absolute -inset-10">
            {useVideo ? (
              <video
                className="h-full w-full object-cover opacity-60 grayscale-[0.35] contrast-[1.1]"
                src={media.heroVideo!}
                poster={photo ?? undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
            ) : photo ? (
              <div className="hero-photo-mask absolute inset-0 lg:left-auto lg:w-[56%]">
                <div className="kenburns absolute inset-0">
                  <Image
                    src={photo}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 56vw, 100vw"
                    className="object-cover object-[center_8%] lg:object-[center_12%] brightness-[0.62] contrast-[1.28] grayscale-[0.7] sepia-[0.08]"
                  />
                </div>
              </div>
            ) : (
              <LightShaft className="flicker" />
            )}
            <DustField className="absolute inset-0 lg:mix-blend-screen" intensity={photo || useVideo ? 0.55 : 1} />
          </div>

          {/* grade: lime-cool split tone, vignette, legibility falloff */}
          {(photo || useVideo) && (
            <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(180deg,rgb(199_227_107/0.05),transparent_40%,rgb(17_19_21/0.2))] mix-blend-overlay" />
          )}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,transparent_30%,rgb(11_12_13/0.88)_100%)]" />
          <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-ink/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        </div>

        {/* anamorphic flare at the light source */}
        <div data-flare-wrap className="pointer-events-none absolute left-0 right-0 top-[14%]">
          <div
            data-flare
            aria-hidden="true"
            className="mx-auto h-px w-[90%] origin-center"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgb(199 227 107 / 0.15) 20%, rgb(244 244 239 / 0.85) 50%, rgb(199 227 107 / 0.15) 80%, transparent)",
              boxShadow: "0 0 18px 2px rgb(244 244 239 / 0.25), 0 0 60px 6px rgb(199 227 107 / 0.10)",
            }}
          />
        </div>
        <div data-scrim className="absolute inset-0 bg-ink opacity-0" />
      </div>

      {/* ── Cinemascope shutter ── */}
      <div data-bar aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-40 h-full origin-top bg-black" style={{ transform: "scaleY(0)" }} />
      <div data-bar aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-full origin-bottom bg-black" style={{ transform: "scaleY(0)" }} />
      <div data-bar-scroll aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-30 h-full origin-top bg-black" style={{ transform: "scaleY(0)" }} />
      <div data-bar-scroll aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-full origin-bottom bg-black" style={{ transform: "scaleY(0)" }} />

      {/* ── Intro: DISCIPLINE ── */}
      <div data-intro aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-50 grid h-[100svh] place-items-center">
        <div className="text-center">
          <p data-intro-label className="eyebrow invisible mb-6 text-steel">
            {hero.label}
          </p>
          <p
            data-discipline
            className="font-display relative whitespace-nowrap text-[23vw] text-bone lg:text-[19vw]"
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            {hero.intro}
            <span
              data-shine
              className="absolute inset-0 bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(100deg, transparent 42%, rgba(199,227,107,0.95) 50%, transparent 58%)",
                backgroundSize: "250% 100%",
                backgroundPosition: "160% 0",
              }}
            >
              {hero.intro}
            </span>
          </p>
        </div>
      </div>
      {!introDone && (
        <button
          type="button"
          onClick={skip}
          className="eyebrow absolute right-2 top-[calc(100svh-4rem)] z-[55] p-3 text-steel/60 transition-colors hover:text-bone md:right-7"
        >
          Skip intro
        </button>
      )}

      {/* ── Final composition ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pb-6 pt-28 md:px-10 md:pt-32">
        <div data-rise className="flex items-center justify-between gap-6">
          <p className="eyebrow flex items-center gap-3 text-steel">
            <span className="h-px w-8 bg-lime" />
            {hero.label}
          </p>
          <p className="eyebrow hidden items-center gap-4 text-steel/70 md:flex">
            <span className="flex items-center gap-2">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-lime" />
              SC.01 / TK.01
            </span>
            <span className="h-3 w-px bg-bone/20" />
            <Timecode />
            <span className="h-3 w-px bg-bone/20" />
            <span>2.39:1</span>
          </p>
        </div>

        <div className={`mt-auto grid gap-10 pb-8 md:pb-10 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pt-16 ${photo ? "pt-[42svh] md:pt-[36svh]" : "pt-16"}`}>
          <p
            className="font-display text-[clamp(3rem,8.4vw,7.6rem)] text-bone lg:col-span-7"
            aria-label={hero.headline.join(" ")}
          >
            {hero.headline.map((l, i) => (
              <span key={l} data-rise className={`block ${i === 2 ? "text-lime" : ""}`}>
                {l}
              </span>
            ))}
          </p>
          <div className="lg:col-span-4 lg:col-start-9">
            <p data-rise className="max-w-md text-[0.98rem] leading-relaxed text-steel">
              {hero.copy}
            </p>
            <div data-rise className="mt-7 flex flex-wrap gap-3">
              <CTA href={INSTAGRAM_URL} external>
                {hero.primaryCta}
              </CTA>
              <CTA href="#pillars" variant="ghost">
                {hero.secondaryCta}
              </CTA>
            </div>
          </div>
        </div>

        {/* Layered name, letter by letter */}
        <div data-parallax-name className="relative select-none border-t border-bone/10 pt-4">
          <h1 className="font-display relative text-[33vw] leading-[0.8] md:text-[18.6vw]">
            <span className="sr-only">Dylan Devlin — Personal Trainer, Belfast</span>
            <span
              data-name-outline
              aria-hidden="true"
              className="text-outline-lime pointer-events-none absolute inset-0 block md:flex md:gap-[0.18em]"
            >
              {NAME.map((w) => (
                <span key={w} className="block">
                  {w}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="relative block md:flex md:gap-[0.18em]">
              {NAME.map((w) => (
                <span key={w} className="flex overflow-hidden">
                  {w.split("").map((c, i) => (
                    <span key={i} data-char className="inline-block">
                      {c}
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h1>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#motion"
        data-rise
        className="absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 md:right-10 lg:flex"
        aria-label="Scroll to continue"
      >
        <span className="eyebrow [writing-mode:vertical-rl] text-steel/70">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-bone/15">
          <span className="cue-line absolute inset-0 bg-lime" />
        </span>
      </a>

      <noscript>
        <style>{`.hero-pre [data-rise],.hero-pre [data-footage],.hero-pre [data-name-outline]{visibility:visible}.hero-pre [data-char]{transform:none}[data-intro]{display:none}`}</style>
      </noscript>
    </section>
  );
}
