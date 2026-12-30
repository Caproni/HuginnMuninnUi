import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = [
  '/',
  '/services',
  '/projects',
  '/projects/pipeline-integrity-predictive-analytics',
  '/projects/unknown-slug',
  '/blog',
  '/about',
  '/cv',
  '/contact',
  '/accessibility',
  '/privacy',
  '/does-not-exist'
];

for (const route of routes) {
  test(`has no accessibility violations on ${route}`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('main#main-content h1')).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
