import { test, expect } from '@playwright/test'

test('adds special remark for people older than 25', async ({ page }) => {
  await page.goto('/')

  await page.getByLabel('Name').fill('Bob')
  await page.getByLabel('Age').fill('42')
  await page.getByRole('button', { name: /get greeting/i }).click()

  await expect(page.getByRole('status')).toHaveText('Hello Bob you are old!')
})
