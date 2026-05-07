import { expect } from '@playwright/test'
import { test } from '@tanstack/router-e2e-utils'

test.describe('data-only pending component hydration', () => {
  test('hydrates without console errors when pendingComponent is set', async ({
    page,
  }) => {
    await page.goto('/data-only-pending-component')

    await expect(
      page.getByTestId('data-only-pending-content'),
    ).toBeVisible()
    await expect(page.getByTestId('data-only-pending-message')).toHaveText(
      'loaded',
    )
    await expect(
      page.getByTestId('pending-component'),
    ).not.toBeVisible()
  })
})
