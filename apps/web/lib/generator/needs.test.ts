import { drawQr, encodeMatrix, registerFrames, renderSvg } from '@qrevermore/qr';
import { USE_FRAMES } from '@qrevermore/qr/frames';
import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import { isTool } from '@/content/tools/index.ts';

import { DEFAULT_DESIGN, svgOptionsOf, updateDesign } from './design.ts';
import { kitsFor } from './kit.ts';
import { ALL_NEED_IDS, NEED_PREFIX, needFromHash, NEEDS, needPatch, SEASON_IDS } from './needs.ts';
import { type RobustnessEnv, score, testRobustness, testScene } from './robustness.ts';
import { checkScan, colorIssue } from './scan.ts';

registerFrames(USE_FRAMES);

it('finds the need named in a fragment', () => {
  for (const id of ALL_NEED_IDS) expect(needFromHash(`${NEED_PREFIX}${id}`)).toBe(id);
  for (const hash of ['', '#need=', '#need=nope', '#template=event'])
    expect(needFromHash(hash), hash).toBeUndefined();
});

/** What the browser gives, in Node. */
const env: RobustnessEnv = {
  async rasterize(svg, width) {
    const image = new Resvg(svg, {
      fitTo: { mode: 'width', value: width },
      background: '#ffffff',
    }).render();
    return { width: image.width, height: image.height, data: new Uint8ClampedArray(image.pixels) };
  },
  decode: (r) => jsQR(r.data, r.width, r.height)?.data ?? null,
};

describe.each(ALL_NEED_IDS)('%s', (id) => {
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

  it('passes the scan check and the robustness test', async () => {
    const payload = 'https://qrevermore.com/menu';
    const design = updateDesign(DEFAULT_DESIGN, needPatch(need, 'Scan to open'));
    const matrix = encodeMatrix(payload);
    const decode = async (svg: string) => {
      const width = Number(/ width="(\d+)"/.exec(svg)?.[1]);
      return env.decode(await env.rasterize(svg, width));
    };
    expect((await checkScan(matrix, payload, design, decode)).issue).toBeNull();
    expect(score(await testRobustness(matrix, payload, svgOptionsOf(design), env))).toBe(4);
    if (!SEASON_IDS.some((season) => season === id)) return;
    // These also pass with their whole frame in the picture.
    const scene = drawQr(matrix, svgOptionsOf(design));
    const width = Math.round((480 * scene.width) / (matrix.size + 8));
    expect(score(await testScene(scene, matrix.size, payload, env, width))).toBe(4);
  });
});
