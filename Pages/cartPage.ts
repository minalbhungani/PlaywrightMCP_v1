import {Page,Locator} from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly shoppingCartLink: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly cartItem: Locator;
    readonly removeFromCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');;
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.cartItem = page.locator('[data-test="inventory-item-name"]');
        this.removeFromCartButton = page.getByRole('button', { name: 'Remove' });

    }
    async navigateToCart() {
        await this.shoppingCartLink.click();
        await this.page.waitForURL('https://www.saucedemo.com/cart.html');
        

    }
    async proceedToCheckout() {
        await this.page.waitForSelector('[data-test="checkout"]');
        await this.checkoutButton.click();          
    }
    async continueShopping() {
        await this.page.waitForSelector('[data-test="continue-shopping"]');
        await this.continueShoppingButton.click();
    }
    async verifyCartItem() {
        
        const itemName = await this.cartItem.first().textContent();
        return itemName;
    }
    async removeItemFromCart() {
        
        await this.removeFromCartButton.first().click();
    }
}