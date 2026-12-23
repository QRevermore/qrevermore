import { registerFrames } from '@qrevermore/qr';
import { USE_FRAMES } from '@qrevermore/qr/frames';
import { analyze } from '@qrevermore/qr/reader';

registerFrames(USE_FRAMES);

/**
 * The domain a link opens, or null when it goes through a shortener or a dynamic code service the
 * reader knows. Letters of other alphabets that can imitate a name come out as `xn--…`.
 */
export function directDomain(payload: string): string | null {
  const { durability } = analyze(payload);
  return durability.status === 'link' ? durability.host : null;
}
