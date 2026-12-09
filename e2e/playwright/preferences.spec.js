import { test, expect } from '@playwright/test';
import { loginAsUser } from './helpers.js';

test.describe('Préférences', () => {
  test('mettre à jour le nom d\'utilisateur', async ({ page }) => {
    await loginAsUser(page);
    await page.goto('/app/preferences.html');
    await expect(page.locator('#appView')).toBeVisible();

    const newName = `alice${Date.now().toString().slice(-4)}`;
    await page.locator('#profileUsername').fill(newName);
    await page.locator('#profileForm button[type="submit"]').click();

    await expect(page.locator('#toast')).toBeVisible();
    await page.locator('#menuButton').click();
    await expect(page.locator('#menuUsername')).toHaveText(newName);
  });
});
