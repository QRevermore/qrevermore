import { USE_FRAME_SHAPES } from '@qrevermore/qr';
import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { GUIDE_SLUGS } from '@/content/guides/index.ts';
import { LOCALE_CODES, type Locale } from '@/i18n/config.ts';
import { NEEDS } from '@/lib/generator/needs.ts';

import { typePage } from '../index.ts';
import { MORE_LINKS, MORE_TYPES, typeMore, type TypeMore } from './index.ts';

const moreOf = (locale: Locale, type: (typeof MORE_TYPES)[number]) =>
  typeMore(locale, type) as TypeMore;

/** The calls to action of the frames, as drawn in the pictures. */
const ctas = (locale: Locale) =>
  (
    JSON.parse(
      readFileSync(new URL(`../../../messages/${locale}.json`, import.meta.url), 'utf8'),
    ) as { generator: { customize: { frame: { cta: Record<string, string> } } } }
  ).generator.customize.frame.cta;

/** Every sentence a page adds. */
const words = ({ picture, start, uses, detail, faq }: TypeMore) => [
  picture.alt,
  picture.caption,
  start,
  uses.title,
  detail.title,
  ...[...uses.items, ...detail.items].map(({ text }) => text),
  ...faq.flatMap(({ q, a }) => [q, a]),
];

it('adds to four pages only', () => {
  expect(typeMore('en', 'wifi')).toBeNull();
  expect(typeMore('en', 'qr-code-with-logo')).toBeNull();
});

it.each(MORE_TYPES)('%s shows a design made for it and links to a guide', (type) => {
  const { need, guide } = MORE_LINKS[type];
  expect(NEEDS[need].type).toBe(type);
  expect(NEEDS[need].page).toBe(`/${type}`);
  expect(GUIDE_SLUGS).toContain(guide);
  const { shape } = NEEDS[need];
  if (shape) expect(USE_FRAME_SHAPES).toContain(shape);
});

describe.each(LOCALE_CODES)('in %s', (locale) => {
  it.each(MORE_TYPES)('%s describes its picture with the words in the frame', (type) => {
    const cta = ctas(locale)[NEEDS[MORE_LINKS[type].need].cta];
    expect(moreOf(locale, type).picture.alt).toContain(cta);
  });

  it.each(MORE_TYPES)('%s never asks the same question twice', (type) => {
    const page = typePage(locale, type);
    const more = moreOf(locale, type);
    const titles = [
      page.how.title,
      page.tips.title,
      more.uses.title,
      more.detail.title,
      ...[...page.faq, ...more.faq].map(({ q }) => q),
    ];
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('is written for this language', () => {
    if (locale === 'en') return;
    for (const type of MORE_TYPES) {
      const english = new Set(words(moreOf('en', type)));
      for (const text of words(moreOf(locale, type))) expect(english).not.toContain(text);
    }
  });
});
