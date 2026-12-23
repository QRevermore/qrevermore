/** What the page says about a product: one sentence per key and language, in `facts`. */
export type FactId =
  | 'adobe-free'
  | 'adobe-files'
  | 'bitly-free'
  | 'bitly-paid'
  | 'canva-dynamic'
  | 'canva-files'
  | 'canva-paid'
  | 'goqr-files'
  | 'goqr-data'
  | 'qrcg-static'
  | 'qrcg-files'
  | 'qrcg-trial'
  | 'monkey-free'
  | 'monkey-files';

export interface Product {
  name: string;
  facts: ReadonlyArray<{
    id: FactId;
    /** The product's own page that says so. */
    url: string;
    /** When that page was last read. */
    checked: string;
  }>;
}

const CHECKED = '2026-12-22';

/**
 * Other free generators, in alphabetical order. A fact only goes in once it has been read on the
 * product's own site: update `checked` with it, and drop the fact when the page no longer says it.
 */
export const PRODUCTS: readonly Product[] = [
  {
    name: 'Adobe Express',
    facts: [
      {
        id: 'adobe-free',
        url: 'https://helpx.adobe.com/express/web/add-images-and-visuals/stickers-and-qr-codes/add-qr-code.html',
        checked: CHECKED,
      },
      {
        id: 'adobe-files',
        url: 'https://www.adobe.com/express/feature/image/qr-code-generator',
        checked: CHECKED,
      },
    ],
  },
  {
    name: 'Bitly',
    facts: [
      { id: 'bitly-free', url: 'https://bitly.com/pages/pricing/', checked: CHECKED },
      { id: 'bitly-paid', url: 'https://bitly.com/blog/bitly-free-plan/', checked: CHECKED },
    ],
  },
  {
    name: 'Canva',
    facts: [
      { id: 'canva-dynamic', url: 'https://www.canva.com/qr-code-generator/', checked: CHECKED },
      { id: 'canva-files', url: 'https://www.canva.com/qr-code-generator/', checked: CHECKED },
      { id: 'canva-paid', url: 'https://www.canva.com/qr-code-generator/', checked: CHECKED },
    ],
  },
  {
    name: 'goQR.me',
    facts: [
      { id: 'goqr-files', url: 'https://goqr.me/', checked: CHECKED },
      { id: 'goqr-data', url: 'https://goqr.me/', checked: CHECKED },
    ],
  },
  {
    name: 'QR Code Generator (qr-code-generator.com)',
    facts: [
      {
        id: 'qrcg-static',
        url: 'https://www.qr-code-generator.com/blog/free-qr-code-generator-no-expiration/',
        checked: CHECKED,
      },
      { id: 'qrcg-files', url: 'https://www.qr-code-generator.com/', checked: CHECKED },
      {
        id: 'qrcg-trial',
        url: 'https://support.qr-code-generator.com/hc/en-us/articles/7665046137613',
        checked: CHECKED,
      },
    ],
  },
  {
    name: 'QRCode Monkey',
    facts: [
      { id: 'monkey-free', url: 'https://www.qrcode-monkey.com/', checked: CHECKED },
      { id: 'monkey-files', url: 'https://www.qrcode-monkey.com/', checked: CHECKED },
    ],
  },
];

/** The comparison page in one language. */
export interface CompareContent {
  /** Page title, before " | QRevermore": 47 characters at most. */
  title: string;
  /** Meta description: 155 characters at most. */
  description: string;
  h1: string;
  intro: string;
  /** Who writes the page, and how the facts were chosen. */
  disclosure: string;
  source: string;
  /** With `{date}`. */
  checked: string;
  /** Our own tool, its limits included. */
  ours: { title: string; items: string[] };
  others: string;
  choose: { title: string; items: string[] };
  facts: Record<FactId, string>;
  cta: string;
}
