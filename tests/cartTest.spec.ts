import {test, expect} from '@playwright/test';
import { LoginPage } from '../Pages/loginPage';
import { InventoryPage } from '../Pages/inventoryPage'; 
import { CartPage } from '../Pages/cartPage';

test('Cart Tests', async({page}) => {
    const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();   
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.additemToCart();   

    const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.verifyCartItem();
    await cartPage.removeItemFromCart();
        
})
test('Go to checkout test', async({page}) => {
    const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();   
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.additemToCart(); 

    const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.proceedToCheckout();
})
test('Continue shopping test', async({page}) => {
    const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');         
    await loginPage.verifyLoginSuccess();
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.additemToCart();  
    
    const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
})
    
