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
  'restaurant-menu-qr-code': {
    title: 'Restaurant menu QR code generator, free',
    description:
      'Turn the link to your menu into a table tent ready to print. Free, no account, no monthly fee, and the code keeps working when your dishes change.',
    h1: 'QR code for a restaurant menu',
    name: 'Menu QR code',
    card: 'From the menu link to a table tent.',
    intro:
      'Paste the link to your menu and print the table tent. The colors, the frame and the words “Scan for the menu” are already set, and the code holds your own link, with no subscription behind it.',
    how: {
      title: 'How do I get from my menu to the table?',
      steps: [
        'Put the menu online and copy its link. No website? A PDF in a shared online folder works too.',
        'Paste the link below. Change the colors or add your logo if you like.',
        'Open the table tent, download the PDF, print it at 100 % and fold it in the middle.',
      ],
    },
    tips: {
      title: 'Link, updates and print size',
      items: [
        'Where to host: your website, your booking or ordering page, or a shared PDF. Open the link in a private window first, to be sure customers won’t be asked to sign in.',
        'Changing dishes or prices: keep the same address and replace what is behind it. The printed code doesn’t need to change.',
        'On the table: 3 cm is the minimum, 5 cm is comfortable. The table tent prints the code larger than that, so guests can scan it without picking it up.',
      ],
    },
    faq: [
      {
        q: 'Do I have to pay every month to keep the code working?',
        a: 'No. The code contains your link and nothing else: there is no subscription, and it doesn’t depend on QRevermore staying online.',
      },
      {
        q: 'Can one code open the menu in several languages?',
        a: 'Yes, if your page offers the choice of language. Another option is one code per language, with the language written in the frame.',
      },
      {
        q: 'Can I print a different code for each table?',
        a: 'Yes, if your ordering tool gives a link per table. Paste the list in the bulk generator to get all the codes at once.',
      },
    ],
  },
  'colored-qr-code': {
    title: 'Colored QR code generator, free',
    description:
      'Make a QR code in your colors: ready-made palettes, gradients and a live contrast check, so it still scans. Free, no sign-up, made on your device.',
    h1: 'Colored QR code generator',
    name: 'Colored QR code',
    card: 'Your colors, with a contrast check.',
    intro:
      'Pick a palette or enter your brand colors, and watch the contrast as you go. If a color is too pale for phones, one click makes it dark enough.',
    how: {
      title: 'How do I make a QR code in color?',
      steps: [
        'Choose one of the ready-made palettes: each one has enough contrast to scan.',
        'Adjust it with your own hex codes: dots, background, corners, or a gradient.',
        'Paste your link, check that the code scans, and download it.',
      ],
    },
    tips: {
      title: 'Colors on screen and on paper',
      items: [
        'Dark on light always wins. For a color as light as yellow or sky blue, use it as the background and keep the dots dark.',
        'White dots on a dark background look good but not every reader accepts them. If you want that style, put a normal code on a light card inside your dark design.',
        'Printed colors come out darker or duller than on screen. For a professional printer, send the PDF or EPS file and ask for a proof before the full run.',
      ],
    },
    faq: [
      {
        q: 'Can a QR code be green, blue or red?',
        a: 'Yes. Dark green, navy, deep red, purple and brown all scan. It is the difference in brightness that counts, not the color itself.',
      },
      {
        q: 'Can I use two colors in the same code?',
        a: 'Yes. The dots can go from one color to another, and the corners can take their own color. Every color you use must stay clearly darker than the background.',
      },
      {
        q: 'Does a transparent background work?',
        a: 'Yes, as long as you place the code on a light, plain surface. The generator checks it as if it were on white, so on a photo or a dark color you need to test it yourself.',
      },
    ],
  },
};
