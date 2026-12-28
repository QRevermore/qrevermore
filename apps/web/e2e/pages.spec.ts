import { expect, test } from '@playwright/test';

import { STUDY_COMPLETE, STUDY_TOOLS } from '../content/study/index.ts';

/** JSON-LD types of a page. */
async function jsonLdTypes(html: string) {
  return [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
    .flatMap(([, json]) => {
      const data: unknown = JSON.parse(json ?? 'null');
      return Array.isArray(data) ? data : [data];
    })
    .map((block) => (block as { '@type': string })['@type'])
    .sort();
}

test.describe('type pages without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('a type page is complete static HTML', async ({ page }) => {
    await page.goto('/wifi');
    await expect(page).toHaveTitle('Free Wi-Fi QR code generator | QRevermore');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Wi-Fi QR code');
    await expect(page.getByRole('radio', { name: 'Wi-Fi' })).toBeChecked();
    await expect(
      page.getByRole('heading', { level: 2, name: 'How do I make a Wi-Fi QR code?' }),
    ).toBeVisible();
    await expect(
      page.locator('dt', { hasText: 'Is it safe to share Wi-Fi with a QR code?' }),
    ).toBeVisible();
    // Internal links to the other types, crawlable.
    await page.getByRole('main').getByRole('link', { name: 'Contact QR code' }).click();
    await expect(page).toHaveURL(/\/vcard$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Contact card QR code (vCard)',
    );
  });

  test('type pages are written in their language', async ({ page }) => {
    await page.goto('/fr/event');
    await expect(page).toHaveTitle('QR code pour un événement, gratuit | QRevermore');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await page.goto('/ar/whatsapp');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('رمز QR لواتساب');
  });
});

test('the generator on a type page starts on that type', async ({ page }) => {
  await page.goto('/fr/event');
  // Typing before the page is interactive would be lost on slow machines.
  await page.locator('[data-generator][data-interactive]').waitFor();
  await expect(page.getByRole('radio', { name: 'Événement' })).toBeChecked();
  await page.getByRole('textbox', { name: 'Nom de l’événement' }).fill('Soirée');
  await page.getByLabel('Début').fill('2026-12-24T19:30');
  await expect(page.getByTestId('scan-badge')).toHaveText('Vérifié : il se scanne.', {
    timeout: 10_000,
  });
});

test('type pages carry structured data, alternates and their own Open Graph image', async ({
  request,
}) => {
  const html = await (await request.get('/es/vcard')).text();
  expect(await jsonLdTypes(html)).toEqual([
    'BreadcrumbList',
    'FAQPage',
    'HowTo',
    'Organization',
    'WebApplication',
  ]);
  expect(html).toMatch(/<link rel="canonical" href="[^"]*\/es\/vcard"/);
  expect(html).toMatch(/hrefLang="ar" href="[^"]*\/ar\/vcard"/);
  expect(html).toMatch(/<meta property="og:image" content="[^"]*\/og\/vcard\.png"/);

  const og = await request.get('/og/vcard.png');
  expect(og.status()).toBe(200);
  expect(og.headers()['content-type']).toBe('image/png');
});

test('the sitemap and llms.txt list the type pages and the contact page', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of ['/wifi', '/fr/wifi', '/ar/event', '/contact', '/de/contact']) {
    expect(sitemap).toContain(`<loc>http://localhost:3000${path}</loc>`);
  }
  const llms = await (await request.get('/llms.txt')).text();
  expect(llms).toContain('## QR codes by type');
  expect(llms).toContain('[Wi-Fi QR code](');
  expect(llms).toContain('[Contact](');
});

test('unknown types are 404', async ({ request }) => {
  for (const url of ['/barcode', '/fr/pdf'])
    expect((await request.get(url)).status(), url).toBe(404);
});

test('the contact page offers email and GitHub, in every language', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Contact us');
  await expect(page.getByRole('link', { name: 'Write an email' })).toHaveAttribute(
    'href',
    'mailto:contact@qrevermore.com',
  );
  await expect(page.getByRole('link', { name: 'Email about a scan problem' })).toHaveAttribute(
    'href',
    'mailto:contact@qrevermore.com?subject=A%20QR%20code%20that%20won%E2%80%99t%20scan',
  );
  await expect(page.getByRole('link', { name: 'Report a bug' })).toHaveAttribute(
    'href',
    'https://github.com/QRevermore/qrevermore/issues/new?template=bug.yml',
  );
  await expect(page.getByRole('link', { name: 'Report privately' })).toHaveAttribute(
    'href',
    'https://github.com/QRevermore/qrevermore/security/advisories/new',
  );
  await page.getByRole('link', { name: 'QR code reader' }).last().click();
  await expect(page).toHaveURL(/\/qr-code-reader$/);
  await page.goto('/ar/contact');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('اتصل بنا');
});

