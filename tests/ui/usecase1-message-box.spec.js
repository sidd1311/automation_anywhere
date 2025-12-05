const { test, expect } = require('../../fixtures/auth.fixture');
const { NavigationPage } = require('../../pages/NavigationPage');
const { TaskBotPage } = require('../../pages/TaskBotPage');

test.describe('Use Case 1 - Message Box Task Bot', () => {
  test('create message box task E2E', async ({ authenticatedPage }) => {
    const page = authenticatedPage;
    const nav = new NavigationPage(page);
    const taskBot = new TaskBotPage(page);

    await nav.openTaskBotCreate();

    await expect(taskBot.nameInput).toBeVisible();
    await expect(taskBot.createButton).toBeVisible();

    const botName = `Assignment_MessageBox_${Date.now()}`;
    await taskBot.createTaskBotSkeleton(botName);

    await taskBot.addMessageBoxAction();
    await taskBot.configureMessageBox(
      'Test Title',
      'Hello from automated test',
      'OK'
    );

    await taskBot.saveAndAssert();
  });
});
