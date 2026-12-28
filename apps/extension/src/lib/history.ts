import type { Preset } from '@qrevermore/qr';

import { parseLook } from './look.ts';
import { readJson, type Store } from './store.ts';

/** How many codes the device keeps, as on the site. */
export const MAX_ENTRIES = 10;

const ENTRIES_KEY = 'history';
const OFF_KEY = 'history-off';

/** A code that was downloaded or copied: enough to draw it again. */
export interface Entry {
  text: string;
  look: Preset;
}

export const isOn = (store: Store): boolean => !store.isPrivate && store.get(OFF_KEY) === null;

/** Newest first. Nothing in a private window, even what was kept before. */
export function entries(store: Store): Entry[] {
  const saved = isOn(store) ? readJson(store, ENTRIES_KEY) : null;
  if (!Array.isArray(saved)) return [];
  return saved.flatMap((item: unknown) => {
    const { text, look } = (item ?? {}) as Record<string, unknown>;
    const checked = parseLook(look);
    return typeof text === 'string' && text && checked ? [{ text, look: checked }] : [];
  });
}

const same = (a: Entry, b: Entry) =>
  a.text === b.text && JSON.stringify(a.look) === JSON.stringify(b.look);

const write = (store: Store, list: Entry[]) => {
  if (list.length) store.set(ENTRIES_KEY, JSON.stringify(list));
  else store.remove(ENTRIES_KEY);
};

/** Puts a code first, once. */
export function add(store: Store, entry: Entry): void {
  if (!isOn(store)) return;
  const others = entries(store).filter((other) => !same(other, entry));
  write(store, [entry, ...others].slice(0, MAX_ENTRIES));
}

export const remove = (store: Store, entry: Entry): void =>
  write(
    store,
    entries(store).filter((other) => !same(other, entry)),
  );

export const clear = (store: Store): void => store.remove(ENTRIES_KEY);

/** Turning the history off erases it. */
export function turn(store: Store, on: boolean): void {
  if (on) {
    store.remove(OFF_KEY);
    return;
  }
  clear(store);
  store.set(OFF_KEY, '1');
}
