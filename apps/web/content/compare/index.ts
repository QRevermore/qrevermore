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
import type { CompareContent } from './types.ts';

export { PRODUCTS } from './types.ts';

export const COMPARE_PATH = '/free-qr-code-generators';

/** Last change to the comparison: sitemap lastmod and Article dateModified. */
export const COMPARE_UPDATED = '2026-12-22';

const CONTENT: Record<Locale, CompareContent> = { en, fr, es, de, pt, it, nl, tr, ar };

/** The comparison page in a language. Server-only, like the guides. */
export const comparePage = (locale: Locale): CompareContent => CONTENT[locale];
