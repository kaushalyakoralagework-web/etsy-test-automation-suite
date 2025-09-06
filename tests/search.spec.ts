import { test, expect } from '@playwright/test';

test('Search for handmade mug on Etsy', async ({ page }) => {
  await page.goto('/');
  await page.fill('input[data-id="search-query"]', 'handmade mug');
  await page.click('button[value="Search"]');

  await expect(page).toHaveURL(/search/);
  await expect(page.locator('h1')).toContainText('handmade mug');
});
