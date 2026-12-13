import { expect, test, type Page } from '@playwright/test'

// Sheet 01, the system map: focusing or hovering a node lights the flows it takes part in,
// and on small screens the drawing gives way to flow cards with no tab stops left behind.

const map = (page: Page) => page.getByRole('figure', { name: /Sheet 01/ })
const node = (page: Page, name: string) => map(page).getByLabel(name, { exact: true })

/** The caption items drawn in a different colour than when nothing is lit. */
async function litCaptions(page: Page, baseline: string[]) {
  const colours = await map(page)
    .getByRole('listitem')
    .evaluateAll((items) => items.map((li) => getComputedStyle(li).borderInlineStartColor))
  const titles = await map(page).getByRole('listitem').locator('b').allTextContents()
  return titles.filter((_, i) => colours[i] !== baseline[i])
}

async function baseline(page: Page) {
  return map(page)
    .getByRole('listitem')
    .evaluateAll((items) => items.map((li) => getComputedStyle(li).borderInlineStartColor))
}

test.describe('wide screens', () => {
  test.use({ viewport: { width: 1280, height: 900 } })

  test('each node is named by its box and described by its caption', async ({ page }) => {
    await page.goto('/')
    await expect(node(page, 'Nesting engine')).toHaveAccessibleDescription(
      'Third-party nesting engine. Production data goes out; cutting plans come back.',
    )
    await expect(node(page, 'Backend / API services')).toHaveAccessibleDescription(
      /^Priority ERP ⇄ backend\..*Management app\. Production status and stock for the office\.$/,
    )
  })

  test('Chromium keeps the space between a caption title and its text', async ({
    page,
    browserName,
  }) => {
    // Playwright's own accname keeps it either way; the browser's tree is what Orca reads
    test.skip(browserName !== 'chromium', 'reads the browser tree through CDP')
    await page.goto('/')
    const cdp = await page.context().newCDPSession(page)
    const { nodes } = await cdp.send('Accessibility.getFullAXTree')
    const floor = nodes.find((n) => n.name?.value === 'Factory-floor UI')
    expect(floor?.description?.value).toBe(
      'Factory floor. Operators scan an order number and get its cutting plan.',
    )
  })

  test('Tab walks the nodes in caption order, the hub last', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'WebKit only tabs to links with its Tab setting on')
    await page.goto('/')
    await node(page, 'Priority ERP').focus()
    for (const name of [
      'Manufacturing database',
      'Nesting engine',
      'Factory-floor UI',
      'Management app',
      'Backend / API services',
    ]) {
      await page.keyboard.press('Tab')
      await expect(node(page, name)).toBeFocused()
    }
  })

  test('focusing a node lights its own flow; the hub lights every flow', async ({ page }) => {
    await page.goto('/')
    const before = await baseline(page)

    await node(page, 'Nesting engine').focus()
    expect(await litCaptions(page, before)).toEqual(['Third-party nesting engine.'])

    await node(page, 'Backend / API services').focus()
    expect(await litCaptions(page, before)).toHaveLength(5)
  })

  test('hovering a node lights the same flow as focusing it', async ({ page }) => {
    await page.goto('/')
    const before = await baseline(page)

    await node(page, 'Factory-floor UI').hover()
    expect(await litCaptions(page, before)).toEqual(['Factory floor.'])

    await page.mouse.move(0, 0)
    expect(await litCaptions(page, before)).toEqual([])
  })
})

test.describe('small screens', () => {
  test.use({ viewport: { width: 375, height: 800 } })

  test('the map shows as flow cards, and Tab never stops in the hidden drawing', async ({
    page,
    browserName,
  }) => {
    await page.goto('/')
    await expect(map(page).getByText('Every flow on this map goes through here.')).toBeVisible()
    await expect(map(page).locator('svg')).toBeHidden()

    test.skip(browserName === 'webkit', 'WebKit only tabs to links with its Tab setting on')
    const seen = new Set<string>()
    for (let i = 0; i < 60; i++) {
      await page.keyboard.press('Tab')
      const where = await page.evaluate(() => {
        const el = document.activeElement
        return el?.closest('svg') ? 'svg' : (el?.tagName ?? 'none')
      })
      expect(where).not.toBe('svg')
      seen.add(where)
    }
    // the walk really went somewhere: past the header links into the page
    expect(seen.has('A')).toBe(true)
  })
})
