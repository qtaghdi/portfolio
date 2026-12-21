import { expect, test } from '@playwright/test';

for (const locale of ['ko', 'en'] as const) {
  const prefix = locale === 'ko' ? '' : '/en';

  test(`${locale} reference previews explain the destination without relying on hover for touch`, async ({ page }, testInfo) => {
    await page.goto(`${prefix}/projects/interaction-inspector/`);
    const references = page.getByRole('region', { name: locale === 'ko' ? '참고 자료' : 'References', exact: true });
    const timeline = references.getByRole('link', { name: locale === 'ko' ? '선택 요소의 포커스와 이벤트 타임라인' : 'Inspecting focus and the event timeline' });
    const preview = references.locator('.reference-note').filter({ hasText: locale === 'ko' ? /클릭·키보드 이벤트 순서/ : /order of click and keyboard events/ });
    await expect(references.locator('a[href="https://github.com/Oddmash/interaction-inspector"]')).toHaveCount(0);
    await expect(timeline).toHaveAttribute('href', 'https://github.com/Oddmash/interaction-inspector/commit/0a5187cf3513bf442ebebea73332413b038f58c8');
    await expect(timeline).toHaveAccessibleDescription(locale === 'ko' ? /클릭·키보드 이벤트 순서/ : /order of click and keyboard events/);
    await expect(references.getByRole('link', { name: /MVP implementation|MVP 구현|PR\s*#/ })).toHaveCount(0);

    if (testInfo.project.name === 'mobile') {
      await page.setViewportSize({ width: 320, height: 844 });
      await expect(preview).toBeVisible();
      expect(await references.evaluate((node) => node.scrollWidth)).toBeLessThanOrEqual(await references.evaluate((node) => node.clientWidth));
      return;
    }

    const nextLink = timeline.locator('..').locator('+ li > a');
    const originalListHeight = await references.locator('ul').evaluate((node) => node.getBoundingClientRect().height);
    await expect(preview).toBeHidden();
    await timeline.hover();
    await expect(preview).toBeVisible();
    const [linkBox, previewBox, nextBox] = await Promise.all([
      timeline.boundingBox(),
      preview.boundingBox(),
      nextLink.boundingBox(),
    ]);
    expect(previewBox!.x).toBeGreaterThanOrEqual(linkBox!.x + linkBox!.width);
    expect(previewBox!.y + previewBox!.height).toBeLessThanOrEqual(nextBox!.y);
    expect(await references.locator('ul').evaluate((node) => node.getBoundingClientRect().height)).toBe(originalListHeight);
    await preview.hover();
    await expect(preview).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(preview).toBeHidden();
    await page.mouse.move(0, 0);
    await timeline.focus();
    await expect(timeline).toBeFocused();
    await expect(preview).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(preview).toBeHidden();
    await expect(timeline).toBeFocused();
  });

  test(`${locale} Juliya comparison renders and recalculates examples`, async ({ page }) => {
    const warnings: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'warning' && message.text().includes('Juliya enhancement unavailable')) warnings.push(message.text());
    });
    await page.goto(`${prefix}/projects/juliya/`);
    const demo = page.locator('[data-juliya-demo]');
    await expect(demo).toHaveAttribute('data-result', /^(equal|different)$/);
    await demo.locator('#wrap-example').selectOption('short');
    await expect(demo.locator('[data-enhanced]')).toHaveText(locale === 'ko' ? '자연스럽게 읽어요' : 'Read naturally');
    if (locale === 'ko') await expect(page.locator('.thesis')).toHaveAttribute('data-kowrap-mounted', '');
    expect(warnings).toEqual([]);
  });
}

test('diagram captions describe the mechanism without apologizing for illustrative data', async ({ page }) => {
  for (const prefix of ['', '/en']) {
    for (const slug of ['boundra', 'oddmash-agents', 'everyhive']) {
      await page.goto(`${prefix}/projects/${slug}/`);
      await expect(page.locator('.case-content')).not.toContainText(/실제 제품 로그 캡처|실제 로그 캡처|시간 수치는 측정하지|not a (captured product log|log capture)|not measured timing/i);
    }
  }
});

test('weekly case studies expose localized evidence without horizontal overflow', async ({ page }) => {
  const cases = [
    { slug: 'next-role', headings: ['지원 여부를 판단하는 화면', 'Make eligibility visible in the application list', '조회 재사용과 소유자별 일정 복구', 'Reuse queries and restore calendars by owner', '외부 AI 연동의 권한과 중복 처리', 'Scope AI imports to the owner and handle duplicates'], links: ['https://github.com/qtaghdi/next-role/pull/85', 'https://github.com/qtaghdi/next-role/actions/runs/49490111268', 'https://github.com/qtaghdi/next-role/pull/75', 'https://github.com/qtaghdi/next-role/pull/79'] },
    { slug: 'boundra', headings: ['실제 배포 패키지에서 재현한 Windows 실행 오류', 'Reproducing a Windows failure in the published package', '두 언어에서 사용하는 설정 선언의 일관성', 'Keep configuration declarations consistent across languages'], links: ['https://github.com/Oddmash/boundra/pull/303', 'https://github.com/Oddmash/boundra/pull/294'] },
    { slug: 'juliya', headings: ['독자 선호도를 비교하는 블라인드 평가', 'A blind comparison of reader preferences'], links: ['https://github.com/Oddmash/juliya/pull/278', 'https://oddmash.github.io/juliya/review/ko/'] },
    { slug: 'owkr', headings: ['대기실 기능의 기록 보존과 내전 상태 전환', 'Preserve lobby rankings and follow match state'], links: ['https://github.com/Overwatch-KR/owkr-balance/pull/38'] },
  ];
  for (const [localeIndex, prefix] of ['', '/en'].entries()) {
    for (const entry of cases) {
      await page.goto(`${prefix}/projects/${entry.slug}/`);
      for (const heading of entry.headings.filter((_, index) => index % 2 === localeIndex)) {
        await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
      }
      for (const href of entry.links) {
        await expect(page.locator(`#trace a[href="${href}"]`)).toBeVisible();
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    }
  }
});