test('guides answer first, link to each other and to the generator', async ({ page, request }) => {
  await page.goto('/');
  await page.getByRole('contentinfo').getByRole('link', { name: 'QR code guides' }).click();
  await expect(page).toHaveURL(/\/guides$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('QR code guides');
  await page
    .getByRole('main')
    .getByRole('link', { name: 'Is it safe to share Wi-Fi with a QR code?' })
    .click();
  await expect(page).toHaveURL(/\/guides\/wifi-security$/);
  await expect(page).toHaveTitle('Are Wi-Fi QR codes safe? Yes, on guest Wi-Fi | QRevermore');
  // The answer, then the way to the generator, before the details.
  const top = page.getByRole('article').locator('header');
  await expect(top.locator('p')).toHaveText(/^Yes, if you share a guest network\./);
  await expect(top.getByRole('link', { name: 'Wi-Fi QR code' })).toHaveAttribute('href', '/wifi');
  await page.getByRole('main').getByRole('link', { name: 'Make a Wi-Fi QR code' }).click();
  await expect(page).toHaveURL(/\/wifi$/);

  const html = await (await request.get('/de/guides/print-size')).text();
  expect(await jsonLdTypes(html)).toEqual(['Article', 'BreadcrumbList', 'Organization']);
  expect(html).toMatch(/hrefLang="pt" href="[^"]*\/pt\/guides\/print-size"/);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('<loc>http://localhost:3000/ar/guides/static-vs-dynamic</loc>');
  expect((await request.get('/guides/nope')).status()).toBe(404);
});

test('the home page links to the other tools, and the new guides answer first', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'bulk QR code generator' }).click();
  await expect(page).toHaveURL(/\/batch$/);
  await page.goto('/fr/guides/qr-code-not-working');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Pourquoi mon QR code ne fonctionne plus ?',
  );
  await page.goto('/guides');
  await expect(
    page.getByRole('main').getByRole('link', { name: 'How do I add a logo to a QR code?' }),
  ).toBeVisible();
});

