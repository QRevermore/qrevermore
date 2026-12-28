import { getTranslations } from 'next-intl/server';

import { LOCALE_CODES } from '@/i18n/config.ts';
import { CTAS } from '@/lib/generator/ctas.ts';
import type { FrameTexts } from '@/lib/generator/frameTexts.ts';

export const dynamic = 'force-static';

/** The ready-made texts of the frames in every language, for frames in two languages. */
export async function GET() {
  const texts: FrameTexts = {};
  for (const locale of LOCALE_CODES) {
    const t = await getTranslations({ locale, namespace: 'generator.customize.frame' });
    texts[locale] = Object.fromEntries([
      ...CTAS.map((id) => [id, t(`cta.${id}`)]),
      ['trustNote', t('trustNote')],
    ]);
  }
  return Response.json(texts);
}
