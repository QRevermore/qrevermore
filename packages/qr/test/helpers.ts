import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';

import type { QrContent } from '../src/index.ts';

/**
 * The full chain a download goes through: content → payload → SVG → PNG pixels → decoded text.
 * resvg rasterizes the SVG like the browser canvas does; jsQR reads it like a phone camera.
 */
export function scan(svg: string, size: number): string | undefined {
  const image = new Resvg(svg, {
    fitTo: { mode: 'width', value: size },
    background: '#ffffff',
  }).render();
  const pixels = new Uint8ClampedArray(
    image.pixels.buffer,
    image.pixels.byteOffset,
    image.pixels.length,
  );
  return jsQR(pixels, image.width, image.height)?.data;
}

export const CONTENTS: Record<string, QrContent> = {
  url: { type: 'url', url: 'qrevermore.com/fr/wifi?utm_source=flyer&x=1#top' },
  'url (uppercase)': { type: 'url', url: 'HTTPS://QREVERMORE.COM/MENU' },
  text: { type: 'text', text: 'Bonjour ! Table 12, menu du jour : 14,50 €' },
  'text (Arabic)': { type: 'text', text: 'مرحبا بكم في مطعمنا — قائمة الطعام' },
  'text (emoji, multiline)': { type: 'text', text: 'Scan me 😀\nsecond line' },
  'text (digits)': { type: 'text', text: '0612345678901234567890' },
  wifi: {
    type: 'wifi',
    ssid: 'Café ;Home:5G',
    password: 'p@ss,w"rd\\',
    security: 'WPA',
    hidden: true,
  },
  'wifi (open)': { type: 'wifi', ssid: 'Guests', security: 'nopass' },
  vcard: {
    type: 'vcard',
    firstName: 'Sara',
    lastName: 'Martin',
    organization: 'Élan Studio',
    title: 'Designer',
    phones: [{ type: 'cell', number: '+33 6 12 34 56 78' }],
    email: 'sara@example.com',
    website: 'https://example.com',
    address: { street: '1 rue de la Paix', city: 'Paris', postalCode: '75002', country: 'France' },
    note: 'Available Monday to Friday, 9:00 to 18:00; ask for the studio tour.',
  },
  'vcard (Arabic)': { type: 'vcard', firstName: 'يوسف', lastName: 'العلوي', organization: 'مطعم' },
  email: {
    type: 'email',
    to: 'reservations@example.com',
    subject: 'Table for 4',
    body: 'Bonjour,\nce soir à 20 h ?',
  },
  sms: { type: 'sms', number: '+33 6 12 34 56 78', message: 'Table 4: ready' },
  phone: { type: 'phone', number: '+33 1 23 45 67 89' },
  whatsapp: { type: 'whatsapp', number: '+212 6 12 34 56 78', message: 'مرحبا' },
  location: { type: 'location', query: '48.8584, 2.2945' },
  'location (geo, address)': { type: 'location', query: 'Café de Flore, Paris', format: 'geo' },
  event: {
    type: 'event',
    title: 'Soirée jazz',
    start: '2026-12-24T19:30',
    location: '1 rue de la Paix, Paris',
    description: 'Free entry; drinks at the bar.',
  },
  'event (all day)': { type: 'event', title: 'Fair', start: '2026-06-01', allDay: true },
  sepa: {
    type: 'sepa',
    name: 'Association Élan',
    iban: 'FR76 3000 6000 0112 3456 7890 189',
    bic: 'BNPAFRPP',
    amount: '25,50',
    reference: 'Cotisation 2027 — Marie',
  },
  'sepa (creditor reference)': {
    type: 'sepa',
    name: 'Red Cross',
    iban: 'DE89370400440532013000',
    reference: 'RF18539007547034',
  },
  'swiss qr-bill': {
    type: 'swiss-qr-bill',
    iban: 'CH44 3199 9123 0008 8901 2',
    creditor: {
      name: 'Max Muster & Söhne',
      street: 'Musterstrasse',
      building: '123',
      postalCode: '8000',
      city: 'Seldwyla',
      country: 'CH',
    },
    amount: '1949.75',
    currency: 'CHF',
    reference: '21 00000 00003 13947 14300 09017',
    message: 'Facture d’août n° 42',
  },
  pix: {
    type: 'pix',
    keyType: 'email',
    key: 'padaria@example.com',
    name: 'Padaria São João',
    city: 'São Paulo',
    amount: '12,50',
  },
  upi: { type: 'upi', id: 'asha@okbank', name: 'आशा Stores', amount: '250', note: 'Chai' },
  gs1: {
    type: 'gs1-digital-link',
    gtin: '9520123456788',
    lot: 'ABC/1',
    serial: '12345',
    expiry: '2027-03-31',
  },
  review: { type: 'review', placeId: 'ChIJN1t_tDeuEmsRUsoyG83frY4' },
  social: { type: 'social', network: 'tiktok', handle: '@marie.dupont' },
};

/** A busy, colorful logo (the worst case for a reader), as the browser would give it: a PNG. */
export const LOGO = `data:image/png;base64,${new Resvg(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#e11d48"/><circle cx="50" cy="50" r="30" fill="#facc15"/><path d="M30 50h40M50 30v40" stroke="#111" stroke-width="10"/></svg>',
  { fitTo: { mode: 'width', value: 256 } },
)
  .render()
  .asPng()
  .toString('base64')}`;
