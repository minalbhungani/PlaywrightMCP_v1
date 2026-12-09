import { test, expect } from '@playwright/test'
import { LoginPage } from '../Pages/loginPage';
import { InventoryPage } from '../Pages/inventoryPage';
import LoginData from '../test-data/LoginData.json';

test('Login Tests', async({page}) => {
        
      const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();

    })

    test('invalid login test', async({page}) => {

        const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.invalid_user.username, LoginData.invalid_user.password);
        await loginPage.verifyLoginFailure();
    })

    test('inventory page test', async({page}) => {
        const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();

        const inventoryPage = new InventoryPage(page);
        await inventoryPage.additemToCart();
    })
