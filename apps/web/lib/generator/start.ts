import type { QrContentType } from '@qrevermore/qr';

/** Tabs of the design options, in order. */
export type CustomizeTab = 'templates' | 'colors' | 'shape' | 'logo' | 'frame' | 'advanced';

/** How a page opens the generator. Plain data: the pages are server components. */
export interface GeneratorStart {
  type?: QrContentType;
  /** Opens the design options on this tab, on small screens too. */
  tab?: CustomizeTab;
}
