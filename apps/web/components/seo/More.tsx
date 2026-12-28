import { MORE_LINKS, type MoreType, type TypeMore } from '@/content/types/more/index.ts';
import type { MoreItem } from '@/content/types/more/types.ts';
import type { Locale } from '@/i18n/config.ts';
import { NEED_PREFIX } from '@/lib/generator/needs.ts';

import { PageLink } from './PageLink.tsx';
import { Section } from './Prose.tsx';

/** A type page's examples, with a code made by our own generator, then its own question. */
export function More({ locale, more }: { locale: Locale; more: TypeMore & { type: MoreType } }) {
  const { need, guide } = MORE_LINKS[more.type];
  const { picture, uses, detail } = more;
  return (
    <>
      <Section id="uses" title={uses.title}>
        <div className="grid gap-6 sm:grid-cols-[1fr_12rem] sm:items-start">
          <Items items={uses.items} />
          <figure className="flex flex-col items-center gap-2 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG, nothing to optimize */}
            <img
              src={`/designs/${locale}-${need}.svg`}
              alt={picture.alt}
              width={160}
              height={210}
              loading="lazy"
              decoding="async"
              className="aspect-[16/21] w-40 object-contain"
            />
            <figcaption className="text-sm text-zinc-600 dark:text-zinc-400">
              {picture.caption}
            </figcaption>
            <a
              href={`${NEED_PREFIX}${need}`}
              className="inline-flex min-h-11 items-center text-sm font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-accent-on-dark"
            >
              {more.start}
            </a>
          </figure>
        </div>
      </Section>
      <Section id="detail" title={detail.title}>
        <Items items={detail.items} ordered={detail.ordered} />
        {detail.href && <PageLink locale={locale} href={detail.href} />}
        <PageLink locale={locale} href={`/guides/${guide}`} />
      </Section>
    </>
  );
}

function Items({ items, ordered }: { items: MoreItem[]; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className={`flex flex-col gap-3 ps-5 ${ordered ? 'list-decimal' : 'list-disc'}`}>
      {items.map(({ name, text }) => (
        <li key={name}>
          <strong className="font-medium text-zinc-900 dark:text-zinc-100">{name}</strong>
          <span className="block">{text}</span>
        </li>
      ))}
    </List>
  );
}
