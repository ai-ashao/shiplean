import { expect, type Locator, test } from '@playwright/test'
import { productSurfaceEnabled } from '@/lib/product-config'

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
] as const

const fixtures = [
  {
    name: 'text',
    path: '/tool-reference',
    completion: ['Characters', 'Without spaces', 'Words'],
  },
  {
    name: 'upload',
    path: '/tool-reference-upload',
    completion: ['Batch-ready input', 'Local processing', 'Multiple image formats'],
  },
] as const

const legalDocuments = [
  { name: 'privacy', path: '/privacy-policy', heading: 'Privacy Policy' },
  { name: 'terms', path: '/terms-of-service', heading: 'Terms of Service' },
] as const

async function expectInsideViewport(locator: Locator, viewportHeight: number) {
  await expect(locator).toBeVisible()
  const box = await locator.boundingBox()
  expect(box).not.toBeNull()
  expect(box?.y).toBeGreaterThanOrEqual(0)
  expect(box ? box.y + box.height : Infinity).toBeLessThanOrEqual(viewportHeight + 4)
}

for (const viewport of viewports) {
  test(`globe switches between translated pages at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/')

    const trigger = page.getByRole('button', { name: 'Language switcher' })
    const choices = page.getByRole('navigation', { name: 'Language switcher' })
    await expect(choices).toBeHidden()
    await trigger.focus()
    await trigger.press('Enter')
    await expectInsideViewport(choices, viewport.height)
    const panel = await choices.boundingBox()
    expect(panel?.x).toBeGreaterThanOrEqual(0)
    expect(panel ? panel.x + panel.width : Infinity).toBeLessThanOrEqual(viewport.width)
    await expect(choices.locator('[aria-current="true"]')).toHaveText('English')

    const chinese = choices.getByRole('link', { name: '简体中文' })
    await expect(chinese).toHaveAttribute('hreflang', 'zh-CN')
    await page.keyboard.press('Tab')
    await expect(chinese).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(choices).toBeHidden()
    await expect(trigger).toBeFocused()

    await trigger.click()
    // The open menu covers the center of a single-line heading on small screens.
    await page.getByRole('heading', { level: 1 }).click({ position: { x: 8, y: 8 } })
    await expect(choices).toBeHidden()
    await trigger.click()
    await chinese.click()
    await expect(page).toHaveURL('/zh')
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')

    await page.getByRole('button', { name: '语言切换' }).click()
    const chineseChoices = page.getByRole('navigation', { name: '语言切换' })
    await expect(chineseChoices.locator('[aria-current="true"]')).toHaveText('简体中文')
    await chineseChoices.getByRole('link', { name: 'English' }).click()
    await expect(page).toHaveURL('/')

    await page.goto('/tool-reference')
    await expect(page.getByRole('button', { name: 'Language switcher' })).toHaveCount(0)
  })

  test(`active product homepage at ${viewport.name}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/')

    const header = page.locator('[data-site-header]')
    const mode = await header.getAttribute('data-product-surface-mode')

    expect(['saas', 'tool']).toContain(mode)
    await expect(page.getByText('Ship useful products, skip the boilerplate tax')).toHaveCount(0)

    if (mode === 'saas') {
      const home = page.locator('[data-product-mode-home="saas"]')
      await expect(home).toBeVisible()
      await expect(home.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.locator('[data-site-header] [data-header-cta]')).toHaveCount(1)
      const task = home.getByRole('checkbox').nth(2)
      await expect(home.getByRole('status')).toContainText('2 / 4')
      await expect(task).toBeEnabled()
      await task.press('Space')
      await expect(home.getByRole('status')).toContainText('3 / 4')
      await home.getByRole('button', { name: 'Reset demo' }).click()
      await expect(task).not.toBeChecked()
      await expect(home.getByRole('status')).toContainText('2 / 4')
    } else {
      const home = page.locator('[data-product-mode-home="tool"]')
      await expect(home).toBeVisible()
      await expectInsideViewport(page.locator('[data-tool-title]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-description]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-primary-region]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-constraints]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-value-signals]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-completion]'), viewport.height)
      await expect(page.locator('[data-site-header] [data-header-cta]')).toHaveCount(0)

      const primaryAction = page.locator('[data-tool-primary-action]')
      await expect(primaryAction).toBeVisible()
      await expect(primaryAction).toBeEnabled()
    }

    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      await page.evaluate(() => window.innerWidth),
    )

    const footer = page.locator('[data-site-footer]')
    await expect(footer.getByRole('link', { name: 'Privacy Policy' })).toBeVisible()
    await expect(footer.getByRole('link', { name: 'Terms of Service' })).toBeVisible()
    await expect(footer.getByRole('button', { name: /Analytics:/ })).toHaveCount(0)
  })
}

