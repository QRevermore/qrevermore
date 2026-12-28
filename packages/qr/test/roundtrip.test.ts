import { describe, expect, it } from 'vitest';

import {
  createQrSvg,
  DOT_STYLES,
  drawQr,
  EYE_STYLES,
  type ErrorCorrection,
  MAX_LOGO_SIZE,
  PRESETS,
  TEMPLATES,
  scanContrast,
  type QrContent,
  type SvgOptions,
} from '../src/index.ts';
import { CONTENTS, LOGO, scan } from './helpers.ts';

/** One test per content: a round trip takes up to a second on a slow runner, for 5 s per test. */
const MAIN_CONTENTS = (['url', 'wifi', 'vcard'] as const).map(
  (name) => [name, CONTENTS[name] as QrContent] as const,
);

const STYLES: Record<string, SvgOptions & { errorCorrection?: ErrorCorrection }> = {
  default: {},
  'brand colors, H, quiet zone 2': {
    foreground: '#064e3b',
    eyeColor: '#059669',
    errorCorrection: 'H',
    quietZone: 2,
  },
  'transparent, L, quiet zone 8': { background: null, errorCorrection: 'L', quietZone: 8 },
};

describe.each(Object.entries(STYLES))('round trip, %s style', (_, style) => {
  it.each(Object.entries(CONTENTS))('%s scans back to its payload', (_, content) => {
    const { payload, svg } = createQrSvg(content, style);
    expect(scan(svg, 512)).toBe(payload);
  });
});

describe('round frame', () => {
  it.each([undefined, 'qrevermore.com'])('scans in two languages, caption %s', (caption) => {
    const { payload, svg } = createQrSvg(CONTENTS.vcard as QrContent, {
      frame: { shape: 'round', text: 'Scan to leave a review', second: 'امسح لترك تقييم' },
      ...(caption ? { caption } : {}),
    });
    expect(scan(svg, 1024)).toBe(payload);
  });

  it('scans in two languages in a rectangle', () => {
    const frame = { text: 'Scan to leave a review', second: 'امسح لترك تقييم' };
    const { payload, svg } = createQrSvg(CONTENTS.vcard as QrContent, { frame });
    expect(scan(svg, 1024)).toBe(payload);
  });

  it.each(Object.entries(CONTENTS))('%s scans back to its payload', (_, content) => {
    const frame = { text: 'Scan me', shape: 'round' } as const;
    const { payload, matrix, svg } = createQrSvg(content, { frame });
    const { width } = drawQr(matrix, { frame });
    for (const scale of [3, 4, 8]) expect(scan(svg, width * scale), `× ${scale}`).toBe(payload);
    expect(scan(svg, 1024)).toBe(payload);
  });

  it.each(DOT_STYLES.flatMap((dotStyle) => EYE_STYLES.map((eye) => [dotStyle, eye] as const)))(
    'scans with %s dots and %s eyes',
    (dotStyle, eyeStyle) => {
      const { payload, svg } = createQrSvg(CONTENTS.url as QrContent, {
        dotStyle,
        eyeStyle,
        quietZone: 2,
        frame: { text: '', shape: 'round' },
        caption: 'qrevermore.com',
      });
      expect(scan(svg, 1024)).toBe(payload);
    },
  );
});

it.each([512, 1024, 2048])('scans at the download size %i', (size) => {
  const { payload, svg } = createQrSvg(CONTENTS.vcard as QrContent);
  expect(scan(svg, size)).toBe(payload);
});

const LOGOS: Record<string, SvgOptions['logo']> = {
  'no logo': null,
  'logo on a plate': { src: LOGO, plate: true },
  'logo without plate': { src: LOGO, plate: false },
  'largest logo on a plate': { src: LOGO, size: MAX_LOGO_SIZE, plate: true },
};

describe.each(PRESETS.map((p) => [p.id, p] as const))('preset %s', (_, preset) => {
  describe.each(Object.entries(LOGOS))('with %s', (_, logo) => {
    it.each(MAIN_CONTENTS)('scans with %s content', (_, content) => {
      const { payload, svg } = createQrSvg(content, {
        ...preset,
        logo,
        // What the generator does: error correction H as soon as there is a logo.
        errorCorrection: logo ? 'H' : 'M',
      });
      expect(scan(svg, 1024)).toBe(payload);
    });
  });
});

it('every preset is dark on light with a contrast of at least 4.5:1', () => {
  for (const preset of PRESETS) {
    expect(scanContrast(preset.foreground, preset.background).level, preset.id).toBe('good');
    expect(scanContrast(preset.eyeColor, preset.background).level, preset.id).toBe('good');
  }
});

