import { encodeMatrix, registerFrames, renderSvg } from '@qrevermore/qr';
import { USE_FRAMES } from '@qrevermore/qr/frames';
import { describe, expect, it } from 'vitest';

import { isTool } from '@/content/tools/index.ts';

import { DEFAULT_DESIGN, svgOptionsOf, updateDesign } from './design.ts';
import { kitsFor } from './kit.ts';
import { NEED_IDS, NEED_PREFIX, needFromHash, NEEDS, needPatch } from './needs.ts';
import { colorIssue } from './scan.ts';

registerFrames(USE_FRAMES);

it('finds the need named in a fragment', () => {
  for (const id of NEED_IDS) expect(needFromHash(`${NEED_PREFIX}${id}`)).toBe(id);
  for (const hash of ['', '#need=', '#need=nope', '#template=event'])
    expect(needFromHash(hash), hash).toBeUndefined();
});

describe.each(NEED_IDS)('%s', (id) => {
  const need = NEEDS[id];

  it('offers a kit and a page that go with its type', () => {
    expect(kitsFor(need.type)).toContain(need.kit);
    const slug = need.page?.slice(1);
    if (slug && !isTool(slug)) expect(slug).toBe(need.type);
  });

  it('sets a design that is safe to scan, with its frame', () => {
    const design = updateDesign({ ...DEFAULT_DESIGN, transparent: true }, needPatch(need, 'Scan'));
    expect(colorIssue(design)).toBeNull();
    expect(design.transparent).toBe(false);
    expect(design.frame?.shape).toBe(need.shape);
    const svg = renderSvg(encodeMatrix('https://qrevermore.com'), svgOptionsOf(design));
    expect(svg).toContain('>Scan</text>');
    expect(svg).toContain(design.frame?.color);
  });
});
