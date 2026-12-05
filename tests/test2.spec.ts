import { test, expect } from '@playwright/test';
import type { BrowserContext, Page } from '@playwright/test';
import applicationConfig from '../config/application.json';
import {FormDataPage, FormPage} from '../pages/FormDataPage';


let context: BrowserContext;
let page: Page;

test.describe("My First Test Suite", () => {

    test.beforeAll(async ({ browser }) => {
        console.log("Before all tests in the suite");
        context = await browser.newContext();
        page = await context.newPage();
        await page.goto(applicationConfig.playwright.testUrl);
    });

    test.afterAll(async () => {
        await context.close();
        console.log("After all tests in the suite");
    });

    test("My first test case", async () => {
      
       await expect(page).toHaveTitle(/Automation Testing Practice/);
      

    });

    test("Fill the form with data", async()=>{
       let formPage= new FormDataPage(page);
       await formPage.enterName("John Doe");
       await formPage.enterEmail("John@gmail.com");
       await formPage.enterAddress("123 Main St, City, Country");

       await expect(formPage.getName()).toBe("John Doe");
       await expect(formPage.getEmail()).toBe("John@gmail.com");
       await expect(formPage.getAddress()).toBe("123 Main St, City, Country");
    })
});

// test.describe("My Second Test Suite", () => {
//     test("My second test case", async ({ page }) => {
//         await page.goto(applicationConfig.playwright.testUrl);
//         await expect(page).toHaveTitle(/Automation Testing Practice/);
//     });
// });
