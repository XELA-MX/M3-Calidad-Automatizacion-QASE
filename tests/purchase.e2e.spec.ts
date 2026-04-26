import { test, expect } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';

test(qase(3, 'Compra exitosa en Saucedemo con checkout completo'), async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
  await expect(addToCartButton).toBeVisible();
  await addToCartButton.click();

  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');

  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Emilio');
  await page.locator('[data-test="lastName"]').fill('Peralta');
  await page.locator('[data-test="postalCode"]').fill('64000');
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="finish"]')).toBeVisible();
  await page.locator('[data-test="finish"]').click();
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});
