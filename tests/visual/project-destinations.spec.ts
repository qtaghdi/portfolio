import { expect, test } from '@playwright/test';

test('detail headers separate direct destinations from references and keep the project list focused', async ({ page }, testInfo) => {
  const juliyaUrls = [
    'https://github.com/Oddmash/juliya',
    'https://www.npmjs.com/package/@oddmash/juliya',
    'https://oddmash.github.io/juliya/',
  ];

  for (const prefix of ['', '/en']) {
    await page.goto(`${prefix}/projects/juliya/`);
    const title = page.getByRole('heading', { level: 1 });
    const nav = page.getByRole('navigation', { name: prefix ? 'Project destinations' : '프로젝트 바로가기' });
    const links = nav.getByRole('link');
    await expect(links).toHaveCount(3);
    for (const [index, href] of juliyaUrls.entries()) {
      await expect(links.nth(index)).toHaveAttribute('href', href);
      await expect(links.nth(index)).toHaveAttribute('target', '_blank');
      await expect(page.locator(`#trace a[href="${href}"]`)).toHaveCount(0);
    }
    const titleBox = (await title.boundingBox())!;
    const navBox = (await nav.boundingBox())!;
    if (testInfo.project.name === 'mobile') {
      expect(navBox.y).toBeGreaterThanOrEqual(titleBox.y + titleBox.height);
    } else {
      expect(navBox.x).toBeGreaterThanOrEqual(titleBox.x + titleBox.width);
      const githubIcon = links.first().locator('svg');
      await links.first().hover();
      await expect(githubIcon).toHaveCSS('animation-duration', '1.7s');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await expect(githubIcon).toHaveCSS('animation-name', 'none');
      await page.emulateMedia({ reducedMotion: 'no-preference' });
    }

    await page.goto(`${prefix}/projects/design-system/`);
    await expect(nav.getByRole('link')).toHaveCount(2);
    await expect(nav.locator('a[data-platform="npm"]')).toHaveAttribute('href', 'https://www.npmjs.com/package/@bigtablet/design-system');

    await page.goto(`${prefix}/projects/notiiv/`);
    await expect(nav.getByRole('link')).toHaveCount(1);
    await expect(nav.getByRole('link')).toHaveAttribute('href', 'https://notiiv.ai/');

    await page.goto(`${prefix}/projects/intranet/`);
    await expect(nav).toHaveCount(0);

    await page.goto(`${prefix}/`);
    await expect(page.locator('#projects .destinations')).toHaveCount(0);
  }
});
