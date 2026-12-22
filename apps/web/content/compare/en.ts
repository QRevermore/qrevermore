import type { CompareContent } from './types.ts';

export const en: CompareContent = {
  title: 'Free QR code generators compared',
  description:
    'Account, expiry, file formats, editable links: what QRevermore and six other free QR code generators offer, each fact linked to its official page.',
  h1: 'Free QR code generators compared',
  intro:
    'For a code that works without an account and never expires, a static code is enough, and several tools make one for free. The differences are in the files you get, where your content goes, and what is kept for paying customers.',
  disclosure:
    'We make QRevermore, so read this page with that in mind. We only list what each product says on its own site, with a link and the date we checked it. What we couldn’t check is left out.',
  source: 'Source',
  checked: 'checked on {date}',
  ours: {
    title: 'What QRevermore does, and doesn’t',
    items: [
      'Free, with no account, no watermark and no limit on the number of codes.',
      'Static codes only: your link is in the code, with no redirect in between, so there is nothing that can expire.',
      'PNG, JPEG, WebP, SVG, PDF and EPS, all with your colors, logo and frame.',
      'The code is made in your browser: what you type is not sent to a server. The source code is public.',
      'What it can’t do: change where a printed code leads, or show how many times it was scanned.',
    ],
  },
  choose: {
    title: 'When is another tool the better choice?',
    items: [
      'You need to change the link after printing: take a tool with dynamic codes, such as Canva or a paid Bitly plan, and check what happens to them if you stop paying.',
      'You want scan statistics: Bitly’s paid plans and Canva Business or Enterprise have them.',
      'You are designing the whole poster or flyer: Adobe Express and Canva put the code straight into the design.',
      'Your content never changes, or it leads to a page you control: a free static code does the job, from QRevermore or another tool.',
    ],
  },
  others: 'What the other generators offer',
  cta: 'Make a free QR code',
  facts: {
    'adobe-free':
      'Free, and its codes never expire. They are static: a new address needs a new code.',
    'adobe-files': 'Downloads as PNG, JPEG or PDF, with your colors and logo.',
    'bitly-free': 'The free plan gives 2 QR codes a month, with unlimited scans.',
    'bitly-paid':
      'Free codes download as PNG, JPEG or SVG. Adding a logo, changing where a code leads and seeing scan statistics take a paid plan.',
    'canva-dynamic': 'Makes static codes, and dynamic codes whose link can be changed later.',
    'canva-files': 'Saves the code as PNG, JPG, SVG or PDF.',
    'canva-paid':
      'Replacing the Canva logo with your own icon, and seeing scan statistics, take Canva Business or Enterprise.',
    'goqr-files': 'Downloads as PNG, JPG, GIF, SVG, EPS or PDF.',
    'goqr-data':
      'Says it doesn’t analyze the codes made on its site, and keeps the image files for about 30 seconds.',
    'qrcg-static': 'Basic static codes are free, need no account and never expire.',
    'qrcg-files': 'Without an account, the download is a JPG. PNG, SVG and EPS need one.',
    'qrcg-trial':
      'Dynamic codes come with a 14-day trial. When it ends, they are deactivated and no longer lead to your page.',
    'monkey-free': 'Static codes are free, for business too, and don’t expire.',
    'monkey-files':
      'Downloads as PNG, SVG, PDF or EPS. The PDF and EPS files leave out the logo and the design.',
  },
};
