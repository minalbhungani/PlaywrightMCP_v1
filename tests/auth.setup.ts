

// This test is used to authenticate the user and save the storage state to a file for future use in other tests. It uses the pageObjectFixture to access the loginPage fixture and perform the login action. The storage state is saved to a file named authState.json in the root directory of the project. This test can be run before any other tests that require authentication, and it will ensure that the user is logged in and the storage state is available for those tests.
// In this test, we are using the loginPage fixture to navigate to the login page, perform the login action with valid credentials, and verify that the login was successful. After that, we are saving the storage state to a file named authState.json in the root directory of the project. This file can be used in other tests that require authentication by specifying it in the storageState option of the use configuration for those tests.

//import {test as setup, expect} from '@playwright/test';

import {test as setup,expect} from '../fixtures/pageObjectFixture';
import LoginData  from '../test-data/LoginData.json';

// The storage state file path is defined as a constant variable named authFile. This variable is used in the setup function to save the storage state to the specified file path. The storage state file can be used in other tests that require authentication by specifying it in the storageState option of the use configuration for those tests.
const authFile = 'playwright/.auth/authState.json';


setup('authenticate', async ({ page, loginPage }) => {
  await loginPage.navigateToLoginPage();
        await loginPage.login(LoginData.valid_user.username, LoginData.valid_user.password);
        await loginPage.verifyLoginSuccess();
        console.log('Login successful');

  await page.context().storageState({ path: authFile});
  console.log('Storage state saved to authState.json');
  
});