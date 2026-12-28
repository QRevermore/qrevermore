import { getTranslations } from 'next-intl/server';

import { pageName } from '@/components/seo/PageLink.tsx';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { NEED_IDS, NEED_PREFIX, type NeedId, NEEDS, SEASON_IDS } from '@/lib/generator/needs.ts';

/**
 * "What do you want to make?": one card per need, then special days. The images are drawn at build time (app/designs)
 * and each card is a plain link to a fragment that the generator reads, so the gallery adds no
 * JavaScript.
 */
export async function NeedsGallery({ locale }: { locale: Locale }) {
  const t = await getTranslations();
  return (
    <section aria-labelledby="needs" className="w-full">
      <h2 id="needs" className="text-2xl font-semibold tracking-tight">
        {t('home.needs.title')}
      </h2>
      <p className="mt-2 max-w-3xl text-pretty text-zinc-600 dark:text-zinc-400">
        {t('home.needs.intro')}
      </p>
      <Cards locale={locale} ids={NEED_IDS} />
      <h3 id="seasons" className="mt-6 text-lg font-semibold">
        {t('home.needs.seasons')}
      </h3>
      <Cards locale={locale} ids={SEASON_IDS} />
    </section>
  );
}

async function Cards({ locale, ids }: { locale: Locale; ids: readonly NeedId[] }) {
  const t = await getTranslations();
  return (
    <ul className="mt-5 grid grid-cols-2 gap-x-4 md:grid-cols-4">
      {await Promise.all(
        ids.map(async (id) => {
          const { page } = NEEDS[id];
          return (
            <li key={id} className="row-span-2 mb-2 grid grid-rows-subgrid gap-y-0">
              <a
                href={`${NEED_PREFIX}${id}`}
                className="group flex flex-col items-center gap-3 rounded-(--radius-card) border border-zinc-200 p-3 text-center text-sm font-semibold hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-800 dark:hover:border-accent-on-dark dark:hover:text-accent-on-dark"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG, nothing to optimize */}
                <img
                  src={`/designs/${locale}-${id}.svg`}
                  alt=""
                  width={160}
                  height={210}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/21] w-full max-w-40 object-contain transition-transform group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                {t(`home.needs.items.${id}`)}
              </a>
              {page && (
                <Link
                  href={page}
                  className="flex min-h-11 items-center justify-center px-1 text-center text-xs text-zinc-600 underline underline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400 dark:hover:text-accent-on-dark"
                >
                  {await pageName(locale, page)}
                </Link>
              )}
            </li>
          );
        }),
      )}
    </ul>
  );
}
