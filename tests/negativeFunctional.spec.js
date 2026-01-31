import { test, expect } from '@playwright/test';

test.describe('Negative Functional Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  test('NF-01: Submit empty input', async ({ page }) => {
    const input = page.locator('textarea');
    await input.fill('');
    await expect(input).toHaveValue('');
  });

  test('NF-02: Enter numbers only', async ({ page }) => {
    const input = page.locator('textarea');
    await input.fill('123456789');
    await expect(input).toHaveValue('123456789');
  });

});
