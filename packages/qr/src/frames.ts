import { contrastRatio } from './color.ts';
import {
  circle,
  type FrameDrawer,
  type FrameParts,
  n,
  roundedRect,
  type SceneItem,
  type UseFrameShape,
} from './svg.ts';

/**
 * Frames made for one use: Trust (the link's real domain), Polaroid, Stars and Bubble. Apart from
 * the engine so that apps load them on demand: `registerFrames(USE_FRAMES)` turns them on.
 * Every border is a whole number of modules, so the code stays on whole pixels in images.
 */

/** Blank modules around the code, whatever the design asks: the minimum of the standard. */
const CLEAR = 4;

const DARK = '#111827';
const WHITE = '#ffffff';
const STAR = '#facc15';

const contrast = (a: string, b: string) => contrastRatio(a, b) ?? 1;

/** `wanted` when it reads well on `on`, else black or white, whichever reads best. */
function readable(wanted: string, on: string): string {
  if (contrast(wanted, on) >= 4.5) return wanted;
  return contrast(DARK, on) >= contrast(WHITE, on) ? DARK : WHITE;
}

const path = (d: string, fill: string): SceneItem => ({ kind: 'path', d, fill });

/** The code on its card, with its quiet zone brought up to 4 modules when it is narrower. */
function codeBox({ total, quiet, codeHeight, code }: FrameParts) {
  const pad = Math.max(0, CLEAR - quiet);
  return {
    width: total + 2 * pad,
    height: codeHeight + 2 * pad,
    /** The code with the card's top-left corner at (x, y). */
    at: (x: number, y: number): SceneItem => ({
      kind: 'group',
      dx: x + pad,
      dy: y + pad,
      items: code,
    }),
    /** Where its first module is, for the card at (x, y). */
    first: (x: number, y: number, size: number) => ({
      x: x + pad + quiet,
      y: y + pad + quiet,
      size,
    }),
  };
}

/** About 0.6 em per character in a bold sans. */
const EM = 0.6;

/** The text on two lines, split at the space that leaves them closest in length. */
function halves(text: string): string[] {
  const cuts = [...text.matchAll(/ /g)].map((match) => match.index);
  if (!cuts.length) return [text];
  const far = (cut: number) => Math.abs(cut - text.length / 2);
  const cut = cuts.reduce((best, at) => (far(at) < far(best) ? at : best));
  return [text.slice(0, cut), text.slice(cut + 1)];
}

const sizeFor = (lines: string[], width: number, height: number, max: number) =>
  Math.min(
    max,
    height / (lines.length * 1.2),
    width / (Math.max(1, ...lines.map((line) => [...line].length)) * EM),
  );

/** Lines of text centered on (x, y), as large as the box allows. */
function lines(
  texts: string[],
  box: { x: number; y: number; width: number; height: number; max: number },
  fill: string,
): SceneItem[] {
  const size = sizeFor(texts, box.width, box.height, box.max);
  return texts.map((text, i) => ({
    kind: 'text',
    x: box.x,
    y: box.y + (i - (texts.length - 1) / 2) * size * 1.2,
    size,
    text,
    fill,
  }));
}

/** A call to action on one line, or on two when that makes it larger. */
function callToAction(
  text: string,
  box: { x: number; y: number; width: number; height: number; max: number },
  fill: string,
): SceneItem[] {
  if (!text) return [];
  const size = (texts: string[]) => sizeFor(texts, box.width, box.height, box.max);
  const two = halves(text);
  return lines(size(two) > size([text]) ? two : [text], box, fill);
}

/** Longest line of a domain, and how many of them there are at most. */
const DOMAIN_LINE = 28;
const DOMAIN_LINES = 3;

/**
 * A domain on up to three lines, cut after its dots. What is too long loses its start, never its
 * end: the end is the part that says whose site it is.
 */
export function domainLines(domain: string): string[] {
  const parts = domain.split(/(?<=\.)/).flatMap((label) => {
    const pieces: string[] = [];
    for (let end = label.length; end > 0; end -= DOMAIN_LINE)
      pieces.unshift(label.slice(Math.max(0, end - DOMAIN_LINE), end));
    return pieces;
  });
  const out = [''];
  while (parts.length) {
    const part = parts.pop() as string;
    if (part.length + (out[0] as string).length <= DOMAIN_LINE) out[0] = part + out[0];
    else if (out.length < DOMAIN_LINES) out.unshift(part);
    else {
      out[0] = `…${out[0]}`;
      break;
    }
  }
  return out;
}

