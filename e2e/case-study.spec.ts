import { expect, test, type Locator, type Page } from '@playwright/test'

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

// Back and Forward return focus to the link the visitor left by (#43), with its ring: the
// next Tab carries on from there instead of from the top of the page.
const caseLinks = (page: Page) => page.locator(`main a[href="${path}"]`)
const expectRingOn = async (link: Locator) => {
  await expect(link).toBeFocused()
  expect(await link.evaluate((a) => a.matches(':focus-visible'))).toBe(true)
  await expect(link).toBeInViewport()
}

test('Back returns focus to the second of two links to the same page', async ({ page }) => {
  await page.goto('/')
  await expect(caseLinks(page)).toHaveCount(2)
  await caseLinks(page).nth(1).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()

  await page.goBack()
  await expectRingOn(caseLinks(page).nth(1))
})

test('Back returns focus to a link followed with Enter', async ({ page }) => {
  await page.goto('/')
  await caseLinks(page).first().focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()

  await page.goBack()
  await expectRingOn(caseLinks(page).first())
})

test('Forward returns focus too, on each page of the way', async ({ page }) => {
  await page.goto('/')
  await caseLinks(page).first().click()
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
  const backToWork = page.getByRole('link', { name: 'Back to work' })
  await backToWork.click()
  await expect(page.locator('#work')).toBeFocused()

  await page.goBack() // to the case study
  await expectRingOn(backToWork)
  await page.goBack() // to Home
  await expectRingOn(caseLinks(page).first())
  await page.goForward() // to the case study again
  await expectRingOn(backToWork)
})

test('Back falls back to the h1 when the remembered link is gone', async ({ page }) => {
  await page.goto('/')
  await caseLinks(page).first().click()
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
  await page.evaluate(() =>
    sessionStorage.setItem('route-focus:/', JSON.stringify({ href: `${origin}/gone`, index: 0 })),
  )

  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
})
