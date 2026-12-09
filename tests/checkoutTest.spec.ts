//This test is used to test the checkout functionality of the application. It uses the pageObjectFixture to access 
// the inventoryPage, cartPage, and checkoutPage fixtures and perform the checkout actions. 
// The test includes multiple scenarios such as successful checkout, 
// checkout with missing information, and canceling the checkout process. 
// Each scenario verifies the expected behavior and error messages as applicable. 
// The test can be run after the authentication setup test to ensure that the user is logged in and the storage state 
// is available for these tests.


//import {test,expect} from '@playwright/test'
import { test, expect} from '../fixtures/pageObjectFixture';

/*import { LoginPage } from '../Pages/loginPage';
import { InventoryPage } from '../Pages/inventoryPage';
import { CartPage } from '../Pages/cartPage';   
import { CheckoutPage } from '../Pages/checkoutPage';
*/

//import LoginData from '../test-data/LoginData.json';

import CheckoutData from '../test-data/CheckoutData.json';


test('Checkout Tests', async({page,inventoryPage,cartPage,checkoutPage}) => {
    /* const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
    await loginPage.verifyLoginSuccess();  
    */

    //const inventoryPage = new InventoryPage(page);
    await page.goto('https://www.saucedemo.com/inventory.html')
    await inventoryPage.additemToCart();   

   // const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.proceedToCheckout();

    //const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCheckoutInformation(CheckoutData.first_name, CheckoutData.last_name, CheckoutData.postal_code);
    await checkoutPage.verifyCheckoutSuccess();
    
})
test('Checkout with missing first name test', async({page,inventoryPage,cartPage,checkoutPage}) => {
   /* const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
    await loginPage.verifyLoginSuccess();    
*/
    //const inventoryPage = new InventoryPage(page);
    await page.goto('https://www.saucedemo.com/inventory.html')
    await inventoryPage.additemToCart();
    //const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.proceedToCheckout(); 
   // const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCheckoutInformation(CheckoutData.empty_first_name, CheckoutData.last_name, CheckoutData.postal_code);
    await checkoutPage.verifyCheckoutFail();
    await expect(checkoutPage.error).toContainText('Error: First Name is required');
    console.log('Checkout with missing information test passed');
    
})
test('Checkout with missing postal code test', async({page,inventoryPage,cartPage,checkoutPage}) => {
   /* const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
    await loginPage.verifyLoginSuccess();
    
    */
   //const inventoryPage = new InventoryPage(page); 
   await page.goto('https://www.saucedemo.com/inventory.html')             
    await inventoryPage.additemToCart();
    
   // const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.proceedToCheckout();


    //const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCheckoutInformation(CheckoutData.first_name, CheckoutData.last_name, CheckoutData.invalid_postal_code);
    await checkoutPage.verifyCheckoutFail();
    await expect(checkoutPage.error).toContainText('Error: Postal Code is required');
    console.log('Checkout with missing information test passed');
})


 test('Checkout with missing last name test', async({page,inventoryPage,cartPage,checkoutPage}) => {
    /* const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();   
    
    */
    //const inventoryPage = new InventoryPage(page);              
   
    await page.goto('https://www.saucedemo.com/inventory.html')
     await inventoryPage.additemToCart();
    //const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.proceedToCheckout();
    //const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCheckoutInformation(CheckoutData.empty_first_name, CheckoutData.empty_last_name, CheckoutData.postal_code);
    await checkoutPage.verifyCheckoutFail();
    await expect(checkoutPage.error).toContainText('Error: First Name is required');
    console.log('Checkout with missing information test passed');
})
test('Cancel checkout test', async({page,inventoryPage,cartPage,checkoutPage}) => { 
  /*  const  loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
    await loginPage.verifyLoginSuccess();  
    
    */
    //const inventoryPage = new InventoryPage(page);  

    
    await page.goto('https://www.saucedemo.com/inventory.html')
     await inventoryPage.additemToCart();
  //  const cartPage = new CartPage(page);
    await cartPage.navigateToCart();
    await cartPage.proceedToCheckout();

    //const checkoutPage = new CheckoutPage(page);
    await checkoutPage.cancelCheckout();
    await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
    console.log('Cancel checkout test passed');
})
