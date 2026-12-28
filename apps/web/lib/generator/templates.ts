import { type Preset, type Template, TEMPLATES } from '@qrevermore/qr';

import type { DesignPatch } from './design.ts';

/**
 * The URL fragment that loads a trade template: `#template=restaurant`. The home page now links to
 * needs (needs.ts), but links shared before that still work.
 */
export const TEMPLATE_PREFIX = '#template=';

/** The template a fragment names, if any. */
export const templateFromHash = (hash: string): Template | undefined =>
  hash.startsWith(TEMPLATE_PREFIX)
    ? TEMPLATES.find(({ id }) => id === hash.slice(TEMPLATE_PREFIX.length))
    : undefined;

/** The design patch a template or a preset applies: its look and a frame with its call to action. */
export function templatePatch(template: Omit<Preset, 'id'>, cta: string): DesignPatch {
  return {
    foreground: template.foreground,
    background: template.background,
    transparent: false,
    gradient: null,
    eyeColor: template.eyeColor,
    eyeInnerColor: template.eyeColor,
    dotStyle: template.dotStyle,
    eyeStyle: template.eyeStyle,
    eyeInnerStyle: template.eyeStyle,
    frame: { text: cta, color: template.eyeColor },
  };
}
