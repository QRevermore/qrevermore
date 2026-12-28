import {
  isQrError,
  type Preset,
  PRESETS,
  qrFileName,
  safeColors,
  scanContrast,
  svgToPng,
} from '@qrevermore/qr';
import { stripTracking } from '@qrevermore/qr/tracking';

import { type ExtensionContent, readContent, webAddress } from './lib/content.ts';
import { blobOf, decodeImage } from './lib/decode.ts';
import { draw, PNG_WIDTH, save, show } from './lib/draw.ts';
import { add, type Entry } from './lib/history.ts';
import { designerLink, readerLink } from './lib/link.ts';
import {
  CHOICES,
  CUSTOM,
  customLook,
  readColor,
  savedCustom,
  savedLook,
  saveLook,
} from './lib/look.ts';
import { isRtl, type MessageKey, t } from './lib/messages.ts';
import type { TakeMessage } from './lib/pending.ts';
import { createStore } from './lib/store.ts';
import { card } from './reader.ts';
import { recentCodes } from './recent.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const code = $<HTMLImageElement>('code');
const message = $('message');
const field = $<HTMLTextAreaElement>('content');
const status = $('status');
const open = $<HTMLAnchorElement>('open');
const clean = $<HTMLButtonElement>('clean');
const readStatus = $('read-status');
const buttons = { png: $('png'), svg: $('svg'), copy: $('copy') } as Record<
  'png' | 'svg' | 'copy',
  HTMLButtonElement
>;

const lang = t('lang');
const query = new URLSearchParams(location.search);
/** A right click in a private window can open an ordinary one: the background says so. */
const store = createStore(
  localStorage,
  chrome.extension.inIncognitoContext || query.has('private'),
);
let look = savedLook(store);
let current: (Entry & { svg: string; content: ExtensionContent }) | null = null;

function errorKey(error: unknown): MessageKey {
  if (isQrError(error) && error.code === 'CONTENT_TOO_LONG') return 'tooLong';
  if (isQrError(error) && error.code === 'EMPTY_CONTENT') return 'blank';
  throw error;
}

function update() {
  status.textContent = '';
  let problem: MessageKey | null = null;
  try {
    const { content, payload } = readContent(field.value);
    current = { svg: draw(payload, look), content, text: field.value.trim(), look };
    show(code, current.svg);
    const value = payload.length > 80 ? `${payload.slice(0, 80)}…` : payload;
    code.alt = t(content.type === 'url' ? 'altLink' : 'altText').replace('{value}', () => value);
  } catch (error) {
    problem = errorKey(error);
    current = null;
  }
  code.hidden = !current;
  message.textContent = problem ? t(problem) : '';
  for (const button of Object.values(buttons)) button.disabled = !current;
  open.href = designerLink(lang, look, current?.content ?? null);
  clean.hidden = current?.content.type !== 'url' || stripTracking(field.value) === null;
}

/** Uses a style, and remembers it. */
function choose(next: Preset) {
  look = next;
  saveLook(store, look);
  showColors();
  update();
}

/** One more style in the row. `pick` gives the look at the time of the click. */
function addChoice(
  id: (typeof CHOICES)[number] | typeof CUSTOM,
  sample: Preset,
  pick: () => Preset,
) {
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'preset';
  input.value = id;
  input.addEventListener('change', () => choose(pick()));
  const image = document.createElement('img');
  image.alt = t(`preset_${id}`);
  show(image, draw('QR', sample, 2));
  const label = document.createElement('label');
  label.title = image.alt;
  label.append(input, image);
  $('presets').append(label);
}

function addPresets() {
  for (const id of CHOICES) {
    const choice = PRESETS.find((p) => p.id === id);
    if (choice) addChoice(id, choice, () => choice);
  }
  // The person's colors, on the shapes of the style they come from.
  addChoice(CUSTOM, savedCustom(store) ?? look, () => {
    const { foreground, background } = savedCustom(store) ?? look;
    return customLook(look, foreground, background);
  });
  showColors();
}

