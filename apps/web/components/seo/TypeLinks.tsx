import { CONTENT_TYPES, type QrContentType } from '@qrevermore/qr';

import { TOOL_ICONS, TYPE_ICONS } from '@/components/generator/typeIcons.ts';
import { isTool, TOOL_SLUGS, toolPage, type ToolSlug } from '@/content/tools/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';

/** A page that opens the generator: `/wifi`, `/qr-code-with-logo`… */
export type LandingSlug = QrContentType | ToolSlug;

const SLUGS: readonly LandingSlug[] = [...CONTENT_TYPES, ...TOOL_SLUGS];

/** Cards that link to every type and tool page: internal linking that crawlers can follow. */
export function TypeLinks({
  locale,
  current,
  title,
}: {
  locale: Locale;
  current?: LandingSlug;
  title: string;
}) {
  const { pages } = typePages(locale);
  return (
    <nav aria-labelledby="type-links" className="w-full">
      <h2 id="type-links" className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SLUGS.filter((slug) => slug !== current).map((slug) => {
          const Icon = isTool(slug) ? TOOL_ICONS[slug] : TYPE_ICONS[slug];
          const page = isTool(slug) ? toolPage(locale, slug) : pages[slug];
          return (
            <li key={slug}>
              <Link
                href={`/${slug}`}
                className="group flex h-full items-start gap-3 rounded-(--radius-card) border border-zinc-200 p-4 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-800 dark:hover:border-accent-on-dark"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-(--radius-input) bg-accent-soft text-accent dark:bg-emerald-950 dark:text-accent-on-dark">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-medium group-hover:text-accent dark:group-hover:text-accent-on-dark">
                    {page.name}
                  </span>
                  <span className="mt-0.5 block text-sm text-zinc-600 dark:text-zinc-400">
                    {page.card}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
