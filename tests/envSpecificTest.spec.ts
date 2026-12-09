import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {

    await page.goto('/');

    await page.fill('#username', process.env.USERNAME!);
    await page.fill('#password', process.env.PASSWORD!);

    await page.click('#login');

    await expect(page).toHaveTitle(/Dashboard/);
});