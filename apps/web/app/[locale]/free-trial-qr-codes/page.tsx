import type { Metadata } from 'next';
import { getFormatter, setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { PageLink } from '@/components/seo/PageLink.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import { COMPARE_PATH } from '@/content/compare/index.ts';
import {
  STUDY_COMPLETE,
  STUDY_CORRECTIONS,
  STUDY_CSV_PATH,
  STUDY_PATH,
  STUDY_TOOLS,
  STUDY_UPDATED,
  studyPage,
} from '@/content/study/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { absoluteUrl, breadcrumbs } from '@/lib/seo/jsonld.ts';

const LINK =
  'underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-accent';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/free-trial-qr-codes'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { title, description } = studyPage(locale);
  return {
    title,
    description,
    alternates: alternatesFor(locale, STUDY_PATH),
    openGraph: { type: 'article', title, description },
    ...(STUDY_COMPLETE ? {} : { robots: { index: false } }),
  };
}

/** Codes made during free trials, scanned again after the trial: method, dates, results, limits. */
export default async function StudyPage({ params }: PageProps<'/[locale]/free-trial-qr-codes'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const page = studyPage(locale);
  const { results } = page;
  const format = await getFormatter();
  const date = (day: string) =>
    format.dateTime(new Date(`${day}T00:00:00Z`), { dateStyle: 'medium', timeZone: 'UTC' });
  const columns = ['tool', 'trial', 'says', 'outcome', 'kind', 'created', 'scanned'] as const;
  const [beforeEmail, afterEmail] = page.corrections.text.split('{email}');

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:py-12">
      {STUDY_COMPLETE && (
        <JsonLd
          data={[
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: page.h1,
              description: page.description,
              inLanguage: locale,
              url: absoluteUrl(locale, STUDY_PATH),
              datePublished: STUDY_UPDATED,
              dateModified: STUDY_UPDATED,
              author: { '@type': 'Organization', name: BRAND.name },
              publisher: { '@id': `${absoluteUrl('en', '/')}#organization` },
            },
            breadcrumbs(locale, [
              { name: typePages(locale).ui.home, path: '/' },
              { name: page.h1, path: STUDY_PATH },
            ]),
          ]}
        />
      )}
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-balance">{page.h1}</h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{page.intro}</p>
        <p className="rounded-(--radius-card) border border-zinc-200 p-4 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
          {page.disclosure}
        </p>
        {!STUDY_COMPLETE && (
          <p
            role="note"
            className="rounded-(--radius-card) border-2 border-amber-600 p-4 font-semibold"
          >
            {page.pending}
          </p>
        )}
      </header>
      <Section id="results" title={results.title}>
        {/* Wide on a phone: it scrolls on its own, with the keyboard too. */}
        <div
          role="region"
          aria-labelledby="results"
          tabIndex={0}
          className="relative overflow-x-auto rounded-(--radius-card) border border-zinc-200 focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-800"
        >
          <table className="w-full min-w-4xl text-start text-sm">
            <thead>
              <tr>
                {columns.map((column) => (
                  <th key={column} scope="col" className="p-3 text-start align-bottom">
                    {results[column]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STUDY_TOOLS.map(({ id, name, trialDays, says, sources, checked, result }) => (
                <tr key={id} className="border-t border-zinc-200 align-top dark:border-zinc-800">
                  <th scope="row" className="p-3 text-start font-semibold">
                    <bdi>{name}</bdi>
                  </th>
                  <td className="p-3">
                    {format.number(trialDays, { style: 'unit', unit: 'day', unitDisplay: 'long' })}
                  </td>
                  <td className="p-3">
                    {page.says[says]}{' '}
                    <span className="block text-zinc-600 dark:text-zinc-400">
                      {sources.map((url, i) => (
                        <span key={url}>
                          {i > 0 && ', '}
                          <a href={url} className={LINK}>
                            {results.source}
                            {sources.length > 1 && ` ${i + 1}`}
                            <span className="sr-only"> ({name})</span>
                          </a>
                        </span>
                      ))}
                      {', '}
                      {results.checked.replace('{date}', date(checked))}
                    </span>
                  </td>
                  <td className="p-3 font-semibold">
                    {result ? page.outcome[result.outcome] : results.unknown}
                  </td>
                  <td className="p-3">{result ? page.kind[result.kind] : results.unknown}</td>
                  <td className="p-3">{result ? date(result.created) : results.unknown}</td>
                  <td className="p-3">{result ? date(result.scanned) : results.unknown}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <a href={STUDY_CSV_PATH} download className={LINK}>
            {results.csv}
          </a>
        </p>
      </Section>
      <Section id="tools" title={page.chosen.title}>
        {page.chosen.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Section>
      {(['method', 'limits'] as const).map((id) => (
        <Section key={id} id={id} title={page[id].title}>
          <ul className="flex list-disc flex-col gap-2 ps-5">
            {page[id].items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Section>
      ))}
      <Section id="corrections" title={page.corrections.title}>
        <p>
          {beforeEmail}
          <a href={`mailto:${BRAND.email}`} className={LINK} dir="ltr">
            {BRAND.email}
          </a>
          {afterEmail}
        </p>
        {STUDY_CORRECTIONS.length ? (
          <ul className="flex list-disc flex-col gap-2 ps-5">
            {STUDY_CORRECTIONS.map(({ date: day, text }) => (
              <li key={day + text.en}>
                {date(day)}: {text[locale]}
              </li>
            ))}
          </ul>
        ) : (
          <p>{page.corrections.none}</p>
        )}
        <div className="flex flex-col">
          <PageLink locale={locale} href="/guides/do-qr-codes-expire" />
          <PageLink locale={locale} href={COMPARE_PATH} />
        </div>
      </Section>
    </article>
  );
}
