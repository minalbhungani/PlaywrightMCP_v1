import { Page , expect,Locator} from '@playwright/test';
//import LoginData from '../test-data/LoginData.json';


export class LoginPage {

    readonly page: Page;
    readonly userName: Locator;
    readonly password : Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = page.getByRole('textbox', { name: 'Username' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton =page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('[data-test="error"]');
    }   

    async navigateToLoginPage() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(username: string, password: string) {
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }   

    async verifyLoginSuccess() {
        await this.page.waitForURL('https://www.saucedemo.com/inventory.html');
    }

    async verifyLoginFailure() {
       
        await expect (this.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    }
}