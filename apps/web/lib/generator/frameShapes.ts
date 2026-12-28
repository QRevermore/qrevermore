import { drawQr, encodeMatrix, registerFrames } from '@qrevermore/qr';
import { USE_FRAMES } from '@qrevermore/qr/frames';
import { analyze } from '@qrevermore/qr/reader';

import { type Design, svgOptionsOf } from './design.ts';

registerFrames(USE_FRAMES);

const SAMPLE = encodeMatrix('QR');

/** Smallest text, as a share of the code with its margin: 5 points on a code 3 cm wide. */
const READABLE = 0.055;

/** Whether two long lines end up too small to read next to the code (sizes all scale with it). */
export function pairIsSmall(design: Design): boolean {
  if (!design.frame?.second?.text.trim() || !design.frame.text.trim()) return false;
  const { items } = drawQr(SAMPLE, svgOptionsOf({ ...design, logo: null, caption: null }));
  const sizes = items.flatMap((item) =>
    item.kind === 'text' || item.kind === 'arc' ? [item.size] : [],
  );
  return Math.min(...sizes) < READABLE * (SAMPLE.size + 8);
}

/**
 * The domain a link opens, or null when it goes through a shortener or a dynamic code service the
 * reader knows. Letters of other alphabets that can imitate a name come out as `xn--…`.
 */
export function directDomain(payload: string): string | null {
  const { durability } = analyze(payload);
  return durability.status === 'link' ? durability.host : null;
}
