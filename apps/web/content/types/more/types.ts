import type { PagePath } from '@/components/seo/PageLink.tsx';
import type { NeedId } from '@/lib/generator/needs.ts';

import type { GuideSlug } from '../../guides/types.ts';
import type { Qa } from '../types.ts';

/** The type pages that go further: examples, a picture and a section of their own. */
export const MORE_TYPES = ['whatsapp', 'vcard', 'review', 'event'] as const;
export type MoreType = (typeof MORE_TYPES)[number];

/** The design shown in the picture, which brings its frame and its print kit, and the guide to read next. */
export const MORE_LINKS: Record<MoreType, { need: NeedId; guide: GuideSlug }> = {
  whatsapp: { need: 'whatsapp', guide: 'track-qr-code-scans' },
  vcard: { need: 'contact', guide: 'qr-code-or-nfc-tag' },
  review: { need: 'review', guide: 'do-qr-codes-expire' },
  event: { need: 'event', guide: 'print-size' },
};

export interface MoreItem {
  name: string;
  text: string;
}

/** What a page adds to the common structure, in one language. */
export interface TypeMore {
  /** The code drawn at build time, with the frame's words in `alt`. */
  picture: { alt: string; caption: string };
  /** Link that sets the generator to the design in the picture, with its print kit. */
  start: string;
  /** Concrete examples, by place or moment. */
  uses: { title: string; items: MoreItem[] };
  /** The question of its own that the page answers. */
  detail: { title: string; ordered?: boolean; items: MoreItem[]; href?: PagePath };
  /** Asked on top of the three common questions. */
  faq: [Qa, Qa];
}

export type MorePagesContent = Record<MoreType, TypeMore>;
