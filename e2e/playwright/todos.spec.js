import { test, expect } from '@playwright/test';
import { loginAsUser } from './helpers.js';

test.describe('Todos', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsUser(page);
  });

  test('créer, cocher, filtrer et supprimer une tâche', async ({ page }) => {
    const title = `Tâche e2e ${Date.now()}`;

    await page.locator('#todoTitle').fill(title);
    await page.locator('#todoForm button[type="submit"]').click();

    const item = page.locator('li.todo-item', { hasText: title });
    await expect(item).toBeVisible();

    await item.locator('input.todo-check').check();
    await expect(item).toHaveClass(/completed/);

    await page.locator('.seg[data-filter="done"]').click();
    await expect(item).toBeVisible();

    await page.locator('.seg[data-filter="active"]').click();
    await expect(item).toHaveCount(0);

    await page.locator('.seg[data-filter="all"]').click();
    await expect(item).toBeVisible();

    await item.locator('button.todo-delete').click();
    await expect(item).toHaveCount(0);
  });
});
