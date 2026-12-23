import type { Design, DesignPatch } from './design.ts';

interface Palette {
  id: string;
  foreground: string;
  background: string;
  eyeColor: string;
}

/**
 * Ready-made colors: dark dots and corners on a light background, all with a contrast of at least
 * 4.5:1 (checked by the tests). Unlike a preset, a palette leaves the shapes alone.
 */
export const PALETTES = [
  { id: 'green', foreground: '#14532d', background: '#f0fdf4', eyeColor: '#15803d' },
  { id: 'blue', foreground: '#1e3a8a', background: '#eff6ff', eyeColor: '#1d4ed8' },
  { id: 'red', foreground: '#7f1d1d', background: '#fef2f2', eyeColor: '#b91c1c' },
  { id: 'purple', foreground: '#4c1d95', background: '#f5f3ff', eyeColor: '#6d28d9' },
  { id: 'orange', foreground: '#7c2d12', background: '#fff7ed', eyeColor: '#c2410c' },
  { id: 'pink', foreground: '#831843', background: '#fdf2f8', eyeColor: '#be185d' },
  { id: 'turquoise', foreground: '#134e4a', background: '#f0fdfa', eyeColor: '#0f766e' },
  { id: 'gold', foreground: '#713f12', background: '#fefce8', eyeColor: '#a16207' },
] as const satisfies readonly Palette[];

export type PaletteId = (typeof PALETTES)[number]['id'];

/** The design patch a palette applies. */
export function palettePatch(id: PaletteId): DesignPatch {
  const palette = PALETTES.find((p) => p.id === id) ?? PALETTES[0];
  return {
    foreground: palette.foreground,
    background: palette.background,
    transparent: false,
    gradient: null,
    eyeColor: palette.eyeColor,
    eyeInnerColor: palette.eyeColor,
  };
}

/** The palette a design uses, or null once one of its colors has been changed. */
export const paletteOf = (design: Design): PaletteId | null =>
  PALETTES.find(
    ({ id }) =>
      design.gradient === null &&
      !design.transparent &&
      Object.entries(palettePatch(id)).every(
        ([key, value]) => design[key as keyof Design] === value,
      ),
  )?.id ?? null;
