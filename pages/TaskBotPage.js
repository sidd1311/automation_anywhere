// pages/TaskBotPage.js
const { expect } = require('@playwright/test');

class TaskBotPage {
  constructor(page) {
    this.page = page;

    // ===== CREATE TASK BOT DIALOG =====
    this.nameInput = page
      .getByRole('dialog')
      .getByRole('textbox', { name: 'Required' })
      .nth(0);

    this.createButton = page
      .getByRole('dialog')
      .getByRole('button', { name: 'Create & edit' });

    // ===== EDITOR – LEFT "Actions" PANE =====
    this.actionsSearch = page.getByPlaceholder('Search actions');

    // we'll target any text "Message box" after search
    this.messageBoxAction = page.getByText('Message box', { exact: true });

    // ===== RIGHT PANE – "Message box" DETAILS =====
    this.messageTitleInput = page.getByRole('textbox', {
      name: /Enter the message box window title/i,
    });

    this.messageTextInput = page.getByRole('textbox', {
      name: /Enter the message to display/i,
    });

    // top Save button
    this.saveButton = page.getByRole('button', { name: /^Save$/i });

    // toast/banner
    this.toastSuccess = page.getByText(/successfully|saved/i);
  }

  // ===== STEPS =====

  async createTaskBotSkeleton(name) {
    await expect(this.nameInput).toBeVisible({ timeout: 30000 });
    await this.nameInput.fill(name);

    await expect(this.createButton).toBeEnabled({ timeout: 30000 });
    await this.createButton.click();

    await expect(this.actionsSearch).toBeVisible({ timeout: 60000 });
  }

  async addMessageBoxAction() {
    await expect(this.actionsSearch).toBeVisible({ timeout: 60000 });
    await this.actionsSearch.fill('Message box');

    // left panel now shows "Message box" group + child
    const msgItem = this.messageBoxAction.last();

    await expect(msgItem).toBeVisible({ timeout: 60000 });

    // double-click to add to flow
    await msgItem.dblclick();

    // wait till a Message box node appears in canvas
    await expect(
      this.page.getByText('Message box', { exact: false }).nth(1)
    ).toBeVisible({ timeout: 60000 });
  }

  async configureMessageBox(title, msg) {
    // right panel opens when node is selected
    await expect(this.messageTitleInput).toBeVisible({ timeout: 60000 });

    await this.messageTitleInput.fill(title);
    await this.messageTextInput.fill(msg);

    await expect(this.messageTitleInput).toHaveValue(title);
    await expect(this.messageTextInput).toHaveValue(msg);
  }

  async saveAndAssert() {
    await expect(this.saveButton).toBeEnabled({ timeout: 60000 });
    await this.saveButton.click();

    await expect(this.toastSuccess).toBeVisible({ timeout: 60000 });
  }
}

module.exports = { TaskBotPage };
