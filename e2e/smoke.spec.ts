import { expect, test } from '@playwright/test'

test('home and API demo work without FastAPI', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByText('frontend-development-mock')).toBeVisible()
  await page.getByRole('link', { name: 'API demo' }).click()
  await expect(page.getByRole('heading', { name: 'API demo' })).toBeVisible()
  await expect(page.getByText('frontend-development-mock')).toBeVisible()
})
