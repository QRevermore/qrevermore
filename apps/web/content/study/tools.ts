import type { StudyTool } from './types.ts';

const CHECKED = '2026-12-28';

/**
 * The tools of the study, in alphabetical order, chosen before the test: see
 * `docs/studies/free-trial-qr-codes.md`. `result` stays null until the code has been scanned again.
 */
export const STUDY_TOOLS: readonly StudyTool[] = [
  {
    id: 'connectqr',
    name: 'ConnectQR',
    trialDays: 14,
    sources: [
      'https://connectqr.freshdesk.com/support/solutions/articles/154000222592-what-happens-when-my-trial-ends-',
    ],
    checked: CHECKED,
    says: 'limited',
    result: null,
  },
  {
    id: 'openqr',
    name: 'OpenQR',
    trialDays: 14,
    sources: ['https://openqr.io/pricing/'],
    checked: CHECKED,
    says: 'screen',
    result: null,
  },
  {
    id: 'qr-code-generator',
    name: 'QR Code Generator (qr-code-generator.com)',
    trialDays: 14,
    sources: [
      'https://support.qr-code-generator.com/hc/en-us/articles/7665046137613',
      'https://support.qr-code-generator.com/hc/en-us/articles/7665055402509',
    ],
    checked: CHECKED,
    says: 'stops',
    result: null,
  },
  {
    id: 'qrfy',
    name: 'QRFY',
    trialDays: 7,
    sources: [
      'https://qrfy.com/pricing',
      'https://support.qrfy.com/en/articles/6998445-do-i-need-to-cancel-my-free-trial-if-i-don-t-want-to-continue-using-qr-code-generator-pro',
    ],
    checked: CHECKED,
    says: 'stops',
    result: null,
  },
  {
    id: 'scanova',
    name: 'Scanova',
    trialDays: 14,
    sources: ['https://scanova.io/pricing/'],
    checked: CHECKED,
    says: 'stops',
    result: null,
  },
  {
    id: 'the-qr-code-generator',
    name: 'The QR Code Generator (the-qrcode-generator.com)',
    trialDays: 14,
    sources: [
      'https://www.the-qrcode-generator.com/pricing',
      'https://docs.the-qrcode-generator.com/en/articles/13009401-what-happens-after-canceling-the-free-trial-for-the-qr-code-generator-and-can-i-avoid-being-charged',
    ],
    checked: CHECKED,
    says: 'twoWithAds',
    result: null,
  },
  {
    id: 'uniqode',
    name: 'Uniqode',
    trialDays: 14,
    sources: ['https://www.uniqode.com/pricing'],
    checked: CHECKED,
    says: 'stops',
    result: null,
  },
];
