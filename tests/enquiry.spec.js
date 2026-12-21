import { test, expect } from '@playwright/test';

test('admission enquiry modal validates required fields', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');

  await page.getByRole('button', { name: 'Explore Admissions' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();

  await page.getByRole('button', { name: 'Validate Enquiry' }).click();
  await expect(page.getByText('Parent/Guardian name is required.')).toBeVisible();
  await expect(page.getByText('Enter a valid 10-digit Indian mobile number.')).toBeVisible();
});

