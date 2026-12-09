import{test,expect}from '@playwright/test'
import { LoginPage } from '../Pages/loginPage';
import { InventoryPage } from '../Pages/inventoryPage';

test('Inventory Tests', async({page}) => {
    const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();   
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.additemToCart();
})
test('Remove item from cart test', async({page}) => {
    const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();   
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.additemToCart();
    await inventoryPage.removeItemFromCart();
})