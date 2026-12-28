import { describe, expect, it } from 'vitest';

import { USE_FRAMES } from '../src/frames.ts';
import {
  createQrSvg,
  DOT_STYLES,
  EYE_STYLES,
  type QrContent,
  registerFrames,
  USE_FRAME_SHAPES,
} from '../src/index.ts';
import { CONTENTS, LOGO, scan } from './helpers.ts';

describe.each(USE_FRAME_SHAPES)('%s frame', (shape) => {
  registerFrames(USE_FRAMES);
  const frame = { shape, domain: 'qrevermore.com' };

  // One test per pair of styles: a scan takes over half a second on a small CI machine.
  describe.each(DOT_STYLES)('%s dots', (dotStyle) => {
    it.each(EYE_STYLES)('scan with %s eyes, a logo and any frame color', (eyeStyle) => {
      for (const color of ['#047857', '#fde047']) {
        const { payload, svg } = createQrSvg(CONTENTS.url as QrContent, {
          dotStyle,
          eyeStyle,
          logo: { src: LOGO, plate: true },
          errorCorrection: 'H',
          background: null,
          frame: { ...frame, text: 'امسح لترك تقييم', color },
        });
        expect(scan(svg, 1024), color).toBe(payload);
      }
    });
  });
});
