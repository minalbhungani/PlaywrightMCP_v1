//import{test, expect} from '@playwright/test';
import {test, expect} from '../fixtures/pageObjectFixture';

import { InventoryPage } from '../Pages/inventoryPage';

test.use({ storageState: 'playwright/.auth/authState.json' });
test('Storage State Test', async({page,inventoryPage}) => {
   
    await page.goto('https://www.saucedemo.com/inventory.html')
    
        await inventoryPage.additemToCart();

})