for (const fixture of fixtures) {
  for (const viewport of viewports) {
    test(`${fixture.name} tool first viewport contract at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height })
      await page.goto(fixture.path)

      await expectInsideViewport(page.locator('[data-tool-title]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-description]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-primary-region]'), viewport.height)
      await expectInsideViewport(page.locator('[data-tool-constraints]'), viewport.height)

      const valueSignals = page.locator('[data-tool-value-signals]')
      await expectInsideViewport(valueSignals, viewport.height)
      if (fixture.name === 'text') {
        await expect(page.locator('[data-tool-description]')).toContainText('online for free')
        await expect(page.locator('[data-tool-description]')).toContainText(
          'No installation or signup required',
        )
        await expect(valueSignals).toContainText('Your text stays in this browser')
      } else {
        await expect(valueSignals).toContainText('Free')
        await expect(valueSignals).toContainText('Online')
        await expect(valueSignals).toContainText('No installation')
        await expect(valueSignals).toContainText('No signup')
      }

      const completion = page.locator('[data-tool-completion]')
      await expectInsideViewport(completion, viewport.height)
      for (const expected of fixture.completion) {
        await expect(completion).toContainText(expected)
      }

      const firstViewport = page.locator('[data-tool-first-viewport]')
      const firstViewportBox = await firstViewport.boundingBox()
      expect(firstViewportBox).not.toBeNull()
      expect(
        firstViewportBox ? firstViewportBox.y + firstViewportBox.height : Infinity,
      ).toBeLessThanOrEqual(viewport.height + 4)

      const primaryAction = page.locator('[data-tool-primary-action]')
      await expect(primaryAction).toBeVisible()
      await expect(primaryAction).toBeEnabled()
      await primaryAction.focus()
      await expect(primaryAction).toBeFocused()

      if (fixture.name === 'text') {
        const input = page.getByRole('textbox', { name: 'Plain text' })
        const results = completion.locator('strong')
        await primaryAction.press('Enter')
        await expect(input).toBeFocused()
        await expect(input).not.toHaveValue('')
        await input.fill('Hello world')
        await expect(results).toHaveText(['11', '10', '2'])
        await page.getByRole('button', { name: 'Clear', exact: true }).click()
        await expect(results).toHaveText(['0', '0', '0'])
        await page.getByRole('button', { name: 'Undo clear' }).click()
        await expect(input).toHaveValue('Hello world')
        await expect(results).toHaveText(['11', '10', '2'])
        const question = page.locator('main summary').first()
        await question.press('Enter')
        await expect(page.locator('main details[open]')).toContainText('Hi there!')
        await question.press('Enter')
        await input.focus()
        const labelBox = await page
          .locator('[data-reference-tool] [data-slot="field-label"]')
          .boundingBox()
        const controlBox = await page.locator('[data-reference-tool] textarea').boundingBox()
        expect(labelBox).not.toBeNull()
        expect(controlBox).not.toBeNull()
        expect(
          labelBox && controlBox ? controlBox.y - (labelBox.y + labelBox.height) : 0,
        ).toBeGreaterThanOrEqual(7)
      }

      await expect(page.locator('[data-site-header]')).toHaveAttribute(
        'data-product-surface-mode',
        'tool',
      )
      await expect(page.locator('[data-site-header] [data-header-cta]')).toHaveCount(0)

      const headerGuides = page.locator('[data-site-header] a', { hasText: 'Guides' })
      const footerGuides = page.locator('[data-site-footer] a', { hasText: 'Guides' })
      expect((await headerGuides.count()) + (await footerGuides.count())).toBe(
        productSurfaceEnabled('guides') ? 1 : 0,
      )

      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        await page.evaluate(() => window.innerWidth),
      )
    })
  }
}

for (const legalFixture of legalDocuments) {
  for (const viewport of viewports) {
    test(`${legalFixture.name} legal template at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height })
      await page.goto(legalFixture.path)

      const legalDocument = page.locator(`[data-legal-document="${legalFixture.name}"]`)
      await expect(legalDocument.getByRole('heading', { level: 1 })).toHaveText(
        legalFixture.heading,
      )
      const starterNotice = page.locator('[data-legal-review-status="starter"]')
      const isNoindex =
        (await page.locator('meta[name="robots"][content="noindex,nofollow"]').count()) > 0
      if (isNoindex) {
        await expect(starterNotice).toBeVisible()
      } else {
        await expect(starterNotice).toHaveCount(0)
      }
      await expect(legalDocument.getByRole('navigation')).toBeVisible()

      const supportLink = legalDocument.locator('a[href^="mailto:"]')
      await expect(supportLink).toBeVisible()

      if (legalFixture.name === 'privacy') {
        await expect(legalDocument.getByRole('button', { name: /Analytics:/ })).toBeVisible()
      }

      const firstSectionLink = legalDocument.getByRole('navigation').locator('a').first()
      await firstSectionLink.focus()
      await expect(firstSectionLink).toBeFocused()

      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        await page.evaluate(() => window.innerWidth),
      )
    })
  }
}

