
import { test, expect } from '../fixtures/pageFixtures.js';

import registerData from '../test-data/registerData.json'
    with { type: 'json' };

test.describe('Customer Registration', () => {

    test.afterEach(async ({}, testInfo) => {
        console.log(`Test case: ${testInfo.title}`);
        console.log(`Trạng thái: ${testInfo.status}`);
    });

    registerData.testCases.forEach((data) => {

        test(`[${data.id}] ${data.name}`, async ({
            registerPage
        }) => {

            // 1. Mở trang đăng ký
            await registerPage.goto();

            // 2. Lấy dữ liệu cố định từ JSON
            const user = {
                ...registerData.commonData,
                ...data.data
            };

            // 3. Nhập thông tin đăng ký
            await registerPage.fillRegistrationForm(user);

            // 4. Kiểm tra giá trị các trường cần test
            if (data.checkFields) {
                for (const field of data.checkFields) {
                    await expect(registerPage.getField(field))
                        .toHaveValue(user[field]);
                }
            }

            // 5. Nhấn nút Đăng ký
            await registerPage.clickRegister();

            // 6. Xác định thông báo thành công
            const successMessage = registerPage.getMessage({
                successMessage: registerData.successMessage
            });

            // 7. Xử lý trường hợp đăng ký thất bại
            if (data.type === 'negative') {

                const errorMessage = registerPage.getMessage({
                    errorMessage: data.expected
                });

                // Chờ thông báo lỗi hoặc popup tạo tài khoản
                await expect(
                    errorMessage.filter({ visible: true })
                        .or(registerPage.createAccountButton
                            .filter({ visible: true }))
                        .first()
                ).toBeVisible();

                // Nhấn Tạo tài khoản nếu popup xuất hiện
                if (await registerPage.createAccountButton.isVisible()) {
                    await registerPage.clickCreateAccount();
                }

                // Kiểm tra đúng thông báo lỗi mong đợi
                await expect(errorMessage).toBeVisible();

                // Kiểm tra không đăng ký thành công
                await expect(successMessage).not.toBeVisible();

            }

            // 8. Xử lý trường hợp đăng ký thành công
            else if (data.type === 'positive') {

                // Kiểm tra popup tạo tài khoản
                await expect(registerPage.createAccountButton)
                    .toBeVisible();

                // Nhấn nút Tạo tài khoản
                await registerPage.clickCreateAccount();

                // Kiểm tra thông báo đăng ký thành công
                await expect(successMessage).toBeVisible();

            } else {

                throw new Error(
                    `Loại test không hợp lệ: ${data.type}`
                );

            }

        });

    });

});
