import { useEffect, useSyncExternalStore } from 'react';

import type { Locale } from '@/i18n/config.ts';

import { FRAME_TEXTS_PATH, type FrameText } from './ctas.ts';

/** The ready-made texts of the frames in every language. */
export type FrameTexts = Partial<Record<Locale, Partial<Record<FrameText, string>>>>;

let loaded: FrameTexts | null = null;
let loading = false;
const listeners = new Set<() => void>();

async function load() {
  if (loading || loaded) return;
  loading = true;
  try {
    const response = await fetch(FRAME_TEXTS_PATH);
    if (!response.ok) throw new Error(String(response.status));
    loaded = (await response.json()) as FrameTexts;
  } catch {
    // The second line is then typed by hand.
    loaded = {};
  }
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** The texts of every language once they are there; loads them when `wanted`. */
export function useFrameTexts(wanted: boolean): FrameTexts | null {
  useEffect(() => {
    if (wanted) void load();
  }, [wanted]);
  return useSyncExternalStore(
    subscribe,
    () => loaded,
    () => null,
  );
}