test('the questions page answers, links further, and opens at a question', async ({
  page,
  request,
}) => {
  await page.goto('/');
  await page.getByRole('main').getByRole('link', { name: 'Questions about QR codes' }).click();
  await expect(page).toHaveURL(/\/faq$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Questions about QR codes');
  await expect(page.getByRole('main').getByRole('heading', { level: 3 })).toHaveCount(31);

  // Every link of the page opens, anchors included.
  const hrefs = await page
    .getByRole('main')
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  for (const href of new Set(hrefs)) {
    if (href.startsWith('#')) await expect(page.locator(href)).toHaveCount(1);
    else expect((await request.get(href)).status(), href).toBe(200);
  }

  await page.goto('/fr/faq#pdf');
  await expect(
    page.getByRole('heading', { name: 'Un QR code peut-il ouvrir un PDF ?' }),
  ).toBeInViewport();
  await page
    .locator('#pdf')
    .getByRole('link', { name: /Comment créer un QR code pour un PDF/ })
    .click();
  await expect(page).toHaveURL(/\/fr\/guides\/pdf-qr-code$/);

  const html = await (await request.get('/de/faq')).text();
  expect(html).toContain('"@type":"FAQPage"');
  expect(html.match(/"@type":"Question"/g)).toHaveLength(31);
  expect(await (await request.get('/llms.txt')).text()).toContain('/faq#expire');
});

test('the comparison sources and dates every fact about another product', async ({ page }) => {
  await page.goto('/faq#which-generator');
  await page
    .locator('#which-generator')
    .getByRole('link', { name: 'Free QR code generators compared' })
    .click();
  await expect(page).toHaveURL(/\/free-qr-code-generators$/);
  await expect(page).toHaveTitle('Free QR code generators compared | QRevermore');
  const products = page.getByRole('region', { name: 'What the other generators offer' });
  const facts = products.getByRole('listitem');
  expect(await facts.count()).toBeGreaterThan(10);
  for (const fact of await facts.all()) {
    await expect(fact.getByRole('link')).toHaveAttribute('href', /^https:\/\//);
    await expect(fact).toContainText('checked on Dec 22, 2026');
  }
  await expect(
    page.getByRole('heading', { name: 'When is another tool the better choice?' }),
  ).toBeVisible();
  // No pictures of other products.
  await expect(page.getByRole('article').getByRole('img')).toHaveCount(0);
});

test('the study of trial codes shows its method, and no result before the test is over', async ({
  page,
  request,
}) => {
  await page.goto('/free-trial-qr-codes');
  const table = page.getByRole('region', { name: 'Results' });
  const rows = table.getByRole('row');
  await expect(rows).toHaveCount(STUDY_TOOLS.length + 1);
  for (const { name } of STUDY_TOOLS)
    await expect(table.getByRole('rowheader', { name })).toBeVisible();
  await expect(page.getByText('We make QRevermore')).toBeVisible();
  await expect(page.getByRole('link', { name: /@/ })).toHaveAttribute('href', /^mailto:/);
  await expect(page.getByRole('article').getByRole('img')).toHaveCount(0);

  // Only the table scrolls sideways, on a phone and from right to left too.
  for (const path of ['/ar/free-trial-qr-codes', '/free-trial-qr-codes']) {
    await page.goto(path);
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(extra, path).toBe(0);
  }

  const csv = await request.get('/free-trial-qr-codes.csv');
  expect((await csv.text()).trim().split('\r\n')).toHaveLength(STUDY_TOOLS.length + 1);

  // Indexable and linked only with its results.
  const robots = page.locator('meta[name="robots"]');
  // A test build is "noindex, nofollow" everywhere: the page's own rule is "noindex" alone.
  if (STUDY_COMPLETE) await expect(robots).not.toHaveAttribute('content', 'noindex');
  else await expect(robots).toHaveAttribute('content', 'noindex');
  await expect(page.getByRole('note')).toHaveCount(STUDY_COMPLETE ? 0 : 1);
  for (const path of ['/faq', '/free-qr-code-generators', '/guides/do-qr-codes-expire']) {
    await page.goto(path);
    const links = page.locator('main a[href$="/free-trial-qr-codes"]');
    await expect(links).toHaveCount(STUDY_COMPLETE ? 1 : 0);
  }
  for (const path of ['/sitemap.xml', '/llms.txt']) {
    const text = await (await request.get(path)).text();
    expect(text.includes('/free-trial-qr-codes')).toBe(STUDY_COMPLETE);
  }
});

test('the four fuller pages show their picture, and its link prepares the generator', async ({
  page,
}) => {
  await page.goto('/fr/review');
  const picture = page.getByRole('img', { name: /cinq étoiles/ });
  await picture.scrollIntoViewIfNeeded();
  await expect
    .poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  // The three steps to the review link, in order.
  await expect(
    page.getByRole('region', { name: 'Comment trouver mon lien d’avis Google ?' }).locator('ol li'),
  ).toHaveCount(3);
  await page.locator('[data-generator][data-interactive]').waitFor();
  await page.getByRole('link', { name: /Partir de ce modèle/ }).click();
  await expect(page).toHaveURL(/\/fr\/review$/);
  await expect(page.getByRole('radio', { name: 'Avis Google' })).toBeChecked();
  await page
    .getByRole('textbox', { name: 'Identifiant de lieu ou lien d’avis' })
    .fill('https://g.page/r/CbZ1abcdEFGH123/review');
  await expect(page.getByTestId('scan-badge')).toHaveText('Vérifié : il se scanne.', {
    timeout: 10_000,
  });
});

test('the structured questions are the visible ones', async ({ page }) => {
  for (const path of ['/whatsapp', '/de/vcard', '/ar/review', '/pt/event']) {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const faq = blocks
      .flatMap((json) => JSON.parse(json) as Array<Record<string, unknown>>)
      .find((block) => block['@type'] === 'FAQPage') as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(faq.mainEntity, path).toHaveLength(5);
    await expect(page.locator('#faq dt'), path).toHaveText(faq.mainEntity.map(({ name }) => name));
    await expect(page.locator('#faq dd'), path).toHaveText(
      faq.mainEntity.map(({ acceptedAnswer }) => acceptedAnswer.text),
    );
  }
});

test('the pictures of the fuller pages do not move the text', async ({ page }) => {
  await page.goto('/event');
  const heading = page.getByRole('heading', { level: 2, name: 'Which type should I choose?' });
  const image = page.getByRole('img', { name: /ticket-shaped/ });
  const before = await image.evaluate((img) => [img.clientWidth, img.clientHeight]);
  await heading.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  expect(await image.evaluate((img) => [img.clientWidth, img.clientHeight])).toEqual(before);
});