const colors = {
  foreground: {
    text: $<HTMLInputElement>('foreground'),
    picker: $<HTMLInputElement>('pick-foreground'),
  },
  background: {
    text: $<HTMLInputElement>('background'),
    picker: $<HTMLInputElement>('pick-background'),
  },
};

/** The choice in the row, then the two colors and what phones think of them. */
function showColors() {
  const isCustom = look.id === CUSTOM;
  for (const input of $('presets').querySelectorAll('input')) {
    input.checked = input.value === look.id;
    const image = input.nextElementSibling;
    if (isCustom && input.checked) show(image as HTMLImageElement, draw('QR', look, 2));
  }
  $('colors').hidden = !isCustom;
  for (const key of ['foreground', 'background'] as const) {
    const { text, picker } = colors[key];
    picker.value = look[key];
    // Not under the cursor: "#0a7" must not become "#00aa77" while it is typed.
    if (document.activeElement !== text) {
      text.value = look[key];
      text.removeAttribute('aria-invalid');
    }
  }
  const { level, inverted } = scanContrast(look.foreground, look.background);
  const isSafe = level === 'good';
  $('contrast').textContent = !isCustom || isSafe ? '' : t(inverted ? 'inverted' : 'lowContrast');
  $('fix').hidden = isSafe;
}

for (const key of ['foreground', 'background'] as const) {
  const { text, picker } = colors[key];
  const change = (value: string) =>
    choose(
      customLook(
        look,
        key === 'foreground' ? value : look.foreground,
        key === 'background' ? value : look.background,
      ),
    );
  const name = t(key === 'foreground' ? 'dots' : 'background');
  picker.setAttribute('aria-label', `${name}: ${t('pickColor')}`);
  picker.addEventListener('input', () => change(picker.value));
  text.addEventListener('input', () => {
    const color = readColor(text.value);
    if (color) text.removeAttribute('aria-invalid');
    else text.setAttribute('aria-invalid', 'true');
    if (color) change(color);
  });
  // Leaving the field shows the color in use, typed well or not.
  text.addEventListener('blur', showColors);
}
$('fix').addEventListener('click', () => {
  const { foreground, background } = safeColors(look.foreground, look.background);
  choose(customLook(look, foreground, background));
  colors.foreground.text.focus();
});

/** Runs an action on the code shown and says how it went. */
function onClick(
  button: HTMLButtonElement,
  action: (code: NonNullable<typeof current>) => Promise<void>,
  done: MessageKey,
  failed: MessageKey,
) {
  button.addEventListener('click', () => {
    if (!current) return;
    status.textContent = '';
    const { text, look } = current;
    action(current).then(
      () => {
        status.textContent = t(done);
        // Only a code that was used is worth finding again.
        add(store, { text, look });
      },
      () => (status.textContent = t(failed)),
    );
  });
}

onClick(
  buttons.png,
  async ({ svg, content }) => save(await svgToPng(svg, PNG_WIDTH), qrFileName(content, 'png')),
  'downloaded',
  'downloadError',
);
onClick(
  buttons.svg,
  async ({ svg, content }) =>
    save(new Blob([svg], { type: 'image/svg+xml' }), qrFileName(content, 'svg')),
  'downloaded',
  'downloadError',
);
onClick(
  buttons.copy,
  // The promise goes to the clipboard as is: the click still counts while the image is made.
  ({ svg }) =>
    navigator.clipboard.write([new ClipboardItem({ 'image/png': svgToPng(svg, PNG_WIDTH) })]),
  'copied',
  'copyError',
);

const views = { make: $('make'), read: $('read'), history: $('history') };
const VIEWS = ['make', 'read', 'history'] as const;

function showView(name: keyof typeof views) {
  for (const key of VIEWS) {
    views[key].hidden = key !== name;
    $(`show-${key}`).setAttribute('aria-pressed', String(key === name));
  }
}

