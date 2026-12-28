import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';

import { isComplete, STUDY_CORRECTIONS, STUDY_TOOLS, studyCsv, studyPage } from './index.ts';
import type { Observation, StudyTool } from './types.ts';

const DAY = /^\d{4}-\d{2}-\d{2}$/;
/** Made up, to test the code: never a result of the study. */
const sample: Observation = {
  created: '2000-01-01',
  kind: 'redirect',
  trialEnd: '2000-01-15',
  scanned: '2000-01-16',
  outcome: 'opens',
};

describe('study data', () => {
  it('sources every tool on its own site, in alphabetical order', () => {
    const names = STUDY_TOOLS.map(({ name }) => name.toLowerCase());
    expect(names).toEqual([...names].sort());
    expect(new Set(STUDY_TOOLS.map(({ id }) => id)).size).toBe(STUDY_TOOLS.length);
    for (const { sources, checked, trialDays } of STUDY_TOOLS) {
      expect(sources.length).toBeGreaterThan(0);
      for (const url of sources) expect(new URL(url).protocol).toBe('https:');
      expect(checked).toMatch(DAY);
      expect(trialDays).toBeGreaterThan(0);
    }
  });

  it('only holds results seen after the end of the trial, not in the future', () => {
    const today = new Date().toISOString().slice(0, 10);
    for (const { id, result } of STUDY_TOOLS) {
      if (!result) continue;
      for (const day of [result.created, result.trialEnd, result.scanned])
        expect(day, id).toMatch(DAY);
      expect(result.trialEnd > result.created, id).toBe(true);
      expect(result.scanned > result.trialEnd, id).toBe(true);
      expect(result.scanned <= today, id).toBe(true);
    }
    for (const { date, text } of STUDY_CORRECTIONS) {
      expect(date).toMatch(DAY);
      expect(Object.keys(text).sort()).toEqual([...LOCALE_CODES].sort());
    }
  });

  it('is complete only when every code has been scanned again', () => {
    const [first, ...others] = STUDY_TOOLS as [StudyTool, ...StudyTool[]];
    const done = { ...first, result: sample };
    expect(isComplete([])).toBe(false);
    expect(isComplete([done, ...others.map((tool) => ({ ...tool, result: null }))])).toBe(false);
    expect(isComplete([done])).toBe(true);
  });

  it('writes the raw results as CSV, with empty cells for what is not known', () => {
    const [tool] = STUDY_TOOLS as [StudyTool];
    const csv = studyCsv([
      { ...tool, name: 'A "quoted", name', result: sample },
      { ...tool, result: null },
    ]);
    const [head, first, second, end] = csv.split('\r\n');
    expect(head?.split(',')).toHaveLength(11);
    expect(first).toContain('"A ""quoted"", name"');
    expect(first).toMatch(/"2000-01-01","redirect","2000-01-15","2000-01-16","opens"$/);
    expect(second).toMatch(/"","","","",""$/);
    expect(end).toBe('');
  });
});

describe.each(LOCALE_CODES)('study page in %s', (locale) => {
  const page = studyPage(locale);

  it('fits the search snippet lengths', () => {
    expect(`${page.title} | ${BRAND.name}`.length, page.title).toBeLessThanOrEqual(60);
    expect(page.description.length).toBeLessThanOrEqual(155);
    expect(page.description.length).toBeGreaterThanOrEqual(90);
    expect(page.results.checked).toContain('{date}');
    expect(page.corrections.text).toContain('{email}');
  });

  it('says as much as the English page, in its own words', () => {
    const en = studyPage('en');
    for (const id of ['method', 'limits'] as const)
      expect(page[id].items).toHaveLength(en[id].items.length);
    expect(page.chosen.paragraphs).toHaveLength(en.chosen.paragraphs.length);
    if (locale !== 'en')
      for (const item of en.limits.items) expect(page.limits.items).not.toContain(item);
  });
});
