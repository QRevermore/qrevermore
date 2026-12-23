import { CONTENT_TYPES, type Template, TEMPLATES } from '@qrevermore/qr';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { LandingPage } from '@/components/seo/LandingPage.tsx';
import type { LandingSlug } from '@/components/seo/TypeLinks.tsx';
import { isTool, TOOL_GUIDES, TOOL_SLUGS, toolPage, type ToolSlug } from '@/content/tools/index.ts';
import { typePage } from '@/content/types/index.ts';
import { LOCALE_CODES, type Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { palettePatch } from '@/lib/generator/palettes.ts';
import type { GeneratorStart } from '@/lib/generator/start.ts';
import { templatePatch } from '@/lib/generator/templates.ts';

// Every type and tool page in every language, built at export time; anything else is a 404.
export const dynamicParams = false;

const SLUGS: readonly LandingSlug[] = [...CONTENT_TYPES, ...TOOL_SLUGS];

export function generateStaticParams() {
  return LOCALE_CODES.flatMap((locale) => SLUGS.map((type) => ({ locale, type })));
}

const isLanding = (value: string): value is LandingSlug =>
  (SLUGS as readonly string[]).includes(value);

const contentOf = (locale: Locale, slug: LandingSlug) =>
  isTool(slug) ? toolPage(locale, slug) : typePage(locale, slug);

const RESTAURANT = TEMPLATES.find(({ id }) => id === 'restaurant') as Template;

/** How a tool page opens the generator. */
async function startOf(slug: ToolSlug): Promise<GeneratorStart> {
  const t = await getTranslations();
  switch (slug) {
    case 'qr-code-with-logo':
      return { tab: 'logo' };
    case 'restaurant-menu-qr-code':
      return {
        design: templatePatch(RESTAURANT, t('generator.customize.frame.cta.menu')),
        kit: 'table-tent',
      };
    case 'colored-qr-code':
      return { tab: 'colors', design: palettePatch('green') };
  }
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/[type]'>): Promise<Metadata> {
  const { locale, type } = await params;
  if (!isLanding(type)) return {};
  const page = contentOf(locale as Locale, type);
  const og = `/og/${type}.png`;
  return {
    title: page.title,
    description: page.description,
    alternates: alternatesFor(locale as Locale, `/${type}`),
    openGraph: {
      title: page.title,
      description: page.description,
      images: [{ url: og, width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: { card: 'summary_large_image', images: [og] },
  };
}

/**
 * One page per content type (`/wifi`, `/fr/wifi`…) with the generator preset to that type, and one
 * per use (`/qr-code-with-logo`…) with the matching options open.
 */
export default async function TypePageRoute({ params }: PageProps<'/[locale]/[type]'>) {
  const { locale: raw, type } = await params;
  if (!isLanding(type)) notFound();
  const locale = raw as Locale;
  setRequestLocale(locale);
  const page = contentOf(locale, type);
  return isTool(type) ? (
    <LandingPage
      locale={locale}
      slug={type}
      page={page}
      start={await startOf(type)}
      guide={`/guides/${TOOL_GUIDES[type]}`}
    />
  ) : (
    <LandingPage locale={locale} slug={type} page={page} start={{ type }} />
  );
}
