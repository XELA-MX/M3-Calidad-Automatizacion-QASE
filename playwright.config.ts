import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  timeout: 60_000,
  retries: 0,
  reporter: [
    ['list'],
    [
      'playwright-qase-reporter',
      {
        mode: process.env.QASE_MODE ?? 'off',
        testops: {
          project: process.env.QASE_TESTOPS_PROJECT ?? 'CALIDAD',
          api: {
            token: process.env.QASE_TESTOPS_API_TOKEN,
          },
          run: {
            complete: true,
          },
        },
      },
    ],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
