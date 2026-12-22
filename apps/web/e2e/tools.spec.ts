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
