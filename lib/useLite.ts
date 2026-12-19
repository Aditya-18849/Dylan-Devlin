"use client";

import { useSyncExternalStore } from "react";

/** Phones, tablets and touch devices get the lighter motion path. Keep in sync with globals.css. */
export const LITE_QUERY = "(max-width: 1023px), (pointer: coarse)";

export const isLite = () => window.matchMedia(LITE_QUERY).matches;

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(LITE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** True on the server and on touch/small screens; desktop upgrades after hydration. */
export const useLite = () => useSyncExternalStore(subscribe, isLite, () => true);
