import {test, expect} from '@playwright/test';

test('Multiple Tabs @regression', async({page}) => {

    // Test implementation for multiple windows and tabs
    const popupPromise = page.waitForEvent('popup');
    await page.goto('https://www.amazon.com/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.com%2F%3Fref_%3Dnav_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=usflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0');
    await await page.getByRole('button', { name: 'Need help?' }).click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    await expect(popup.getByRole('heading', { name: 'Help with signing in', level: 1 })).toBeVisible();
    const dropdown =  await popup.locator('#cu-select-firstNode');
    await dropdown.selectOption('I forgot my password' );
  //  await dropdown.selectOption({'value':'2'});
   // await dropdown.selectOption({'label':'I forgot my password'});
  //  await dropdown.selectOption({index:1});
  await expect(await popup.getByText('Try visiting our Password Reset page.', { exact: true })).toBeVisible();
    await popup.close();
});