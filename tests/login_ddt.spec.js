
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { LoginPage } from '../pages/LoginPage.js';

// Đọc dữ liệu từ file JSON
const fileUrl = new URL('../test-data/loginData.json', import.meta.url);

const loginData = JSON.parse(
  readFileSync(fileUrl, 'utf8')
);

// Nhóm các Test Cases đăng nhập
test.describe('Login Data-driven Testing', () => {

  // Duyệt từng bộ dữ liệu và tạo Test Case
  loginData.forEach((data) => {

    test(`[${data.testId}] ${data.description}`, async ({ page }) => {

      // Khởi tạo Page Object
      const loginPage = new LoginPage(page);

      // Mở trang Login
      await loginPage.goto();

      // Đăng nhập bằng dữ liệu từ JSON
      await loginPage.login(
        data.username,
        data.password
      );

      // Kiểm tra URL
      await expect(page).toHaveURL(
        `https://the-internet.herokuapp.com${data.expectedUrl}`
      );

      // Kiểm tra Flash Message
      await expect(loginPage.flashMessage).toContainText(
        data.expectedMessage
      );

    });

  });

});
