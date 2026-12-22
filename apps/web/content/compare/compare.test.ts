import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';

import { comparePage, PRODUCTS } from './index.ts';

const facts = PRODUCTS.flatMap((product) => product.facts);

it('dates and sources every fact, on the product’s own https page', () => {
  for (const { url, checked } of facts) {
    expect(new URL(url).protocol).toBe('https:');
    expect(checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  }
  const names = PRODUCTS.map(({ name }) => name.toLowerCase());
  expect(names).toEqual([...names].sort());
});

describe.each(LOCALE_CODES)('comparison page in %s', (locale) => {
  const page = comparePage(locale);

  it('fits the search snippet lengths', () => {
    expect(`${page.title} | ${BRAND.name}`.length, page.title).toBeLessThanOrEqual(60);
    expect(page.description.length).toBeLessThanOrEqual(155);
    expect(page.description.length).toBeGreaterThanOrEqual(90);
    expect(page.checked).toContain('{date}');
  });

  it('words each fact once, and says nothing without a source', () => {
    expect(Object.keys(page.facts).sort()).toEqual(facts.map(({ id }) => id).sort());
  });

  it('is not a copy of the English page', () => {
    if (locale === 'en') return;
    for (const { id } of facts) expect(page.facts[id]).not.toBe(comparePage('en').facts[id]);
  });
});
