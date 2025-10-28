import { test, expect } from '@playwright/test'

test('greets younger visitors without the age remark', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Name').fill('Alice')
  await page.getByLabel('Age').fill('24')
  await page.getByRole('button', { name: /get greeting/i }).click()

  await expect(page.getByRole('status')).toHaveText('Hello Alice')
})
