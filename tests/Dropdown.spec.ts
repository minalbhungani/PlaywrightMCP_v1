import { test, expect } from '@playwright/test';

test('Dropdown test', async ({ browser }) => {
    
const context = await browser.newContext();
const page = await context.newPage();

  await page.goto('https://www.macys.com/');

  const searchInputField = page.getByRole('textbox', { name: 'search input' });
    await searchInputField.waitFor({ state: 'visible', timeout: 5000 });
    await searchInputField.click();
  await searchInputField.fill('smart watches');
  
  await page.waitForTimeout(15000); // Wait for the dropdown to appear

  //Get all the options from the dropdown
  
    const dropdownOptions = page.locator('ul>li');
    const dropdownCount = await dropdownOptions.count();
    console.log(`Total dropdown options: ${dropdownCount}`);

    //get the 5th option from the dropdown and click on it
  //  await dropdownOptions.nth(4).waitFor({ state: 'visible', timeout: 5000 });  
   // await dropdownOptions.nth(4).click();


    // Run a loop to print the text of each dropdown option
    for (let i = 0; i < dropdownCount; i++) {
      const optionText = await dropdownOptions.nth(i).innerText();

      console.log(optionText)

     // If the option text matches "watches for men", click on it and break the loop
      if (optionText === 'citizen men watch') {

        await dropdownOptions.nth(i).click();

        break;
      } else {
        console.log(`Option ${i + 1} does not match the expected text.`);
      } 
    }   

  });
