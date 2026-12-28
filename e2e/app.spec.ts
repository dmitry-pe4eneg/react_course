import { test, expect } from '@playwright/test';

test('add two different items, open cart and increase quantity to 2', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('article')
    .filter({ hasText: '#2Mens Casual Premium Slim' })
    .getByRole('button')
    .click();
  await page
    .getByRole('article')
    .filter({ hasText: '#3Mens Cotton Jacket$55.99Add' })
    .getByRole('button')
    .click();
  await page.getByText('Cart2 / $').click();
  await page.getByText('Cart2 / $').check();
  await page.getByRole('button', { name: '+' }).first().click();
  await expect(page.getByText('$44.6')).toBeVisible();
  await expect(page.getByText('$100.59')).toBeVisible();
});

test('toggle theme from light(default) to dark', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await expect(page.getByText('Switch to Light')).toBeVisible();
});