describe('gradients and two-part eyes', () => {
  const GRADIENTS: Record<string, SvgOptions['gradient']> = {
    'linear 0°': { type: 'linear', color: '#1d4ed8', angle: 0 },
    'linear 45°': { type: 'linear', color: '#7e22ce', angle: 45 },
    'linear 90°': { type: 'linear', color: '#0f766e', angle: 90 },
    'linear 135°': { type: 'linear', color: '#b91c1c', angle: 135 },
    radial: { type: 'radial', color: '#1e3a8a' },
  };
  it.each(Object.entries(GRADIENTS))(
    'scans with a %s gradient',
    (_, gradient) => {
      for (const content of [CONTENTS.url, CONTENTS.wifi, CONTENTS.vcard] as QrContent[]) {
        for (const dotStyle of DOT_STYLES) {
          const { payload, svg } = createQrSvg(content, {
            foreground: '#111827',
            gradient,
            dotStyle,
          });
          expect(scan(svg, 1024), `${dotStyle}, ${content.type}`).toBe(payload);
        }
      }
    },
    30_000,
  );

  const SHAPES = EYE_STYLES;
  it.each(SHAPES.flatMap((ring) => SHAPES.map((pupil) => [ring, pupil] as const)))(
    'scans with a %s ring and a %s center in another color',
    (eyeStyle, eyeInnerStyle) => {
      for (const content of [CONTENTS.url, CONTENTS.vcard] as QrContent[]) {
        const { payload, svg } = createQrSvg(content, {
          eyeStyle,
          eyeInnerStyle,
          eyeColor: '#064e3b',
          eyeInnerColor: '#b91c1c',
          dotStyle: 'rounded',
        });
        expect(scan(svg, 1024), content.type).toBe(payload);
      }
    },
    30_000,
  );
});

describe('frame', () => {
  it.each([
    ['Scan me', {}],
    ['Scannez pour le menu', { dotStyle: 'rounded', eyeStyle: 'rounded' }],
    ['امسح للحصول على قائمة الطعام', { foreground: '#064e3b', eyeColor: '#047857' }],
    ['', { background: null }],
  ] as const)('the code in a frame with %j still scans', (text, style) => {
    for (const content of [CONTENTS.url, CONTENTS.wifi, CONTENTS.event] as QrContent[]) {
      const { payload, svg } = createQrSvg(content, { ...style, frame: { text } });
      expect(scan(svg, 1024)).toBe(payload);
    }
  });
});

describe('shapes', () => {
  it.each(DOT_STYLES.flatMap((dotStyle) => EYE_STYLES.map((eyeStyle) => [dotStyle, eyeStyle])))(
    '%s dots with %s eyes scan, with and without a logo',
    (dotStyle, eyeStyle) => {
      for (const content of [CONTENTS.url, CONTENTS.vcard] as QrContent[]) {
        for (const logo of [null, { src: LOGO, plate: true }]) {
          const { payload, svg } = createQrSvg(content, {
            dotStyle: dotStyle as (typeof DOT_STYLES)[number],
            eyeStyle: eyeStyle as (typeof EYE_STYLES)[number],
            logo,
            errorCorrection: logo ? 'H' : 'M',
          });
          expect(scan(svg, 1024), `${content.type}, logo ${Boolean(logo)}`).toBe(payload);
        }
      }
    },
    30_000,
  );
});

describe('caption', () => {
  it.each([
    ['qrevermore.com/menu', {}],
    ['Wi-Fi: Café Home', { frame: { text: 'Scan me' } }],
    ['مطعمنا', { background: null }],
  ] as const)('the code with the caption %j still scans', (caption, style) => {
    for (const content of [CONTENTS.url, CONTENTS.wifi] as QrContent[]) {
      const { payload, svg } = createQrSvg(content, { ...style, caption });
      expect(scan(svg, 1024)).toBe(payload);
    }
  });
});

describe.each(TEMPLATES.map((t) => [t.id, t] as const))('template %s', (_, template) => {
  it('is dark on light', () => {
    expect(scanContrast(template.foreground, template.background).level).toBe('good');
    expect(scanContrast(template.eyeColor, template.background).level).toBe('good');
  });

  describe.each([
    ['without a logo', null],
    ['with a logo', { src: LOGO, plate: true }],
  ] as const)('in its frame, %s', (_, logo) => {
    it.each(MAIN_CONTENTS)('scans with %s content', (_, content) => {
      const { payload, svg } = createQrSvg(content, {
        ...template,
        logo,
        frame: { text: 'Scan for the menu', color: template.eyeColor },
        errorCorrection: logo ? 'H' : 'M',
      });
      expect(scan(svg, 1024)).toBe(payload);
    });
  });
});

describe('Swiss QR-bill, with its cross', () => {
  const party = (length: number) => ({
    name: 'Élan '.repeat(length).trim().slice(0, 70),
    street: 'Rue '.repeat(length).trim().slice(0, 70),
    building: '12',
    postalCode: '1003',
    city: 'Lausanne',
    country: 'CH',
  });
  it.each([
    ['shortest', party(1), null, ''],
    ['longest', party(20), party(20), 'Merci '.repeat(23).trim()],
  ])('the %s bill scans back to its payload', (_, creditor, debtor, message) => {
    const { payload, matrix, svg } = createQrSvg(
      {
        type: 'swiss-qr-bill',
        iban: 'CH5204835012345671000',
        creditor,
        debtor,
        message,
        currency: 'CHF',
      },
      { foreground: '#000000', emblem: 'swiss-cross', quietZone: 8 },
    );
    expect(matrix.errorCorrection).toBe('M');
    expect(matrix.version).toBeLessThanOrEqual(25);
    expect(payload.split('\n')).toHaveLength(31);
    expect(scan(svg, 1024)).toBe(payload);
  });
});
