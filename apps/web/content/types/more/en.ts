import type { MorePagesContent } from './types.ts';

export const en: MorePagesContent = {
  whatsapp: {
    picture: {
      alt: 'Green QR code in a speech bubble frame that says “Write to us”.',
      caption: 'A WhatsApp code in the Bubble frame, made with this generator.',
    },
    start: 'Start with this design and a sticker sheet',
    uses: {
      title: 'Where does a WhatsApp code help?',
      items: [
        {
          name: 'Takeaway',
          text: 'On the bag or the box: “Hello, I’d like to order again”. Regulars skip the phone queue.',
        },
        {
          name: 'Shop window',
          text: 'After closing time, passers-by ask about a price or a size, and you answer in the morning.',
        },
        {
          name: 'Tradespeople',
          text: 'On the van or the invoice: customers send a photo of the leak before you travel.',
        },
        {
          name: 'Holiday rental',
          text: 'On the fridge: guests reach you in one scan, with the name of the flat already in the message.',
        },
      ],
    },
    detail: {
      title: 'Which first message should I write?',
      items: [
        { name: 'To take orders', text: '“Hello, I’d like to order for pickup at…”' },
        { name: 'To give a quote', text: '“Hello, I need a quote for… Here is a photo.”' },
        {
          name: 'To know where people scanned',
          text: '“Hello, I saw your poster at the station.” Make one code per place, each with its own message.',
        },
      ],
    },
    faq: [
      {
        q: 'Is the message sent as soon as someone scans?',
        a: 'No. WhatsApp opens with the text ready, and the person can change it. Nothing leaves until they press Send.',
      },
      {
        q: 'Can a QR code open a WhatsApp group?',
        a: 'Yes, but with the Link type: in the group’s settings, copy the invite link and paste it there. Anyone who scans can ask to join, so keep that code for places you trust.',
      },
    ],
  },
  vcard: {
    picture: {
      alt: 'Dark QR code in a frame that says “Scan to save my contact”.',
      caption: 'A contact code ready for a business card, made with this generator.',
    },
    start: 'Start with this design and the business card layout',
    uses: {
      title: 'Where do people put a contact code?',
      items: [
        {
          name: 'Business card',
          text: 'On the back, so the front stays clean. The other person keeps your number even if the card gets lost.',
        },
        {
          name: 'Trade fair badge',
          text: 'Visitors scan your badge or the stand, and nobody has to spell an email address in the noise.',
        },
        {
          name: 'Email signature',
          text: 'Someone reading on a computer scans the screen and has you in their phone.',
        },
        {
          name: 'Reception desk',
          text: 'One code with the main number, the address and the website of the company.',
        },
      ],
    },
    detail: {
      title: 'Which details should I include?',
      items: [
        { name: 'Always', text: 'First and last name, mobile number, email address.' },
        {
          name: 'For work',
          text: 'Company, job title and website: they help people remember where they met you.',
        },
        {
          name: 'Only if useful',
          text: 'Postal address and note. Each one adds dots, and a dense code needs more room on the card.',
        },
      ],
    },
    faq: [
      {
        q: 'Can I add my photo to the contact card?',
        a: 'Not in the code: a photo is far too big for it. Put a link to your profile page in the website field instead.',
      },
      {
        q: 'Do iPhone and Android both read it?',
        a: 'Yes. Their camera apps recognize the contact and offer to save it, with no app to install.',
      },
    ],
  },
  review: {
    picture: {
      alt: 'QR code in a frame with five stars that says “Scan to leave a review”.',
      caption: 'A review code in the Stars frame, made with this generator.',
    },
    start: 'Start with this design and a sticker sheet',
    uses: {
      title: 'Where should I put a review code?',
      items: [
        {
          name: 'Restaurant',
          text: 'On the bill holder, when the meal is still fresh in people’s minds.',
        },
        {
          name: 'Hairdresser or salon',
          text: 'Next to the mirror or the till, right after “Do you like it?”.',
        },
        {
          name: 'Garage or repair shop',
          text: 'On the invoice, with a short line such as “Did we fix it well?”.',
        },
        { name: 'Online shop', text: 'On a card in the parcel, for customers you never meet.' },
      ],
    },
    detail: {
      title: 'How do I find my Google review link?',
      ordered: true,
      items: [
        {
          name: 'Open your profile',
          text: 'On a computer, sign in to the Google account that manages your business and go to your Business Profile.',
        },
        { name: 'Open the reviews', text: 'Select “Read reviews”, then “Get more reviews”.' },
        {
          name: 'Copy the link',
          text: 'Select “Copy” next to the review link, then paste it in the form above.',
        },
      ],
    },
    faq: [
      {
        q: 'Google already gives me a QR code. Why make another one?',
        a: 'Google’s code opens the same page and works well. Here you add your colors, a frame that says what to do, and a sheet ready to print.',
      },
      {
        q: 'Can I offer a discount for a review?',
        a: 'No. Google treats a reward for a review, for changing one or for removing one as fake engagement, and can restrict your profile.',
      },
    ],
  },
  event: {
    picture: {
      alt: 'QR code in a ticket-shaped frame that says “Scan for the event”.',
      caption: 'An event code in the Ticket frame, made with this generator.',
    },
    start: 'Start with this design and a table tent',
    uses: {
      title: 'What can a QR code do for an event?',
      items: [
        {
          name: 'Before',
          text: 'On the poster: people save the date, or open the ticket page while they think of it.',
        },
        {
          name: 'At the door',
          text: 'On a sign: the program, the map or the Wi-Fi, with no paper to hand out.',
        },
        { name: 'During', text: 'On the tables: guests add their photos to a shared album.' },
        {
          name: 'After',
          text: 'On the last slide: the presentation, or a form to collect opinions.',
        },
      ],
    },
    detail: {
      title: 'Which type should I choose?',
      items: [
        {
          name: 'To save the date: Event',
          text: 'The date, time and place are in the code and go to the phone’s calendar, even without a connection.',
        },
        { name: 'To sell or book tickets: Link', text: 'Paste the address of your ticket page.' },
        {
          name: 'To show the program: Link',
          text: 'Paste the address of a page or an online PDF. You can correct it after printing, as long as the address stays the same.',
        },
        {
          name: 'To collect photos: Link',
          text: 'Create a shared album that lets guests add photos, and paste its invite link.',
        },
      ],
      href: '/url',
    },
    faq: [
      {
        q: 'Can one code save the date and sell tickets?',
        a: 'Not directly: a code does one thing. Link to your event page and put both buttons there, or print two codes with a clear label under each.',
      },
      {
        q: 'Can I make a different entry ticket for each guest?',
        a: 'You can make a list of unique codes with the bulk generator, but QRevermore doesn’t check them at the door. For paid entry, use a ticketing service.',
      },
    ],
  },
};
