import type { QrContentType } from '@qrevermore/qr';
import type { Kit } from '@qrevermore/qr/kits';

import type { DesignPatch } from './design.ts';

/** Tabs of the design options, in order. */
export type CustomizeTab = 'templates' | 'colors' | 'shape' | 'logo' | 'frame' | 'advanced';

/** How a page opens the generator. Plain data: the pages are server components. */
export interface GeneratorStart {
  type?: QrContentType;
  /** Opens the design options on this tab, on small screens too. */
  tab?: CustomizeTab;
  /** The look the code starts with, instead of the default one. */
  design?: DesignPatch;
  /** The print kit to offer right after the code. */
  kit?: Kit;
}