function showCodes(texts: string[]) {
  readStatus.textContent = texts.length
    ? t('found').replace('{count}', String(texts.length))
    : t('notFound');
  $('codes').replaceChildren(
    ...texts.map((text) =>
      card(text, (value) => {
        field.value = value;
        update();
        showView('make');
        field.focus();
      }),
    ),
  );
}

/** Shows the codes of a picture. Only the last one asked for counts. */
let reading = 0;
async function read(picture: () => Promise<Blob>, failed: MessageKey): Promise<string[]> {
  const turn = ++reading;
  showView('read');
  $('codes').replaceChildren();
  readStatus.textContent = t('reading');
  try {
    const texts = await decodeImage(await picture());
    if (turn === reading) showCodes(texts);
    return texts;
  } catch {
    if (turn === reading) readStatus.textContent = t(failed);
    return [];
  }
}

/** What the open tab shows. The window of a right click isn't a tab worth reading. */
const readTab = () =>
  read(async () => blobOf(await chrome.tabs.captureVisibleTab({ format: 'png' })), 'readError');

/** What the background keeps for this window: given once, so the caller stores it for a reload. */
async function take(id: string): Promise<string> {
  const message: TakeMessage = { kind: 'take', id };
  return String((await chrome.runtime.sendMessage(message)) ?? '');
}

/** The window opened to read a page: keeps the texts for a reload, never the picture. */
async function readGiven(id: string) {
  const kept = sessionStorage.getItem(id);
  if (kept !== null) {
    showView('read');
    showCodes(JSON.parse(kept) as string[]);
    return;
  }
  const texts = await read(async () => blobOf(await take(id)), 'readError');
  sessionStorage.setItem(id, JSON.stringify(texts));
}

/** The link or text of a right click (its own window), or the address of the open tab. */
async function initialValue(id: string | null): Promise<string> {
  if (id) {
    const kept = sessionStorage.getItem(id);
    if (kept !== null) return kept;
    const value = await take(id);
    // Kept for a reload of this window, gone when it closes.
    sessionStorage.setItem(id, value);
    return value;
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return webAddress(tab?.url);
}

document.documentElement.lang = lang;
document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
for (const element of document.querySelectorAll<HTMLElement>('[data-i18n]')) {
  element.textContent = t(element.dataset.i18n as MessageKey);
}
$<HTMLAnchorElement>('site-reader').href = readerLink(lang);
for (const element of document.querySelectorAll<HTMLElement>('[data-i18n-label]')) {
  const text = t(element.dataset.i18nLabel as MessageKey);
  element.setAttribute('aria-label', text);
  element.title = text;
}
addPresets();
const recent = recentCodes(store, (entry) => {
  choose(entry.look);
  field.value = entry.text;
  update();
  showView('make');
  field.focus();
});
$('show-history').addEventListener('click', () => {
  recent.render();
  showView('history');
});
field.addEventListener('input', update);
clean.addEventListener('click', () => {
  field.value = stripTracking(field.value) ?? field.value;
  update();
  field.focus();
});
$('show-make').addEventListener('click', () => showView('make'));
$('show-read').addEventListener('click', () => {
  // The window of a right click has no page behind it: show what was read, or wait for a paste.
  if (inWindow) showView('read');
  else void readTab();
});
$('again').addEventListener('click', () => void readTab());
document.addEventListener('paste', (event) => {
  const image = [...(event.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'));
  if (!image) return;
  event.preventDefault();
  void read(() => Promise.resolve(image), 'notFound');
});

const given = { code: query.get('code'), read: query.get('read') };
const inWindow = Boolean(given.code ?? given.read);
if (inWindow) $('again').hidden = true;
if (given.read) {
  update();
  await readGiven(given.read);
} else {
  field.value = await initialValue(given.code).catch(() => '');
  update();
}
