import { defineConfig, devices } from '@playwright/test';
import { getBaseUrl } from './utils/env';

export default defineConfig({
testDir: './tests',
timeout: 30_000,
fullyParallel: true,
forbidOnly: !!process.env.CI,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 2 : undefined,
reporter: [['html'], ['list']],
use: {
baseURL: getBaseUrl(),
trace: 'on-first-retry',
screenshot: 'only-on-failure',
video: 'retain-on-failure',
headless: true
},
projects: [
{
name: 'chromium',
use: { ...devices['Desktop Chrome'] }
}
]
});