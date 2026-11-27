
export class RegisterPage {
  constructor(page) {
    this.page = page;

    this.url =
      'http://113.171.152.49:8080/EBankingWebsite/faces/registry.xhtml';

    // ===== INPUT LOCATORS =====

    this.username = page.locator('[id="j_idt9:soucre"]');
    this.password = page.locator('[id="j_idt9:pwd1"]');
    this.confirmPassword = page.locator('[id="j_idt9:pwd2"]');
    this.fullName = page.locator('[id="j_idt9:key"]');
    this.phone = page.locator('[id="j_idt9:phone"]');
    this.dateOfBirth = page.locator('[id="j_idt9:mask_input"]');
    this.idNumber = page.locator('[id="j_idt9:cmnd"]');
    this.email = page.locator('[id="j_idt9:email"]');

    // ===== GENDER LOCATORS =====

    this.male = page.getByText('Nam', { exact: true });
    this.female = page.getByText('Nữ', { exact: true });

    this.genderOptions = page.locator('input[type="radio"]');

    // ===== CITY LOCATOR =====

    this.cityDropdown = page.locator('.ui-selectonemenu').first();

    // ===== BUTTON LOCATORS =====

    this.registerButton = page.getByRole('button', {
      name: /Đăng k(?:ý|y\u0301)/i
    });

    this.createAccountButton = page.locator(
      'input[type="submit"][name="j_idt9:j_idt30"]'
    );
  }

  // ===== ACTION METHODS =====

  // Mở trang đăng ký
  async goto() {
    await this.page.goto(this.url);
  }

  // Chọn giới tính
  async selectGender(gender) {
    if (gender === 'Nam') {
      await this.male.click();
    } else if (gender === 'Nữ') {
      await this.female.click();
    } else {
      throw new Error(`Giới tính không hợp lệ: ${gender}`);
    }
  }

  // Chọn tỉnh/thành phố
  async selectCity(city) {
    await this.cityDropdown.click();

    await this.page
      .locator('.ui-selectonemenu-item')
      .filter({ hasText: city })
      .filter({ visible: true })
      .first()
      .click();
  }

  // Nhập thông tin đăng ký từ Test Data
  async fillRegistrationForm(data) {
    await this.username.fill(data.username);
    await this.password.fill(data.password);
    await this.confirmPassword.fill(data.confirmPassword);
    await this.fullName.fill(data.fullName);
    await this.phone.fill(data.phone);

    await this.dateOfBirth.fill(data.dateOfBirth);
    await this.dateOfBirth.press('Tab');

    // Chỉ chọn giới tính khi có dữ liệu
    if (data.gender) {
      await this.selectGender(data.gender);
    }

    // Chỉ chọn tỉnh/thành phố khi có dữ liệu
    if (data.city) {
      await this.selectCity(data.city);
    }

    await this.idNumber.fill(data.idNumber);
    await this.email.fill(data.email);
  }

  // Nhấn nút Đăng ký
  async clickRegister() {
    await this.registerButton.click();
  }

  // Nhấn nút Tạo tài khoản trong popup
  async clickCreateAccount() {
    await this.createAccountButton.click();
  }

  // Nhập thông tin và nhấn Đăng ký
  async register(data) {
    await this.fillRegistrationForm(data);
    await this.clickRegister();
  }

  // ===== LOCATOR METHODS =====

  // Lấy thông báo từ Expected Result trong JSON
  getMessage(expected) {
    // Thông báo lỗi chính xác
    if (expected.errorMessage) {
      return this.page.getByText(
        expected.errorMessage,
        { exact: true }
      );
    }

    // Thông báo lỗi theo Regular Expression
    if (expected.errorPattern) {
      return this.page.getByText(
        new RegExp(expected.errorPattern, 'i')
      );
    }

    // Thông báo đăng ký thành công
    if (expected.successMessage) {
      return this.page.getByText(
        expected.successMessage,
        { exact: true }
      );
    }

    throw new Error('Thiếu Expected Result trong Test Data');
  }

  // Lấy Locator theo tên trường trong JSON
  getField(fieldName) {
    const fields = {
      username: this.username,
      password: this.password,
      confirmPassword: this.confirmPassword,
      fullName: this.fullName,
      phone: this.phone,
      dateOfBirth: this.dateOfBirth,
      idNumber: this.idNumber,
      email: this.email,
      gender: this.genderOptions,
      city: this.cityDropdown
    };

    if (!Object.hasOwn(fields, fieldName)) {
      throw new Error(`Không tìm thấy field: ${fieldName}`);
    }

    return fields[fieldName];
  }
}
