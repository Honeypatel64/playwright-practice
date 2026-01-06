import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
  await expect(page.locator('h1')).toContainText('Register');
  await expect(page.locator('body')).toContainText('Your Personal Details');
  await page.getByRole('radio', { name: 'Female' }).check();
   await page.getByRole('button', { name: 'Register' }).click();
 
  await expect(page.getByText('First name is required.')).toBeVisible();
  await expect(page.getByText('Last name is required.')).toBeVisible();
  await expect(page.getByText('Email is required.')).toBeVisible();
  await expect(page.getByText('Password is required.').first()).toBeVisible();
  await expect(page.getByText('Password is required.').nth(1)).toBeVisible();
  await page.getByRole('textbox', { name: 'First name:' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('honey');
  await page.getByRole('textbox', { name: 'Last name:' }).click();
  await page.getByRole('textbox', { name: 'Last name:' }).fill('patel');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('hjp640901@gmail.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('Hjp@6498');
  await page.getByRole('textbox', { name: 'Confirm password:' }).click();
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('Hjp@6498');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.locator('body')).toContainText('Your registration completed');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.locator('body')).toContainText('Log out');
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.locator('body')).toContainText('Log in');
});