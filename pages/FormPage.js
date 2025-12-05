// pages/FormPage.js
const { expect } = require('@playwright/test');
const path = require('path');

class FormPage {
  constructor(page) {
    this.page = page;

    // ===== CREATE FORM DIALOG =====
    this.dialog = page.getByRole('dialog');

    this.nameInput = this.dialog
      .getByRole('textbox', { name: 'Required' })
      .nth(0);

    this.createButton = this.dialog.getByRole('button', {
      name: /Create|Create & edit/i,
    });

    // ===== FORM DESIGNER =====
    // There is usually a search box on the left palette; fall back to any "Search"
    this.actionsSearch = page.getByPlaceholder('Search actions').or(
      page.getByPlaceholder(/Search/i),
    );

    // palette elements (LEFT SIDE)
    this.textboxPaletteItem = page.getByText('Text Box', { exact: false });
    this.filePaletteItem = page.getByText('Select File', { exact: false });

    // canvas (center design area) – used only for sanity checks
    this.canvas = page.getByText(/Drag a field here|Quick add/i).locator('..');

    // right panel – field config
    this.fieldLabelInput = page.getByRole('textbox', {
      name: /Label|Enter label/i,
    });

    this.fieldPlaceholderInput = page.getByRole('textbox', {
      name: /Placeholder|Enter placeholder/i,
    });

    // preview / runtime fields (for text + file)
    this.runtimeTextInput = page
      .locator('input,textarea')
      .filter({ hasNot: page.locator('[type="file"]') })
      .first();

    this.runtimeFileInput = page.locator('input[type="file"]').first();

    // Save form button (top right)
    this.saveButton = page.getByRole('button', { name: /^Save$/i });

    // upload / save confirmation
    this.toastSuccess = page.getByText(/success|saved|updated/i);
  }

  async createFormSkeleton(formName) {
    await expect(this.nameInput).toBeVisible({ timeout: 30000 });
    await this.nameInput.fill(formName);

    await expect(this.createButton).toBeEnabled({ timeout: 30000 });
    await this.createButton.click();

    // designer visible
    await expect(this.actionsSearch).toBeVisible({ timeout: 60000 });
  }

  async addTextboxAndFileFields() {
    // filter for Text Box
    await this.actionsSearch.fill('Text Box');
    await expect(this.textboxPaletteItem).toBeVisible({ timeout: 30000 });
    await this.textboxPaletteItem.dblclick(); // usually adds to canvas

    // filter for Select File
    await this.actionsSearch.fill('Select File');
    await expect(this.filePaletteItem).toBeVisible({ timeout: 30000 });
    await this.filePaletteItem.dblclick();

    // sanity: both fields visible somewhere (left or canvas)
    await expect(
      this.page.getByText(/Text Box/i).first(),
    ).toBeVisible({ timeout: 60000 });
    await expect(
      this.page.getByText(/Select File/i).first(),
    ).toBeVisible({ timeout: 60000 });
  }

  async verifyAndConfigureFields() {
    // click text box in canvas -> right panel visible
    await this.page.getByText(/Text Box/i).first().click();
    await expect(this.fieldLabelInput).toBeVisible({ timeout: 30000 });

    await this.fieldLabelInput.fill('Name');
    await this.fieldPlaceholderInput.fill('Enter your name');

    // click file field
    await this.page.getByText(/Select File/i).first().click();
    await expect(this.fieldLabelInput).toBeVisible({ timeout: 30000 });
    await this.fieldLabelInput.fill('Upload document');
  }

  async fillRuntimeFieldsAndUpload() {
    // type into textbox on form (if runtime field present)
    await expect(this.runtimeTextInput).toBeVisible({ timeout: 30000 });
    await this.runtimeTextInput.fill('Sample automation text');

    // upload file
    const filePath = path.resolve(__dirname, '../fixtures/sample-upload.txt');
    await this.runtimeFileInput.setInputFiles(filePath);
  }

  async saveAndAssert() {
    await expect(this.saveButton).toBeEnabled({ timeout: 30000 });
    await this.saveButton.click();
    await expect(this.toastSuccess).toBeVisible({ timeout: 60000 });
  }
}

module.exports = { FormPage };
