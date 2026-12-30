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
    await expect(page.getByRole('link', { name: 'edmund@huginnmuninnresearch.com' }).first()).toHaveAttribute(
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

  test('opens a case study from the projects index with all sections', async ({ page }) => {
    await page.goto('/projects');
    await page.getByRole('link', { name: 'Pipeline Integrity Predictive Analytics' }).first().click();
    await expect(page).toHaveURL(/\/projects\/pipeline-integrity-predictive-analytics$/);
    await expect(page).toHaveTitle('Pipeline Integrity Predictive Analytics | Huginn // Muninn');
    await expect(page.getByRole('heading', { name: 'Context & constraint' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Approach' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Outcome' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Stack & methods' })).toBeVisible();
  });

  test('shows services, about, accessibility and privacy pages', async ({ page }) => {
    await page.goto('/services');
    await expect(page.getByRole('heading', { name: 'How we can help' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Download capability statement (PDF)' })).toHaveAttribute(
      'href',
      'assets/HuginnMuninnCapabilityStatement.pdf'
    );

    await page.goto('/about');
    await expect(page.getByRole('heading', { name: 'Thought and memory, applied' })).toBeVisible();
    await expect(page.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/edmundgeorgebennett'
    );

    await page.goto('/accessibility');
    await expect(page.getByRole('heading', { name: 'Accessibility statement' })).toBeVisible();
    await page.goto('/privacy');
    await expect(page.getByRole('heading', { name: 'Privacy note' })).toBeVisible();
  });

  test('filters blog articles by theme', async ({ page }) => {
    await page.goto('/blog');
    await expect(page.locator('article.card')).toHaveCount(6);
    await page.getByRole('button', { name: 'Climate' }).click();
    await expect(page.locator('article.card')).toHaveCount(2);
    await expect(page.getByText('2 articles')).toBeVisible();
  });

  test('shows the project enquiry form and discovery files', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('form')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Prepare enquiry email' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'What to include in a first message' })).toBeVisible();

    const sitemap = await page.request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain('https://huginnmuninnresearch.com/services');

    const robots = await page.request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain('Sitemap: https://huginnmuninnresearch.com/sitemap.xml');

    const ogImage = await page.request.get('/assets/og-image.png');
    expect(ogImage.status()).toBe(200);
  });
});
