/**
 * Capture each counting figure as a transparent PNG for Aiboard.
 *
 * Requires the graphics frontend dev server:
 *   npm run dev -- --port 5174 --strictPort
 */
import { chromium } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const base = process.env.STUDIO_URL || 'http://localhost:5174'
const outDir = join(
  __dirname,
  '..',
  '..',
  '..',
  'aiboard',
  'frontend',
  'public',
  'counting-figures',
)

const ids = ['egg', 'pencil', 'house', 'car', 'apple', 'balloon', 'flower', 'star']

mkdirSync(outDir, { recursive: true })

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
  viewport: { width: 1400, height: 900 },
  deviceScaleFactor: 2,
})

await page.goto(`${base}/export-counting-figures.html`, {
  waitUntil: 'networkidle',
  timeout: 60000,
})
await page.waitForSelector('[data-figure="egg"]', { timeout: 20000 })
await page.waitForTimeout(300)

for (const id of ids) {
  const figure = page.locator(`[data-figure="${id}"]`)
  const box = await figure.boundingBox()
  if (!box || Math.round(box.width) !== 256 || Math.round(box.height) !== 256) {
    throw new Error(
      `Unexpected size for ${id}: ${box ? `${box.width}×${box.height}` : 'null'}`,
    )
  }
  const outPath = join(outDir, `${id}.png`)
  await figure.screenshot({ path: outPath, type: 'png', omitBackground: true })
  console.log(`Wrote ${outPath}`)
}

await browser.close()
console.log('Done')
