import type { Metadata } from 'next';
import { getFormatter, setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { PageLink } from '@/components/seo/PageLink.tsx';
import { Section } from '@/components/seo/Prose.tsx';
import { TypeLinks } from '@/components/seo/TypeLinks.tsx';
import { COMPARE_PATH, COMPARE_UPDATED, comparePage, PRODUCTS } from '@/content/compare/index.ts';
import { STUDY_COMPLETE, STUDY_PATH } from '@/content/study/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { absoluteUrl, breadcrumbs } from '@/lib/seo/jsonld.ts';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/free-qr-code-generators'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { title, description } = comparePage(locale);
  return {
    title,
    description,
    alternates: alternatesFor(locale, COMPARE_PATH),
    openGraph: { type: 'article', title, description },
  };
}

/** QRevermore next to other free generators: facts only, each with its source and its date. */
export default async function ComparePage({
  params,
}: PageProps<'/[locale]/free-qr-code-generators'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const page = comparePage(locale);
  const format = await getFormatter();
  const date = (day: string) =>
    format.dateTime(new Date(`${day}T00:00:00Z`), { dateStyle: 'medium', timeZone: 'UTC' });

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:py-12">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: page.h1,
            description: page.description,
            inLanguage: locale,
            url: absoluteUrl(locale, COMPARE_PATH),
            datePublished: COMPARE_UPDATED,
            dateModified: COMPARE_UPDATED,
            author: { '@type': 'Organization', name: BRAND.name },
            publisher: { '@id': `${absoluteUrl('en', '/')}#organization` },
          },
          breadcrumbs(locale, [
            { name: typePages(locale).ui.home, path: '/' },
            { name: page.h1, path: COMPARE_PATH },
          ]),
        ]}
      />
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight text-balance">{page.h1}</h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{page.intro}</p>
        <p className="rounded-(--radius-card) border border-zinc-200 p-4 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
          {page.disclosure}
        </p>
      </header>
      <Section id="qrevermore" title={page.ours.title}>
        <ul className="flex list-disc flex-col gap-2 ps-5">
          {page.ours.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <PageLink locale={locale} href="/guides/static-vs-dynamic" />
      </Section>
      <Section id="others" title={page.others}>
        {PRODUCTS.map(({ name, facts }) => (
          <section
            key={name}
            aria-label={name}
            className="rounded-(--radius-card) border border-zinc-200 p-4 dark:border-zinc-800"
          >
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{name}</h3>
            <ul className="mt-2 flex flex-col gap-3">
              {facts.map(({ id, url, checked }) => (
                <li key={id}>
                  {page.facts[id]}
                  <span className="block text-sm text-zinc-600 dark:text-zinc-400">
                    <a
                      href={url}
                      className="underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      {page.source}
                      <span dir="ltr"> ({new URL(url).hostname.replace(/^www\./, '')})</span>
                    </a>
                    {', '}
                    {page.checked.replace('{date}', date(checked))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Section>
      <Section id="choose" title={page.choose.title}>
        <ul className="flex list-disc flex-col gap-2 ps-5">
          {page.choose.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {STUDY_COMPLETE && <PageLink locale={locale} href={STUDY_PATH} />}
      </Section>
      <Link
        href="/"
        className="inline-flex min-h-12 items-center justify-center self-start rounded-(--radius-input) bg-accent px-5 font-semibold text-white hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {page.cta}
      </Link>
      <TypeLinks locale={locale} title={typePages(locale).ui.otherTypes} />
    </article>
  );
}
