import {
  encodeMatrix,
  FRAME_SHAPES,
  type FrameShape,
  MAX_FRAME_TEXT,
  type QrContentType,
  renderSvg,
} from '@qrevermore/qr';
import { useTranslations } from 'next-intl';
import { useId } from 'react';

import type { Design, DesignPatch } from '@/lib/generator/design.ts';
import { useFrames } from '@/lib/generator/frames.ts';

import { Field, inputClass, TextField } from '../forms/Field.tsx';
import { ChoiceGroup } from './ChoiceGroup.tsx';
import { ColorField } from './ColorField.tsx';

const CTAS = [
  'scanMe',
  'menu',
  'wifi',
  'contact',
  'event',
  'call',
  'follow',
  'review',
  'pay',
  'shop',
  'listing',
  'book',
  'photos',
  'write',
  'answer',
] as const;
type Cta = (typeof CTAS)[number];

/** The call to action that fits the content best, used when the frame is turned on. */
const SUGGESTED: Partial<Record<QrContentType, Cta>> = {
  wifi: 'wifi',
  vcard: 'contact',
  event: 'event',
  phone: 'call',
  whatsapp: 'write',
  sms: 'write',
  email: 'write',
  social: 'follow',
  review: 'review',
  sepa: 'pay',
  pix: 'pay',
  upi: 'pay',
};

type Shape = 'card' | FrameShape;

/** The call to action a frame is made for. */
const MADE_FOR: Partial<Record<Shape, Cta>> = {
  polaroid: 'photos',
  stars: 'review',
  bubble: 'write',
  cup: 'menu',
  ticket: 'event',
  tag: 'shop',
};

/** The smallest code there is, so the frame stands out in its preview. */
const SAMPLE = encodeMatrix('QR');

const preview = (shape: Shape) =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    renderSvg(SAMPLE, {
      frame: {
        text: '',
        ...(shape === 'card' ? {} : { shape }),
        ...(shape === 'trust' ? { domain: 'qrevermore.com' } : {}),
      },
    }),
  )}`;

interface FrameFieldProps {
  design: Design;
  type: QrContentType;
  /** The code on screen, or null when nothing is typed. */
  code: { type: QrContentType; payload: string } | null;
  onChange: (patch: DesignPatch) => void;
}

/**
 * A frame around the code, picked from small previews, with a short call to action picked from
 * suggestions or typed. The Trust frame shows the link's domain instead, for direct links only.
 */
export function FrameField({ design, type, code, onChange }: FrameFieldProps) {
  const t = useTranslations();
  const uid = useId();
  const frame = design.frame;
  const cta = (id: Cta) => t(`generator.customize.frame.cta.${id}`);
  const frames = useFrames(true);
  const direct = type === 'url' && (!code || !frames || frames.directDomain(code.payload) !== null);
  const shape: Shape = frame?.shape ?? 'card';
  const trust = shape === 'trust';
  /** What the frame says until its text is changed. */
  const textFor = (value: Shape) =>
    value === 'trust'
      ? t('generator.customize.frame.trustNote')
      : cta(MADE_FOR[value] ?? SUGGESTED[type] ?? 'scanMe');

  function pick(value: Shape) {
    if (!frame) return;
    // A text chosen or typed stays; the Trust frame only makes its own claim.
    const own = !trust && value !== 'trust' && frame.text !== textFor(shape);
    onChange({
      frame: {
        text: own ? frame.text : textFor(value),
        color: frame.color,
        ...(value === 'card' ? {} : { shape: value }),
      },
    });
  }

  const shapes: Shape[] = ['card', ...FRAME_SHAPES.filter((id) => id !== 'trust' || direct)];
  const current = CTAS.find((id) => frame?.text === cta(id)) ?? 'custom';

  return (
    <div className="flex flex-col gap-4">
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
        <input
          type="checkbox"
          checked={frame !== null}
          onChange={(event) =>
            onChange({
              frame: event.target.checked
                ? { text: cta(SUGGESTED[type] ?? 'scanMe'), color: null }
                : null,
            })
          }
          className="size-5 accent-accent"
        />
        {t('generator.customize.frame.enable')}
      </label>
      {frame && (
        <>
          <ChoiceGroup<Shape>
            legend={t('generator.customize.frame.shape')}
            name={`${uid}-shape`}
            value={shape}
            onChange={pick}
            tiles
            columns="grid-cols-3 sm:grid-cols-5"
            options={shapes.map((value) => ({
              value,
              label: t(`generator.customize.frame.shapes.${value}`),
              visual: (
                <span className="flex h-20 items-center">
                  {(frames || value === 'card' || value === 'round') && (
                    /* eslint-disable-next-line @next/next/no-img-element -- a generated data URL */
                    <img src={preview(value)} alt="" className="max-h-20 w-14" />
                  )}
                </span>
              ),
            }))}
          />
          {trust && (
            <p role="status" className="text-sm text-zinc-600 dark:text-zinc-400">
              {direct
                ? t('generator.customize.frame.trustAbout')
                : t('generator.customize.frame.trustOnly')}
            </p>
          )}
          {!trust && (
            <>
              <Field label={t('generator.customize.frame.suggestions')}>
                {({ id }) => (
                  <select
                    id={id}
                    value={current}
                    onChange={(event) => {
                      const value = event.target.value as Cta | 'custom';
                      if (value !== 'custom') onChange({ frame: { ...frame, text: cta(value) } });
                    }}
                    className={inputClass}
                  >
                    {CTAS.map((id) => (
                      <option key={id} value={id}>
                        {cta(id)}
                      </option>
                    ))}
                    <option value="custom">{t('generator.customize.frame.custom')}</option>
                  </select>
                )}
              </Field>
              <TextField
                label={t('generator.customize.frame.text')}
                value={frame.text}
                onValue={(text) => onChange({ frame: { ...frame, text } })}
                maxLength={MAX_FRAME_TEXT}
              />
            </>
          )}
          <ColorField
            label={t('generator.customize.frame.color')}
            value={frame.color ?? design.foreground}
            onChange={(color) => onChange({ frame: { ...frame, color } })}
          />
        </>
      )}
    </div>
  );
}
