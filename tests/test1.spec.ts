import { test, expect } from '@playwright/test';
const config = require('../config/application.json');


test.describe("My First Test Suite", () => {

    test("My first test case", async ({ page }) => {
        await page.goto(config.playwright.baseUrl);
        await expect(page).toHaveTitle(/Playwright/);
    });
});
