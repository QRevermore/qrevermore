import type { StudyContent } from './types.ts';

export const en: StudyContent = {
  title: 'QR codes after a free trial: the test',
  description:
    'Seven QR code tools, one code made in each free trial, scanned again once the trial is over: the method, the dates, a results table and the raw data.',
  h1: 'What happens to a QR code after the free trial?',
  intro:
    'Some tools offer a free trial, and the codes made during it may change when it ends. To know what a person sees, we make one code in each tool and scan it again after the trial.',
  disclosure:
    'We make QRevermore, a free generator that only makes static codes, so read this page with that in mind. It gives facts and dates, no ratings. Tools whose codes keep working are shown exactly like the others.',
  pending: 'In preparation: no code has been scanned again yet, so this page has no results.',
  chosen: {
    title: 'Which tools, and how were they chosen?',
    paragraphs: [
      'The list was fixed on 28 December 2026, before any code was made. A tool is in it when its own site, read that day, offers a free trial with dynamic codes and says that no card is needed or that nothing is charged without subscribing.',
      'QR.io was left out: the pages we read say neither. A tool that asks for a card at sign-up is taken out of the list, and this page says so.',
    ],
  },
  method: {
    title: 'How is the test done?',
    items: [
      'One new account per tool, on the free trial, with no payment. One dynamic code per tool, with the default settings.',
      'Every code leads to our own home page, with the name of the tool in the address: https://qrevermore.com/?trial=…',
      'On the first day, we read what the code holds, our address or one of the tool’s that redirects to it, and check that it opens our page. The end of the trial shown in the account is written down.',
      'The codes are made by 5 January 2027 and scanned again on 20 January 2027, after the end of every trial, with the same phone. If a trial ends later, its code is scanned the day after it ends.',
      'We write down what the phone shows, with the date, and keep dated captures of the account and of each scan. They are available on request.',
    ],
  },
  results: {
    title: 'Results',
    tool: 'Tool',
    trial: 'Trial stated',
    says: 'What the tool says happens next',
    kind: 'What the code holds',
    created: 'Made on',
    scanned: 'Scanned again on',
    outcome: 'What the phone showed',
    unknown: 'Not known yet',
    source: 'Source',
    checked: 'read on {date}',
    csv: 'Download the raw results (CSV)',
  },
  limits: {
    title: 'What this test doesn’t show',
    items: [
      'One code per tool, one phone, one country: another account or another day can give another result.',
      'The state on the day of the scan only. A code that works then can stop later, and a tool can change its rules.',
      'Trials only: paid plans and free plans without a trial are not tested.',
      'A static code holds the address itself and needs no service: it is not concerned.',
    ],
  },
  corrections: {
    title: 'A mistake?',
    text: 'Write to {email} with the page or the capture that shows it. Each correction is listed here with its date.',
    none: 'No correction so far.',
  },
  says: {
    stops: 'Dynamic codes stop working unless you subscribe.',
    screen: 'Codes keep working, with a screen of the tool for about 3 seconds first.',
    limited:
      'The account moves to the free plan. The newest codes are paused if there are more than it allows.',
    twoWithAds: 'Up to two dynamic codes stay active, with ads.',
  },
  kind: {
    static: 'Our address',
    redirect: 'An address of the tool, which redirects',
  },
  outcome: {
    opens: 'Our page',
    screenFirst: 'A page of the tool, then ours',
    toolPage: 'A page of the tool instead of ours',
    nothing: 'An error, or nothing',
  },
};
