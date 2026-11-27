
export class CheckboxesPage {
  constructor(page) {
    this.page = page;

    this.checkboxes = page.locator('input[type="checkbox"]');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/checkboxes');
  }

  checkbox(index) {
    return this.checkboxes.nth(index);
  }

  async checkCheckbox(index) {
    await this.checkbox(index).check();
  }

  async uncheckCheckbox(index) {
    await this.checkbox(index).uncheck();
  }
}
