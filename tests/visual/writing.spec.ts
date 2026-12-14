import { expect, test } from '@playwright/test';

for (const { route, blogName, selectedWriting } of [
  { route: '/', blogName: '여백', selectedWriting: '대표 글' },
  { route: '/en/', blogName: 'Yeobaek', selectedWriting: 'Selected writing' },
]) {
  test(`${route} presents the author's blogs and selected posts`, async ({ page }) => {
    await page.goto(route);
    const writing = page.locator('#writing');

    await expect(writing.getByRole('link', { name: `${blogName} ↗` })).toHaveAttribute('href', 'https://qtaghdi.github.io/yeobaek/');
    await expect(writing.getByRole('link', { name: 'Velog ↗' })).toHaveAttribute('href', 'https://velog.io/@qtaghdi/posts');
    await expect(writing.getByRole('heading', { name: selectedWriting })).toBeVisible();
    await expect(writing.getByRole('listitem')).toHaveCount(3);
    await expect(writing).not.toContainText(/Rilog|SYDE|앰버서더|ambassador/i);
  });
}
