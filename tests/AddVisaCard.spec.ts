//import { test, expect, browser, page } from '@playwright/test';
import { test, expect } from '@playwright/test';

test('Add Visa card to Wallet', async ({ browser }) => {
  // Step 1: Navigate to Macys and login
 // const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.macys.com/');
  await page.waitForLoadState('domcontentloaded');

  // Click Sign In link (use nth(1) to avoid overlay blocking the first link)
  const signInLink = page.getByRole('link', { name: 'Sign In' }).nth(1);
  await signInLink.waitFor({ state: 'visible', timeout: 5000 });
  await signInLink.click();
  await page.waitForURL(/signin/, { timeout: 10000 });

 


  // Filawait page.waitForNavigationl in email and password
  const emailInput = page.getByRole('textbox', { name: 'Email' });
  await emailInput.fill('minal.bhungani@gmail.com');

  const passwordInput = page.getByRole('textbox', { name: 'Password' });
  await passwordInput.fill('P@ssw0rd5');

  // Find and click sign in button
  const signInButton = page.getByRole('button', { name: /Sign In/i }).first();
  await signInButton.click();

  // Wait for navigation after login
  await page.waitForURL(/^https:\/\/www\.macys\.com\/$/, { timeout: 15000 });
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2000);

  // Step 2: Navigate to My Account page
  // Look for account link in header or menu
  const accountMenu = page.locator('a, button').filter({ hasText: /Account|My Account|my account/i });
  const visibleAccount = accountMenu.first();
  await visibleAccount.waitFor({ state: 'visible', timeout: 10000 });
  await visibleAccount.click();
  await page.waitForLoadState('domcontentloaded');

  // Step 3: Navigate to Wallet section
  const walletLink = page.locator('a, button').filter({ hasText: /Wallet|wallet/i }).first();
  await walletLink.waitFor({ state: 'visible', timeout: 10000 });
  await walletLink.click();
  await page.waitForLoadState('domcontentloaded');

  // Step 4: Click "Add a card" button
  const addCardButton = page.locator('button').filter({ hasText: /Add a card|add card/i }).first();
  
  await addCardButton.waitFor({ state: 'visible', timeout: 10000 });
  await addCardButton.click();
  await page.waitForLoadState('domcontentloaded');
 

  // Step 5: Select the card type dropdown
  const cardTypeDropdown = page.locator('select, [role="combobox"]').filter({ hasText: /Card Type|card type/i }).first();
  await cardTypeDropdown.waitFor({ state: 'visible', timeout: 10000 });
  await cardTypeDropdown.click();

  // Step 6: Select 'Visa' option from the dropdown
  const visaOption = page.locator('option, [role="option"]').filter({ hasText: /Visa/i }).first();
  await visaOption.waitFor({ state: 'visible', timeout: 10000 });
  await visaOption.click();

  // Verify Visa is selected
  await expect(page.locator('[role="combobox"]').filter({ hasText: /Visa/i }).first()).toBeVisible();
});
