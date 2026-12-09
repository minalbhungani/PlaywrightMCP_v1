import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
const env = process.env.TEST_ENV || 'qa';
// import path from 'path';
dotenv.config(
  { path: `.env.${env}` }
    
    //path: path.resolve(__dirname, '.env') }
);

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

   

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  //specifically for smoke and regression tests, we can use grep to filter the tests based on the tags defined in the test files. The grep option allows us to specify a regular expression pattern that matches the tags we want to include or exclude from the test run. In this case, we can use grep to include only the tests that have the @smoke or @regression tags, and exclude any other tests that do not have these tags. This way, we can run only the relevant tests for our smoke and regression testing needs.

  grep:/@smoke|@regression/,

   timeout: 60000,
    expect: {
      timeout: 10000
    },

    
  use: {
    /* Base URL to use in actions like `aw,ait page.goto('')`. */
    // baseURL: 'http://localhost:3000',

  navigationTimeout: 25000,
   actionTimeout: 6000,
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  trace: 'on-first-retry',
   screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    
    
  },

  /* Configure projects for major browsers */
  projects: [

    {
      name: 'setup',
      testMatch: 'auth.setup.ts',
      //testMatch: /.*\.setup\.ts/
      //use: { ...devices['Desktop Chrome'] },
    },
    
    {
      
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/authState.json',
      },
      dependencies: ['setup'],
    },

   /* {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: './authState.json' },
      dependencies: ['setup'],
    }, */

    /*{
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: './authState.json' },
      dependencies: ['setup'],
    }, */

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
