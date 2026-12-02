/**
 * FinalYearNG logo files — "The Capstone".
 *
 * Produces reusable vector + raster assets from the same geometry used by
 * src/fliers/finalyearng/FYNLogo.jsx:
 *   public/assets/finalyearng/svg/*.svg   (mark, wordmark, lockups, app icon, favicon)
 *   public/assets/finalyearng/png/*.png   (transparent PNGs at several sizes)
 *   public/assets/finalyearng/social/*.png (OG image)
 *
 * The wordmark is converted to outlines (Manrope 800 via opentype.js) so the
 * SVGs need no webfont. Then it copies a web-ready set into the FinalYearNG
 * app (../../finalyearng/frontend/public/brand by default).
 *
 *   node scripts/gen-finalyearng-logo.mjs [--app <path-to-app-public-brand>] [--no-app]
 */
import { createRequire } from 'node:module'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright-core')
const opentype = require('opentype.js')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outRoot = path.resolve(__dirname, '../public/assets/finalyearng')
const args = process.argv.slice(2)
const noApp = args.includes('--no-app')
const appArgIndex = args.indexOf('--app')
const appBrandDir =
  appArgIndex >= 0
    ? path.resolve(args[appArgIndex + 1])
    : path.resolve(__dirname, '../../../finalyearng/frontend/public/brand')

/* ------------------------------------------------------------------ */
/* Brand constants (mirror finalYearNgTokens + FYNLogo)                 */
/* ------------------------------------------------------------------ */
const C = {
  ink: '#0A0A0A',
  white: '#FFFFFF',
  green: '#059669',
  greenBright: '#34D399',
}
const TIERS = [
  { x: 4, y: 79, w: 88 },
  { x: 13, y: 60, w: 70 },
  { x: 22, y: 41, w: 52 },
  { x: 31, y: 22, w: 34 },
]
const CAP = { x: 40, y: 3, w: 16 }
const TIER_H = 14
const TIER_R = 4
const TRACKING_EM = -0.04
const TILE_RADIUS = 0.22
const FONT_URL_CSS = 'https://fonts.googleapis.com/css2?family=Manrope:wght@800'

/* ------------------------------------------------------------------ */
/* Font                                                                */
/* ------------------------------------------------------------------ */
async function loadManrope() {
  const css = await (await fetch(FONT_URL_CSS)).text()
  const m = css.match(/url\((https:[^)]+\.ttf)\)/)
  if (!m) throw new Error('Could not find a TTF url for Manrope in Google Fonts CSS')
  const buf = await (await fetch(m[1])).arrayBuffer()
  return opentype.parse(buf)
}

/**
 * Lay out a string as outlined glyph paths with tracking + kerning.
 * Returns { d, width } where d is SVG path data and width is the advance.
 */
function textToPath(font, text, fontSize, x0, baselineY) {
  const scale = fontSize / font.unitsPerEm
  const tracking = TRACKING_EM * fontSize
  const glyphs = font.stringToGlyphs(text)
  let x = x0
  const parts = []
  glyphs.forEach((glyph, i) => {
    const p = glyph.getPath(x, baselineY, fontSize)
    const d = p.toPathData(2)
    if (d) parts.push(d)
    let advance = (glyph.advanceWidth || 0) * scale
    if (i < glyphs.length - 1) {
      advance += font.getKerningValue(glyph, glyphs[i + 1]) * scale + tracking
    }
    x += advance
  })
  return { d: parts.join(' '), width: x - x0 }
}

function capHeightOf(font, fontSize) {
  const os2 = font.tables.os2
  const units = os2?.sCapHeight || font.charToGlyph('H').getBoundingBox().y2 || font.unitsPerEm * 0.7
  return (units / font.unitsPerEm) * fontSize
}

/* ------------------------------------------------------------------ */
/* SVG builders                                                        */
/* ------------------------------------------------------------------ */
const rect = (r, fill) =>
  `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${TIER_H}" rx="${TIER_R}" fill="${fill}"/>`

function markGroup({ base, cap, transform }) {
  const body = [...TIERS.map((t) => rect(t, base)), rect(CAP, cap)].join('')
  return transform ? `<g transform="${transform}">${body}</g>` : body
}

