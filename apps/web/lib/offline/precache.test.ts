import { describe, expect, it } from 'vitest';

import { decoderOnly } from './precache.ts';

const file = (name: string, source: string) => ({ path: `/_next/static/chunks/${name}`, source });

describe('decoderOnly', () => {
  const files = [
    file('main.js', 'load("static/chunks/reader.js")'),
    file('reader.js', 'load("static/chunks/shared.js","static/chunks/photo.js")'),
    file('photo.js', 'name:"@imgalchemy/heic",load("static/chunks/shared.js","chunks/heic.js")'),
    file('heic.js', 'load("static/chunks/wasm.js")'),
    file('wasm.js', ''),
    file('shared.js', ''),
    file('manifest.js', ''),
  ];

  it('finds what only the decoders load, and keeps what the pages share with them', () => {
    const found = decoderOnly(files, ['<script src="/_next/static/chunks/main.js">']);
    expect([...found].map((path) => path.split('/').pop()).sort()).toEqual([
      'heic.js',
      'photo.js',
      'wasm.js',
    ]);
  });

  it('leaves nothing out without decoders', () => {
    expect(decoderOnly([file('main.js', '')], ['main.js']).size).toBe(0);
  });
});
