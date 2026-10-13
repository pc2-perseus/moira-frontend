import { expect, test } from '@playwright/test'

test('home and API demo work without FastAPI', async ({ page }) => {
  await page.goto('/')
  await expect(
    page.getByRole('table', {
      name: 'Allocations and usage for Example University',
    }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Expand Natural Sciences' }).click()
  await page
    .getByRole('button', { name: 'Expand Institute of Physics' })
    .click()
  await page
    .getByRole('button', { name: 'Materials Simulation', exact: true })
    .click()
  await expect(
    page.getByRole('table', {
      name: 'Allocations and usage for Materials Simulation',
    }),
  ).toContainText('2-42-101')
  await page.getByRole('link', { name: 'API demo' }).click()
  await expect(page.getByRole('heading', { name: 'API demo' })).toBeVisible()
  await expect(page.getByText('frontend-development-mock')).toBeVisible()
})
