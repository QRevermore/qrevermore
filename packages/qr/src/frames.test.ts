import { beforeAll, describe, expect, it } from 'vitest';

import { contrastRatio } from './color.ts';
import { encodeMatrix } from './encode.ts';
import { domainLines, USE_FRAMES } from './frames.ts';
import {
  drawQr,
  type FrameOptions,
  registerFrames,
  type SceneItem,
  USE_FRAME_SHAPES,
} from './svg.ts';

const matrix = encodeMatrix('https://qrevermore.com/menu');
const draw = (frame: FrameOptions, options = {}) => drawQr(matrix, { ...options, frame });
const texts = (items: SceneItem[]) => items.flatMap((item) => (item.kind === 'text' ? [item] : []));

it('draws a plain card until the frames are registered', () => {
  expect(draw({ shape: 'stars', text: 'Hi' })).toEqual(draw({ text: 'Hi' }));
});

describe.each(USE_FRAME_SHAPES)('%s frame', (shape) => {
  beforeAll(() => registerFrames(USE_FRAMES));
  const frame = { shape, text: 'Share your photos', domain: 'qrevermore.com' };

  it.each([2, 4, 6])('keeps four blank modules or more with a margin of %i', (quietZone) => {
    const scene = draw(frame, { quietZone });
    const clear = Math.max(4, quietZone);
    const { x, y, size } = scene.code ?? { x: 0, y: 0, size: 0 };
    expect(size).toBe(matrix.size);
    expect(Number.isInteger(x) && Number.isInteger(y)).toBe(true);
    expect(x).toBeGreaterThanOrEqual(clear);
    expect(scene.width - x - size).toBeGreaterThanOrEqual(clear);
    // Texts stay out of the three modules under the code and inside the drawing.
    for (const text of texts(scene.items)) {
      expect(text.y - text.size / 2).toBeGreaterThanOrEqual(y + size + 3);
      expect(text.y + text.size / 2).toBeLessThanOrEqual(scene.height);
      expect(text.size * 0.6 * [...text.text].length).toBeLessThanOrEqual(scene.width);
    }
  });

  it.each(['#fde047', '#111827', '#ffffff', '#7f7f7f'])('stays readable in %s', (color) => {
    const scene = draw({ ...frame, color });
    expect(JSON.stringify(scene.items)).toContain(color);
    // Trust and Polaroid write on white, the others on the frame.
    const on = shape === 'trust' || shape === 'polaroid' ? '#ffffff' : color;
    for (const { fill } of texts(scene.items))
      expect(contrastRatio(fill, on)).toBeGreaterThanOrEqual(4);
  });
});

it('shows the domain in the Trust frame, and nothing without one', () => {
  const frame = { shape: 'trust', text: 'Direct link, no redirect' } as const;
  const lines = texts(draw({ ...frame, domain: 'qrevermore.com' }).items).map(({ text }) => text);
  expect(lines).toEqual(['qrevermore.com', 'Direct link,', 'no redirect']);
  expect(draw(frame)).toEqual(draw({ text: frame.text }));
});

it('cuts the hole of the tag through', () => {
  const [body] = draw({ shape: 'tag', text: 'Hi', color: '#be185d' }).items;
  // Drawn the other way round (sweep 1 on the left half, first): nonzero fill leaves it empty.
  expect(body).toMatchObject({
    kind: 'path',
    fill: '#be185d',
    d: expect.stringMatching(/ 0 1 1 /),
  });
});

it('gives the viewfinder a label only when there is a text', () => {
  const [plain, labelled] = ['', 'Scan me'].map((text) => draw({ shape: 'viewfinder', text }));
  expect(plain?.height).toBe(plain?.width);
  expect(labelled?.height).toBeGreaterThan(plain?.height ?? 0);
});

it('never hides the end of a long domain', () => {
  expect(domainLines('qrevermore.com')).toEqual(['qrevermore.com']);
  expect(domainLines('login.accounts.long-subdomain.my-restaurant.co.uk')).toEqual([
    'login.',
    'accounts.long-subdomain.',
    'my-restaurant.co.uk',
  ]);
  const long = domainLines(`paypal.com.${'secure-login.'.repeat(12)}evil.example`);
  expect(long).toHaveLength(3);
  expect(long[0]).toMatch(/^…/);
  expect(long[2]).toMatch(/evil\.example$/);
  for (const line of domainLines(`${'a'.repeat(63)}.example`))
    expect(line.length).toBeLessThanOrEqual(29);
});
