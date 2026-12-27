import { describe, expect, it } from 'vitest';

import { isImageFile } from './files.ts';

describe('isImageFile', () => {
  it.each([
    ['code.png', 'image/png', true],
    ['IMG_0001.HEIC', 'image/heic', true],
    ['IMG_0001.HEIC', '', true],
    ['photo.heif', '', true],
    ['heic.txt', 'text/plain', false],
    ['menu.pdf', 'application/pdf', false],
  ])('%s (%s) → %s', (name, type, expected) => {
    expect(isImageFile({ name, type })).toBe(expected);
  });
});
