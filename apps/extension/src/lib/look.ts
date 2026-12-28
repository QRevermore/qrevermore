import { DEFAULT_PRESET, DOT_STYLES, EYE_STYLES, type Preset, PRESETS } from '@qrevermore/qr';

import { readJson, type Store } from './store.ts';

/** The styles of the site that stay clearly different at thumbnail size. */
export const CHOICES = ['soft', 'classic', 'emerald', 'ocean', 'plum', 'sunset'] as const;
/** The style made of the person's own colors. */
export const CUSTOM = 'custom';

const PRESET_KEY = 'preset';
const CUSTOM_KEY = 'custom';

/** A color typed by hand, as `#rrggbb`, or null: "0a7" and "#0A7B5C" are fine. */
export function readColor(value: string): string | null {
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim())?.[1]?.toLowerCase();
  if (!hex) return null;
  return `#${hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex}`;
}

/** The person's colors on the shapes of a style. */
export const customLook = (shapes: Preset, foreground: string, background: string): Preset => ({
  id: CUSTOM,
  foreground,
  background,
  eyeColor: foreground,
  dotStyle: shapes.dotStyle,
  eyeStyle: shapes.eyeStyle,
});

/** A saved look, checked: a ready-made style by name, or custom colors. */
export function parseLook(value: unknown): Preset | null {
  if (typeof value !== 'object' || value === null) return null;
  const look = value as Record<string, unknown>;
  const preset = PRESETS.find((p) => p.id === look.id);
  if (preset) return preset;
  const foreground = readColor(String(look.foreground));
  const background = readColor(String(look.background));
  const dotStyle = DOT_STYLES.find((style) => style === look.dotStyle);
  const eyeStyle = EYE_STYLES.find((style) => style === look.eyeStyle);
  if (!foreground || !background || !dotStyle || !eyeStyle) return null;
  return customLook({ ...DEFAULT_PRESET, dotStyle, eyeStyle }, foreground, background);
}

export const savedCustom = (store: Store): Preset | null => {
  const look = parseLook(readJson(store, CUSTOM_KEY));
  return look?.id === CUSTOM ? look : null;
};

/** The last style chosen. */
export function savedLook(store: Store): Preset {
  const id = store.get(PRESET_KEY);
  const look = id === CUSTOM ? savedCustom(store) : PRESETS.find((p) => p.id === id);
  return look ?? DEFAULT_PRESET;
}

export function saveLook(store: Store, look: Preset): void {
  store.set(PRESET_KEY, look.id);
  if (look.id === CUSTOM) store.set(CUSTOM_KEY, JSON.stringify(look));
}
