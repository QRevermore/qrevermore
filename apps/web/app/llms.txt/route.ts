import { CONTENT_TYPES } from '@qrevermore/qr';

import { COMPARE_PATH, comparePage } from '@/content/compare/index.ts';
import { FAQ_PATH, faqGroups, faqUi } from '@/content/faq/index.ts';
import { GUIDE_SLUGS, guides } from '@/content/guides/index.ts';
import { STUDY_COMPLETE, STUDY_PATH, studyPage } from '@/content/study/index.ts';
import { TOOL_SLUGS, toolPage } from '@/content/tools/index.ts';
import { typePage } from '@/content/types/index.ts';
import { DEFAULT_LOCALE } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';
import { absoluteUrl } from '@/lib/seo/jsonld.ts';

export const dynamic = 'force-static';

/** /llms.txt: a short, plain-text map of the site for AI assistants, generated at build time. */
export function GET() {
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${absoluteUrl(DEFAULT_LOCALE, path)})${note ? `: ${note}` : ''}`;
  const lines = [
    `# ${BRAND.name}`,
    '',
    `> ${BRAND.tagline} Free, no sign-up, and what you type never leaves your device.`,
    '',
    '## Tool',
    link(
      BRAND.name,
      '/',
      'the QR code generator, on the home page: templates, logo, frame, art mode (a picture showing through the code), print kits (Wi-Fi card, table tent, business card, A4 sheet) and a robustness test',
    ),
    link(
      'QR code reader',
      '/qr-code-reader',
      'reads a code, says whether it can expire and warns about phishing links',
    ),
    link('Bulk QR code generator', '/batch', 'a CSV file or a list to a ZIP of up to 500 codes'),
    ...TOOL_SLUGS.map((slug) => {
      const page = toolPage(DEFAULT_LOCALE, slug);
      return link(page.h1, `/${slug}`, page.intro);
    }),
    '',
    '## QR codes by type',
    ...CONTENT_TYPES.map((type) => {
      const page = typePage(DEFAULT_LOCALE, type);
      return link(page.h1, `/${type}`, page.intro);
    }),
    '',
    '## Guides',
    link(
      comparePage(DEFAULT_LOCALE).h1,
      COMPARE_PATH,
      'QRevermore and six other generators, with sources and dates, and when to choose another tool',
    ),
    ...(STUDY_COMPLETE
      ? [link(studyPage(DEFAULT_LOCALE).h1, STUDY_PATH, studyPage(DEFAULT_LOCALE).description)]
      : []),
    ...GUIDE_SLUGS.map((slug) => {
      const guide = guides(DEFAULT_LOCALE).guides[slug];
      return link(guide.h1, `/guides/${slug}`, guide.intro);
    }),
    '',
    '## Questions and answers',
    link(faqUi(DEFAULT_LOCALE).h1, FAQ_PATH, 'all of them on one page'),
    ...faqGroups(DEFAULT_LOCALE).flatMap((group) =>
      group.items.map(({ id, q, a }) => link(q, `${FAQ_PATH}#${id}`, a)),
    ),
    '',
    'Every page also exists in French (/fr), Spanish (/es), German (/de), Portuguese (/pt), Italian (/it), Dutch (/nl), Turkish (/tr) and Arabic (/ar).',
    '',
    '## About',
    link('Privacy policy', '/privacy'),
    link('Terms of use', '/terms'),
    link('Legal notice', '/legal'),
    link('Contact', '/contact'),
    `- [Source code](${BRAND.repository})`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
