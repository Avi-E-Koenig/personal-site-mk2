import { expect, test } from '@playwright/test'

// Home as a visitor meets it: the sheets in order, the links that jump between them, and
// where each outbound link goes.

test('Home shows its eight sheets in order, one h1 then h2s', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'I connect the systems a business already runs on.',
  )
  await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText([
    /Selected impact/,
    'Manufacturing systems and Priority ERP',
    'Three pieces of the same system',
    'Five roles since 2017',
    'I understand the system before I change it.',
    "I like understanding how things work. Especially when they don't.",
    "Let's connect",
  ])
})

test('every metric carries its qualifier', async ({ page }) => {
  await page.goto('/')
  const metrics = page.getByRole('region', { name: /Selected impact/ }).getByRole('term')
  await expect(metrics).toHaveCount(3)
  for (const qualifier of ['approximate', 'measured', 'process time, before and after']) {
    await expect(page.getByText(qualifier, { exact: true })).toBeVisible()
  }
})

test('the nav and hero links land on their sections', async ({ page }) => {
  await page.goto('/')
  for (const [name, id] of [
    ['Work', 'work'],
    ['Mindset', 'how'],
    ['Contact', 'contact'],
  ] as const) {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name }).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
  await page.getByRole('link', { name: 'View work' }).click()
  await expect(page.locator('#work')).toBeInViewport()
})

test('outbound links: case study, résumé and the five contact channels', async ({ page }) => {
  await page.goto('/')
  // The case study arrives in phase 4: until then both links point at its final URL.
  const caseStudy = page.getByRole('link', { name: 'Read the case study' })
  await expect(caseStudy).toHaveCount(2)
  for (const link of await caseStudy.all()) {
    await expect(link).toHaveAttribute('href', '/case-studies/cutting-optimization')
  }
  await expect(page.getByRole('link', { name: 'Résumé (PDF)' })).toHaveAttribute(
    'href',
    '/resume.pdf',
  )
  // OCR and AI pages aren't designed yet, so their cards have no link (phase 5 follow-up).
  await expect(page.getByRole('link', { name: 'How it works' })).toHaveCount(0)

  const contact = page.getByRole('region', { name: "Let's connect" })
  const expected = [
    ['owner@avi-koenig.dev', 'mailto:owner@avi-koenig.dev'],
    ['in/avi-koenig', 'https://www.linkedin.com/in/avi-koenig/'],
    ['Avi-E-Koenig', 'https://github.com/Avi-E-Koenig'],
  ] as const
  for (const [name, href] of expected) {
    await expect(contact.getByRole('link', { name })).toHaveAttribute('href', href)
  }
  const phone = contact.getByRole('link', { name: '+972 54-691-2072' })
  await expect(phone).toHaveCount(2)
  await expect(phone.first()).toHaveAttribute('href', 'https://wa.me/972546912072')
  await expect(phone.last()).toHaveAttribute('href', 'tel:+972546912072')
  await expect(contact.locator('a[target]')).toHaveCount(0)
})
