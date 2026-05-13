import { test, expect } from '@playwright/test';

test('login to The Internet with valid credentials', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');

  await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  await page.getByRole('button', { name: ' Login' }).click();

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
});