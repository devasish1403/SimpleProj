import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import loginData from '../test-data/loginData.json';

test.describe('Login Tests', () => {
    test('Valid Login Test', async ({page}) => {
        const loginPage = new LoginPage(page);
        await page.goto(loginData.validCredentials.sauseurl);
        await loginPage.login(loginData.validCredentials.username, loginData.validCredentials.password);
        // Add assertions here
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    test('Invalid Login Test', async ({page}) => {
        const loginPage1 = new LoginPage(page);
        await page.goto(loginData.inValidCredentials.sauseurl);
        await loginPage1.login(loginData.inValidCredentials.username, loginData.inValidCredentials.password);
        const errorMessage = await loginPage1.getErrorMessage();
        await expect(errorMessage).toBe('Epic sadface: Username and password do not match any user in this service');
        
    }); 
    
})
