import { expect } from '@playwright/test';
import { E2E_USERS } from '../credentials.js';

export { E2E_USERS };

/** Connexion via le formulaire UI. */
export async function loginAs(page, { email, password }) {
  await page.goto('/auth/login.html');
  await page.evaluate(() => localStorage.removeItem('authToken'));
  await page.goto('/auth/login.html');
  await expect(page.locator('#loginForm')).toBeVisible();
  await page.locator('#email').fill(email);
  await page.locator('#password').fill(password);
  await page.locator('#loginForm button[type="submit"]').click();
  await expect(page).toHaveURL(/\/app\/todos\.html/);
  await expect(page.locator('#appView')).toBeVisible();
}

export async function loginAsUser(page) {
  await loginAs(page, E2E_USERS.user);
}

export async function loginAsAdmin(page) {
  await loginAs(page, E2E_USERS.admin);
}
