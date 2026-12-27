import { ImageError, mimeOf } from './image.ts';

/** Enough for a code in a photo, and quick to look through. */
const MAX_SIDE = 1600;

/**
 * An image that `decodeImage` reads. HEIC (iPhone photos), WebP, AVIF, TIFF… become a PNG, on this
 * computer; their decoders are only loaded for such a file.
 */
export async function toReadable(data: Uint8Array): Promise<Uint8Array> {
  if (mimeOf(data)) return data;
  const [{ createConverter, isImgAlchemyError }, { heic }] = await Promise.all([
    import('@imgalchemy/core'),
    import('@imgalchemy/heic'),
  ]);
  // One image at a time: no need for worker threads.
  const converter = createConverter({ plugins: [heic()], workers: 0 });
  try {
    const { blob } = await converter.convert(data, 'png', {
      resize: { width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true },
    });
    return new Uint8Array(await blob.arrayBuffer());
  } catch (error) {
    if (isImgAlchemyError(error, 'CORRUPT_FILE')) {
      throw new ImageError('The image is damaged and can’t be opened.');
    }
    if (isImgAlchemyError(error, 'TOO_MANY_PIXELS')) {
      throw new ImageError('The image has too many pixels. Make it smaller first.');
    }
    throw new ImageError(
      'Not an image this server can read. Convert it to PNG first. It reads PNG, JPEG, GIF, HEIC, WebP, AVIF and TIFF.',
      { cause: error },
    );
  }
}
