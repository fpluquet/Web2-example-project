import { test, expect } from '@playwright/test';
import { E2E_USERS, loginAsUser } from './helpers.js';

test.describe('Authentification', () => {
  test('inscription puis arrivée sur les tâches', async ({ page }) => {
    const stamp = Date.now();
    await page.goto('/auth/register.html');
    await page.locator('#regUsername').fill(`user${stamp}`);
    await page.locator('#regEmail').fill(`user${stamp}@example.com`);
    await page.locator('#regPassword').fill('Password123');
    await page.locator('#registerForm button[type="submit"]').click();

    await expect(page).toHaveURL(/\/app\/todos\.html/);
    await expect(page.locator('#appView')).toBeVisible();
  });

  test('connexion avec un compte existant', async ({ page }) => {
    await loginAsUser(page);
    await expect(page.locator('h1')).toHaveText('Mes tâches');
  });

  test('déconnexion renvoie vers la page de connexion', async ({ page }) => {
    await loginAsUser(page);
    await page.locator('#menuButton').click();
    await page.locator('#logoutBtn').click();

    await expect(page).toHaveURL(/\/auth\/login\.html/);
    await expect(page.locator('#loginForm')).toBeVisible();
  });

  test('identifiants invalides affichent une erreur', async ({ page }) => {
    await page.goto('/auth/login.html');
    await page.evaluate(() => localStorage.removeItem('authToken'));
    await page.goto('/auth/login.html');
    await expect(page.locator('#loginForm')).toBeVisible();
    await page.locator('#email').fill(E2E_USERS.user.email);
    await page.locator('#password').fill('WrongPass1');
    await page.locator('#loginForm button[type="submit"]').click();

    await expect(page.locator('#loginMessage')).toBeVisible();
    await expect(page.locator('#loginMessage')).not.toBeEmpty();
    await expect(page).toHaveURL(/\/auth\/login\.html/);
  });
});
