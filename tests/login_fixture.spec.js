
import { test, expect } from '../fixtures/pageFixtures.js';

test.describe('Login Tests - Custom Fixture', () => {

  test('TC01 - Login thành công', async ({ loginPage, page }) => {
    // Thực hiện đăng nhập với tài khoản hợp lệ
    await loginPage.login(
      'tomsmith',
      'SuperSecretPassword!'
    );

    // Kiểm tra URL sau khi đăng nhập
    await expect(page).toHaveURL(/\/secure$/);

    // Kiểm tra thông báo đăng nhập thành công
    await expect(loginPage.flashMessage)
      .toContainText('You logged into a secure area!');
  });

  test('TC02 - Login thất bại do sai password', async ({ loginPage, page }) => {
    // Thực hiện đăng nhập với password không hợp lệ
    await loginPage.login(
      'tomsmith',
      'WrongPassword!'
    );

    // Kiểm tra vẫn ở trang Login
    await expect(page).toHaveURL(/\/login$/);

    // Kiểm tra thông báo lỗi
    await expect(loginPage.flashMessage)
      .toContainText('Your password is invalid!');
  });

});
