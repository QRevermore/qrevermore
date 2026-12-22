import { expect, test } from '@playwright/test';

test('the logo page opens the generator on the logo options', async ({ page, request }) => {
  await page.goto('/qr-code-with-logo');
  await expect(page).toHaveTitle('Free QR code generator with logo | QRevermore');
  await page.locator('[data-generator][data-interactive]').waitFor();
  await expect(page.getByRole('tab', { name: 'Logo' })).toHaveAttribute('aria-selected', 'true');

  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com/shop');
  await page.getByRole('button', { name: 'Shop', exact: true }).click();
  await expect(page.getByText('Logo: Shop')).toBeVisible();
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
  await page.getByRole('tab', { name: 'Advanced' }).click();
  await expect(page.getByRole('combobox', { name: 'Error correction' })).toContainText(
    'Automatic (H)',
  );

  // The page and its guide link to each other.
  const main = page.getByRole('main');
  await main.getByRole('link', { name: 'How do I add a logo to a QR code?' }).first().click();
  await expect(page).toHaveURL(/\/guides\/qr-code-with-logo$/);
  await main.getByRole('link', { name: 'Add a logo to a QR code' }).click();
  await expect(page).toHaveURL(/\/qr-code-with-logo$/);

  expect((await request.get('/og/qr-code-with-logo.png')).status()).toBe(200);
});

test('the restaurant page goes from the menu link to a table tent', async ({ page }) => {
  await page.goto('/restaurant-menu-qr-code');
  await page.locator('[data-generator][data-interactive]').waitFor();
  const preview = async () =>
    decodeURIComponent((await page.getByTestId('qr-example').getAttribute('src')) ?? '');
  await expect.poll(preview).toContain('Scan for the menu');
  expect(await preview()).toContain('fill="#9a3412"');

  const tent = page
    .getByRole('button', { name: 'Ready to print: Table tent' })
    .filter({ visible: true });
  await expect(tent).toBeDisabled();
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com/menu');
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
  await tent.click();
  const dialog = page.getByRole('dialog', { name: 'Print kit' });
  await expect(dialog.getByRole('radio', { name: 'Table tent' })).toBeChecked();
  await expect(dialog.getByRole('textbox', { name: 'Big text' })).toHaveValue('Scan for the menu');
  const pending = page.waitForEvent('download');
  await dialog.getByRole('button', { name: 'Download PDF' }).click();
  expect((await pending).suggestedFilename()).toBe('qrevermore-table-tent.pdf');

  await page.goto('/guides/restaurant-menu-qr-code');
  await page.getByRole('main').getByRole('link', { name: 'Make a menu QR code' }).click();
  await expect(page).toHaveURL(/\/restaurant-menu-qr-code$/);
});

test('the color page opens on the palettes and fixes a pale color at once', async ({ page }) => {
  await page.goto('/colored-qr-code');
  await page.locator('[data-generator][data-interactive]').waitFor();
  await expect(page.getByRole('tab', { name: 'Colors' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('radio', { name: 'Green' })).toBeChecked();
  await page.getByRole('radio', { name: 'Blue' }).check();
  const example = async () =>
    decodeURIComponent((await page.getByTestId('qr-example').getAttribute('src')) ?? '');
  await expect.poll(example).toContain('fill="#1e3a8a"');

  // Before anything is typed, the warning brings its own fix.
  await page.getByRole('textbox', { name: 'Hex code for Dots' }).fill('#fde047');
  await expect(page.getByTestId('contrast')).toContainText('too low');
  await expect(page.getByRole('radio', { name: 'Blue' })).not.toBeChecked();
  await page.getByRole('button', { name: 'Use darker colors' }).click();
  await expect(page.getByTestId('contrast')).toContainText('scans well');

  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');

  await page.goto('/guides/colors');
  await page.getByRole('main').getByRole('link', { name: 'Design a QR code' }).click();
  await expect(page).toHaveURL(/\/colored-qr-code$/);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('tool pages are complete, linked and listed in every language', async ({
    page,
    request,
  }) => {
    await page.goto('/fr');
    await page
      .getByRole('contentinfo')
      .getByRole('link', { name: 'QR code avec logo', exact: true })
      .click();
    await expect(page).toHaveURL(/\/fr\/qr-code-with-logo$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Générateur de QR code avec logo',
    );
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute(
      'href',
      /\/ar\/qr-code-with-logo$/,
    );
    const html = await page.content();
    for (const type of ['WebApplication', 'HowTo', 'FAQPage', 'BreadcrumbList']) {
      expect(html).toContain(`"@type":"${type}"`);
    }
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain('<loc>http://localhost:3000/tr/qr-code-with-logo</loc>');
    expect(await (await request.get('/llms.txt')).text()).toContain('/qr-code-with-logo)');
  });
});
