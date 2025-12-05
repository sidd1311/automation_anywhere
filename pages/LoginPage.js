// pages/LoginPage.js
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton   = page.getByRole('button', { name: 'Log in' });
  }

  async goto() {
    await this.page.goto(
      'https://community.cloud.automationanywhere.digital/#/login'
    );
    await this.page.waitForLoadState('domcontentloaded');
  }

// pages/LoginPage.js

  async login(username, password) {
    await this.goto();

    await this.usernameInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.usernameInput.fill(username);

    await this.passwordInput.waitFor({ state: 'visible', timeout: 15000 });
    await this.passwordInput.fill(password);

    await expect(this.loginButton).toBeEnabled({ timeout: 15000 });
    await this.loginButton.click();

    // ✅ only the left nav link "Automation"
    const automationLink = this.page.getByRole('link', {
      name: 'Automation',
      exact: true,
    });

    await automationLink.waitFor({ state: 'visible', timeout: 60000 });
  }

}

module.exports = { LoginPage };
  