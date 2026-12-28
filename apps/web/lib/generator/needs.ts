import {
  type FrameShape,
  type Preset,
  PRESETS,
  type QrContentType,
  TEMPLATES,
} from '@qrevermore/qr';
import type { Kit } from '@qrevermore/qr/kits';

import type { ToolSlug } from '@/content/tools/types.ts';

import type { Cta } from './ctas.ts';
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
/** Special days, in a group of their own. They are there all year: nothing depends on the date. */
export const SEASON_IDS = ['valentine', 'ramadan', 'eid', 'holidays'] as const;
export const GALLERY_IDS = [...NEED_IDS, ...SEASON_IDS] as const;
/** Every need: the gallery's, and those that only a page of their own offers. */
export const ALL_NEED_IDS = [...GALLERY_IDS, 'contact'] as const;
export type NeedId = (typeof ALL_NEED_IDS)[number];

/** What someone wants to make, with everything set but the content. */
export interface Need {
  type: QrContentType;
  /** Its colors and shapes: a preset or a trade template by name, or its own. */
  look: string | Omit<Preset, 'id'>;
  /** Rectangle when there is none. */
  shape?: FrameShape;
  /** Call to action of the frame (`generator.customize.frame.cta`). */
  cta: Cta;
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
  contact: { type: 'vcard', look: 'ocean', cta: 'contact', kit: 'business-card', page: '/vcard' },
  valentine: {
    type: 'url',
    look: {
      foreground: '#881337',
      background: '#fff1f2',
      eyeColor: '#be123c',
      dotStyle: 'rounded',
      eyeStyle: 'circle',
    },
    shape: 'hearts',
    cta: 'love',
    kit: 'stickers',
  },
  ramadan: {
    type: 'url',
    look: {
      foreground: '#1e1b4b',
      background: '#fffbeb',
      eyeColor: '#312e81',
      dotStyle: 'diamond',
      eyeStyle: 'circle',
    },
    shape: 'lantern',
    cta: 'iftar',
    kit: 'table-tent',
  },
  eid: {
    type: 'url',
    look: {
      foreground: '#064e3b',
      background: '#fefce8',
      eyeColor: '#065f46',
      dotStyle: 'classy',
      eyeStyle: 'leaf',
    },
    shape: 'crescent',
    cta: 'eid',
    kit: 'table-tent',
  },
  holidays: {
    type: 'url',
    look: {
      foreground: '#14532d',
      background: '#ffffff',
      eyeColor: '#b91c1c',
      dotStyle: 'rounded',
      eyeStyle: 'rounded',
    },
    shape: 'gift',
    cta: 'gift',
    kit: 'stickers',
  },
};

/** The need a fragment names, if any. */
export const needFromHash = (hash: string): NeedId | undefined =>
  hash.startsWith(NEED_PREFIX)
    ? ALL_NEED_IDS.find((id) => id === hash.slice(NEED_PREFIX.length))
    : undefined;

const lookOf = ({ look }: Need): Omit<Preset, 'id'> => {
  if (typeof look !== 'string') return look;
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
