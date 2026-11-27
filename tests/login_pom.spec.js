
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('TC01 - Login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(page).toHaveURL(/\/secure$/);
  await expect(loginPage.flashMessage)
    .toContainText('You logged into a secure area!');
});

test('TC02 - Login failed with wrong password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('tomsmith', 'WrongPassword!');

  await expect(page).toHaveURL(/\/login$/);
  await expect(loginPage.flashMessage)
    .toContainText('Your password is invalid!');
});

test('TC03 - Login failed with empty credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('', '');

  await expect(page).toHaveURL(/\/login$/);
  await expect(loginPage.flashMessage)
    .toContainText('Your username is invalid!');
});
