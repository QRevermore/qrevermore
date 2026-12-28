import { getTranslations } from 'next-intl/server';

import { CloudNotice } from '@/components/CloudNotice.tsx';
import { Generator } from '@/components/generator/Generator.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { typePages } from '@/content/types/index.ts';
import { typeMore } from '@/content/types/more/index.ts';
import type { TypePage } from '@/content/types/types.ts';
import type { Locale } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';
import type { GeneratorStart } from '@/lib/generator/start.ts';
import { breadcrumbs, faqPage, howTo, webApplication } from '@/lib/seo/jsonld.ts';

import { Faq } from './Faq.tsx';
import { GuideLinks } from './GuideLinks.tsx';
import { More } from './More.tsx';
import { PageLink, type PagePath } from './PageLink.tsx';
import { Section } from './Prose.tsx';
import { type LandingSlug, TypeLinks } from './TypeLinks.tsx';

/**
 * The generator set up for a content type or a use, then answer-first copy that search engines and
 * AI assistants can quote, readable without JavaScript.
 */
export async function LandingPage({
  locale,
  slug,
  page,
  start,
  guide,
}: {
  locale: Locale;
  slug: LandingSlug;
  page: TypePage;
  start: GeneratorStart;
  /** The guide that goes into the details, linked after the tips. */
  guide?: PagePath;
}) {
  const t = await getTranslations();
  const { ui } = typePages(locale);
  const path = `/${slug}`;
  const more = typeMore(locale, slug);
  const faq = [...page.faq, ...(more?.faq ?? [])];

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale, path, `${BRAND.name}: ${page.h1}`, page.description),
          howTo(page.how.title, page.how.steps, locale, path),
          faqPage(faq, locale),
          breadcrumbs(locale, [
            { name: ui.home, path: '/' },
            { name: page.name, path },
          ]),
        ]}
      />
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{page.h1}</h1>
        <p className="max-w-3xl text-pretty text-zinc-600 dark:text-zinc-400">{page.intro}</p>
        <p className="text-sm font-medium text-accent dark:text-accent-on-dark">
          {t('home.hero.free')}
        </p>
      </div>
      <Generator start={start} />
      <div className="mt-6 flex w-full max-w-3xl flex-col gap-10">
        <CloudNotice />
        <Section id="how" title={page.how.title}>
          <ol className="flex list-decimal flex-col gap-2 ps-5">
            {page.how.steps.map((step, i) => (
              <li key={step} id={`step-${i + 1}`}>
                {step}
              </li>
            ))}
          </ol>
        </Section>
        {more && <More locale={locale} more={more} />}
        <Section id="tips" title={page.tips.title}>
          <ul className="flex list-disc flex-col gap-2 ps-5">
            {page.tips.items.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          {guide && <PageLink locale={locale} href={guide} />}
        </Section>
        <Faq title={ui.faqTitle} items={faq} />
        <GuideLinks locale={locale} />
        <TypeLinks locale={locale} current={slug} title={ui.otherTypes} />
      </div>
    </div>
  );
}
