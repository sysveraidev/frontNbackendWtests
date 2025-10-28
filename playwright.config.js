// @ts-check
import { defineConfig } from '@playwright/test'

const reuseExistingServer = !process.env.CI

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5 * 1000,
  },
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    geolocation: { latitude: 37.7749, longitude: -122.4194 },
    permissions: ['geolocation'],
    viewport: { width: 1280, height: 720 },
  },
  webServer: [
    {
      command: 'npm run start:backend',
      port: 5000,
      reuseExistingServer,
      cwd: __dirname,
      timeout: 60 * 1000,
    },
    {
      command: 'npm run start:frontend',
      port: 5173,
      reuseExistingServer,
      cwd: __dirname,
      timeout: 120 * 1000,
    },
  ],
})
