 class LoginPage {
    constructor(page) {
      this.page = page;
      this.usernameInput = page.locator('[data-test="username"]');
      this.passwordInput = page.locator('[data-test="password"]');
      this.loginButton = page.locator('[data-test="login-button"]');
      this.errorMessage = page.locator('.error-message-container');
    }
  
    async goto() {
      await this.page.goto(process.env.BASE_URL);
    }
  
    async login(username, password) {
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    }
  
    async isLoggedIn() {
      await this.page.waitForURL(/\/inventory/);
      return true;
    }
  }
  module.exports = LoginPage;