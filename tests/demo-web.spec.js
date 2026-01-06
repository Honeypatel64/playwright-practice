import { test, extect, expect} from '@playwright/test';
import { verify } from 'node:crypto';
import { register } from 'node:module';

test('verify page title', async ({ page }) => { 
    const url = 'https://demowebshop.tricentis.com/'
    await page.goto(url);

    //await expect(page).toHaveTitle('Demo Web Shop');
    await expect(page).toHaveTitle(/Demo Web/);
  
});
test('verify register, login, shopping, wishlist links', async ({ page }) => { 
    const url = 'https://demowebshop.tricentis.com/'
    await page.goto(url);

    const registerLink = page.locator('a.ico-register');
    console.log(registerLink);
    await expect(registerLink).toBeVisible();
  
});




