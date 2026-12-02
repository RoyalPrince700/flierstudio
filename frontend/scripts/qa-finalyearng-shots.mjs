/**
 * Screenshot FinalYearNG identity + logo boards for QA.
 * Requires the studio dev server: `npm run dev -- --port 5180` (or set QA_PORT).
 */
import { createRequire } from 'node:module'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright-core')
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const out = path.resolve(__dirname, '../tmp/qa-finalyearng')
await fs.mkdir(out, { recursive: true })

const port = process.env.QA_PORT || '5180'
const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const browser = await chromium.launch({ executablePath: chrome, headless: true })
const page = await browser.newPage({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 1 })
await page.goto(`http://localhost:${port}/qa-finalyearng.html`, { waitUntil: 'networkidle', timeout: 120000 })
await page.waitForSelector('[data-board="fyn-reveal"]', { timeout: 60000 })
await page.evaluate(() => document.fonts.ready)
await page.waitForTimeout(600)

const ids = [
  'fyn-reveal',
  'fyn-construction',
  'fyn-family',
  'fyn-symbol',
  'fyn-dl-horizontal-on-white',
  'fyn-dl-stacked-on-ink',
  'fyn-dl-mark-on-green',
  'fyn-dl-app-icon-ink',
]
for (const id of ids) {
  const el = page.locator(`[data-board="${id}"]`)
  await el.scrollIntoViewIfNeeded()
  await el.screenshot({ path: path.join(out, `${id}.png`) })
  console.log('shot', id)
}
await browser.close()
