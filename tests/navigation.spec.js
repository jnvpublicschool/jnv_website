import { test, expect } from '@playwright/test';

test('mobile navigation drawer opens and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const openBtn = page.getByRole('button', { name: 'Open navigation menu' });
  await expect(openBtn).toBeVisible();
  await openBtn.click();

  const dialog = page.getByRole('dialog', { name: 'Mobile navigation' });
  await expect(dialog).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

