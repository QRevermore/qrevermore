import { FRAME_SHAPES } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { loadMessages } from '@/i18n/messages.ts';

import { type Design, DEFAULT_DESIGN, svgOptionsOf } from './design.ts';
import { loadFrames, needsFrames, shownDesign } from './frames.ts';
import { decodeDesign, encodeDesign } from './link.ts';
import { INITIAL_STATE } from './state.ts';
import { addStyle, parseStyles } from './styles.ts';

const withFrame = (shape: (typeof FRAME_SHAPES)[number]): Design => ({
  ...DEFAULT_DESIGN,
  frame: { shape, text: 'Direct link', color: '#047857' },
});
const url = (payload: string) => ({ type: 'url', payload }) as const;

describe('shownDesign', () => {
  it('leaves other designs alone', () => {
    for (const design of [DEFAULT_DESIGN, withFrame('round')]) {
      expect(needsFrames(design)).toBe(false);
      expect(shownDesign(design, null, null)).toBe(design);
    }
  });

  it('draws a rectangle while the frames load, without the claim of the Trust frame', async () => {
    const color = '#047857';
    const code = url('https://qrevermore.com');
    expect(shownDesign(withFrame('stars'), code, null).frame).toEqual({
      text: 'Direct link',
      color,
    });
    expect(shownDesign(withFrame('trust'), code, null).frame).toEqual({ text: '', color });
    const stars = withFrame('stars');
    expect(shownDesign(stars, code, await loadFrames())).toBe(stars);
  });

  it.each([
    ['https://www.qrevermore.com/menu?x=1', 'qrevermore.com'],
    ['HTTPS://QREVERMORE.COM/MENU', 'qrevermore.com'],
    ['https://bank.example@evil.example/login', 'evil.example'],
    // A Cyrillic "а" in place of the Latin one.
    ['https://p\u0430ypal.com', 'xn--pypal-4ve.com'],
  ])('shows the real domain of %s', async (payload, domain) => {
    const { frame } = shownDesign(withFrame('trust'), url(payload), await loadFrames());
    expect(frame).toMatchObject({ shape: 'trust', domain });
    expect(svgOptionsOf({ ...DEFAULT_DESIGN, frame }).frame).toMatchObject({ domain });
  });

  it.each([
    url('https://bit.ly/3xyz'),
    url('https://go.qrco.de/abc'),
    { type: 'wifi', payload: 'WIFI:S:Home;;' } as const,
    { type: 'text', payload: 'https://qrevermore.com' } as const,
    null,
  ])('makes no claim for %j', async (code) => {
    const { frame } = shownDesign(withFrame('trust'), code, await loadFrames());
    expect(frame).toEqual({ text: '', color: '#047857' });
  });
});

it('keeps both languages while the frames load', () => {
  const second = { lang: 'ar', text: 'امسحني' } as const;
  const design = { ...DEFAULT_DESIGN, frame: { text: 'Scan me', second, color: null } };
  const cup: Design = { ...design, frame: { ...design.frame, shape: 'cup' } };
  expect(shownDesign(cup, null, null).frame).toEqual(design.frame);
  expect(svgOptionsOf(cup).frame).toMatchObject({ text: 'Scan me', second: 'امسحني' });
});

it('says when two texts are too long to read, and never for the ready-made ones', async () => {
  const { pairIsSmall } = await loadFrames();
  const small = (text: string, second: string, shape?: (typeof FRAME_SHAPES)[number]) =>
    pairIsSmall({
      ...DEFAULT_DESIGN,
      frame: {
        text,
        second: { lang: 'fr', text: second },
        color: null,
        ...(shape ? { shape } : {}),
      },
    });
  const messages = await Promise.all(LOCALE_CODES.map(loadMessages));
  const ctas = messages.flatMap((m) => Object.values(m.generator.customize.frame.cta));
  const longest = ctas.sort((a, b) => b.length - a.length).slice(0, 2) as [string, string];
  for (const shape of [undefined, ...FRAME_SHAPES.filter((id) => id !== 'trust')]) {
    expect(small(...longest, shape), shape).toBe(false);
    // Along the ring of a round frame, forty letters still have room.
    expect(small('Scan me', 'W'.repeat(40), shape), shape).toBe(shape !== 'round');
    expect(small('Scan me', '', shape)).toBe(false);
  }
});

it.each(FRAME_SHAPES)('the %s frame survives design links and saved styles', (shape) => {
  const design = withFrame(shape);
  if (design.frame) design.frame.second = { lang: 'ar', text: 'رابط مباشر' };
  expect(decodeDesign(encodeDesign({ ...INITIAL_STATE, design }))?.design.frame).toEqual(
    design.frame,
  );
  const styles = parseStyles(JSON.stringify(addStyle([], design, 'a')));
  expect(styles[0]?.design.frame).toEqual(design.frame);
});

it('ignores a second language it does not know, and cuts a text that is too long', () => {
  const read = (second: unknown) =>
    decodeDesign(
      encodeDesign({
        ...INITIAL_STATE,
        design: { ...DEFAULT_DESIGN, frame: { text: 'Hi', color: null, second } } as Design,
      }),
    )?.design.frame;
  for (const second of [null, 'fr', { lang: 'xx', text: 'Hi' }, { lang: 'fr' }])
    expect(read(second)).toEqual({ text: 'Hi', color: null });
  expect(read({ lang: 'fr', text: 'a'.repeat(90) })?.second?.text).toHaveLength(40);
});

it('ignores a shape it does not know', () => {
  const design = { ...DEFAULT_DESIGN, frame: { text: 'Hi', color: null, shape: 'heart' } };
  const hash = encodeDesign({ ...INITIAL_STATE, design: design as unknown as Design });
  expect(decodeDesign(hash)?.design.frame).toEqual({ text: 'Hi', color: null });
});
