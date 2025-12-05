const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
require('dotenv').config();

const test = base.test.extend({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(process.env.AA_USERNAME, process.env.AA_PASSWORD);
    await use(page);
  },
});

const expect = base.expect;

module.exports = { test, expect };
