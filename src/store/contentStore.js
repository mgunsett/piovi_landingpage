import { useSyncExternalStore } from "react";
import {
  player as defaultPlayer,
  seasonStats as defaultStats,
  clubs as defaultClubs,
  trophies as defaultTrophies,
  videos as defaultVideos,
  press as defaultPress,
  sponsors as defaultSponsors,
  social as defaultSocial,
  galleryImages as defaultGallery,
} from "@/data/player";

/* ─── Defaults ─── */

const defaultTheme = {
  paper:     "oklch(0.96 0.01 85)",
  bone:      "oklch(0.93 0.012 85)",
  ink:       "oklch(0.13 0.005 250)",
  club:      "oklch(0.38 0.16 265)",
  clubDeep:  "oklch(0.25 0.14 265)",
  flame:     "oklch(0.62 0.21 27)",
  newsprint: "oklch(0.62 0.005 250)",
};

const defaults = {
  player:   { ...defaultPlayer },
  stats:    defaultStats.map((s) => ({ ...s })),
  clubs:    defaultClubs.map((c) => ({ ...c })),
  trophies: defaultTrophies.map((t) => ({ ...t })),
  videos:   defaultVideos.map((v) => ({ ...v })),
  press:    defaultPress.map((p) => ({ ...p })),
  sponsors: [...defaultSponsors],
  gallery:  defaultGallery.map((g) => ({ ...g })),
  social:   { ...defaultSocial },
  theme:    defaultTheme,
};

/* ─── Persistence ─── */

const STORAGE_KEY = "piovi-content-v1";

function loadFromStorage() {
  if (typeof window === "undefined") return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      player: { ...defaults.player, ...(parsed.player ?? {}) },
      theme:  { ...defaults.theme,  ...(parsed.theme  ?? {}) },
      social: { ...defaults.social, ...(parsed.social ?? {}) },
    };
  } catch {
    return defaults;
  }
}

/* ─── Store ─── */

let state = loadFromStorage();
const listeners = new Set();

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("contentStore persist failed", e);
  }
}

function emit() {
  for (const l of listeners) l();
}

export const contentStore = {
  get: () => state,
  set: (updater) => {
    state = updater(state);
    persist();
    emit();
  },
  reset: () => {
    state = JSON.parse(JSON.stringify(defaults));
    persist();
    emit();
  },
  replaceAll: (next) => {
    state = next;
    persist();
    emit();
  },
  subscribe: (l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

/* ─── Hooks ─── */

export function useContent() {
  return useSyncExternalStore(
    contentStore.subscribe,
    contentStore.get,
    () => defaults,
  );
}

export function useContentSlice(selector) {
  return useSyncExternalStore(
    contentStore.subscribe,
    () => selector(contentStore.get()),
    () => selector(defaults),
  );
}
