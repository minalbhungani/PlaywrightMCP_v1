    
import { test, expect, Locator } from '@playwright/test';

test('Mouse click test', async ({ page }) => {
  await page.goto('https://www.macys.com/');
  
   await page.waitForLoadState('domcontentloaded');

  await expect(page).toHaveTitle(/Macy's/);
  
  const signInLink = page.getByRole('link', { name: 'Sign In' }).nth(1);

  await signInLink.waitFor({ state: 'visible', timeout: 5000 });

  //await expect(signInLink).toBeVisible({ timeout: 5000 });
 
  await signInLink.click();



  /*await Promise.all([
    page.waitForNavigation({ url: /signin|account\/signin/, waitUntil: 'domcontentloaded' }),
    signInLink.click(),
  ]); */

  const emailField = page.getByRole('textbox', { name: 'Email' });

  await emailField.waitFor({ state: 'visible', timeout: 5000 });

  await emailField.click();

  await emailField.fill('minal.bhungani@gmail.com');

  const passwordInput = page.getByLabel('Password');

  await passwordInput.waitFor({ state: 'visible', timeout: 5000 });

  await passwordInput.click();

  await passwordInput.fill('P@ssw0rd5');

  const signInButton = page.locator(`//button[normalize-space()='Sign In']`);

  await signInButton.waitFor({ state: 'visible', timeout: 5000 });

  await signInButton.click();

  await page.waitForLoadState('domcontentloaded');

  await expect(page.getByText('Hi, Minal', { exact: true })).toBeVisible({ timeout: 10000 });

});