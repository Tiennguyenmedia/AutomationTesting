
import { test, expect } from '@playwright/test';
import { CheckboxesPage } from '../pages/CheckboxesPage.js';

test('TC04 - Verify checkbox states', async ({ page }) => {
  const checkboxesPage = new CheckboxesPage(page);

  await checkboxesPage.goto();

  // Check initial states
  await expect(checkboxesPage.checkbox(0)).not.toBeChecked();
  await expect(checkboxesPage.checkbox(1)).toBeChecked();

  // Perform actions
  await checkboxesPage.checkCheckbox(0);
  await checkboxesPage.uncheckCheckbox(1);

  // Check states after actions
  await expect(checkboxesPage.checkbox(0)).toBeChecked();
  await expect(checkboxesPage.checkbox(1)).not.toBeChecked();
});
