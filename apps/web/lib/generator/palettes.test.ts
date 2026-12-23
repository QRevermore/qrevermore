import { encodeMatrix, scanContrast } from '@qrevermore/qr';
import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import { DEFAULT_DESIGN, updateDesign } from './design.ts';
import { PALETTES, paletteOf, palettePatch } from './palettes.ts';
import { checkScan, type Decoder } from './scan.ts';

/** The browser decoder, in Node: resvg draws the SVG on white, jsQR reads it. */
const decode: Decoder = async (svg) => {
  const image = new Resvg(svg, { background: '#ffffff' }).render();
  const pixels = new Uint8ClampedArray(image.pixels);
  return jsQR(pixels, image.width, image.height)?.data ?? null;
};

const PAYLOAD = 'https://qrevermore.com/menu';

describe('palettes', () => {
  it.each(PALETTES)('$id has a safe contrast and scans', async (palette) => {
    for (const color of [palette.foreground, palette.eyeColor]) {
      expect(scanContrast(color, palette.background).level, color).toBe('good');
    }
    const design = updateDesign(DEFAULT_DESIGN, palettePatch(palette.id));
    expect(await checkScan(encodeMatrix(PAYLOAD), PAYLOAD, design, decode)).toEqual({
      issue: null,
      fix: null,
    });
  });

  it('knows which palette a design uses, until a color changes', () => {
    const design = updateDesign(DEFAULT_DESIGN, palettePatch('red'));
    expect(paletteOf(design)).toBe('red');
    expect(paletteOf(updateDesign(design, { dotStyle: 'dots' }))).toBe('red');
    expect(paletteOf(updateDesign(design, { eyeInnerColor: '#000000' }))).toBeNull();
    expect(paletteOf(updateDesign(design, { transparent: true }))).toBeNull();
    expect(paletteOf(DEFAULT_DESIGN)).toBeNull();
  });
});
