import { beforeAll, describe, expect, it } from 'vitest';

import { contrastRatio } from './color.ts';
import { encodeMatrix } from './encode.ts';
import { domainLines, USE_FRAMES } from './frames.ts';
import {
  drawQr,
  type FrameOptions,
  registerFrames,
  renderSvg,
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

describe.each([undefined, 'round', ...USE_FRAME_SHAPES] as const)('two languages, %s', (shape) => {
  beforeAll(() => registerFrames(USE_FRAMES));
  const frame = { ...(shape ? { shape } : {}), domain: 'qrevermore.com' };
  const words = (options: FrameOptions, more = {}) =>
    draw(options, more).items.flatMap((item) =>
      item.kind === 'text' || item.kind === 'arc' ? [item] : [],
    );

  it.each([
    ['Scan me', 'امسحني'],
    ['Scansiona e lascia una recensione', 'Escanea para guardar mi contacto'],
    ['W'.repeat(40), 'Mostrador de la recepción del hotel azul'],
  ])('keeps both lines whole: %s / %s', (text, second) => {
    const scene = draw({ ...frame, text, second });
    const lines = words({ ...frame, text, second });
    const said = lines.map((line) => line.text).join(' ');
    expect(said).toContain(text);
    expect(said).toContain(second);
    const { y = 0, size = 0 } = scene.code ?? {};
    const texts = lines.filter((line) => line.kind === 'text');
    texts.forEach((line, i) => {
      expect(line.y - line.size / 2).toBeGreaterThanOrEqual(y + size + 3);
      expect(line.y + line.size / 2).toBeLessThanOrEqual(scene.height);
      expect(line.size * 0.58 * [...line.text].length).toBeLessThanOrEqual(scene.width);
      const above = texts[i - 1];
      if (above) expect(line.y - above.y).toBeGreaterThan((line.size + above.size) / 2);
    });
  });

  it('draws one line when the other is empty', () => {
    const one = draw({ ...frame, text: 'Hi' });
    expect(draw({ ...frame, text: 'Hi', second: ' ' })).toEqual(one);
    expect(draw({ ...frame, text: '', second: 'Hi' })).toEqual(one);
  });

  it('keeps the caption too', () => {
    const lines = words(
      { ...frame, text: 'Scan me', second: 'Scannez-moi' },
      { caption: 'My link' },
    );
    const nested = JSON.stringify(draw({ ...frame, text: 'Hi' }, { caption: 'My link' }).items);
    expect(nested).toContain('My link');
    expect(lines.map((line) => line.text)).toEqual(
      expect.arrayContaining(['Scan me', 'Scannez-moi']),
    );
  });
});

it('sets the direction of each line', () => {
  const svg = renderSvg(matrix, { frame: { text: 'Scan me', second: '«امسح Wi-Fi»' } });
  expect(svg).toMatch(/<text (?![^>]*rtl)[^>]*>Scan me</);
  expect(svg).toMatch(/<text [^>]*direction="rtl"[^>]*>«امسح Wi-Fi»</);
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
