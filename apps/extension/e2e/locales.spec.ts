import { expect, test } from './fixtures.ts';

/** Language of the site: folder of `_locales`. */
const FOLDERS = {
  fr: 'fr',
  es: 'es',
  de: 'de',
  pt: 'pt_BR',
  it: 'it',
  nl: 'nl',
  tr: 'tr',
  ar: 'ar',
};

for (const [lang, folder] of Object.entries(FOLDERS)) {
  test.describe(lang, () => {
    test.use({ lang: folder });

    test(`speaks ${lang}, without overflow`, async ({ context, extension }) => {
      const page = await context.newPage();
      await page.setViewportSize({ width: 360, height: 600 });
      await page.goto(extension('popup.html'));
      const html = page.locator('html');
      await expect(html).toHaveAttribute('lang', lang);
      await expect(html).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      await page.locator('textarea').fill('https://example.com');
      await page.locator('#code').waitFor();
      await expect(page.locator('#open')).toHaveAttribute(
        'href',
        new RegExp(
          `^https://qrevermore\\.com/${lang}\\?utm_source=extension&utm_medium=referral#d=`,
        ),
      );
      // Browsers cut a popup at 600 px high.
      const size = await html.evaluate((e) => [e.scrollWidth, document.body.offsetHeight]);
      expect(size[0]).toBe(360);
      expect(size[1]).toBeLessThanOrEqual(600);

      // Custom colors with their warning: every action stays in reach without scrolling.
      await page.locator('#presets input').last().check();
      await page.locator('#foreground').fill('#fde68a');
      await expect(page.locator('#fix')).toBeVisible();
      const custom = await html.evaluate((e) => [e.scrollWidth, document.body.offsetHeight]);
      expect(custom[0]).toBe(360);
      expect(custom[1]).toBeLessThanOrEqual(600);

      // The same with wider letters, as with the fonts of other systems.
      await page.evaluate(() => {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync('* { letter-spacing: 0.1em !important; }');
        document.adoptedStyleSheets = [sheet];
      });
      const wide = await html.evaluate((e) => [e.scrollWidth, document.body.offsetHeight]);
      expect(wide[0]).toBe(360);
      expect(wide[1]).toBeLessThanOrEqual(600);
      await page.evaluate(() => {
        document.adoptedStyleSheets = [];
      });

      // The history, with a long link.
      await page.evaluate(() => {
        const text = `https://example.com/${'long/'.repeat(30)}`;
        const saved = Array.from({ length: 10 }, (_, i) => ({
          text: `${text}${i}`,
          look: { id: 'ocean' },
        }));
        localStorage.setItem('history', JSON.stringify(saved));
      });
      await page.locator('#show-history').click();
      await expect(page.locator('#entries > li')).toHaveCount(10);
      expect(await html.evaluate((e) => e.scrollWidth)).toBe(360);

      // The longest view: a scam with several signs.
      await page.evaluate((text) => {
        sessionStorage.setItem('kept', JSON.stringify([text]));
      }, 'http://paypal.com@login.secure.account.update.example.top/verify');
      await page.goto(extension('popup.html?read=kept'));
      await expect(page.locator('.box.danger li').first()).toBeVisible();
      expect(await html.evaluate((e) => e.scrollWidth)).toBe(360);
      expect(await page.locator('main').innerText()).not.toMatch(/\{\w+\}/);
    });
  });
}
