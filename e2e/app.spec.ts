import { expect, test } from '@playwright/test';

test.describe('Huginn // Muninn', () => {
  test('shows the home page, navigation, main landmark, and footer', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Huginn // Muninn');
    await expect(page.getByRole('heading', { name: 'We are Huginn // Muninn' })).toBeVisible();
    await expect(page.locator('.navbar-brand')).toContainText('Huginn // Muninn');
    await expect(page.locator('footer.footer')).toContainText('2026');
    await expect(page.locator('main#main-content')).toBeAttached();
  });

  test('navigates to the CV page and renders local images', async ({ page }) => {
    await page.goto('/');
    await page.locator('#navbarNav').getByRole('link', { name: 'CV', exact: true }).click();
    await expect(page).toHaveURL(/\/cv$/);
    await expect(page).toHaveTitle('CV | Huginn // Muninn');
    await expect(page.getByRole('heading', { name: /Dr\. Edmund Bennett, PhD MMATH/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute(
      'href',
      'assets/EdmundBennettCv_20250516.pdf'
    );
    await expect
      .poll(() =>
        page.locator('img.profile-image').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)
      )
      .toBe(true);
  });

  test('shows project and blog content instead of scaffolding', async ({ page }) => {
    await page.goto('/projects');
    await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
    await expect(page.locator('article.card').first()).toBeVisible();

    await page.goto('/blog');
    await expect(page.getByRole('heading', { name: 'Writing & Articles' })).toBeVisible();
    await expect(page.locator('article.card').first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Browse all articles at Rock Paper Science' })).toHaveAttribute(
      'href',
      'https://rockpaperscience.co.uk/meta'
    );
  });

  test('shows contact details with a mailto link', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.getByRole('heading', { name: 'Contact Details' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'edmund@huginnmuninnresearch.com' })).toHaveAttribute(
      'href',
      'mailto:edmund@huginnmuninnresearch.com'
    );
  });

  test('shows the 404 page for unknown routes', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page).toHaveTitle('Page Not Found | Huginn // Muninn');
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Return to the home page' })).toBeVisible();
  });

  test('collapses the mobile navbar after selecting a link', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Toggle navigation' }).click();
    await expect(page.locator('#navbarNav')).toHaveClass(/show/);
    await page.locator('#navbarNav').getByRole('link', { name: 'Projects', exact: true }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.locator('#navbarNav')).not.toHaveClass(/show/);
  });

  test('applies the global stylesheet without CSP errors', async ({ page }) => {
    const cspErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error' && message.text().includes('Content Security Policy')) {
        cspErrors.push(message.text());
      }
    });

    await page.goto('/');
    const stylesheets = await page.evaluate(() =>
      [...document.styleSheets]
        .filter((sheet) => sheet.href)
        .map((sheet) => ({ media: sheet.media.mediaText, rules: sheet.cssRules.length }))
    );
    expect(stylesheets.length).toBeGreaterThan(0);
    expect(stylesheets.every((sheet) => sheet.media === '' || sheet.media === 'all')).toBe(true);
    expect(await page.locator('nav.navbar').evaluate((nav) => getComputedStyle(nav).display)).toBe('flex');
    expect(cspErrors).toEqual([]);
  });
});
