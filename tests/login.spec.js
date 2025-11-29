// @ts-nocheck
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';


test.describe('Verify all the scenarios on the sauce labs website (only positive)', () => 
{

    let lp;
    test.beforeEach(async ({ page }) => {
        lp = new LoginPage ( page );
    });
    
    
    test('Verify that user should be able to move to the URL', async ({ page }) => {
    
        // let lp = new LoginPage(page); 
        await lp.goToURL();
        
        await expect(page).toHaveTitle('Swag Labs');
        await expect(page).toHaveURL('https://www.saucedemo.com/');
    });

    test('Verify that user is able to login with valid credentials', async ({ page }) => 
    {
        await lp.goToURL();
        await lp.enterUsername('standard_user');
        await lp.enterPassword('secret_sauce');
        await lp.clickSubmitBtn();

        //storing the credentials
        await page.context().storageState({path : 'storageState.json'});

        // ✅ Assertion example
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });
  
});

