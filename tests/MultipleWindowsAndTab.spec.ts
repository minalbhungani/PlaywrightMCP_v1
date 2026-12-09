import {test,expect} from '@playwright/test';

test.describe('Multiple Windows and Tabs @regression', () => {
    test.beforeEach(async({page}) => {
        await page.goto('https://demoqa.com/browser-windows/');
        await expect(page).toHaveURL('https://demoqa.com/browser-windows/');
    });

test('Multiple Tabs', async({page}) => {
    // Test implementation for multiple tabs

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'New Tab' }).click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    await expect(popup).toHaveURL('https://demoqa.com/sample');
    await popup.close();
    
});
 test('Multiple Windows', async({page, context}) => {
    // Test implementation for multiple windows 
    
  await page.locator('#windowButton').click();
  const newWindowPromise =  await context.waitForEvent('page');
    await newWindowPromise.waitForLoadState();
    await expect(newWindowPromise).toHaveURL('https://demoqa.com/sample');
    await newWindowPromise.close();
    

})

})