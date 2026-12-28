import { PRESETS, type Preset } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { decodeDesign } from '../../../web/lib/generator/link.ts';
import { designerLink } from './link.ts';
import { customLook } from './look.ts';

const CAMPAIGN = '?utm_source=extension&utm_medium=referral';

describe('designerLink', () => {
  it.each(PRESETS)('is read by the generator of the site, style $id', (preset) => {
    const url = 'https://example.com/café?q=✓';
    const link = new URL(designerLink('fr', preset, { type: 'url', url }));
    expect(link.search).toBe(CAMPAIGN);
    expect(link.origin + link.pathname).toBe('https://qrevermore.com/fr');
    const state = decodeDesign(decodeURIComponent(link.hash));
    expect(state?.type).toBe('url');
    expect(state?.url.url).toBe(url);
    expect(state?.design).toMatchObject({
      preset: preset.id,
      foreground: preset.foreground,
      background: preset.background,
      eyeColor: preset.eyeColor,
      eyeInnerColor: preset.eyeColor,
      dotStyle: preset.dotStyle,
      eyeStyle: preset.eyeStyle,
      eyeInnerStyle: preset.eyeStyle,
    });
  });

  it('keeps custom colors on the shapes of their style', () => {
    const look = customLook(PRESETS[3] as Preset, '#7c2d12', '#ffedd5');
    const link = new URL(designerLink('de', look, { type: 'url', url: 'https://example.com' }));
    expect(decodeDesign(link.hash)?.design).toMatchObject({
      preset: null,
      foreground: '#7c2d12',
      background: '#ffedd5',
      eyeColor: '#7c2d12',
      eyeInnerColor: '#7c2d12',
      dotStyle: look.dotStyle,
      eyeStyle: look.eyeStyle,
    });
  });

  it('carries text', () => {
    const link = designerLink('en', PRESETS[0] as Preset, { type: 'text', text: 'مرحبا 👋' });
    expect(link).toMatch(
      /^https:\/\/qrevermore\.com\/\?utm_source=extension&utm_medium=referral#d=[\w-]+$/,
    );
    expect(decodeDesign(new URL(link).hash)?.text.text).toBe('مرحبا 👋');
  });

  it('opens the empty generator without content', () => {
    expect(designerLink('en', PRESETS[0] as Preset, null)).toBe(
      `https://qrevermore.com/${CAMPAIGN}`,
    );
    expect(designerLink('ar', PRESETS[0] as Preset, null)).toBe(
      `https://qrevermore.com/ar${CAMPAIGN}`,
    );
  });
});