const svgOpen = (w, h, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img" ${extra}>`

function markSvg({ base, cap }) {
  return `${svgOpen(96, 96, 'aria-label="FinalYearNG"')}<title>FinalYearNG</title>${markGroup({ base, cap })}</svg>`
}

function appIconSvg({ bg, base, cap, radius = TILE_RADIUS }) {
  return (
    `${svgOpen(96, 96, 'aria-label="FinalYearNG app icon"')}<title>FinalYearNG</title>` +
    `<rect width="96" height="96" rx="${(96 * radius).toFixed(2)}" fill="${bg}"/>` +
    markGroup({ base, cap, transform: 'translate(48 49) scale(0.68) translate(-48 -48)' }) +
    `</svg>`
  )
}

/** Wordmark outlines: "FinalYear" + "NG" as two paths. */
function wordmarkPaths(font, fontSize, x0, baselineY) {
  const a = textToPath(font, 'FinalYear', fontSize, x0, baselineY)
  // tracking between the two runs + kerning r→N
  const scale = fontSize / font.unitsPerEm
  const kern =
    font.getKerningValue(font.charToGlyph('r'), font.charToGlyph('N')) * scale +
    TRACKING_EM * fontSize
  const b = textToPath(font, 'NG', fontSize, x0 + a.width + kern, baselineY)
  return { a, b, width: a.width + kern + b.width }
}

function wordmarkSvg(font, { text, accent }) {
  const fontSize = 100
  const pad = 6
  const capH = capHeightOf(font, fontSize)
  const baseline = pad + capH
  const { a, b, width } = wordmarkPaths(font, fontSize, pad, baseline)
  const h = Math.ceil(baseline + pad)
  const w = Math.ceil(width + pad * 2)
  return (
    `${svgOpen(w, h, 'aria-label="FinalYearNG"')}<title>FinalYearNG</title>` +
    `<path d="${a.d}" fill="${text}"/><path d="${b.d}" fill="${accent}"/></svg>`
  )
}

function horizontalSvg(font, { base, cap, text, accent }) {
  const markSize = 96
  const fontSize = markSize * 0.5
  const gap = markSize * 0.26
  const capH = capHeightOf(font, fontSize)
  const baseline = 48 + capH / 2 // optical center on the mark's center line
  const { a, b, width } = wordmarkPaths(font, fontSize, markSize + gap, baseline)
  const w = Math.ceil(markSize + gap + width + 2)
  return (
    `${svgOpen(w, markSize, 'aria-label="FinalYearNG"')}<title>FinalYearNG</title>` +
    markGroup({ base, cap }) +
    `<path d="${a.d}" fill="${text}"/><path d="${b.d}" fill="${accent}"/></svg>`
  )
}

function stackedSvg(font, { base, cap, text, accent }) {
  const markSize = 96
  const fontSize = markSize * 0.28
  const gap = markSize * 0.22
  const capH = capHeightOf(font, fontSize)
  const probe = wordmarkPaths(font, fontSize, 0, 0)
  const w = Math.ceil(Math.max(markSize, probe.width) + 4)
  const markX = (w - markSize) / 2
  const textX = (w - probe.width) / 2
  const baseline = 93 + gap + capH
  const { a, b } = wordmarkPaths(font, fontSize, textX, baseline)
  const h = Math.ceil(baseline + 3)
  return (
    `${svgOpen(w, h, 'aria-label="FinalYearNG"')}<title>FinalYearNG</title>` +
    markGroup({ base, cap, transform: `translate(${markX.toFixed(2)} 0)` }) +
    `<path d="${a.d}" fill="${text}"/><path d="${b.d}" fill="${accent}"/></svg>`
  )
}

/* ------------------------------------------------------------------ */
/* Raster                                                              */
/* ------------------------------------------------------------------ */
function svgSize(svg) {
  const w = Number(svg.match(/\swidth="([\d.]+)"/)[1])
  const h = Number(svg.match(/\sheight="([\d.]+)"/)[1])
  return { w, h }
}

async function renderSvgPng(page, svg, { width, height, out, background = 'transparent' }) {
  const { w, h } = svgSize(svg)
  const targetW = width ?? Math.round((height / h) * w)
  const targetH = height ?? Math.round((width / w) * h)
  const html = `<!doctype html><html><head><style>html,body{margin:0;background:${background};}#r{width:${targetW}px;height:${targetH}px;display:block}#r svg{width:100%;height:100%;display:block}</style></head><body><div id="r">${svg}</div></body></html>`
  await page.setViewportSize({ width: Math.max(targetW, 16), height: Math.max(targetH, 16) })
  await page.setContent(html, { waitUntil: 'load' })
  await page.locator('#r').screenshot({ path: out, omitBackground: background === 'transparent' })
}

async function renderOgImage(page, { stackedWhiteSvg, out }) {
  const html = `<!doctype html><html><head>
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;700;800&display=swap" rel="stylesheet">
  <style>
    html,body{margin:0;background:${C.ink};}
    #r{width:1200px;height:630px;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;background:${C.ink};overflow:hidden;font-family:'Manrope',sans-serif;color:#fff}
    #r::before{content:'';position:absolute;left:50%;top:50%;width:900px;height:900px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(52,211,153,0.16),transparent);}
    .logo{position:relative;width:420px}
    .logo svg{width:100%;height:auto;display:block}
    .tag{position:relative;font-size:30px;font-weight:600;letter-spacing:-0.02em;color:#A3A3A3}
    .url{position:absolute;bottom:40px;left:0;right:0;text-align:center;font-size:20px;font-weight:700;color:#737373;letter-spacing:0.02em}
  </style></head><body>
  <div id="r">
    <div class="logo">${stackedWhiteSvg}</div>
    <div class="tag">AI assistant for your final year project</div>
    <div class="url">finalyearng.com</div>
  </div></body></html>`
  await page.setViewportSize({ width: 1200, height: 630 })
  await page.setContent(html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(300)
  await page.locator('#r').screenshot({ path: out })
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */
async function main() {
  const font = await loadManrope()
  console.log('font:', font.names.fullName?.en, 'unitsPerEm', font.unitsPerEm)

  const svgDir = path.join(outRoot, 'svg')
  const pngDir = path.join(outRoot, 'png')
  const socialDir = path.join(outRoot, 'social')
  await Promise.all([svgDir, pngDir, socialDir].map((d) => fs.mkdir(d, { recursive: true })))

  const full = { base: C.ink, cap: C.green, text: C.ink, accent: C.green }
  const onDark = { base: C.white, cap: C.greenBright, text: C.white, accent: C.greenBright }
  const black = { base: C.ink, cap: C.ink, text: C.ink, accent: C.ink }
  const white = { base: C.white, cap: C.white, text: C.white, accent: C.white }

  const svgs = {
    'mark.svg': markSvg(full),
    'mark-on-dark.svg': markSvg(onDark),
    'mark-black.svg': markSvg(black),
    'mark-white.svg': markSvg(white),
    'wordmark.svg': wordmarkSvg(font, full),
    'wordmark-on-dark.svg': wordmarkSvg(font, onDark),
    'wordmark-black.svg': wordmarkSvg(font, black),
    'wordmark-white.svg': wordmarkSvg(font, white),
    'logo-horizontal.svg': horizontalSvg(font, full),
    'logo-horizontal-on-dark.svg': horizontalSvg(font, onDark),
    'logo-horizontal-black.svg': horizontalSvg(font, black),
    'logo-horizontal-white.svg': horizontalSvg(font, white),
    'logo-stacked.svg': stackedSvg(font, full),
    'logo-stacked-on-dark.svg': stackedSvg(font, onDark),
    'logo-stacked-black.svg': stackedSvg(font, black),
    'logo-stacked-white.svg': stackedSvg(font, white),
    'app-icon.svg': appIconSvg({ bg: C.ink, base: C.white, cap: C.greenBright }),
    'app-icon-white.svg': appIconSvg({ bg: C.white, base: C.ink, cap: C.green }),
    'app-icon-green.svg': appIconSvg({ bg: C.green, base: C.white, cap: C.ink }),
    'app-icon-square.svg': appIconSvg({ bg: C.ink, base: C.white, cap: C.greenBright, radius: 0 }),
    'favicon.svg': appIconSvg({ bg: C.ink, base: C.white, cap: C.greenBright }),
  }
  for (const [name, svg] of Object.entries(svgs)) {
    await fs.writeFile(path.join(svgDir, name), svg, 'utf8')
  }
  console.log('svg:', Object.keys(svgs).length, 'files')

  const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  const browser = await chromium.launch({ executablePath: chrome, headless: true })
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 })

  const png = async (svgName, spec, outName) =>
    renderSvgPng(page, svgs[svgName], { ...spec, out: path.join(pngDir, outName) })

  // Mark
  for (const s of [256, 512, 1024]) await png('mark.svg', { width: s, height: s }, `mark-${s}.png`)
  for (const s of [256, 512, 1024]) await png('mark-on-dark.svg', { width: s, height: s }, `mark-on-dark-${s}.png`)
  await png('mark-black.svg', { width: 1024, height: 1024 }, 'mark-black-1024.png')
  await png('mark-white.svg', { width: 1024, height: 1024 }, 'mark-white-1024.png')
  // Wordmark
  await png('wordmark.svg', { width: 2000 }, 'wordmark-2000.png')
  await png('wordmark-on-dark.svg', { width: 2000 }, 'wordmark-on-dark-2000.png')
  // Horizontal
  for (const w of [1200, 2400]) await png('logo-horizontal.svg', { width: w }, `logo-horizontal-${w}.png`)
  for (const w of [1200, 2400]) await png('logo-horizontal-on-dark.svg', { width: w }, `logo-horizontal-on-dark-${w}.png`)
  await png('logo-horizontal-black.svg', { width: 2400 }, 'logo-horizontal-black-2400.png')
  await png('logo-horizontal-white.svg', { width: 2400 }, 'logo-horizontal-white-2400.png')
  // Stacked
  for (const w of [1024, 2048]) await png('logo-stacked.svg', { width: w }, `logo-stacked-${w}.png`)
  for (const w of [1024, 2048]) await png('logo-stacked-on-dark.svg', { width: w }, `logo-stacked-on-dark-${w}.png`)
  // App icons
  for (const s of [1024, 512, 192, 180, 64, 32, 16]) await png('app-icon.svg', { width: s, height: s }, `app-icon-${s}.png`)
  await png('app-icon-square.svg', { width: 1024, height: 1024 }, 'app-icon-square-1024.png')
  await png('app-icon-white.svg', { width: 1024, height: 1024 }, 'app-icon-white-1024.png')
  await png('app-icon-green.svg', { width: 1024, height: 1024 }, 'app-icon-green-1024.png')
  // Social
  await renderOgImage(page, { stackedWhiteSvg: svgs['logo-stacked-on-dark.svg'], out: path.join(socialDir, 'og-image-1200x630.png') })

  await browser.close()
  console.log('png + social rendered')

  if (!noApp) {
    await fs.mkdir(appBrandDir, { recursive: true })
    const copies = [
      ['svg/mark.svg', 'mark.svg'],
      ['svg/mark-on-dark.svg', 'mark-on-dark.svg'],
      ['svg/wordmark.svg', 'wordmark.svg'],
      ['svg/wordmark-on-dark.svg', 'wordmark-on-dark.svg'],
      ['svg/logo-horizontal.svg', 'logo-horizontal.svg'],
      ['svg/logo-horizontal-on-dark.svg', 'logo-horizontal-on-dark.svg'],
      ['svg/logo-stacked.svg', 'logo-stacked.svg'],
      ['svg/logo-stacked-on-dark.svg', 'logo-stacked-on-dark.svg'],
      ['svg/app-icon.svg', 'app-icon.svg'],
      ['svg/favicon.svg', 'favicon.svg'],
      ['png/app-icon-512.png', 'icon-512.png'],
      ['png/app-icon-192.png', 'icon-192.png'],
      ['png/app-icon-180.png', 'apple-touch-icon.png'],
      ['png/app-icon-32.png', 'favicon-32.png'],
      ['png/app-icon-16.png', 'favicon-16.png'],
      ['png/logo-horizontal-1200.png', 'logo-horizontal.png'],
      ['png/logo-horizontal-on-dark-1200.png', 'logo-horizontal-on-dark.png'],
      ['png/logo-stacked-1024.png', 'logo-stacked.png'],
      ['png/logo-stacked-on-dark-1024.png', 'logo-stacked-on-dark.png'],
      ['png/mark-512.png', 'mark.png'],
      ['png/mark-on-dark-512.png', 'mark-on-dark.png'],
      ['social/og-image-1200x630.png', 'og-image.png'],
    ]
    for (const [from, to] of copies) {
      await fs.copyFile(path.join(outRoot, from), path.join(appBrandDir, to))
    }
    console.log('copied', copies.length, 'files →', appBrandDir)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
