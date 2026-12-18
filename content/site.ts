/**
 * Single source of truth for all copy, links and media.
 *
 * GUARDRAILS (from the brief): only verified facts. Never invent prices,
 * certifications beyond the stated degree, years of experience, the exact
 * branch, programme inclusions, client counts, testimonials, results or
 * availability. Anything unconfirmed is marked as a placeholder.
 *
 * MEDIA: drop photos into /public/media using the slot names below; any
 * missing slot renders an art-directed placeholder frame.
 */

export const INSTAGRAM_URL = "https://www.instagram.com/dylandevlin6/";
export const TRIBE_URL = "https://tribebelfast.co.uk/";

export const site = {
  name: "Dylan Devlin",
  handle: "@dylandevlin6",
  role: "Personal Trainer",
  city: "Belfast",
  tribe: { name: "Tribe Belfast", handle: "@tribebfs", url: TRIBE_URL },
  degree: "Sports and Exercise Science",
};

export const nav = [
  { label: "Coaching", href: "#pillars" },
  { label: "Approach", href: "#science" },
  { label: "12 Weeks", href: "#journey" },
  { label: "About", href: "#about" },
];

export type Media = {
  heroVideo: string | null;
  heroImage: string | null;
  philosophy: string | null;
  pillars: (string | null)[];
  journey: (string | null)[];
  tribe: string | null;
  portrait: string | null;
  /** Client before/after pairs: story-N-before / story-N-after. */
  stories: { before: string; after: string }[];
};

/**
 * Photo slots. Files are picked up automatically from /public/media by name
 * (see lib/media.ts), e.g. public/media/hero.jpg or public/media/portrait.webp.
 */
export const mediaSlots = {
  heroVideo: "hero",
  heroImage: "hero",
  philosophy: "philosophy",
  pillars: ["pillar-1", "pillar-2", "pillar-3"],
  journey: ["journey-1", "journey-2", "journey-3"],
  tribe: "tribe",
  portrait: "portrait",
} as const;

export const hero = {
  label: "Personal Trainer / Belfast",
  intro: "Discipline",
  headline: ["Build strength.", "Build muscle.", "Build confidence."],
  copy: "Structured personal training focused on helping you become stronger, develop your physique and build confidence through training.",
  primaryCta: "Start your journey",
  secondaryCta: "Explore coaching",
};

export const beats = ["Get stronger.", "Build muscle.", "Own your physique."];

export const philosophy = {
  eyebrow: "01 / Philosophy",
  lines: ["Strength isn't given.", "It's built."],
  body: "Progress in the gym is earned one session at a time. The coaching is built around consistency, effort and doing the fundamentals exceptionally well — week after week.",
  frame: { label: "Close crop", note: "Chalked hands gripping the knurling" },
};

export const pillars = [
  {
    no: "01",
    title: "Build strength",
    body: "Getting stronger starts with moving well. Coaching focused on the lifts that matter, with load added as technique earns it.",
    frame: { label: "Close crop", note: "Barbell knurling, plates, grip detail" },
  },
  {
    no: "02",
    title: "Build muscle",
    body: "Training with intent — the right effort, the right work and the patience to let a physique develop properly.",
    frame: { label: "Wide frame", note: "Athlete preparing for a lift, negative space" },
  },
  {
    no: "03",
    title: "Build confidence",
    body: "Strength you feel outside the gym. Knowing what to do, why you're doing it, and seeing yourself progress.",
    frame: { label: "Portrait", note: "Direct, natural, post-session" },
  },
];

export const science = {
  eyebrow: "02 / Science meets strength",
  title: ["Educated in", "how the body", "moves."],
  body: "Dylan holds a degree in Sports and Exercise Science. That grounding — how the body moves, adapts and responds to training — informs how he coaches every session.",
  note: "Qualification as stated in Dylan's Instagram bio.",
  understanding: [
    { k: "Movement", v: "How the body moves under load" },
    { k: "Adaptation", v: "How it responds to training over time" },
    { k: "Recovery", v: "Why rest is part of the work" },
  ],
};

export const journey = {
  eyebrow: "03 / The 12-week journey",
  title: "Twelve weeks. Three chapters.",
  disclaimer:
    "Illustrative storytelling framework — not a confirmed programme structure. Programme details to be confirmed by Dylan.",
  phases: [
    {
      name: "Foundation",
      weeks: "Weeks 01–04",
      line: "Learn the lifts. Build the habit.",
      body: "The early weeks are about moving well and showing up consistently — setting the base everything else is built on.",
      tags: ["Technique", "Routine", "Baseline"],
      frame: { label: "Detail", note: "Setting up — feet, grip, brace" },
    },
    {
      name: "Progression",
      weeks: "Weeks 05–08",
      line: "Load goes up. So does belief.",
      body: "With the foundations in place, training builds — more challenge, more structure, more momentum.",
      tags: ["Challenge", "Structure", "Momentum"],
      frame: { label: "Motion", note: "Mid-rep — controlled, under load" },
    },
    {
      name: "Development",
      weeks: "Weeks 09–12",
      line: "Own the work.",
      body: "Twelve weeks of effort starts to show — in how you train, how you move and how you see yourself.",
      tags: ["Ownership", "Confidence", "What's next"],
      frame: { label: "Portrait", note: "Finished session — earned" },
    },
  ],
};

export const stories = {
  eyebrow: "04 / Client stories",
  title: "Real people. Real work.",
  body: "This space is reserved for genuine client progress — published only with each client's permission.",
  slots: 5,
};

export const tribe = {
  eyebrow: "05 / Where the work happens",
  title: ["Part of", "Tribe Belfast."],
  body: "Dylan is associated with Tribe Belfast (@tribebfs). Exact training branch to be confirmed.",
  split: [
    {
      who: "Tribe Belfast",
      what: "Gym facilities and membership are provided and managed by Tribe Belfast.",
    },
    {
      who: "Dylan Devlin",
      what: "Personal coaching is provided by Dylan — enquire with him directly on Instagram.",
    },
  ],
};

export const about = {
  eyebrow: "06 / About",
  title: "About Dylan.",
  body: [
    "Dylan Devlin is a Belfast-based personal trainer with a degree in Sports and Exercise Science and a Level 3 personal training qualification.",
    "His coaching centres on three things: getting stronger, building muscle and building the kind of confidence that comes from training well.",
  ],
  facts: [
    { k: "Coaching", v: "Personal training" },
    { k: "Focus", v: "Strength · Muscle · Physique confidence" },
    { k: "Education", v: "Degree, Sports & Exercise Science" },
    { k: "Qualification", v: "Level 3 Personal Trainer" },
    { k: "Affiliation", v: "Tribe Belfast (@tribebfs)" },
    { k: "Location", v: "Belfast — branch TBC" },
    { k: "Enquiries", v: "Instagram DM" },
  ],
  pending: "Qualifications as stated on Dylan's Instagram. Full approved biography to be supplied by Dylan.",
};

export const enquiry = {
  eyebrow: "07 / Enquire",
  lines: ["Your", "next level", "starts here."],
  goals: ["Get stronger", "Build muscle", "Build confidence", "Not sure yet"],
  levels: ["New to training", "Training on and off", "Training for years"],
  intakeLabel: "Mention the January 2027 intake",
  intakeNote: "As posted on Dylan's Instagram — availability to be confirmed with him.",
};
