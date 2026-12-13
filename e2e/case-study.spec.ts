import { expect, test } from '@playwright/test'

// The cutting case study as a reader meets it, and the trip there from Home and back.

const path = '/case-studies/cutting-optimization'

test('the case study reads situation, approach, role, outcome', async ({ page }) => {
  await page.goto(path)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Cutting optimization on the factory floor',
  )
  await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText([
    'How a cutting layout reaches the floor',
    'What the operator sees',
    'My role',
    'Results',
  ])
  // the process strip: five steps in order, each its own h3
  await expect(
    page.getByRole('list').filter({ hasText: 'Order data' }).getByRole('heading'),
  ).toHaveText([
    'Order data',
    'Third-party optimization',
    'Cutting layout',
    'Operator tablet',
    'ERP sync',
  ])
  await expect(page.getByRole('img', { name: /^Illustration: rectangular parts/ })).toBeVisible()
})

test('every result carries its qualifier', async ({ page }) => {
  await page.goto(path)
  const results = page.getByRole('region', { name: 'Results' })
  await expect(results.getByRole('term')).toHaveText(['less material waste', 'saved per month'])
  await expect(results.getByText('12–17%', { exact: true })).toBeVisible()
  await expect(results.getByText('₪20,000–30,000', { exact: true })).toBeVisible()
  for (const qualifier of ['measured', 'estimated by company management']) {
    await expect(results.getByText(qualifier, { exact: true })).toBeVisible()
  }
})

test('the client stays anonymous', async ({ page }) => {
  await page.goto(path)
  await expect(page.getByRole('main')).toContainText(
    'A ~50-year-old metal-cladding and CNC manufacturer',
  )
})

test('the breadcrumb leads back, and marks this page as current', async ({ page }) => {
  await page.goto(path)
  const crumb = page.getByRole('navigation', { name: 'Breadcrumb' })
  await expect(crumb.getByRole('listitem')).toHaveText(['Home', 'Work', 'Cutting optimization'])
  await expect(crumb.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
  await expect(crumb.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work')
  await expect(crumb.locator('[aria-current="page"]')).toHaveText('Cutting optimization')
  // 44px targets (our own bar), though "Home" and "Work" are narrower than that as text
  for (const link of await crumb.getByRole('link').all()) {
    const box = await link.boundingBox()
    expect(box?.width).toBeGreaterThanOrEqual(44)
    expect(box?.height).toBeGreaterThanOrEqual(44)
  }
})

test('Home → case study → back to work, focus following each step', async ({ page }) => {
  await page.goto('/')
  await page
    .getByRole('region', { name: 'Manufacturing systems and Priority ERP' })
    .getByRole('link', { name: 'Read the case study' })
    .click()
  await expect(page).toHaveURL(path)
  await expect(page).toHaveTitle(/^Cutting optimization on the factory floor/)
  // client-side navigation: focus moves to the new page's h1, not back to <body>
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
  await expect(
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Work' }),
  ).toHaveAttribute('aria-current', 'true')

  await page.getByRole('link', { name: 'Back to work' }).click()
  await expect(page).toHaveURL(/\/#work$/)
  const work = page.locator('#work')
  await expect(work).toBeFocused()
  await expect(work).toBeInViewport()
})
