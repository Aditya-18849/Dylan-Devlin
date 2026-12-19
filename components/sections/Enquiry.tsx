"use client";

import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion";
import { useId, useMemo, useRef, useState } from "react";
import { enquiry, INSTAGRAM_URL, site } from "@/content/site";
import { useLite } from "@/lib/useLite";
import { EASE, FadeUp } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/CTA";

const MAX = 280;

function Choice({
  legend,
  options,
  value,
  onChange,
  step,
}: {
  legend: string;
  options: string[];
  value: string | null;
  onChange: (v: string) => void;
  step: string;
}) {
  return (
    <fieldset>
      <legend className="eyebrow mb-4 flex items-center gap-3 text-steel">
        <span className="text-lime">{step}</span>
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value === o;
          return (
            <label
              key={o}
              className={`relative cursor-pointer border px-4 py-3 text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime ${
                on ? "border-lime bg-lime text-obsidian" : "border-bone/20 text-bone hover:border-bone/50"
              }`}
            >
              <input
                type="radio"
                name={legend}
                value={o}
                checked={on}
                onChange={() => onChange(o)}
                className="sr-only"
              />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/**
 * Message composer. Nothing is sent from this site: it writes a DM, copies it,
 * and opens Dylan's Instagram so the visitor can paste and send it themselves.
 */
function Composer() {
  const [goal, setGoal] = useState<string | null>(null);
  const [level, setLevel] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [intake, setIntake] = useState(false);
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const noteId = useId();
  const previewRef = useRef<HTMLParagraphElement>(null);

  const message = useMemo(() => {
    const parts = ["Hi Dylan — I'm interested in personal training with you."];
    if (goal) parts.push(goal === "Not sure yet" ? "I'm not sure exactly what to focus on yet." : `My main goal is to ${goal.toLowerCase()}.`);
    if (level) parts.push(`Right now I'm ${level.toLowerCase()}.`);
    if (note.trim()) parts.push(note.trim());
    if (intake) parts.push("2027 — I saw your January intake post.");
    return parts.join(" ");
  }, [goal, level, note, intake]);

  const send = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("ok");
    } catch {
      setCopied("fail");
      const sel = window.getSelection();
      if (previewRef.current && sel) {
        const r = document.createRange();
        r.selectNodeContents(previewRef.current);
        sel.removeAllRanges();
        sel.addRange(r);
      }
    }
    window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-px bg-bone/10 lg:grid-cols-[1.15fr_1fr]">
      <div className="space-y-9 bg-graphite p-6 md:p-10">
        <Choice step="01" legend="What are you training for?" options={enquiry.goals} value={goal} onChange={setGoal} />
        <Choice step="02" legend="Where are you starting from?" options={enquiry.levels} value={level} onChange={setLevel} />
        <div>
          <label htmlFor={noteId} className="eyebrow mb-4 flex items-center gap-3 text-steel">
            <span className="text-lime">03</span> Anything Dylan should know? <span className="text-steel/50">(optional)</span>
          </label>
          <textarea
            id={noteId}
            value={note}
            maxLength={MAX}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="e.g. I train three times a week but I've plateaued on my squat."
            className="w-full resize-none border border-bone/20 bg-obsidian/60 p-4 text-base lg:text-sm text-bone placeholder:text-steel/40 focus:border-lime focus:outline-none"
          />
          <p className="mt-1 text-right text-[0.7rem] text-steel/50">
            {note.length}/{MAX}
          </p>
        </div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-bone">
          <input
            type="checkbox"
            checked={intake}
            onChange={(e) => setIntake(e.target.checked)}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime ${
              intake ? "border-lime bg-lime" : "border-bone/40"
            }`}
          >
            {intake && (
              <svg viewBox="0 0 10 8" className="h-2 w-2.5" fill="none" stroke="#111315" strokeWidth="1.8">
                <path d="M1 4l2.5 2.5L9 1" />
              </svg>
            )}
          </span>
          <span>
            {enquiry.intakeLabel}
            <span className="mt-1 block text-[0.75rem] text-steel/70">{enquiry.intakeNote}</span>
          </span>
        </label>
      </div>

      <div className="flex flex-col bg-obsidian p-6 md:p-10">
        <p className="eyebrow mb-5 flex items-center justify-between text-steel">
          Your message
          <span className="text-steel/50">To {site.handle}</span>
        </p>
        <div className="relative flex-1">
          <motion.p
            ref={previewRef}
            layout
            transition={{ duration: 0.4, ease: EASE }}
            aria-live="polite"
            className="relative ml-auto max-w-[95%] bg-bone p-5 text-[0.95rem] leading-relaxed text-obsidian"
          >
            {message}
            <span aria-hidden="true" className="absolute -bottom-2 right-4 h-4 w-4 rotate-45 bg-bone" />
          </motion.p>
        </div>

        <button
          type="button"
          onClick={send}
          className="group relative mt-10 flex w-full items-center justify-between overflow-hidden bg-lime px-6 py-5 text-left text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-obsidian"
        >
          <span aria-hidden="true" className="absolute inset-0 origin-left scale-x-0 bg-bone transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100" />
          <span className="relative">Copy message &amp; open Instagram</span>
          <Arrow className="relative transition-transform duration-500 group-hover:translate-x-1.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </button>
        <AnimatePresence mode="wait">
          <motion.p
            key={copied}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            className={`mt-4 text-[0.78rem] leading-snug ${copied === "idle" ? "text-steel/70" : "text-lime"}`}
          >
            {copied === "idle" &&
              "Nothing is sent from this site. Your message is copied so you can paste it straight into a DM."}
            {copied === "ok" && "Copied. Paste it into your DM to Dylan on Instagram and hit send."}
            {copied === "fail" && "Couldn't copy automatically — the message is selected, copy it and paste it into your DM."}
          </motion.p>
        </AnimatePresence>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="eyebrow mt-3 self-start py-3 text-steel underline decoration-bone/20 underline-offset-[6px] transition-colors hover:text-bone"
        >
          Or just open Instagram<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}

/** 05 — The enquiry moment. */
export function Enquiry() {
  const lite = useLite();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const glowX = useTransform(scrollYProgress, [0, 1], ["-20%", "10%"]);

  return (
    <section ref={ref} id="enquire" className="relative overflow-hidden bg-ink px-5 pb-24 pt-32 md:px-10 md:pb-32 md:pt-48">
      {/* subtle background movement */}
      <motion.div
        aria-hidden="true"
        style={{ x: lite ? 0 : glowX }}
        className="pointer-events-none absolute left-[5%] top-[-20vh] h-[110vh] w-[110vw] bg-[radial-gradient(closest-side,rgb(199_227_107/0.08),transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[38%] overflow-hidden opacity-50">
        <div className="marquee flex w-max whitespace-nowrap" style={{ animationPlayState: inView ? "running" : "paused" }}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="font-display text-outline pr-[0.3em] text-[22vw]">
              Built not given · Built not given ·
            </span>
          ))}
        </div>
      </div>

      <motion.div style={{ scale: lite ? 1 : scale }} className="relative mx-auto max-w-[1600px] origin-top">
        <p className="eyebrow mb-10 flex items-center gap-3 text-steel">
          <span className="h-px w-8 bg-lime" />
          {enquiry.eyebrow}
        </p>

        <motion.h2
          className="font-display text-[clamp(4rem,15.5vw,16rem)]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          {enquiry.lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.04em]">
              <motion.span
                variants={{
                  hidden: { y: "110%" },
                  show: { y: "0%", transition: { duration: 1.2, ease: EASE, delay: i * 0.12 } },
                }}
                className={`block ${i === 1 ? "text-lime md:pl-[1.2em]" : ""} ${i === 2 ? "md:text-right" : ""}`}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <FadeUp className="mt-14 grid gap-6 md:mt-20 md:grid-cols-12">
          <p className="max-w-md text-lg leading-relaxed text-bone/90 md:col-span-5">
            The first step is a conversation. Tell Dylan what you&rsquo;re training for — build your message below and send it as a DM on Instagram.
          </p>
        </FadeUp>

        <FadeUp delay={0.1} className="mt-12">
          <Composer />
        </FadeUp>
      </motion.div>
    </section>
  );
}
