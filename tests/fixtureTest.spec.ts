import {test, expect} from '../fixtures/pageObjectFixture';
import LoginData  from '../test-data/LoginData.json';
import CheckoutData from '../test-data/CheckoutData.json';

test('Login Tests', async({page, loginPage}) => {
        
     // const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();

    })

    test('inventory page test', async({page, loginPage, inventoryPage}) => {
        // const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();   

        // const inventoryPage = new InventoryPage(page);
        await inventoryPage.additemToCart();
    })

    
    test('Cart Tests', async({page, loginPage, inventoryPage, cartPage}) => {
        // const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();   
        // const inventoryPage = new InventoryPage(page);
        await inventoryPage.additemToCart();   
    
      //  const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.verifyCartItem();
        await cartPage.removeItemFromCart();
            
    })
    test('Go to checkout test', async({page, loginPage, inventoryPage, cartPage}) => {
      //  const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();  

        //const inventoryPage = new InventoryPage(page);
        await inventoryPage.additemToCart(); 
    
       // const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.proceedToCheckout();
    })

    test('Continue shopping test', async({page, loginPage, inventoryPage, cartPage}) => {
        // const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);         
        await loginPage.verifyLoginSuccess();
        // const inventoryPage = new InventoryPage(page);
        await inventoryPage.additemToCart();  
        
        // const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.continueShopping();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    })

    test('Checkout Tests', async({page, loginPage, inventoryPage, cartPage, checkoutPage}) => {
        // const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();  
    
        // const inventoryPage = new InventoryPage(page);
        await inventoryPage.additemToCart();   
    
        // const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.proceedToCheckout();
    
      //  const checkoutPage = new CheckoutPage(page);
        await checkoutPage.fillCheckoutInformation(CheckoutData.first_name, CheckoutData.last_name, CheckoutData.postal_code);
        await checkoutPage.verifyCheckoutSuccess();
        
    })
    test('Checkout with missing first name test', async({page, loginPage, inventoryPage, cartPage, checkoutPage}) => {
        // const  loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();       
        // const inventoryPage = new InventoryPage(page);
        await inventoryPage.additemToCart();
        //const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.proceedToCheckout(); 
      //  const checkoutPage = new CheckoutPage(page);
        await checkoutPage.fillCheckoutInformation(CheckoutData.empty_first_name, CheckoutData.last_name, CheckoutData.postal_code);
        await checkoutPage.verifyCheckoutFail();
        await expect(checkoutPage.error).toContainText('Error: First Name is required');
        console.log('Checkout with missing information test passed'); 
      } )
  