import {Page,Locator} from '@playwright/test';  

export class InventoryPage {
    readonly page: Page;
    readonly inventoryItem: Locator;
    readonly addToCartButton: Locator;
    readonly removeFromCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryItem = page.locator('[data-test="inventory-item-name"]');
        this.addToCartButton = page.locator('[data-test="add-to-cart"]');
        this.removeFromCartButton = page.locator('[data-test="remove"]');;
        
    }
        async additemToCart() {
            await this.page.waitForURL('https://www.saucedemo.com/inventory.html');
            await this.page.waitForSelector('[data-test="inventory-item-name"]');
            await this.page.locator('[data-test="inventory-item-name"]').first().click();
            await this.page.waitForSelector('[data-test="add-to-cart"]');
            await this.page.locator('[data-test="add-to-cart"]').first().click();
        }
        async removeItemFromCart() {
            
            await this.page.waitForSelector('[data-test="remove"]');
            await this.page.locator('[data-test="remove"]').first().click();
        }   
        
}