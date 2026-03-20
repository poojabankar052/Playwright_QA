import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: process.env.BASE_URL,
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'api',
      testMatch: /.*api\/.*\.spec\.ts/,
      use: {
        baseURL: process.env.BASE_API_URL,
      },
    },
    {
      name: 'ui',
      testMatch: /.*ui\/.*\.spec\.ts/,
    },
  ],
});