import fs from "node:fs";
import path from "node:path";
import { mediaSlots, type Media } from "@/content/site";

const DIR = path.join(process.cwd(), "public", "media");
const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".webp", ".avif"];
const VIDEO_EXT = [".mp4", ".webm"];

function find(name: string, exts: string[]): string | null {
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR);
  } catch {
    return null;
  }
  for (const ext of exts) {
    const hit = files.find((f) => f.toLowerCase() === `${name}${ext}`);
    if (hit) return `/media/${hit}`;
  }
  return null;
}

/** Resolve every slot against the files actually present in public/media. */
export function resolveMedia(): Media {
  const img = (n: string) => find(n, IMAGE_EXT);
  return {
    heroVideo: find(mediaSlots.heroVideo, VIDEO_EXT),
    heroImage: img(mediaSlots.heroImage),
    philosophy: img(mediaSlots.philosophy),
    pillars: mediaSlots.pillars.map(img),
    journey: mediaSlots.journey.map(img),
    tribe: img(mediaSlots.tribe),
    portrait: img(mediaSlots.portrait),
    stories: Array.from({ length: 6 }, (_, i) => ({
      before: img(`story-${i + 1}-before`),
      after: img(`story-${i + 1}-after`),
    })).filter((s): s is { before: string; after: string } => Boolean(s.before && s.after)),
  };
}
