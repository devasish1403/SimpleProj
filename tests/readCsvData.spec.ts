import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {readCSVFile} from '../utils/csvReader';


const loginData = readCSVFile('test-data/loginCSV.csv');

loginData.forEach((data :any)=>{

    if(!data.run)return;
    test(`login with ${data.username}`, async ({page}) => {

        const loginPage = new LoginPage(page);
        await page.goto(data.sauseurl);
        await loginPage.login(data.username, data.password);
        if(data.expectedResult === 'success') {
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        }
        else
        {
            await expect(loginPage.errorMessage).toBeVisible();
        }
    });
});

