// pages/NavigationPage.js
const { expect } = require('@playwright/test');

class NavigationPage {
  constructor(page) {
    this.page = page;

    // Left nav
    this.automationMenu = page.getByRole('link', {
      name: 'Automation',
      exact: true,
    });

    // "Create" inside Files and folders region
    this.createDropdown = page
      .getByRole('region', { name: /Files and folders/i })
      .getByRole('button', { name: 'Create', exact: true });

    // Task Bot… option
    this.taskBotButton = page.getByRole('button', { name: /Task Bot/i });

    // Form… option
    this.formButton = page.getByRole('button', { name: /Form/i });
  }

  async openTaskBotCreate() {
    await this.automationMenu.click();
    await expect(this.createDropdown).toBeVisible({ timeout: 15000 });
    await this.createDropdown.click();
    await expect(this.taskBotButton).toBeVisible({ timeout: 15000 });
    await this.taskBotButton.click();
  }

  async openFormCreate() {
    await this.automationMenu.click();
    await expect(this.createDropdown).toBeVisible({ timeout: 15000 });
    await this.createDropdown.click();
    await expect(this.formButton).toBeVisible({ timeout: 15000 });
    await this.formButton.click();
  }
}

module.exports = { NavigationPage };
