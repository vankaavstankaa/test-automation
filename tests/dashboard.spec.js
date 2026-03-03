const { test, expect } = require('@playwright/test');

test('dashboard shows revenue chart', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.locator('[data-testid="revenue-chart"]')).toBeVisible();
});

test('dashboard filters by date range', async ({ page }) => {
  await page.goto('/dashboard');
  await page.fill('[data-testid="date-from"]', '2024-01-01');
  await page.fill('[data-testid="date-to"]', '2024-12-31');
  await page.click('[data-testid="apply-filter"]');
  await expect(page.locator('[data-testid="total-revenue"]')).not.toBeEmpty();
});
