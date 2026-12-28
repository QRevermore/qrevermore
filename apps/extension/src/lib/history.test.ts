import { DEFAULT_PRESET, type Preset, PRESETS } from '@qrevermore/qr';
import { beforeEach, describe, expect, it } from 'vitest';

import { add, clear, entries, isOn, MAX_ENTRIES, remove, turn } from './history.ts';
import { CUSTOM, customLook, readColor, savedCustom, savedLook, saveLook } from './look.ts';
import { createStore, type Store } from './store.ts';

let data: Map<string, string>;
let store: Store;
let secret: Store;

beforeEach(() => {
  data = new Map();
  const storage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  };
  store = createStore(storage, false);
  secret = createStore(storage, true);
});

const mine = customLook(PRESETS[3] as Preset, '#123456', '#fafafa');
const texts = () => entries(store).map(({ text }) => text);

describe('history', () => {
  it('keeps the last codes, newest first, each once', () => {
    for (let i = 0; i < MAX_ENTRIES + 3; i++) add(store, { text: `code ${i}`, look: mine });
    expect(texts()).toHaveLength(MAX_ENTRIES);
    expect(texts()[0]).toBe('code 12');
    add(store, { text: 'code 5', look: mine });
    expect(texts().slice(0, 2)).toEqual(['code 5', 'code 12']);
    expect(texts()).toHaveLength(MAX_ENTRIES);
    // The same content in another style is another code.
    add(store, { text: 'code 5', look: DEFAULT_PRESET });
    expect(texts().slice(0, 2)).toEqual(['code 5', 'code 5']);
  });

  it('gives back the colors of each code', () => {
    add(store, { text: 'a', look: mine });
    expect(entries(store)).toEqual([{ text: 'a', look: mine }]);
  });

  it('deletes one code, or all of them', () => {
    for (const text of ['a', 'b', 'c']) add(store, { text, look: mine });
    remove(store, { text: 'b', look: mine });
    expect(texts()).toEqual(['c', 'a']);
    clear(store);
    expect(texts()).toEqual([]);
    expect([...data.keys()]).toEqual([]);
  });

  it('erases the list when it is turned off, and keeps nothing until it is on again', () => {
    add(store, { text: 'a', look: mine });
    turn(store, false);
    expect(isOn(store)).toBe(false);
    expect(JSON.stringify([...data])).not.toContain('"a"');
    add(store, { text: 'b', look: mine });
    turn(store, true);
    expect(texts()).toEqual([]);
    add(store, { text: 'c', look: mine });
    expect(texts()).toEqual(['c']);
  });

  it('saves nothing from a private window, and shows nothing there', () => {
    add(store, { text: 'a', look: mine });
    const before = new Map(data);
    add(secret, { text: 'secret', look: mine });
    saveLook(secret, mine);
    turn(secret, false);
    clear(secret);
    expect(data).toEqual(before);
    expect(entries(secret)).toEqual([]);
  });

  it.each(['nope', '{}', '[null, 1, {"text":"x"}, {"text":"x","look":{"foreground":"red"}}]'])(
    'survives damaged data: %s',
    (value) => {
      data.set('history', value);
      expect(entries(store)).toEqual([]);
      add(store, { text: 'a', look: mine });
      expect(texts()).toEqual(['a']);
    },
  );
});

describe('style', () => {
  it('is remembered, with the custom colors kept beside a ready-made one', () => {
    expect(savedLook(store)).toBe(DEFAULT_PRESET);
    saveLook(store, mine);
    expect(savedLook(store)).toEqual(mine);
    saveLook(store, PRESETS[1] as Preset);
    expect(savedLook(store)).toBe(PRESETS[1]);
    expect(savedCustom(store)).toEqual(mine);
  });

  it('falls back to the default when it is unknown or damaged', () => {
    data.set('preset', 'gone');
    expect(savedLook(store)).toBe(DEFAULT_PRESET);
    data.set('preset', CUSTOM);
    data.set('custom', '{"foreground":"javascript:"}');
    expect(savedLook(store)).toBe(DEFAULT_PRESET);
  });

  it.each([
    ['#0A7B5C', '#0a7b5c'],
    ['0a7', '#00aa77'],
    [' #fff ', '#ffffff'],
    ['#ff', null],
    ['red', null],
  ])('reads the color %s', (value, color) => {
    expect(readColor(value)).toBe(color);
  });
});
