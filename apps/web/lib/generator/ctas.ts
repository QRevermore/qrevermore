/** Ready-made calls to action, translated in `generator.customize.frame.cta`. */
export const CTAS = [
  'scanMe',
  'menu',
  'wifi',
  'contact',
  'event',
  'call',
  'follow',
  'review',
  'pay',
  'shop',
  'listing',
  'book',
  'photos',
  'write',
  'answer',
  'love',
  'iftar',
  'eid',
  'gift',
] as const;
export type Cta = (typeof CTAS)[number];

/** What a frame can say without typing: a call to action, or the claim of the Trust frame. */
export type FrameText = Cta | 'trustNote';

/** All of them in every language, written at build time (app/frame-texts.json) and kept offline. */
export const FRAME_TEXTS_PATH = '/frame-texts.json';
