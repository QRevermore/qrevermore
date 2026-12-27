import { createConverter } from '@imgalchemy/core';
import { heic } from '@imgalchemy/heic';

const converter = createConverter({
  plugins: [heic()],
  workers: 1,
  worker: () => new Worker(new URL('./photo.worker.ts', import.meta.url), { type: 'module' }),
});

/**
 * An image that the browser can't open by itself: the HEIC photos of iPhones outside Safari, TIFF…
 * Decoded on the device; each decoder is downloaded with the first file that needs it.
 */
export async function openPhoto(file: Blob, maxSide: number): Promise<ImageBitmap> {
  const { pixels } = await converter.decode(file, { maxSide });
  return createImageBitmap(pixels);
}
