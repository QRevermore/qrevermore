import { contrastRatio } from './color.ts';
import {
  circle,
  circleReversed,
  drawPair,
  EM,
  type FrameDrawer,
  type FrameParts,
  halves,
  LINE,
  n,
  pairLines,
  roundedRect,
  type SceneItem,
  type TextBox,
  type UseFrameShape,
} from './svg.ts';

/**
 * Frames made for one use: Trust (the link's real domain), Polaroid, Stars, Bubble, Cup, Ticket,
 * Tag and Viewfinder, then Heart, Lantern, Crescent and Gift for special days. Apart from the engine so that apps load them on demand: `registerFrames(USE_FRAMES)` turns them on.
 * Every border is a whole number of modules, so the code stays on whole pixels in images.
 */

/** Blank modules around the code, whatever the design asks: the minimum of the standard. */
const CLEAR = 4;

const DARK = '#111827';
const WHITE = '#ffffff';
const GOLD = '#facc15';

const contrast = (a: string, b: string) => contrastRatio(a, b) ?? 1;

/** `wanted` when it reads well on `on`, else black or white, whichever reads best. */
function readable(wanted: string, on: string): string {
  if (contrast(wanted, on) >= 4.5) return wanted;
  return contrast(DARK, on) >= contrast(WHITE, on) ? DARK : WHITE;
}

/** Gold when it shows on the frame's color, else what reads best on it. */
const gold = ({ card, color }: Pick<FrameParts, 'card' | 'color'>) =>
  contrast(GOLD, color) >= 3 ? GOLD : readable(card, color);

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

const sizeFor = (lines: string[], width: number, height: number, max: number) =>
  Math.min(
    max,
    height / (lines.length * LINE),
    width / (Math.max(1, ...lines.map((line) => [...line].length)) * EM),
  );

/** Lines of text centered on (x, y), as large as the box allows. */
function lines(texts: string[], box: TextBox, fill: string): SceneItem[] {
  const size = sizeFor(texts, box.width, box.height, box.max);
  return texts.map((text, i) => ({
    kind: 'text',
    x: box.x,
    y: box.y + (i - (texts.length - 1) / 2) * size * LINE,
    size,
    text,
    fill,
  }));
}

type Texts = Pick<FrameParts, 'text' | 'second'>;

/**
 * Height for the call to action: `single` in one language. In two, what they need to be as large as
 * `width` allows, taking `share` of it.
 */
const heightFor = (
  { text, second }: Texts,
  single: number,
  width: number,
  max: number,
  share = 0.8,
) => (second ? Math.max(single, pairLines(text, second, width, max).height / share) : single);

