import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page).toHaveTitle(/Demo Web/); 
  //register link
  const registerLink = page.locator('a.ico-register');
  await expect(registerLink).toBeVisible();
  await expect(registerLink).toHaveText('Register');


  //login link
  const loginLink = page.locator('a.ico-login');
    // await page.getByRole('link', { name: 'Log in' }).click();
  await expect(loginLink).toBeVisible();
  await expect(loginLink).toHaveText('Log in');


  // await page.getByRole('link', { name: 'Shopping cart (0)' }).click();
  const shoppingCartLink = getByRole('link', { name: 'Shopping cart (0)' });
   await expect(shoppingCartLink).toBeVisible();
  //await expect(loginLink).toHaveText('Shopping cart (0)');

  // await page.getByRole('link', { name: 'Wishlist (0)' }).click();


});