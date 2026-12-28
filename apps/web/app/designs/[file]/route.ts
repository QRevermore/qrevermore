import { encodeMatrix, registerFrames, renderSvg } from '@qrevermore/qr';
import { USE_FRAMES } from '@qrevermore/qr/frames';
import { getTranslations } from 'next-intl/server';

import { LOCALE_CODES, type Locale } from '@/i18n/config.ts';
import { DEFAULT_DESIGN, svgOptionsOf, updateDesign } from '@/lib/generator/design.ts';
import { ALL_NEED_IDS, NEEDS, needPatch } from '@/lib/generator/needs.ts';
import { absoluteUrl } from '@/lib/seo/jsonld.ts';

export const dynamic = 'force-static';
export const dynamicParams = false;

registerFrames(USE_FRAMES);

/** `/designs/fr-menu.svg`…: the codes of the home gallery and the type pages, drawn at build time. */
export function generateStaticParams() {
  return LOCALE_CODES.flatMap((locale) =>
    ALL_NEED_IDS.map((id) => ({ file: `${locale}-${id}.svg` })),
  );
}

export async function GET(_request: Request, { params }: RouteContext<'/designs/[file]'>) {
  const [locale, name] = (await params).file.replace(/\.svg$/, '').split('-') as [Locale, string];
  const id = ALL_NEED_IDS.find((need) => need === name);
  if (!id) return new Response(null, { status: 404 });
  const need = NEEDS[id];
  const t = await getTranslations({ locale });
  const cta = t(`generator.customize.frame.cta.${need.cta}`);
  // Someone may scan it: it opens our page about it.
  const svg = renderSvg(
    encodeMatrix(absoluteUrl(locale, need.page ?? '/')),
    svgOptionsOf(updateDesign(DEFAULT_DESIGN, needPatch(need, cta))),
  );
  return new Response(svg, { headers: { 'content-type': 'image/svg+xml' } });
}