/** A call to action on one line, or on two when that makes it larger, then the second language. */
function callToAction({ text, second }: Texts, box: TextBox, fill: string): SceneItem[] {
  if (!text) return [];
  if (second) return drawPair(text, second, box, fill);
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
  const noteHeight = text ? heightFor(parts, total * 0.17, width * 0.8, total * 0.06, 0.85) : 0;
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
      parts,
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
  const edge = heightFor(
    parts,
    Math.max(7, total * (text ? 0.28 : 0.2)),
    width * 0.86,
    total * 0.105,
    0.75,
  );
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
        parts,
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
  const band = text ? heightFor(parts, Math.max(5, total * 0.2), width * 0.88, total * 0.092) : 0;
  const y = row + box.height;
  return {
    width,
    height: y + (band || border),
    items: [
      path(roundedRect(0, 0, width, y + (band || border), 3), color),
      path(
        [-2, -1, 0, 1, 2].map((i) => star(width / 2 + i * r * 2.3, row / 2 + 0.2, r)).join(''),
        gold(parts),
      ),
      path(roundedRect(border, row, box.width, box.height, 1.5), card),
      box.at(border, row),
      ...callToAction(
        parts,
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
  const band = text ? heightFor(parts, Math.max(5, total * 0.2), width * 0.84, total * 0.092) : 0;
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
        parts,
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

/** A takeaway cup under its lid, for cafés and menus. */
const cup: FrameDrawer = (parts) => {
  const { size, card, color, text, total } = parts;
  const box = codeBox(parts);
  const border = 2;
  /** How much narrower each side gets from the top of the cup to its bottom. */
  const taper = Math.max(2, Math.round(total * 0.07));
  /** How far the lid sticks out. */
  const rim = 1;
  const x = rim + taper + border;
  const width = box.width + 2 * x;
  const lid = Math.max(3, Math.round(total * 0.09));
  // The lid, its rim and a thin gap: the cup starts on a whole module.
  const top = lid + 3;
  const y = top + border;
  const band = text
    ? heightFor(parts, Math.max(5, total * 0.2), box.width * 0.92, total * 0.092, 0.85)
    : 0;
  const bottom = y + box.height + band + border;
  const height = bottom - top;
  const r = 2;
  // Where the sides are when the lower corners start to round.
  const side = (taper * (height - r)) / height;
  return {
    width,
    height: bottom,
    items: [
      path(
        `M${n(taper + 2)} 0h${n(width - 2 * taper - 4)}a1.5 1.5 0 0 1 1.5 1.2l0.8 ${n(lid - 1.2)}` +
          `h${n(-(width - 2 * taper + 0.6))}l0.8 ${n(1.2 - lid)}a1.5 1.5 0 0 1 1.5 -1.2z` +
          roundedRect(0, lid - 0.1, width, 2.4, 1),
        color,
      ),
      path(
        `M${n(rim)} ${n(top)}H${n(width - rim)}L${n(width - rim - side)} ${n(bottom - r)}` +
          `a${r} ${r} 0 0 1 ${n(-r)} ${r}H${n(rim + side + r)}a${r} ${r} 0 0 1 ${n(-r)} ${n(-r)}z`,
        color,
      ),
      path(roundedRect(x, y, box.width, box.height, 1.5), card),
      box.at(x, y),
      ...callToAction(
        parts,
        {
          x: width / 2,
          y: y + box.height + (band + border) / 2,
          width: box.width * 0.92,
          height: band * 0.85,
          max: total * 0.092,
        },
        readable(card, color),
      ),
    ],
    code: box.first(x, y, size),
  };
};

/** An admission ticket: a notch on each side and a tear line above its stub, for events. */
const ticket: FrameDrawer = (parts) => {
  const { size, card, color, text, total } = parts;
  const box = codeBox(parts);
  const border = 2;
  const width = box.width + 2 * border;
  const notch = Math.max(1.5, total * 0.055);
  const tear = border + box.height + notch + 0.5;
  const stub =
    notch +
    heightFor(
      parts,
      Math.max(4, total * (text ? 0.2 : 0.08)),
      (width - 2 * notch) * 0.94,
      total * 0.092,
    );
  const height = tear + stub;
  const r = 2;
  const corner = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  const bite = (dy: number) => `a${n(notch)} ${n(notch)} 0 0 0 0 ${n(dy)}`;
  // Dashes between the notches, with the same space at both ends.
  const [dash, space] = [1.4, 1];
  const line = width - 2 * notch - 2 * space;
  const count = Math.floor((line + space) / (dash + space));
  const start = (width - count * dash - (count - 1) * space) / 2;
  const dashes = Array.from({ length: count }, (_, i) =>
    roundedRect(start + i * (dash + space), tear - 0.2, dash, 0.4, 0),
  );
  return {
    width,
    height,
    items: [
      path(
        `M${r} 0H${n(width - r)}${corner(r, r)}V${n(tear - notch)}${bite(2 * notch)}V${n(height - r)}` +
          `${corner(-r, r)}H${r}${corner(-r, -r)}V${n(tear + notch)}${bite(-2 * notch)}V${r}${corner(r, -r)}z`,
        color,
      ),
      path(dashes.join(''), readable(card, color)),
      path(roundedRect(border, border, box.width, box.height, 1), card),
      box.at(border, border),
      ...callToAction(
        parts,
        {
          x: width / 2,
          y: tear + stub / 2,
          width: (width - 2 * notch) * 0.94,
          height: (stub - 0.8) * 0.8,
          max: total * 0.092,
        },
        readable(card, color),
      ),
    ],
    code: box.first(border, border, size),
  };
};

/** A price tag with cut corners and the hole for its string, for shops and offers. */
const tag: FrameDrawer = (parts) => {
  const { size, card, color, text, total } = parts;
  const box = codeBox(parts);
  const border = 2;
  const width = box.width + 2 * border;
  const top = Math.max(7, Math.round(total * 0.22));
  const cut = top + 1;
  const hole = Math.max(1.2, total * 0.04);
  const at = top * 0.48;
  const band = text ? heightFor(parts, Math.max(5, total * 0.2), width * 0.88, total * 0.092) : 0;
  const height = top + box.height + (band || border);
  const r = 2.5;
  return {
    width,
    height,
    items: [
      // The hole is cut through: what is behind the tag shows.
      path(
        `M${n(cut)} 0H${n(width - cut)}L${n(width)} ${n(cut)}V${n(height - r)}a${r} ${r} 0 0 1 ${-r} ${r}` +
          `H${r}a${r} ${r} 0 0 1 ${-r} ${-r}V${n(cut)}z` +
          circleReversed(width / 2, at, hole),
        color,
      ),
      path(
        circle(width / 2, at, hole * 1.6) + circleReversed(width / 2, at, hole),
        readable(card, color),
      ),
      path(roundedRect(border, top, box.width, box.height, 1.5), card),
      box.at(border, top),
      ...callToAction(
        parts,
        {
          x: width / 2,
          y: top + box.height + band / 2,
          width: width * 0.88,
          height: band * 0.8,
          max: total * 0.092,
        },
        readable(card, color),
      ),
    ],
    code: box.first(border, top, size),
  };
};

/** The four corners of a camera's viewfinder and a rounded label, for posters and shop windows. */
const viewfinder: FrameDrawer = (parts) => {
  const { size, card, color, text, total } = parts;
  const box = codeBox(parts);
  const edge = 2;
  const width = box.width + 2 * edge;
  const square = box.height + 2 * edge;
  const round = text ? Math.max(5, total * 0.19) : 0;
  const label = heightFor(parts, round, width - round, total * 0.092, 0.84);
  const height = square + (label ? label + 1 : 0);
  const [arm, thick, r] = [total * 0.22, 1.5, 3];
  /** The corner at (x, y), its arms going towards (sx, sy). */
  const corner = (x: number, y: number, sx: 1 | -1, sy: 1 | -1) => {
    const arc = (radius: number, sweep: boolean, dx: number, dy: number) =>
      `a${radius} ${radius} 0 0 ${sweep === (sx === sy) ? 1 : 0} ${n(dx)} ${n(dy)}`;
    const inner = r - thick;
    return (
      `M${n(x)} ${n(y + sy * arm)}V${n(y + sy * r)}${arc(r, true, sx * r, -sy * r)}H${n(x + sx * arm)}` +
      `v${n(sy * thick)}H${n(x + sx * r)}${arc(inner, false, -sx * inner, sy * inner)}V${n(y + sy * arm)}z`
    );
  };
  return {
    width,
    height,
    items: [
      // The light card goes under the corners, so they show on a dark page too.
      path(roundedRect(0, 0, width, square, r), card),
      path(
        corner(0, 0, 1, 1) +
          corner(width, 0, -1, 1) +
          corner(0, square, 1, -1) +
          corner(width, square, -1, -1),
        color,
      ),
      box.at(edge, edge),
      ...(label ? [path(roundedRect(0, height - label, width, label, round / 2), color)] : []),
      ...callToAction(
        parts,
        {
          x: width / 2,
          y: height - label / 2,
          width: width - round,
          height: label * 0.84,
          max: total * 0.092,
        },
        readable(card, color),
      ),
    ],
    code: box.first(edge, edge, size),
  };
};

/** A heart as wide as 2.1 × `r` around (cx, cy). */
const heart = (cx: number, cy: number, r: number): string => {
  const lobe = `a${n(0.526 * r)} ${n(0.526 * r)} 0 0 1 `;
  return (
    `M${n(cx)} ${n(cy + 0.85 * r)}L${n(cx - 0.95 * r)} ${n(cy - 0.1 * r)}` +
    `${lobe}${n(0.95 * r)} ${n(-0.45 * r)}${lobe}${n(0.95 * r)} ${n(0.45 * r)}z`
  );
};

/** A crescent of radius `r` around (cx, cy), open to the right. */
const crescent = (cx: number, cy: number, r: number): string =>
  `M${n(cx + 0.5 * r)} ${n(cy - 0.866 * r)}a${n(r)} ${n(r)} 0 1 0 0 ${n(1.732 * r)}` +
  `a${n(0.9 * r)} ${n(0.9 * r)} 0 1 1 0 ${n(-1.732 * r)}z`;

/** The code and the call to action in the lower part of a filled frame, from `top` on. */
function panel(parts: FrameParts, top: number, inset = 0) {
  const { size, card, color, total } = parts;
  const box = codeBox(parts);
  const border = 2;
  const x = inset + border;
  const width = box.width + 2 * x;
  const words = { width: box.width * 0.96, max: total * 0.092 };
  const band = parts.text
    ? heightFor(parts, Math.max(5, total * 0.2), words.width, words.max)
    : border;
  const y = top + box.height;
  return {
    width,
    bottom: y + band,
    items: [
      path(roundedRect(x, top, box.width, box.height, 1.5), card),
      box.at(x, top),
      ...callToAction(
        parts,
        { x: width / 2, y: y + band / 2, height: band * 0.8, ...words },
        readable(card, color),
      ),
    ],
    code: box.first(x, top, size),
  };
}

/** Three hearts above the code. */
const hearts: FrameDrawer = (parts) => {
  const row = Math.ceil(Math.max(6, parts.total * 0.2));
  const { width, bottom, items, code } = panel(parts, row);
  const [middle, r] = [width / 2, row * 0.36];
  return {
    width,
    height: bottom,
    items: [
      path(roundedRect(0, 0, width, bottom, 5), parts.color),
      path(
        heart(middle, row / 2, r) +
          heart(middle - 2.3 * r, row / 2 + 0.1 * r, 0.6 * r) +
          heart(middle + 2.3 * r, row / 2 + 0.1 * r, 0.6 * r),
        readable(parts.card, parts.color),
      ),
      ...items,
    ],
    code,
  };
};

/** A hanging lantern with a crescent on its dome, for Ramadan evenings. */
const lantern: FrameDrawer = (parts) => {
  const { total, color } = parts;
  const hook = Math.max(1.5, total * 0.045);
  const dome = Math.round(total * 0.26);
  // Dome, a thin gap, then the body on a whole module.
  const top = Math.ceil(2 * hook) + dome;
  const { width, bottom, items, code } = panel(parts, top + 2);
  const foot = Math.max(2, total * 0.07);
  const gap = 0.7;
  const middle = width / 2;
  const base = top - gap;
  return {
    width,
    height: bottom + gap + foot,
    items: [
      path(
        circle(middle, hook, hook) +
          circleReversed(middle, hook, hook * 0.5) +
          `M${n(width * 0.04)} ${n(base)}a${n(width * 0.46)} ${n(dome - gap)} 0 0 1 ${n(width * 0.92)} 0z`,
        color,
      ),
      path(crescent(middle, base - dome * 0.42, dome * 0.27), gold(parts)),
      path(roundedRect(0, top, width, bottom - top, 1.5), color),
      path(
        `M${n(width * 0.12)} ${n(bottom + gap)}H${n(width * 0.88)}L${n(width * 0.78)} ${n(bottom + gap + foot)}` +
          `H${n(width * 0.22)}z`,
        color,
      ),
      ...items,
    ],
    code,
  };
};

/** A crescent and stars hanging above the code, for Eid. */
const crescentFrame: FrameDrawer = (parts) => {
  const row = Math.ceil(Math.max(8, parts.total * 0.27));
  const { width, bottom, items, code } = panel(parts, row);
  const middle = width / 2;
  const hanging = [-0.36, -0.2, 0.2, 0.36].map((at, i) => {
    const [x, y, r] = [
      middle + at * width,
      row * (i % 3 ? 0.62 : 0.4),
      row * (i % 3 ? 0.13 : 0.16),
    ];
    return roundedRect(x - 0.12, 0, 0.24, y - r * 0.9, 0) + star(x, y, r);
  });
  return {
    width,
    height: bottom,
    items: [
      path(roundedRect(0, 0, width, bottom, 3), parts.color),
      path(crescent(middle, row * 0.5, row * 0.33) + hanging.join(''), gold(parts)),
      ...items,
    ],
    code,
  };
};

/** A present with its lid and its bow, for the end of the year and birthdays. */
const gift: FrameDrawer = (parts) => {
  const { total, card, color } = parts;
  const rim = 1;
  const bow = Math.round(Math.max(5, total * 0.19));
  const lid = Math.max(3, Math.round(total * 0.1));
  const top = bow + lid + 1;
  const { width, bottom, items, code } = panel(parts, top + 2, rim);
  const middle = width / 2;
  /** A loop of the bow, from its knot towards the upper left or right. */
  const loop = (side: 1 | -1, scale: number, reverse: boolean) => {
    const [dx, dy] = [side * bow * 1.5 * scale, -bow * 0.8 * scale];
    const start = (1 - scale) * 0.55;
    const r = bow * 1.05 * scale;
    const arc = `a${n(r)} ${n(r)} 0 0 ${reverse ? 0 : 1} `;
    return (
      `M${n(middle + side * bow * 1.5 * start)} ${n(bow * (0.95 - 0.8 * start))}` +
      `${arc}${n(dx)} ${n(dy)}${arc}${n(-dx)} ${n(-dy)}z`
    );
  };
  return {
    width,
    height: bottom,
    items: [
      path(
        ([1, -1] as const).map((side) => loop(side, 1, false) + loop(side, 0.5, true)).join(''),
        color,
      ),
      path(roundedRect(0, bow, width, lid, 1), color),
      path(roundedRect(middle - 1.6, bow, 3.2, lid, 0), readable(card, color)),
      path(circle(middle, bow * 0.95, Math.max(1.2, bow * 0.24)), color),
      path(roundedRect(rim, top, width - 2 * rim, bottom - top, 1.5), color),
      ...items,
    ],
    code,
  };
};

export const USE_FRAMES: Record<UseFrameShape, FrameDrawer> = {
  trust,
  polaroid,
  stars,
  bubble,
  cup,
  ticket,
  tag,
  viewfinder,
  hearts,
  lantern,
  crescent: crescentFrame,
  gift,
};