test('AdSense CSP isolates documents and permits the nonce-bearing loader without serving ads', async ({
  page,
  request,
}) => {
  const loader = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
  let loads = 0
  await page.route(`${loader}*`, (route) => {
    loads++
    return route.fulfill({
      contentType: 'application/javascript',
      headers: { 'access-control-allow-origin': '*' },
      body: 'document.documentElement.dataset.testLoader = "loaded"',
    })
  })

  const [response, other] = await Promise.all([page.goto('/'), request.get('/')])
  const csp = response?.headers()['content-security-policy'] ?? ''
  const nonce = csp.match(/'nonce-([a-zA-Z0-9+/]{24})'/)?.[1]
  if (!nonce) throw new Error('Expected a random document nonce')
  expect(csp).toContain("'strict-dynamic'")
  expect(csp).toContain("frame-ancestors 'none'")
  expect(csp).toContain("object-src 'none'")
  expect(csp).not.toContain("'unsafe-eval'")
  expect(response?.headers()['cache-control']).toContain('no-store')
  expect(other.headers()['content-security-policy']).toContain("'nonce-")
  expect(other.headers()['content-security-policy']).not.toContain(nonce)
  const scripts = await page.locator('script').evaluateAll((nodes) => nodes.map((s) => s.nonce))
  expect(scripts.length).toBeGreaterThan(0)
  expect(new Set(scripts)).toEqual(new Set([nonce]))
  expect(loads).toBe(0)

  // Use parser-inserted tags to check both the trusted loader and untrusted inline code.
  await page.route('**/csp-test', (route) =>
    route.fulfill({
      contentType: 'text/html',
      headers: { 'content-security-policy': csp },
      body: `<!doctype html><script>document.title = "unexpected"</script>
        <script nonce="${nonce}" crossorigin="anonymous" src="${loader}"></script>`,
    }),
  )
  await page.goto('/csp-test')
  expect(loads).toBe(1)
  await expect(page.locator('html')).toHaveAttribute('data-test-loader', 'loaded')
  await expect(page).toHaveTitle('')
})
