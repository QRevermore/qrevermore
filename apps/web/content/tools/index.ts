import type { Locale } from '@/i18n/config.ts';

import type { TypePage } from '../types/types.ts';
import { ar } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { it } from './it.ts';
import { nl } from './nl.ts';
import { pt } from './pt.ts';
import { tr } from './tr.ts';
import type { ToolPagesContent, ToolSlug } from './types.ts';

export { isTool, TOOL_GUIDES, TOOL_SLUGS, type ToolSlug } from './types.ts';

const CONTENT: Record<Locale, ToolPagesContent> = { en, fr, es, de, pt, it, nl, tr, ar };

/** Last change to the tool pages' text: sitemap lastmod. */
export const TOOLS_UPDATED = '2026-12-22';

/** The tool pages' copy in a language. Server-only: it never ships in the page's JavaScript. */
export const toolPage = (locale: Locale, slug: ToolSlug): TypePage => CONTENT[locale][slug];
