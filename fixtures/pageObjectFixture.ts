import {test as base} from '@playwright/test';
import {LoginPage} from '../Pages/loginPage';
import {InventoryPage} from '../Pages/inventoryPage';
import {CartPage} from '../Pages/cartPage';
import {CheckoutPage} from '../Pages/checkoutPage';   

type MyFixtures = {
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
}

export const test = base.extend<MyFixtures>({
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);  
        await use(loginPage);
    },
    inventoryPage: async ({page}, use) => {
        const inventoryPage = new InventoryPage(page);  
        await use(inventoryPage);
    },
    cartPage: async ({page}, use) => {
        const cartPage = new CartPage(page);  
        await use(cartPage);
    },
    checkoutPage: async ({page}, use) => {
        const checkoutPage = new CheckoutPage(page);  
        await use(checkoutPage);
    }
})

export {expect} from '@playwright/test';