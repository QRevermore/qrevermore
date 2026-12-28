import {
  type FrameShape,
  type Preset,
  PRESETS,
  type QrContentType,
  TEMPLATES,
} from '@qrevermore/qr';
import type { Kit } from '@qrevermore/qr/kits';

import type { ToolSlug } from '@/content/tools/types.ts';

import type { DesignPatch } from './design.ts';
import { templatePatch } from './templates.ts';

/** The URL fragment that opens the generator for a need: `#need=menu` (the home gallery). */
export const NEED_PREFIX = '#need=';

export const NEED_IDS = [
  'menu',
  'review',
  'whatsapp',
  'wedding',
  'event',
  'wifi',
  'form',
  'social',
] as const;
export type NeedId = (typeof NEED_IDS)[number];

/** What someone wants to make, with everything set but the content. */
export interface Need {
  type: QrContentType;
  /** A preset or a trade template, for its colors and shapes. */
  look: string;
  /** Rectangle when there is none. */
  shape?: FrameShape;
  /** Call to action of the frame (`generator.customize.frame.cta`). */
  cta: 'menu' | 'review' | 'write' | 'photos' | 'event' | 'wifi' | 'answer' | 'follow';
  /** Print kit offered right after the code. */
  kit: Kit;
  /** The page about it, when there is one. */
  page?: `/${QrContentType | ToolSlug}`;
}

export const NEEDS: Readonly<Record<NeedId, Need>> = {
  menu: {
    type: 'url',
    look: 'restaurant',
    shape: 'cup',
    cta: 'menu',
    kit: 'table-tent',
    page: '/restaurant-menu-qr-code',
  },
  review: {
    type: 'review',
    look: 'reviews',
    shape: 'stars',
    cta: 'review',
    kit: 'stickers',
    page: '/review',
  },
  whatsapp: {
    type: 'whatsapp',
    look: 'emerald',
    shape: 'bubble',
    cta: 'write',
    kit: 'stickers',
    page: '/whatsapp',
  },
  wedding: { type: 'url', look: 'salon', shape: 'polaroid', cta: 'photos', kit: 'table-tent' },
  event: {
    type: 'event',
    look: 'event',
    shape: 'ticket',
    cta: 'event',
    kit: 'table-tent',
    page: '/event',
  },
  wifi: { type: 'wifi', look: 'hotel', cta: 'wifi', kit: 'wifi-card', page: '/wifi' },
  form: { type: 'url', look: 'realEstate', shape: 'viewfinder', cta: 'answer', kit: 'table-tent' },
  social: {
    type: 'social',
    look: 'shop',
    shape: 'viewfinder',
    cta: 'follow',
    kit: 'stickers',
    page: '/social',
  },
};

/** The need a fragment names, if any. */
export const needFromHash = (hash: string): NeedId | undefined =>
  hash.startsWith(NEED_PREFIX)
    ? NEED_IDS.find((id) => id === hash.slice(NEED_PREFIX.length))
    : undefined;

const lookOf = ({ look }: Need): Preset => {
  const found = [...PRESETS, ...TEMPLATES].find(({ id }) => id === look);
  if (!found) throw new Error(`No look named ${look}`);
  return found;
};

/** The design a need starts with, its frame saying `cta`. */
export function needPatch(need: Need, cta: string): DesignPatch {
  const look = lookOf(need);
  return {
    ...templatePatch(look, cta),
    frame: { text: cta, color: look.eyeColor, ...(need.shape ? { shape: need.shape } : {}) },
  };
}
