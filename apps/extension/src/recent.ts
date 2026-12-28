import { qrFileName, svgToPng } from '@qrevermore/qr';

import { readContent } from './lib/content.ts';
import { draw, PNG_WIDTH, save, show } from './lib/draw.ts';
import { clear, entries, type Entry, isOn, remove, turn } from './lib/history.ts';
import { type MessageKey, t } from './lib/messages.ts';
import type { Store } from './lib/store.ts';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function button(key: MessageKey, text: string, action: () => void): HTMLButtonElement {
  const node = document.createElement('button');
  node.type = 'button';
  node.textContent = t(key);
  // Read alone, "Delete" doesn't say which code.
  node.setAttribute('aria-label', `${t(key)}: ${text}`);
  node.addEventListener('click', action);
  return node;
}

/** The list of the last codes made, with what to do with each. */
export function recentCodes(store: Store, reopen: (entry: Entry) => void): { render: () => void } {
  const list = $('entries');
  const status = $('history-status');
  const keep = $<HTMLInputElement>('keep');
  const erase = $<HTMLButtonElement>('erase');

  function item(entry: Entry): HTMLElement {
    const { content, payload } = readContent(entry.text);
    const svg = draw(payload, entry.look, 2);
    const image = document.createElement('img');
    image.alt = '';
    show(image, svg);
    const text = document.createElement('p');
    text.dir = 'auto';
    text.textContent = entry.text;
    text.title = entry.text;
    const actions = document.createElement('div');
    actions.append(
      button('reopen', entry.text, () => reopen(entry)),
      button('download', entry.text, () => {
        svgToPng(draw(payload, entry.look), PNG_WIDTH).then(
          (png) => {
            save(png, qrFileName(content, 'png'));
            status.textContent = t('downloaded');
          },
          () => (status.textContent = t('downloadError')),
        );
      }),
      button('remove', entry.text, () => {
        const index = [...list.children].indexOf(node);
        remove(store, entry);
        render();
        // The keyboard goes on from where it was.
        const next = list.children[Math.min(index, list.children.length - 1)];
        (next?.querySelector<HTMLElement>('button:last-child') ?? keep).focus();
      }),
    );
    const node = document.createElement('li');
    node.append(image, text, actions);
    return node;
  }

  function render() {
    const codes = entries(store);
    for (const image of list.querySelectorAll('img')) URL.revokeObjectURL(image.src);
    list.replaceChildren(...codes.map(item));
    erase.hidden = codes.length === 0;
    keep.checked = isOn(store);
    $('keep-row').hidden = store.isPrivate;
    if (store.isPrivate) status.textContent = t('historyPrivate');
    else if (!isOn(store)) status.textContent = t('historyOff');
    else status.textContent = codes.length ? '' : t('historyEmpty');
  }

  keep.addEventListener('change', () => {
    turn(store, keep.checked);
    render();
  });
  erase.addEventListener('click', () => {
    clear(store);
    render();
    keep.focus();
  });
  return { render };
}
