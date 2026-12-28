import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { LOCALES } from '../i18n/config.ts';

const NAV = [
  ['Bulk', /\/batch$/],
  ['Reader', /\/qr-code-reader$/],
  ['Guides', /\/guides$/],
  ['FAQ', /\/faq$/],
  ['Generator', /\/$/],
] as const;

test('the header links to every tool', async ({ page, isMobile }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  const menu = header.getByRole('button', { name: 'Menu' });
  for (const [name, url] of NAV) {
    if (isMobile) await menu.click();
    const link = header.getByRole('link', { name, exact: true });
    await link.click();
    await expect(page).toHaveURL(url);
    if (isMobile) await expect(page.getByRole('dialog')).toBeHidden();
    else if (name !== 'FAQ') await expect(link).toHaveAttribute('aria-current', 'page');
  }
});

test('the phone menu keeps the focus, closes on Escape and on its backdrop', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/ar');
  const menu = page.getByRole('banner').getByRole('button', { name: 'القائمة' });
  const sheet = page.getByRole('dialog');
  await menu.click();
  await expect(sheet).toBeVisible();

  // Right-to-left: the sheet comes from the left edge, the end of the line.
  expect((await sheet.boundingBox())?.x).toBe(0);
  for (const target of await sheet.locator('a, button').all()) {
    expect((await target.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  const audit = await new AxeBuilder({ page }).analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);

  // Tab never reaches the page behind the sheet.
  for (let i = 0; i < 10; i += 1) {
    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(() => {
        const active = document.activeElement;
        return active === document.body || active?.closest('dialog') !== null;
      }),
    ).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(menu).toBeFocused();

  await menu.click();
  await page.mouse.click(360, 400);
  await expect(sheet).toBeHidden();
});

test('a need opens the generator ready to fill in', async ({ page }) => {
  await page.goto('/fr');
  await page.locator('[data-generator][data-interactive]').waitFor();
  const gallery = page.getByRole('region', { name: 'Que voulez-vous créer ?' });
  await expect(gallery.getByRole('listitem')).toHaveCount(12);
  const svg = async () =>
    decodeURIComponent((await page.getByTestId('qr-example').getAttribute('src')) ?? '');
  for (const [need, type, field, cta] of [
    [
      'Avis Google',
      'Avis Google',
      'Identifiant de lieu ou lien d’avis',
      'Scannez pour laisser un avis',
    ],
    ['Wi-Fi des invités', 'Wi-Fi', 'Nom du réseau', 'Scannez pour le Wi-Fi'],
    ['Menu de restaurant', 'Lien', 'Site web ou lien', 'Scannez pour le menu'],
    ['Événement', 'Événement', 'Nom de l’événement', 'Scannez pour l’événement'],
    ['Ramadan', 'Lien', 'Site web ou lien', 'Partagez l’iftar avec nous'],
    ['Fêtes de fin d’année', 'Lien', 'Site web ou lien', 'Scannez pour ouvrir le cadeau'],
    ['Photos de mariage', 'Lien', 'Site web ou lien', 'Partagez vos photos'],
  ] as const) {
    await gallery.getByRole('link', { name: need, exact: true }).click();
    await expect(page.getByRole('radio', { name: type, exact: true })).toBeChecked();
    await expect(page.getByRole('textbox', { name: field })).toBeFocused();
    await expect(page.getByRole('textbox', { name: field })).toBeInViewport();
    // Long calls to action are on two lines.
    await expect
      .poll(async () => (await svg()).replaceAll(/<\/text><text[^>]*>/g, ' '))
      .toContain(`>${cta}<`);
    await expect(page).toHaveURL(/\/fr$/);
  }
  // The kit that goes with it comes right after the code, with the same words.
  await page.getByRole('textbox', { name: 'Site web ou lien' }).fill('photos.example.com/album');
  await page
    .getByRole('button', { name: 'À imprimer : Chevalet de table' })
    .filter({ visible: true })
    .click();
  await expect(page.getByRole('dialog').getByRole('textbox').first()).toHaveValue(
    'Partagez vos photos',
  );
});

test('a gallery link works from another page, and unknown templates are ignored', async ({
  page,
}) => {
  await page.goto('/#template=shop');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await expect
    .poll(async () =>
      decodeURIComponent((await page.getByTestId('qr-preview').getAttribute('src')) ?? ''),
    )
    .toContain('Scan to shop');
  await page.goto('/wifi#template=nope');
  await expect(page).toHaveURL(/\/wifi$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('the gallery shows an example of each need in every language', async ({ page, request }) => {
  for (const { code } of LOCALES) {
    await page.goto(code === 'en' ? '/' : `/${code}`);
    const images = page.locator('section[aria-labelledby="needs"] img');
    await expect(images).toHaveCount(12);
    for (const src of await images.evaluateAll((all) => all.map((i) => i.getAttribute('src')))) {
      const res = await request.get(src ?? '');
      expect(res.status(), src ?? '').toBe(200);
      expect(res.headers()['content-type']).toContain('image/svg+xml');
    }
  }
});

test('the footer links to the Chrome extension', async ({ page }) => {
  await page.goto('/fr');
  await expect(
    page.getByRole('contentinfo').getByRole('link', { name: 'Extension Chrome' }),
  ).toHaveAttribute(
    'href',
    /^https:\/\/chromewebstore\.google\.com\/detail\/.+\/amnldjpemdodmlljlmblgfmajpklehgc$/,
  );
});

test('the home page compares a static code with a trial code', async ({ page }) => {
  await page.goto('/');
  const table = page.getByRole('table');
  await expect(table.getByRole('row')).toHaveCount(5);
  await expect(table.getByRole('row', { name: /Does it expire\?/ })).toContainText('Never');
  await expect(
    page.getByRole('main').getByRole('link', { name: 'Open source', exact: true }),
  ).toHaveAttribute('href', 'https://github.com/QRevermore/qrevermore');
});
