
import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { CheckboxesPage } from '../pages/CheckboxesPage.js';
import { RegisterPage } from '../pages/RegisterPage.js';

export const test = base.extend({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  checkboxesPage: async ({ page }, use) => {
    await use(new CheckboxesPage(page));
  },

  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  }

});

export { expect } from '@playwright/test';
