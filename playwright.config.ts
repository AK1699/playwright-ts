import dotenv from 'dotenv';
import { defineConfig, devices, type Project } from '@playwright/test';
type EnvTypes = 'local' | 'dev' | 'staging1' | 'staging2' | 'staging3' | 'staging4' | 'staging5' | 'beta' | 'alpha' | 'gamma' | 'dr' | 'production'
type BrowserTypes = 'chrome' | 'edge' | 'webkit' | 'firefox'

const targetEnvironment = (process.env.ENV as EnvTypes) ?? 'local';
dotenv.config({ path: `.env.${targetEnvironment}` });

interface EnvConfigs {
  BASE_URL: string;
  OPS_URL: string;
  APP_URL: string;
  API_URL: string;
  RETRIES: number;
  START_LOCAL_SERVER: boolean;
}
interface EnvConfigsMaps {
  local: EnvConfigs;
  dev: EnvConfigs;
  staging1: EnvConfigs;
  staging2: EnvConfigs;
  staging3: EnvConfigs;
  staging4: EnvConfigs;
  staging5: EnvConfigs;
  beta: EnvConfigs;
  alpha: EnvConfigs;
  gamma: EnvConfigs;
  dr: EnvConfigs;
  production: EnvConfigs;
}
interface BrowserConfigMaps {
  chrome: Project['use'];
  edge: Project['use'];
  webkit: Project['use'];
  firefox: Project['use'];
}
const BrowserConfigurations: BrowserConfigMaps = {
  chrome: { ...devices['Desktop Chrome'], channel: 'chrome' },
  edge: { ...devices['Desktop Edge'], channel: 'msedge' },
  webkit: { ...devices['Desktop Safari'] },
  firefox: { ...devices['Desktop Firefox'] },
}
const EnvConfigurations: EnvConfigsMaps = {
  local: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  staging1: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  staging2: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  staging3: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  staging4: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  staging5: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  beta: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  alpha: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  gamma: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  dev: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  dr: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
  production: {
    BASE_URL: process.env.BASE_URL ?? '',
    OPS_URL: process.env.OPS_URL ?? '',
    APP_URL: process.env.APP_URL ?? '',
    API_URL: process.env.API_URL ?? '',
    RETRIES: 0,
    START_LOCAL_SERVER: true
  },
}
const selectedEnvironment = EnvConfigurations[targetEnvironment]

if (!selectedEnvironment) {
  throw new Error(`Unsupported ENV="${process.env.ENV}". Use: local, dev, staging1, staging2, staging3, staging4, staging5, alpha, beta, gamma, dr or production.`,)
}
const targetedBrowser = (process.env.BROWSER as BrowserTypes) ?? 'chrome';
const selectedBrowser = BrowserConfigurations[targetedBrowser];

if (!selectedBrowser) {
  throw new Error(
    `Unsupported BROWSER="${process.env.BROWSER}". Use: chrome, edge, firefox or webkit.`,
  );
}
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
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'https://thinking-tester-contact-list.herokuapp.com',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
  /* Configure projects for major browsers */
  projects: [
    {
      name: 'e2e',
      testDir: 'tests/e2e',
      use: {
        baseURL: selectedEnvironment.API_URL,
        ...selectedBrowser
      },
    },
    {
      name: 'api',
      testDir: 'tests/api',
      use: { selectedEnvironment }
    },
    {
      name: 'smoke',
      testDir: 'tests/smoke',
      use: { ...selectedEnvironment, ...selectedBrowser }
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },
  ],

  /* Run your local dev server before starting the tests */
  webServer: selectedEnvironment.START_LOCAL_SERVER ? {
    command: 'npm run start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  } : undefined,
});
