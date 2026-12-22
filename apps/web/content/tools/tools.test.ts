import { CONTENT_TYPES } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';

import { guides } from '../guides/index.ts';
import { typePage } from '../types/index.ts';
import { isTool, TOOL_GUIDES, TOOL_SLUGS, toolPage } from './index.ts';

describe.each(LOCALE_CODES)('tool pages in %s', (locale) => {
  it.each(TOOL_SLUGS)('%s fits the search snippet lengths', (slug) => {
    const page = toolPage(locale, slug);
    expect(`${page.title} | ${BRAND.name}`.length, page.title).toBeLessThanOrEqual(60);
    expect(page.description.length, page.description).toBeLessThanOrEqual(155);
    expect(page.description.length, page.description).toBeGreaterThanOrEqual(90);
  });

  it.each(TOOL_SLUGS)('%s does not compete with its guide or repeat it', (slug) => {
    const page = toolPage(locale, slug);
    const { guides: all } = guides(locale);
    const guide = all[TOOL_GUIDES[slug]];
    expect(page.title).not.toBe(guide.title);
    expect(page.h1).not.toBe(guide.h1);
    expect(guide.cta.type, 'the guide leads to the tool page').toBe(slug);
    const guideText = [guide.intro, ...guide.sections.flatMap((s) => [...s.paragraphs])];
    for (const text of [page.intro, ...page.tips.items, ...page.faq.map(({ a }) => a)]) {
      expect(guideText).not.toContain(text);
    }
  });

  it('never repeats a title, a description or an intro of another page', () => {
    for (const key of ['title', 'description', 'h1', 'intro'] as const) {
      const values = [
        ...TOOL_SLUGS.map((slug) => toolPage(locale, slug)[key]),
        ...CONTENT_TYPES.map((type) => typePage(locale, type)[key]),
      ];
      expect(new Set(values).size, key).toBe(values.length);
    }
  });

  it('are not copies of the English pages', () => {
    if (locale === 'en') return;
    for (const slug of TOOL_SLUGS) {
      expect(toolPage(locale, slug).intro).not.toBe(toolPage('en', slug).intro);
      expect(toolPage(locale, slug).faq[0].a).not.toBe(toolPage('en', slug).faq[0].a);
    }
  });
});

it('tells the tool pages from the type pages', () => {
  expect(isTool('qr-code-with-logo')).toBe(true);
  for (const type of CONTENT_TYPES) expect(isTool(type)).toBe(false);
});
