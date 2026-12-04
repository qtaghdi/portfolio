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
    await expect(nav.getByRole('link')).toHaveCount(3);
    await expect(nav.locator('a[data-platform="site"]')).toHaveAttribute('href', 'https://notiiv.ai/');
    await expect(nav.getByRole('link', { name: 'App Store', exact: true })).toHaveAttribute('href', 'https://apps.apple.com/kr/app/id6773244650');
    await expect(nav.getByRole('link', { name: 'Google Play', exact: true })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=ai.notiiv');

    await page.goto(`${prefix}/projects/everyhive/`);
    const everyhiveDestinations = [
      [prefix ? 'Website' : '소개 사이트', 'https://everyhive.com/'],
      [prefix ? 'Web app' : '웹 앱', 'https://app.everyhive.com/'],
      ['App Store', 'https://apps.apple.com/kr/app/everyhive/id6825269726'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.everyhive.app'],
    ];
    await expect(nav.getByRole('link')).toHaveCount(everyhiveDestinations.length);
    for (const [label, href] of everyhiveDestinations) {
      const destination = nav.getByRole('link', { name: label, exact: true });
      await expect(destination).toHaveText(label);
      await expect(destination).toHaveAttribute('href', href);
      await expect(destination).toBeVisible();
      await expect(page.locator(`#trace a[href="${href}"]`)).toHaveCount(0);
    }

    await page.goto(`${prefix}/projects/figma-plugin/`);
    await expect(nav).toHaveCount(0);

    await page.goto(`${prefix}/`);
    await expect(page.locator('#projects .destinations')).toHaveCount(0);
  }
});
