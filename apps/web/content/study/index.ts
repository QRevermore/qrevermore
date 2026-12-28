import type { Locale } from '@/i18n/config.ts';

import { ar } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { it } from './it.ts';
import { nl } from './nl.ts';
import { pt } from './pt.ts';
import { tr } from './tr.ts';
import { STUDY_TOOLS } from './tools.ts';
import type { StudyContent, StudyTool } from './types.ts';

export { STUDY_TOOLS } from './tools.ts';

export const STUDY_PATH = '/free-trial-qr-codes';
export const STUDY_CSV_PATH = '/free-trial-qr-codes.csv';

/** Last change to the study: sitemap lastmod and Article dateModified. */
export const STUDY_UPDATED = '2026-12-28';

/**
 * True once every code has been scanned again. Until then the page says it has no results, asks
 * search engines not to index it, and nothing links to it: sitemap, llms.txt and the other pages.
 */
export const isComplete = (tools: readonly StudyTool[]): boolean =>
  tools.length > 0 && tools.every(({ result }) => result !== null);
export const STUDY_COMPLETE = isComplete(STUDY_TOOLS);

/** Mistakes put right after publication, newest first: what was wrong, and what it says now. */
export const STUDY_CORRECTIONS: ReadonlyArray<{ date: string; text: Record<Locale, string> }> = [];

const CONTENT: Record<Locale, StudyContent> = { en, fr, es, de, pt, it, nl, tr, ar };

/** The study page in a language. Server-only, like the guides. */
export const studyPage = (locale: Locale): StudyContent => CONTENT[locale];

const cell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;

/** The raw results. A cell is empty as long as nothing was observed. */
export function studyCsv(tools: readonly StudyTool[]): string {
  const rows = tools.map(({ id, name, trialDays, says, sources, checked, result }) => [
    ...[id, name, trialDays, says, sources.join(' '), checked],
    ...[result?.created, result?.kind, result?.trialEnd, result?.scanned, result?.outcome].map(
      (value) => value ?? '',
    ),
  ]);
  const head =
    'id,tool,trial_days_stated,after_trial_stated,sources,sources_checked,created,kind,trial_end,scanned_again,outcome';
  return `${[head, ...rows.map((row) => row.map(cell).join(','))].join('\r\n')}\r\n`;
}
