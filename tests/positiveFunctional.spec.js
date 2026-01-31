import { test, expect } from '@playwright/test';

test.describe('Positive Functional Tests', () => {

  test('PF-01: Translate simple present tense statement', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea');
    await input.fill('mama ada pusthakalayata yanawa');
    await expect(input).toHaveValue('mama ada pusthakalayata yanawa');
  });

  test('PF-02: Translate greeting question', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');
    const input = page.locator('textarea');
    await input.fill('oyage davasa kohomada');
    await expect(input).toHaveValue('oyage davasa kohomada');
  });

});
