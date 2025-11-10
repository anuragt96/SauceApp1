// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'allure-playwright',
  workers : 1,
  use: {
    trace: 'on-first-retry',
    viewport : null,
    screenshot : 'only-on-failure',
    video : 'on-first-retry',
    
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ]

});

