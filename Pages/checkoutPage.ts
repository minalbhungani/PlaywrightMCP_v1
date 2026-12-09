import {Page, Locator} from '@playwright/test';

export class CheckoutPage { 
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator
    readonly postalCode: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator; 
    readonly finishButton: Locator;
    readonly error: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.getByRole('textbox', { name: 'First Name' }); 
        this.lastName = page.getByRole('textbox', { name: 'Last Name' });
        this.postalCode = page.getByRole('textbox', { name: 'Zip/Postal Code' });
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        this.finishButton = page.getByRole('button', { name: 'Finish' });
        this.error = page.locator('[data-test="error"]');
    }
    async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
        //await this.continueButton.click();
    }  


    async verifyCheckoutSuccess() {
        await this.continueButton.click();
        await this.page.waitForURL('https://www.saucedemo.com/checkout-step-two.html');
        await this.finishButton.click();
        await this.page.waitForURL('https://www.saucedemo.com/checkout-complete.html');


    }   
    async verifyCheckoutFail() {
        await this.page.waitForURL('https://www.saucedemo.com/checkout-step-one.html');
        await this.continueButton.click();
        const errorMessage = await this.error.textContent();
        console.log('Error message:', errorMessage);
        return errorMessage;    
        }
    
    async cancelCheckout() {
        await this.cancelButton.click();
        await this.page.waitForURL('https://www.saucedemo.com/cart.html');
    }   

    async verifyCheckoutInformation() {
        const firstNameValue = await this.firstName.inputValue();
        const lastNameValue = await this.lastName.inputValue();
        const postalCodeValue = await this.postalCode.inputValue();
        return { firstName: firstNameValue, lastName: lastNameValue, postalCode: postalCodeValue };
    }   
    async verifyCheckoutInformationEmpty() {
        const firstNameValue = await this.firstName.inputValue();
        const lastNameValue = await this.lastName.inputValue();
        const postalCodeValue = await this.postalCode.inputValue();
        return { firstName: firstNameValue, lastName: lastNameValue, postalCode: postalCodeValue };
    }
    async verifyCheckoutInformationInvalid() {
        const firstNameValue = await this.firstName.inputValue();
        const lastNameValue = await this.lastName.inputValue();
        const postalCodeValue = await this.postalCode.inputValue();
        return { firstName: firstNameValue, lastName: lastNameValue, postalCode: postalCodeValue };
    }
    async verifyErrorMessage() {
        const errorMessage = await this.page.locator('[data-test="error"]').textContent();
        return errorMessage;
    }

}     