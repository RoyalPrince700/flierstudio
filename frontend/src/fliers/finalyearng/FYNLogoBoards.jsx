import { fynTokens } from '../../design/finalYearNgTokens'
import {
  AppIconTile,
  CapstoneMark,
  LogoHorizontal,
  LogoStacked,
  MARK_CAP,
  MARK_TIERS,
  TIER_H,
  TIER_R,
  Wordmark,
} from './FYNLogo'
import './fyn-boards.css'

const C = fynTokens.colors
const TOTAL = 4

const THEMES = {
  white: {
    '--fyn-bg': C.white,
    '--fyn-ink': C.ink,
    '--fyn-muted': C.slate,
    '--fyn-line': C.mist,
    '--fyn-accent': C.green,
    '--fyn-card': C.paper,
  },
  ink: {
    '--fyn-bg': C.ink,
    '--fyn-ink': C.white,
    '--fyn-muted': C.stone,
    '--fyn-line': '#262626',
    '--fyn-accent': C.greenBright,
    '--fyn-card': C.graphite,
  },
}

function Shell({ index, chapter, theme = 'white', children }) {
  const dark = theme === 'ink'
  return (
    <article
      className={`fyn fyn--${theme}`}
      style={{
        width: fynTokens.board.width,
        height: fynTokens.board.height,
        '--fyn-display': fynTokens.fonts.display,
        '--fyn-body': fynTokens.fonts.body,
        ...THEMES[theme],
      }}
    >
      <header className="fyn__head">
        <span className="fyn__head-brand">
          <CapstoneMark size={30} base={dark ? C.white : C.ink} cap={dark ? C.greenBright : C.green} />
          FinalYearNG — Identity
        </span>
        <span className="fyn__head-meta">
          <span className="fyn__head-chapter">{chapter}</span>
          <span className="fyn__head-index">
            {String(index).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
          </span>
        </span>
      </header>
      <div className="fyn__body">{children}</div>
      <footer className="fyn__foot">
        <span>Brand Guidelines · V1.0 · 2026</span>
        <span className="fyn__foot-url">{fynTokens.brand.url}</span>
      </footer>
    </article>
  )
}

/* 01 — Logo reveal */
export function FYNRevealBoard() {
  return (
    <Shell index={1} chapter="Logo" theme="ink">
      <div className="fyn-reveal">
        <LogoStacked markSize={300} base={C.white} cap={C.greenBright} text={C.white} accent={C.greenBright} />
        <p className="fyn-reveal__tag">{fynTokens.brand.tagline}</p>
      </div>
    </Shell>
  )
}

/* 02 — Construction */
function ConstructionDiagram() {
  const size = 420
  return (
    <svg width={size} height={size} viewBox="-8 -8 112 112" fill="none" aria-hidden>
      {/* grid */}
      {Array.from({ length: 13 }, (_, i) => i * 8).map((v) => (
        <g key={v} stroke={C.mist} strokeWidth="0.5">
          <line x1={v} y1="0" x2={v} y2="96" />
          <line x1="0" y1={v} x2="96" y2={v} />
        </g>
      ))}
      <rect x="0" y="0" width="96" height="96" stroke={C.stone} strokeWidth="0.8" strokeDasharray="2 2" />
      {/* pyramid envelope */}
      <path d="M4 93 L48 3 L92 93 Z" stroke={C.green} strokeWidth="0.8" strokeDasharray="1.5 1.5" />
      {MARK_TIERS.map((t) => (
        <rect key={t.y} x={t.x} y={t.y} width={t.w} height={TIER_H} rx={TIER_R} fill={C.ink} />
      ))}
      <rect x={MARK_CAP.x} y={MARK_CAP.y} width={MARK_CAP.w} height={TIER_H} rx={TIER_R} fill={C.green} />
      {/* measurements */}
      <g fontFamily={fynTokens.fonts.display} fontSize="4.6" fontWeight="700" fill={C.slate}>
        <text x="98" y="86">14</text>
        <text x="98" y="77.5">5</text>
        <text x="46" y="-2.5" textAnchor="middle">
          cap 16
        </text>
        <text x="48" y="103" textAnchor="middle">
          88 · step 18
        </text>
      </g>
    </svg>
  )
}

export function FYNConstructionBoard() {
  return (
    <Shell index={2} chapter="Construction">
      <div className="fyn-construct">
        <div>
          <p className="fyn-eyebrow">The Capstone</p>
          <h2 className="fyn-display" style={{ fontSize: 64, maxWidth: 820 }}>
            Five chapters. One summit. The last tier is green.
          </h2>
        </div>
        <div className="fyn-construct__grid">
          <div className="fyn-construct__stage">
            <ConstructionDiagram />
          </div>
          <ul className="fyn-construct__list">
            <li>
              <span className="fyn-construct__num">01</span>
              <div>
                <h3>Five tiers, five chapters</h3>
                <p>
                  Every Nigerian final year project is written in five chapters. The mark stacks five
                  tiers, each 18 units narrower than the one below.
                </p>
              </div>
            </li>
            <li>
              <span className="fyn-construct__num">02</span>
              <div>
                <h3>The capstone is green</h3>
                <p>
                  A final year project is a capstone project. The top tier — Chapter 5, the one that
                  finishes it — carries the green of the NG.
                </p>
              </div>
            </li>
            <li>
              <span className="fyn-construct__num">03</span>
              <div>
                <h3>Built on a 96 grid</h3>
                <p>
                  Tier height 14, gap 5, radius 4. The silhouette is a 2:1 pyramid that still reads
                  as a summit with a green tip at 16 px.
                </p>
              </div>
            </li>
            <li>
              <span className="fyn-construct__num">04</span>
              <div>
                <h3>Ink, white, green</h3>
                <p>
                  Tiers take the text color of their ground — ink on light, white on dark. Only the
                  capstone is ever green.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </Shell>
  )
}

/* 03 — Logo family */
export function FYNFamilyBoard() {
  return (
    <Shell index={3} chapter="Logo family">
      <div className="fyn-family">
        <div>
          <p className="fyn-eyebrow">Lockups</p>
          <h2 className="fyn-display" style={{ fontSize: 56 }}>
            One mark, four ways to say it.
          </h2>
        </div>
        <div className="fyn-family__row">
          <div className="fyn-card fyn-family__cell">
            <span className="fyn-label">Primary · Horizontal</span>
            <span>
              <LogoHorizontal height={72} accent={C.green} />
            </span>
          </div>
          <div className="fyn-card fyn-family__cell">
            <span className="fyn-label">Stacked</span>
            <span>
              <LogoStacked markSize={120} accent={C.green} />
            </span>
          </div>
        </div>
        <div className="fyn-family__row">
          <div className="fyn-card fyn-family__cell">
            <span className="fyn-label">Mark</span>
            <span>
              <CapstoneMark size={150} />
            </span>
          </div>
          <div className="fyn-card fyn-family__cell">
            <span className="fyn-label">Wordmark</span>
            <span>
              <Wordmark size={54} accent={C.green} />
            </span>
          </div>
        </div>
        <div>
          <span className="fyn-label" style={{ display: 'block', marginBottom: 14 }}>
            Color variants
          </span>
          <div className="fyn-family__swatches">
            <div className="fyn-family__swatch" style={{ background: C.white, border: `1.5px solid ${C.mist}` }}>
              <CapstoneMark size={110} base={C.ink} cap={C.green} />
            </div>
            <div className="fyn-family__swatch" style={{ background: C.ink }}>
              <CapstoneMark size={110} base={C.white} cap={C.greenBright} />
            </div>
            <div className="fyn-family__swatch" style={{ background: C.green }}>
              <CapstoneMark size={110} base={C.white} cap={C.ink} />
            </div>
            <div className="fyn-family__swatch" style={{ background: C.white, border: `1.5px solid ${C.mist}` }}>
              <CapstoneMark size={110} base={C.ink} cap={C.ink} />
            </div>
          </div>
        </div>
      </div>
    </Shell>
  )
}

/* 04 — Symbol & app icon */
export function FYNSymbolBoard() {
  return (
    <Shell index={4} chapter="Symbol & app icon">
      <div className="fyn-symbol">
        <div>
          <p className="fyn-eyebrow">App icon</p>
          <h2 className="fyn-display" style={{ fontSize: 56 }}>
            Holds its shape from a 1024 icon to a 16 px favicon.
          </h2>
        </div>
        <div className="fyn-symbol__icons">
          <AppIconTile size={360} />
          <AppIconTile size={250} bg={C.white} base={C.ink} cap={C.green} style={{ outline: `1.5px solid ${C.mist}`, borderRadius: 250 * fynTokens.radius.tile }} />
          <AppIconTile size={250} bg={C.green} base={C.white} cap={C.ink} />
        </div>
        <div className="fyn-card fyn-symbol__sizes">
          {[128, 64, 48, 32, 24, 16].map((s) => (
            <div key={s} className="fyn-symbol__size">
              <AppIconTile size={s} />
              <span>{s}px</span>
            </div>
          ))}
          <div style={{ flex: 1 }} />
          {[64, 32, 16].map((s) => (
            <div key={`m-${s}`} className="fyn-symbol__size">
              <CapstoneMark size={s} />
              <span>{s}px</span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  )
}
