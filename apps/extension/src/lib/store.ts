/**
 * What the extension remembers: in the local storage of its own pages, which needs no permission
 * and never leaves the device. A private window reads the choices made before and saves nothing.
 */
export interface Store {
  readonly isPrivate: boolean;
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

export const createStore = (
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>,
  isPrivate: boolean,
): Store => ({
  isPrivate,
  get: (key) => storage.getItem(key),
  set: (key, value) => {
    if (!isPrivate) storage.setItem(key, value);
  },
  remove: (key) => {
    if (!isPrivate) storage.removeItem(key);
  },
});

/** Saved data, or null when it is missing or damaged. */
export function readJson(store: Store, key: string): unknown {
  try {
    return JSON.parse(store.get(key) ?? 'null');
  } catch {
    return null;
  }
}
