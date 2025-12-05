// tests/ui/usecase2-form-upload.spec.js
const { test } = require('../../fixtures/auth.fixture');
const { NavigationPage } = require('../../pages/NavigationPage');
const { FormPage } = require('../../pages/FormPage');

test.describe('Use Case 2 - Form with Upload', () => {
  test('build form with textbox + file upload', async ({ authenticatedPage }) => {
    const page = authenticatedPage;
    const nav = new NavigationPage(page);
    const form = new FormPage(page);

    // 1-3. Go to Automation -> Create -> Form…
    await nav.openFormCreate();

    // 4. Create new form
    const formName = `Assignment_Form_${Date.now()}`;
    await form.createFormSkeleton(formName);

    // 5. Add Textbox + Select File fields
    await form.addTextboxAndFileFields();

    // 6. Click each field & verify right-panel interactions
    await form.verifyAndConfigureFields();

    // 7. Enter text + upload document
    await form.fillRuntimeFieldsAndUpload();

    // 8. Save form & assert success
    await form.saveAndAssert();
  });
});