/** An outlined card with the link's real domain under the code, and a check on its lower edge. */
const trust: FrameDrawer = (parts) => {
  const { size, card, color, text, domain, total } = parts;
  // Without a domain to show, the frame has nothing to say.
  if (!domain) return null;
  const box = codeBox(parts);
  const border = 1;
  const width = box.width + 2 * border;
  const x = width / 2;
  const names = domainLines(domain);
  const nameHeight = total * 0.09 * names.length;
  const noteHeight = text ? total * 0.17 : 0;
  // The text starts in the lower part of the quiet zone, three modules away from the code.
  const top = border + box.height - 1;
  const seal = Math.max(2, total * 0.065);
  const bottom = top + nameHeight + noteHeight + seal + 1;
  const ink = readable(color, card);
  const s = (value: number) => n(value * seal);
  const items = [
    path(roundedRect(0, 0, width, bottom, 3), color),
    path(roundedRect(border, border, box.width, bottom - 2 * border, 2), card),
    box.at(border, border),
    ...lines(
      names,
      {
        x,
        y: top + nameHeight / 2,
        width: width * 0.86,
        height: nameHeight * 1.1,
        max: total * 0.085,
      },
      ink,
    ),
    ...callToAction(
      text,
      {
        x,
        y: top + nameHeight + noteHeight / 2,
        width: width * 0.8,
        height: noteHeight * 0.85,
        max: total * 0.06,
      },
      readable('#3f3f46', card),
    ),
    path(circle(x, bottom - border / 2, seal + 0.5), card),
    path(circle(x, bottom - border / 2, seal), color),
    path(
      `M${n(x - 0.5 * seal)} ${n(bottom - border / 2)}l${s(0.36)} ${s(0.38)}l${s(0.66)} ${s(-0.68)}` +
        `l${s(-0.17)} ${s(-0.17)}l${s(-0.49)} ${s(0.51)}l${s(-0.19)} ${s(-0.21)}z`,
      readable(card, color),
    ),
  ];
  return {
    width,
    height: bottom - border / 2 + seal + 0.5,
    items,
    code: box.first(border, border, size),
  };
};

/** A white photo card: the code where the picture goes, the text on the large lower edge. */
const polaroid: FrameDrawer = (parts) => {
  const { size, card, color, text, total } = parts;
  const box = codeBox(parts);
  const side = 3;
  const line = 0.5;
  const width = box.width + 2 * side;
  const edge = Math.max(7, total * (text ? 0.28 : 0.2));
  const height = side + box.height + edge;
  return {
    width,
    height,
    items: [
      path(roundedRect(0, 0, width, height, 1.2), color),
      path(roundedRect(line, line, width - 2 * line, height - 2 * line, 0.8), WHITE),
      path(
        roundedRect(side - line, side - line, box.width + 2 * line, box.height + 2 * line, 0),
        color,
      ),
      path(roundedRect(side, side, box.width, box.height, 0), card),
      box.at(side, side),
      ...callToAction(
        text,
        {
          x: width / 2,
          y: side + box.height + edge / 2,
          width: width * 0.86,
          height: edge * 0.75,
          max: total * 0.105,
        },
        readable(color, WHITE),
      ),
    ],
    code: box.first(side, side, size),
  };
};

/** A five-pointed star of radius `r` around (cx, cy). */
function star(cx: number, cy: number, r: number): string {
  const points = Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 ? r * 0.45 : r;
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    return `${n(cx + radius * Math.cos(angle))} ${n(cy + radius * Math.sin(angle))}`;
  });
  return `M${points.join('L')}z`;
}

/** Five stars above the code, for reviews. */
const stars: FrameDrawer = (parts) => {
  const { size, card, color, text, total } = parts;
  const box = codeBox(parts);
  const border = 2;
  const width = box.width + 2 * border;
  const row = Math.ceil(Math.max(6, total * 0.19));
  const r = row * 0.33;
  const band = text ? Math.max(5, total * 0.2) : 0;
  const y = row + box.height;
  return {
    width,
    height: y + (band || border),
    items: [
      path(roundedRect(0, 0, width, y + (band || border), 3), color),
      path(
        [-2, -1, 0, 1, 2].map((i) => star(width / 2 + i * r * 2.3, row / 2 + 0.2, r)).join(''),
        // Gold when it shows on the frame's color.
        contrast(STAR, color) >= 3 ? STAR : readable(card, color),
      ),
      path(roundedRect(border, row, box.width, box.height, 1.5), card),
      box.at(border, row),
      ...callToAction(
        text,
        {
          x: width / 2,
          y: y + band / 2,
          width: width * 0.88,
          height: band * 0.8,
          max: total * 0.092,
        },
        readable(card, color),
      ),
    ],
    code: box.first(border, row, size),
  };
};

/** A speech bubble, for messages. */
const bubble: FrameDrawer = (parts) => {
  const { size, card, color, text, total } = parts;
  const box = codeBox(parts);
  const border = 2;
  const width = box.width + 2 * border;
  const band = text ? Math.max(5, total * 0.2) : 0;
  const body = border + box.height + (band || border);
  const tail = Math.max(4, total * 0.14);
  return {
    width,
    height: body + tail,
    items: [
      path(
        roundedRect(0, 0, width, body, 5) +
          `M${n(width * 0.2)} ${n(body - 1)}h${n(tail * 1.3)}l${n(-tail * 1.3)} ${n(tail + 1)}z`,
        color,
      ),
      path(roundedRect(border, border, box.width, box.height, 3), card),
      box.at(border, border),
      ...callToAction(
        text,
        {
          x: width / 2,
          y: border + box.height + band / 2,
          width: width * 0.84,
          height: band * 0.8,
          max: total * 0.092,
        },
        readable(card, color),
      ),
    ],
    code: box.first(border, border, size),
  };
};

export const USE_FRAMES: Record<UseFrameShape, FrameDrawer> = { trust, polaroid, stars, bubble };
