 class CheckoutPage {
    constructor(page) {
      this.page = page;
      this.firstNameInput = page.locator('[data-test="firstName"]');
      this.lastNameInput = page.locator('[data-test="lastName"]');
      this.postalCodeInput = page.locator('[data-test="postalCode"]');
      this.continueButton = page.locator('[data-test="continue"]');
      this.finishButton = page.locator('[data-test="finish"]');
      this.successMessage = page.locator('.title');
    }
  
    async fillShippingInfo(firstName, lastName, postalCode) {
      await this.firstNameInput.fill(firstName);
      await this.lastNameInput.fill(lastName);
      await this.postalCodeInput.fill(postalCode);
    }
  
    async continue() {
      await this.continueButton.click();
    }
  
    async finish() {
      await this.finishButton.click();
    }
  
    async isSuccess() {
      // You MUST wrap the locator in expect()
      await this.successMessage.waitFor({ state: 'visible' });
      return true;
  }
  }
  module.exports = CheckoutPage;