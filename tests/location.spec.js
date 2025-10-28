import { test, expect } from '@playwright/test'

test('shows the current location based on geolocation data', async ({ page }) => {
  await page.goto('/')
  const locationText = page.getByText('Your location:', { exact: false })
  await expect(locationText).toContainText('37.7749, -122.4194')
})
