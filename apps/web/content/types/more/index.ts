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
import { MORE_TYPES, type MorePagesContent, type MoreType, type TypeMore } from './types.ts';

export { MORE_LINKS, MORE_TYPES, type MoreType, type TypeMore } from './types.ts';

const CONTENT: Record<Locale, MorePagesContent> = { en, fr, es, de, pt, it, nl, tr, ar };

const isMore = (slug: string): slug is MoreType => (MORE_TYPES as readonly string[]).includes(slug);

/** What the page of a type adds, if it does. Server-only, like the rest of the copy. */
export const typeMore = (locale: Locale, slug: string): (TypeMore & { type: MoreType }) | null =>
  isMore(slug) ? { ...CONTENT[locale][slug], type: slug } : null;
