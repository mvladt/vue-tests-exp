import { expect, test } from '@playwright/test'

test.describe("Страница '/about'.", () => {
  test('На стр. есть title, и он корректный.', async ({ page }) => {
    await page.goto('/about')
    await expect(page.locator('.about').locator('h1')).toHaveText('This is an about page')
  })
  test('Скриншот стр. "/about".', async ({ page }) => {
    await page.goto('/about')
    await expect(page).toHaveScreenshot('about_page.png')
  })
})
