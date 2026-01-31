import { test, expect } from '@playwright/test';

test.describe('Positive UI Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  test('PUI-01: Input textarea is visible', async ({ page }) => {
    await expect(page.locator('textarea')).toBeVisible();
  });

  test('PUI-02: Page title is correct', async ({ page }) => {
    await expect(page).toHaveTitle(/Singlish/i);
  });

});
