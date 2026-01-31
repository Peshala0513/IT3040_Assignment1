import { test, expect } from '@playwright/test';

test.describe('Negative UI Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
  });

  test('NUI-01: Textarea is enabled even with empty input', async ({ page }) => {
    await expect(page.locator('textarea')).toBeEnabled();
  });

  test('NUI-02: Large input does not break UI', async ({ page }) => {
    const input = page.locator('textarea');
    await input.fill('a'.repeat(1000));
    await expect(input).toBeVisible();
  });

});
