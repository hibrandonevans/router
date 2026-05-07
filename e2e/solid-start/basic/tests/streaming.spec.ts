import { expect } from '@playwright/test'
import { test } from '@tanstack/router-e2e-utils'
import { isSpaMode } from './utils/isSpaMode'

test('Navigating to deferred route', async ({ page }) => {
  await page.goto('/')

  await page.getByRole('link', { name: 'Deferred' }).click()

  await expect(page.getByTestId('regular-person')).toContainText('John Doe')
  await expect(page.getByTestId('deferred-person')).toContainText(
    'Tanner Linsley',
  )
  await expect(page.getByTestId('deferred-stuff')).toContainText(
    'Hello deferred!',
  )
})

test('Directly visiting the deferred route', async ({ page }) => {
  await page.goto('/deferred')

  await expect(page.getByTestId('regular-person')).toContainText('John Doe')
  await expect(page.getByTestId('deferred-person')).toContainText(
    'Tanner Linsley',
  )
  await expect(page.getByTestId('deferred-stuff')).toContainText(
    'Hello deferred!',
  )
})

test('streaming loader data', async ({ page }) => {
  await page.goto('/stream')

  await expect(page.getByTestId('promise-data')).toContainText('promise-data')
  await expect(page.getByTestId('stream-data')).toContainText('stream-data')
})

test.describe('deferred without suspense', () => {
  test.skip(isSpaMode, 'Streaming tests are skipped in SPA mode')

  test('streams fallback then deferred data', async ({ page }) => {
    await page.goto('/deferred-without-suspense')

    await expect(page.getByTestId('deferred-data')).toContainText(
      'Hello deferred!',
    )
  })

  test('initial HTML contains fallback markup', async ({ page }) => {
    const response = await page.goto('/deferred-without-suspense')
    const body = await response!.text()

    expect(body).toContain('Loading...')
  })
})
