import { encodeMatrix, type Preset, renderSvg } from '@qrevermore/qr';

export const PNG_WIDTH = 1024;

/** A code as SVG. */
export const draw = (payload: string, look: Preset, quietZone?: number): string =>
  renderSvg(encodeMatrix(payload), {
    foreground: look.foreground,
    background: look.background,
    eyeColor: look.eyeColor,
    dotStyle: look.dotStyle,
    eyeStyle: look.eyeStyle,
    ...(quietZone === undefined ? {} : { quietZone }),
  });

/** Shows an SVG from memory, and frees the one it replaces. */
export function show(image: HTMLImageElement, svg: string): void {
  if (image.src.startsWith('blob:')) URL.revokeObjectURL(image.src);
  image.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
}

export function save(blob: Blob, name: string): void {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}
