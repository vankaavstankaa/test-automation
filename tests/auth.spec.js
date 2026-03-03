const { test, expect } = require('@playwright/test');

test('admin can access dashboard', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.locator('h1')).toContainText('Admin Dashboard');
});

test('admin can view user list', async ({ page }) => {
  await page.goto('/users');
  await expect(page.locator('table')).toBeVisible();
  const rows = page.locator('table tbody tr');
  await expect(rows).toHaveCount(10);
});
