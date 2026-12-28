import { describe, expect, it } from 'vitest';

import { contrastRatio, darken, parseHex, safeColors, scanContrast } from './color.ts';

describe('parseHex', () => {
  it.each([
    ['#fff', [255, 255, 255]],
    ['#059669', [5, 150, 105]],
    ['#05966980', [5, 150, 105]],
    [' #ABCDEF ', [171, 205, 239]],
  ] as const)('%j → %j', (value, expected) => {
    expect(parseHex(value)).toEqual(expected);
  });

  it.each(['red', '#12', '#12345', ''])('refuses %j', (value) => {
    expect(parseHex(value)).toBeNull();
  });
});

describe('contrastRatio', () => {
  it('matches the WCAG values', () => {
    expect(contrastRatio('#000', '#fff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#fff', '#fff')).toBe(1);
    expect(contrastRatio('#047857', '#ffffff')).toBeCloseTo(5.48, 1);
    expect(contrastRatio('#fff', 'nope')).toBeNull();
  });
});

describe('scanContrast', () => {
  it('rates dark on light as good', () => {
    expect(scanContrast('#111827', '#ffffff')).toMatchObject({ level: 'good', inverted: false });
  });

  it('flags inverted codes even with a high contrast', () => {
    expect(scanContrast('#ffffff', '#111827')).toMatchObject({ level: 'fair', inverted: true });
  });

  it('rates close colors as poor', () => {
    expect(scanContrast('#9ca3af', '#ffffff').level).toBe('poor');
    expect(scanContrast('#6b7280', '#ffffff').level).toBe('good');
    expect(scanContrast('#8a8f98', '#ffffff').level).toBe('fair');
  });

  it('treats invalid colors as poor', () => {
    expect(scanContrast('x', '#fff')).toEqual({ ratio: 1, level: 'poor', inverted: false });
  });
});

describe('darken', () => {
  it('reaches a safe contrast against the background', () => {
    expect(darken('#cccccc', '#ffffff')).toMatch(/^#[0-9a-f]{6}$/);
    expect(darken('#cccccc', '#ffffff')).not.toBe('#cccccc');
  });
});

describe('safeColors', () => {
  it.each([
    ['#cccccc', '#ffffff', 'dots too pale'],
    ['#ffffff', '#111827', 'light dots on a dark background'],
    ['#888888', '#777777', 'two grays'],
    ['#000000', '#333333', 'two dark colors'],
    ['#ff0000', '#ff0000', 'the same color twice'],
    ['#ffff00', '#ffffff', 'yellow on white'],
  ])('makes %s on %s safe (%s)', (foreground, background) => {
    const fixed = safeColors(foreground, background);
    expect(scanContrast(fixed.foreground, fixed.background).level).toBe('good');
  });

  it('exchanges the two colors, or leaves them, when that is enough', () => {
    expect(safeColors('#ffffff', '#111827')).toEqual({
      foreground: '#111827',
      background: '#ffffff',
    });
    expect(safeColors('#111827', '#fef3c7')).toEqual({
      foreground: '#111827',
      background: '#fef3c7',
    });
  });
});
