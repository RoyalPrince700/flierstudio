/**
 * Capture the Build with AI cover at native 1600×2560 and write it into
 * the book project's assets folder.
 *
 * Requires graphics frontend `npm run dev` on STUDIO_URL (default :5173).
 */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const base = process.env.STUDIO_URL || 'http://localhost:5173'
const outPath = join(
  __dirname,
  '..',
  '..',
  '..',
  'book',
  'frontend',
  'src',
  'assets',
  'buildwithai.png',
)

mkdirSync(dirname(outPath), { recursive: true })

async function launch() {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ headless: true, channel })
    } catch {
      /* try next channel */
    }
  }
  throw new Error('No system Chrome/Edge found')
}

const browser = await launch()
const page = await browser.newPage({
  viewport: { width: 1700, height: 2700 },
  deviceScaleFactor: 1,
})

await page.goto(`${base}/export-bwa-cover.html`, {
  waitUntil: 'networkidle',
  timeout: 60000,
})
await page.waitForSelector('.bwa-cover', { timeout: 20000 })
await page.evaluate(() => document.fonts.ready)
// Give Syne/Inter a beat after fonts.ready
await page.waitForTimeout(400)

const cover = page.locator('.bwa-cover').first()
const box = await cover.boundingBox()
if (!box || Math.round(box.width) !== 1600 || Math.round(box.height) !== 2560) {
  throw new Error(
    `Unexpected cover size: ${box ? `${box.width}×${box.height}` : 'null'} (expected 1600×2560)`,
  )
}

await cover.screenshot({ path: outPath, type: 'png' })
console.log(`Wrote ${outPath}`)

await browser.close()
console.log('Done')
