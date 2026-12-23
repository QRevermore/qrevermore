import type { GuideSlug } from '../guides/types.ts';
import type { TypePage } from '../types/types.ts';

/** Generator pages for one use rather than one content type (`/qr-code-with-logo`…). */
export const TOOL_SLUGS = [
  'qr-code-with-logo',
  'restaurant-menu-qr-code',
  'colored-qr-code',
] as const;
export type ToolSlug = (typeof TOOL_SLUGS)[number];

export const isTool = (value: string): value is ToolSlug =>
  (TOOL_SLUGS as readonly string[]).includes(value);

/** The guide that explains what the tool page does: each links to the other. */
export const TOOL_GUIDES: Record<ToolSlug, GuideSlug> = {
  'qr-code-with-logo': 'qr-code-with-logo',
  'restaurant-menu-qr-code': 'restaurant-menu-qr-code',
  'colored-qr-code': 'colors',
};

/** Same structure and length limits as the type pages. */
export type ToolPagesContent = Record<ToolSlug, TypePage>;
