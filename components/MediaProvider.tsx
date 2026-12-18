"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Media } from "@/content/site";

const empty: Media = {
  heroVideo: null,
  heroImage: null,
  philosophy: null,
  pillars: [null, null, null],
  journey: [null, null, null],
  tribe: null,
  portrait: null,
  stories: [],
};

const Ctx = createContext<Media>(empty);

export function MediaProvider({ media, children }: { media: Media; children: ReactNode }) {
  return <Ctx.Provider value={media}>{children}</Ctx.Provider>;
}

export const useMedia = () => useContext(Ctx);
