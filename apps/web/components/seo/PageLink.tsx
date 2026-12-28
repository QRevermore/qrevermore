import type { QrContentType } from '@qrevermore/qr';
import { getTranslations } from 'next-intl/server';

import { COMPARE_PATH, comparePage } from '@/content/compare/index.ts';
import { type GuideSlug, guides } from '@/content/guides/index.ts';
import { STUDY_PATH, studyPage } from '@/content/study/index.ts';
import { isTool, toolPage, type ToolSlug } from '@/content/tools/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';

/** A page that texts can send readers to. */
export type PagePath =
  | '/'
  | '/batch'
  | typeof COMPARE_PATH
  | typeof STUDY_PATH
  | '/privacy'
  | '/qr-code-reader'
  | `/${QrContentType | ToolSlug}`
  | `/guides/${GuideSlug}`;

const NAMES = {
  '/': 'footer.generator',
  '/batch': 'footer.batch',
  '/privacy': 'footer.privacy',
  '/qr-code-reader': 'footer.reader',
} as const;

/** The name of a page, taken from the page itself so it can't drift. */
export async function pageName(locale: Locale, href: PagePath): Promise<string> {
  const t = await getTranslations();
  const slug = href.slice(1);
  return href in NAMES
    ? t(NAMES[href as keyof typeof NAMES])
    : href === COMPARE_PATH
      ? comparePage(locale).h1
      : href === STUDY_PATH
        ? studyPage(locale).h1
        : href.startsWith('/guides/')
          ? guides(locale).guides[href.slice('/guides/'.length) as GuideSlug].h1
          : isTool(slug)
            ? toolPage(locale, slug).h1
            : typePages(locale).pages[slug as QrContentType].h1;
}

/** A link named after the page it opens. */
export async function PageLink({ locale, href }: { locale: Locale; href: PagePath }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-accent-on-dark"
    >
      {await pageName(locale, href)}
    </Link>
  );
}
