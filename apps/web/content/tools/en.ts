import type { ToolPagesContent } from './types.ts';

export const en: ToolPagesContent = {
  'qr-code-with-logo': {
    title: 'Free QR code generator with logo',
    description:
      'Put your logo in the middle of a QR code and see at once whether it still scans. Free, no sign-up, no watermark, and your image stays on your device.',
    h1: 'QR code generator with logo',
    name: 'QR code with logo',
    card: 'Your logo in the center, checked as you go.',
    intro:
      'Drop your logo below and it lands in the middle of the code. The generator strengthens the code to make room for it, then reads the result back to tell you if phones will scan it.',
    how: {
      title: 'How do I put my logo in a QR code?',
      steps: [
        'Paste your link, or pick another type of content.',
        'In the Logo tab, add your image or choose one of the icons, then adjust its size.',
        'Wait for “Checked: it scans”, then download the code as PNG, SVG or PDF.',
      ],
    },
    tips: {
      title: 'File, size and what to do if the check fails',
      items: [
        'File: PNG, JPEG, WebP, GIF or SVG. Crop the empty space around the logo first, so it looks bigger without hiding more of the code.',
        'Size: start at 22 % of the width, the default setting. The slider stops at 30 %, because a larger logo hides too much.',
        'Check failed? Click the suggested fix. If there is none, shorten the link: a code with fewer dots copes better with a logo.',
      ],
    },
    faq: [
      {
        q: 'Is my logo uploaded anywhere?',
        a: 'No. Your browser opens the image and draws it into the code. Neither the logo nor the link is sent to a server.',
      },
      {
        q: 'Do I need to set the error correction myself?',
        a: 'No. Adding a logo switches it to H, the strongest level, and removing the logo brings it back to normal. You can still choose a level in the Advanced tab.',
      },
      {
        q: 'Can I use a wide logo or a full company name?',
        a: 'Yes, but it is scaled to fit a square, so the letters get small. The symbol or the initials alone are easier to recognize, and the full name can go in the frame.',
      },
    ],
  },
};
