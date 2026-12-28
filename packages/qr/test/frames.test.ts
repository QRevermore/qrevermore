import { describe, expect, it } from 'vitest';

import { USE_FRAMES } from '../src/frames.ts';
import {
  createQrSvg,
  drawQr,
  type QrContent,
  registerFrames,
  USE_FRAME_SHAPES,
} from '../src/index.ts';
import { CONTENTS, scan } from './helpers.ts';

/** The round trips of the frames made for one use, apart so that they run next to the others. */
describe.each(USE_FRAME_SHAPES)('%s frame', (shape) => {
  registerFrames(USE_FRAMES);
  const frame = { shape, text: 'Scannez pour laisser un avis', domain: 'qrevermore.com' };

  it.each(Object.entries(CONTENTS))('%s scans back to its payload', (_, content) => {
    // The narrowest margin the design options allow: the frame brings it back to 4 modules.
    const options = { frame, quietZone: 2, caption: 'My code' };
    const { payload, matrix, svg } = createQrSvg(content, options);
    // Six pixels per module is what the scan check draws.
    for (const size of [drawQr(matrix, options).width * 6, 1024])
      expect(scan(svg, size), String(size)).toBe(payload);
  });

  it.each([undefined, 'qrevermore.com'])('scans in two languages, caption %s', (caption) => {
    const pair = { ...frame, text: 'Scannez pour laisser un avis', second: 'امسح لترك تقييم' };
    const options = { frame: pair, quietZone: 2, ...(caption ? { caption } : {}) };
    const { payload, matrix, svg } = createQrSvg(CONTENTS.vcard as QrContent, options);
    expect(scan(svg, drawQr(matrix, options).width * 6)).toBe(payload);
  });
});
