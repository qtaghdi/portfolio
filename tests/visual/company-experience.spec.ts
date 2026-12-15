import { expect, test } from '@playwright/test';

for (const prefix of ['', '/en']) {
  const en = prefix === '/en';

  test(`Bigtablet experience links to company work (${en ? 'English' : 'Korean'})`, async ({ page }) => {
    await page.goto(`${prefix}/`);
    const hero = page.locator('#hero');
    const directLinks = [
      ['GitHub', 'https://github.com/qtaghdi'],
      ['LinkedIn', 'https://www.linkedin.com/in/sangminpp/'],
      [en ? 'Email' : '이메일', 'mailto:qtaghdi@gmail.com'],
    ];
    await expect(hero.getByRole('link')).toHaveCount(directLinks.length);
    for (const [name, href] of directLinks) {
      await expect(hero.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
    }
    expect(await page.locator('main > [id]').evaluateAll((sections) => sections.map((section) => section.id))).toEqual(
      ['hero', 'experience', 'other-work'],
    );
    const experience = page.getByRole('region', { name: en ? 'Experience' : '경력' });
    await expect(experience.getByRole('heading', { name: 'Bigtablet', exact: true })).toBeVisible();
    const employmentDates = experience.locator('.dates');
    await expect(employmentDates).toHaveText('2025.09 - 2026.12');
    await expect(employmentDates.locator('time[datetime="2025-09"]')).toHaveText('2025.09');
    await expect(employmentDates.locator('time[datetime="2026-12"]')).toHaveText('2026.12');
    expect(await experience.locator('.featured-link').evaluateAll((links) => links.map((link) => link.getAttribute('href')))).toEqual(
      ['notiiv', 'design-system', 'everyhive'].map((project) => `${prefix}/projects/${project}`),
    );
    await expect(experience.locator(`.related-work a[href="${prefix}/projects/figma-plugin"]`)).toBeVisible();
    const homepage = `a[href="${prefix}/projects/homepage"]`;
    await expect(experience.locator(homepage)).toBeVisible();
    const relatedWorkFollowsCards = await experience.locator('.featured-list + .related-work').count();
    expect(relatedWorkFollowsCards).toBe(1);
    await expect(page.locator('#more-work').locator(homepage)).toBeVisible();
    await expect(experience.locator('figure')).toHaveCount(0);
    await expect(page.locator('#site-header a[href="#experience"]')).toHaveText(en ? 'Experience' : '경력');
  });

  test(`The homepage case uses two archived screens (${en ? 'English' : 'Korean'})`, async ({ page }) => {
    await page.goto(`${prefix}/projects/homepage/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(en ? 'Bigtablet Corporate Website' : 'Bigtablet 공식 홈페이지');
    const captures = page.locator('.case-content figure img');
    await expect(captures).toHaveCount(2);
    for (const [index, file] of ['previous-application', 'previous-home'].entries()) {
      const capture = captures.nth(index);
      await expect(capture).toHaveAttribute('src', `/projects/homepage/${file}.jpg`);
      await capture.scrollIntoViewIfNeeded();
      await capture.evaluate((image: HTMLImageElement) => image.decode());
    }
    await expect(page.locator('#trace a[href$="/releases/tag/1.13.20"]')).toBeVisible();
  });

  test(`Everyhive combines app development and launch work (${en ? 'English' : 'Korean'})`, async ({ page, request }) => {
    const legacy = await request.get(`${prefix}/projects/intranet/`);
    expect(await legacy.text()).toContain(`content="0;url=https://park-sangmin.vercel.app${prefix}/projects/everyhive"`);

    await page.goto(`${prefix}/projects/everyhive/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Everyhive');
    const banner = page.locator('[data-case-image="everyhive/store-banner"]');
    await expect(banner).toHaveCount(1);
    const launchHeading = await banner.evaluate((figure) => {
      const chapter = figure.closest('section')?.querySelector('h2');
      if (chapter) return chapter.textContent;
      let sibling = figure.previousElementSibling;
      while (sibling && sibling.tagName !== 'H2') sibling = sibling.previousElementSibling;
      return sibling?.textContent;
    });
    expect(launchHeading).toContain(en ? 'Store graphic and landing page' : '스토어 배너와 랜딩페이지 제작');
    await banner.scrollIntoViewIfNeeded();
    const graphic = banner.getByRole('img');
    await expect(graphic).toHaveAttribute('src', '/projects/everyhive/store-banner.png');
    await graphic.evaluate((image: HTMLImageElement) => image.decode());
    await expect(page.locator('a[href="https://apps.apple.com/kr/app/everyhive/id6825269726"]')).toBeVisible();
    await expect(page.locator('a[href="https://play.google.com/store/apps/details?id=com.everyhive.app"]')).toBeVisible();
  });

  test(`Figma plugin shows the comparison layout (${en ? 'English' : 'Korean'})`, async ({ page }) => {
    await page.goto(`${prefix}/projects/figma-plugin/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bigtablet Figma Plugin');
    const comparison = page.locator('[data-mechanism="figma-plugin"]');
    await expect(comparison).toHaveCount(1);
    const label = en ? 'Detail' : '상세';
    const rowTops = (selector: string) => comparison.locator(selector).getByText(label, { exact: true }).evaluateAll(
      (frames) => frames.map((frame) => frame.getBoundingClientRect().top),
    );
    const [beforeLight, beforeDark] = await rowTops('.variant-columns');
    const [afterLight, afterDark] = await rowTops('.variant-grid');
    expect(beforeLight).toBeGreaterThan(beforeDark);
    expect(afterLight).toBe(afterDark);
    await expect(comparison.locator('.variant-grid .missing')).toHaveText(en ? 'No variant' : '변형 없음');
    await expect(page.getByRole('heading', { name: en ? 'Verify coordinates without running Figma' : 'Figma 없이 배치 좌표 검증하기' })).toBeVisible();
  });

  test(`Notiiv shows one synthetic import preview in the case study (${en ? 'English' : 'Korean'})`, async ({ page }) => {
    await page.goto(`${prefix}/projects/notiiv/`);
    const article = page.locator('.case-content');
    const preview = article.locator('[data-notiiv-import-demo]');
    await expect(preview).toHaveCount(1);
    await expect(preview).toBeVisible();
    await expect(preview.locator('figcaption')).toContainText(en ? 'synthetic data' : '가상 데이터');
    await expect(preview.locator('tr.highlighted th')).toHaveText('3');
    const followsPreview = await article.evaluate((node) => {
      const demo = node.querySelector('[data-notiiv-import-demo]');
      const diagram = node.querySelector('[data-mechanism="notiiv"]');
      return Boolean(diagram && demo && demo.compareDocumentPosition(diagram) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(followsPreview).toBe(true);
    await expect(article.locator('[data-original-screen]')).toHaveCount(0);
    await expect(page.locator('#site-header a[href="' + prefix + '/#experience"]')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  });
}
