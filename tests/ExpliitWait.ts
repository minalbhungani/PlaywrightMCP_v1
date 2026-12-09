import { test, Browser, expect } from '@playwright/test';

const { firefox } = require('playwright');

test('has title', async ({ page }) => {

  const browser = await firefox.launch()

  await page.goto('https://www.macys.com');

  



  //assertion - waiting for the URL to be the expected one
  await page.waitForURL('https://www.macys.com/'), { timeout: 5000 };

  //action - waiting for the element to be visible and then click
     (await page.waitForSelector('text=Sign In', { state: 'visible', timeout: 5000 })).click();
     

  //assertion - waiting for the element to be visible
  await page.locator('text=Sign In').waitFor({ state: 'visible', timeout: 5000 });

  //action - waiting for the element to be visible and then click
  await page.locator('text=Create Account').click({ timeout: 5000 });


//assertion - waiting for the element to be visible
  await expect(page.locator('text=Create Account')).toBeVisible({ timeout: 5000 });
}
);