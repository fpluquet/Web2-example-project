import { test, expect } from '@playwright/test';
import { loginAsAdmin, loginAsUser } from './helpers.js';

test.describe('Accès admin', () => {
  test('un admin voit la page utilisateurs', async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto('/app/admin.html');
    await expect(page.locator('#appView')).toBeVisible();
    await expect(page.locator('#usersTableBody tr').first()).toBeVisible();

    await page.locator('#menuButton').click();
    await expect(page.locator('#menuAdmin')).toBeVisible();
  });

  test('un utilisateur normal est renvoyé vers les tâches', async ({ page }) => {
    await loginAsUser(page);
    await page.goto('/app/admin.html');
    await expect(page).toHaveURL(/\/app\/todos\.html/);
  });
});
