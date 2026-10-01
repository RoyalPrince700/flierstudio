import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { rphTokens } from '../../design/rphTokens'
import RPHBoardShell from './RPHBoardShell'
import {
  AppIconTile,
  LogoHorizontal,
  LogoStacked,
  MARK_CORNER_CLOSED_PATH,
  MARK_CORNER_PATH,
  MARK_FRAME_PATH,
  MARK_TILE_PATH,
  TurnMark,
  Wordmark,
} from './RPHLogo'
import './rph-boards.css'

const C = rphTokens.colors

export function RPHLogoRevealBoard({
  caption = 'The Turn — a page lifts into the hub.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="02" chapter="Logo" theme="ink">
      <div className="rph-reveal">
        <div className="rph-reveal__stage">
          <TurnMark size={430} base={C.paper} corner={C.crest} />
        </div>
        <div className="rph-reveal__word">
          <Wordmark size={72} color={C.paper} />
        </div>
        <EditableText
          as="p"
          className="rph-reveal__caption"
          value={caption}
          {...editableTextProps(studioEdit, 'caption')}
        />
      </div>
    </RPHBoardShell>
  )
}

function ConstructionDiagram({ size = 470 }) {
  const grid = []
  for (let i = 0; i <= 8; i++) {
    grid.push(
      <line key={`v${i}`} x1={i * 12} y1="0" x2={i * 12} y2="96" stroke={C.mist} strokeWidth="0.5" />,
      <line key={`h${i}`} x1="0" y1={i * 12} x2="96" y2={i * 12} stroke={C.mist} strokeWidth="0.5" />,
    )
  }
  return (
    <svg width={size} viewBox="-14 -14 120 136" fill="none">
      <rect x="-14" y="-14" width="120" height="136" fill={C.white} rx="4" />
      {grid}
      <line x1="-8" y1="68" x2="56" y2="-8" stroke={C.crest} strokeWidth="0.9" strokeDasharray="3 3" />
      <path d={MARK_TILE_PATH} fill={C.ink} fillOpacity="0.92" />
      <path d={MARK_CORNER_PATH} fill={C.crest} />
      <circle cx="66" cy="30" r="18" stroke="#3D4A6B" strokeWidth="0.9" strokeDasharray="2.5 2.5" />
      <text x="66" y="27" textAnchor="middle" fontSize="6" fontFamily="Inter" fill="#3D4A6B">
        1.5x
      </text>
      <line x1="12" y1="104" x2="84" y2="104" stroke={C.stone} strokeWidth="0.9" />
      <line x1="12" y1="101" x2="12" y2="107" stroke={C.stone} strokeWidth="0.9" />
      <line x1="84" y1="101" x2="84" y2="107" stroke={C.stone} strokeWidth="0.9" />
      <text x="48" y="114" textAnchor="middle" fontSize="6.5" fontFamily="Inter" fill={C.stone}>
        6x
      </text>
      <text x="8" y="-2" fontSize="6.5" fontFamily="Inter" fill={C.crest}>
        45°
      </text>
    </svg>
  )
}

function FrameStep() {
  return (
    <svg width="72" height="72" viewBox="0 0 96 96" fill="none">
      <path d={MARK_FRAME_PATH} fill={C.ink} />
    </svg>
  )
}

function SliceStep() {
  return (
    <svg width="72" height="72" viewBox="0 0 96 96" fill="none">
      <path d={MARK_TILE_PATH} fill={C.ink} />
      <path d={MARK_CORNER_CLOSED_PATH} fill={C.ink} fillOpacity="0.35" />
    </svg>
  )
}

export function RPHConstructionBoard({
  headline = 'A page turns. The hub opens.',
  concept = 'Royal Prince Hub is one house for books, essays, Taskboard, and Noteboard — Hub, because royalprince.com was taken. The mark starts as the board every surface lives on. The top-left corner slices at 45° and lifts — a page turning open. Same geometry craft as a posted flier’s corner, mirrored for reading and writing.',
  geometry = 'Drawn on a 96-unit grid. The tile is a 6x square with corner radii of 1.5x; the slice runs at exactly 45°; the lifted corner keeps the tile’s outer radius so both shapes read as one object.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="03" chapter="Construction">
      <div className="rph-cons">
        <p className="rphb-eyebrow">Concept — “The Turn”</p>
        <EditableText
          as="h1"
          className="rphb-display rph-cons__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-cons__cols">
          <div className="rph-cons__text">
            <EditableText
              as="p"
              className="rphb-copy"
              value={concept}
              {...editableTextProps(studioEdit, 'concept')}
            />
            <div className="rph-cons__steps">
              {[
                ['Frame', <FrameStep key="a" />],
                ['Slice', <SliceStep key="b" />],
                ['Turn', <TurnMark key="c" size={72} base={C.ink} corner={C.crest} />],
              ].map(([label, node]) => (
                <div key={label} className="rph-cons__step">
                  {node}
                  <span className="rphb-label">{label}</span>
                </div>
              ))}
            </div>
            <EditableText
              as="p"
              className="rph-cons__geometry"
              value={geometry}
              {...editableTextProps(studioEdit, 'geometry')}
            />
          </div>
          <div className="rph-cons__diagram">
            <ConstructionDiagram size={470} />
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

export function RPHFamilyBoard({
  headline = 'One mark, every situation.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="04" chapter="Logo family">
      <div className="rph-fam">
        <EditableText
          as="h1"
          className="rphb-display rph-fam__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-fam__rows">
          <div className="rph-fam__row">
            <span className="rphb-label">Primary — horizontal lockup</span>
            <div className="rph-fam__stage rph-fam__stage--wide">
              <LogoHorizontal height={96} />
            </div>
          </div>
          <div className="rph-fam__pair">
            <div className="rph-fam__row">
              <span className="rphb-label">Stacked lockup</span>
              <div className="rph-fam__stage">
                <LogoStacked markSize={120} />
              </div>
            </div>
            <div className="rph-fam__row">
              <span className="rphb-label">Symbol · Wordmark</span>
              <div className="rph-fam__stage rph-fam__stage--split">
                <TurnMark size={118} />
                <Wordmark size={36} />
              </div>
            </div>
          </div>
          <div className="rph-fam__row">
            <span className="rphb-label">Color variants</span>
            <div className="rph-fam__variants">
              <div className="rph-fam__variant" style={{ background: C.white }}>
                <TurnMark size={86} />
                <span>Full color</span>
              </div>
              <div className="rph-fam__variant" style={{ background: C.ink, color: C.paper }}>
                <TurnMark size={86} base={C.paper} corner={C.crest} />
                <span>Reversed</span>
              </div>
              <div className="rph-fam__variant" style={{ background: C.white }}>
                <TurnMark size={86} base="#000" corner="#000" />
                <span>One-color black</span>
              </div>
              <div className="rph-fam__variant" style={{ background: C.crest, color: C.ink }}>
                <TurnMark size={86} base={C.ink} corner={C.ink} />
                <span>One-color ink</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

function FaviconTile({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none">
      <rect width="96" height="96" rx="24" fill={C.ink} />
      <g transform="translate(48 51) scale(0.82) translate(-48 -48)">
        <path d={MARK_TILE_PATH} fill={C.paper} />
        <path d={MARK_CORNER_PATH} fill={C.crest} />
      </g>
    </svg>
  )
}

export function RPHSymbolBoard({
  headline = 'Built to survive 16 pixels.',
  support = 'Two shapes and one gap: the tile and the turned corner keep their meaning at dock size, tab size, and watch size. The app icon sets the ink tile on Crest; the favicon reverses onto ink so it holds in dark browser chrome.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="05" chapter="Symbol">
      <div className="rph-sym">
        <EditableText
          as="h1"
          className="rphb-display rph-sym__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rphb-copy rphb-copy--muted rph-sym__support"
          value={support}
          {...editableTextProps(studioEdit, 'support')}
        />
        <div className="rph-sym__icons">
          <div className="rph-sym__icon-cell">
            <AppIconTile size={236} />
            <span className="rphb-label">App icon · 1024</span>
          </div>
          <div className="rph-sym__icon-cell">
            <AppIconTile size={128} />
            <span className="rphb-label">128</span>
          </div>
          <div className="rph-sym__icon-cell">
            <AppIconTile size={64} />
            <span className="rphb-label">64</span>
          </div>
          <div className="rph-sym__icon-cell">
            <div className="rph-sym__favicons">
              <FaviconTile size={48} />
              <FaviconTile size={32} />
              <FaviconTile size={16} />
            </div>
            <span className="rphb-label">Favicon · 48 / 32 / 16</span>
          </div>
        </div>
        <div className="rph-sym__context">
          <div className="rph-sym__tab">
            <span className="rph-sym__tab-dot" />
            <FaviconTile size={18} />
            <span className="rph-sym__tab-title">Royal Prince Hub — Books</span>
            <span className="rph-sym__tab-x">×</span>
          </div>
          <div className="rph-sym__dock">
            {['#20242E', '#20242E', 'icon', '#20242E', '#20242E'].map((v, i) =>
              v === 'icon' ? (
                <AppIconTile key={i} size={76} />
              ) : (
                <span key={i} className="rph-sym__dock-app" style={{ background: v }} />
              ),
            )}
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

export function RPHClearspaceBoard({
  headline = 'Give it room. Keep it whole.',
  rule = 'Clear space equals the height of the lifted corner (X) on all sides — nothing enters it. The symbol never renders below 24 px; the horizontal lockup never below 140 px wide.',
  studioEdit,
}) {
  const donts = [
    ['Don’t stretch', <TurnMark key="1" size={74} style={{ transform: 'scaleX(1.45)' }} />],
    ['Don’t rotate', <TurnMark key="2" size={74} style={{ transform: 'rotate(24deg)' }} />],
    ['Don’t recolor', <TurnMark key="3" size={74} base="#8A3FFC" corner="#3FDD78" />],
    [
      'Don’t add effects',
      <TurnMark key="4" size={74} style={{ filter: 'drop-shadow(5px 7px 5px rgba(0,0,0,0.45))' }} />,
    ],
    ['Don’t outline', <OutlineMark key="5" />],
    ['Don’t crowd it', <BusyMark key="6" />],
  ]
  return (
    <RPHBoardShell index="06" chapter="Usage">
      <div className="rph-clear">
        <EditableText
          as="h1"
          className="rphb-display rph-clear__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-clear__top">
          <div className="rph-clear__space">
            <svg width="330" height="330" viewBox="0 0 160 160" fill="none">
              <rect x="8" y="8" width="144" height="144" fill={C.white} rx="6" />
              <rect
                x="32"
                y="32"
                width="96"
                height="96"
                stroke={C.crest}
                strokeWidth="1"
                strokeDasharray="4 4"
                fill="none"
              />
              <g transform="translate(32 32)">
                <path d={MARK_TILE_PATH} fill={C.ink} />
                <path d={MARK_CORNER_PATH} fill={C.crest} />
              </g>
              {['32 17', '32 145', '17 80', '145 80'].map((pos) => {
                const [x, y] = pos.split(' ')
                return (
                  <text
                    key={pos}
                    x={x}
                    y={y}
                    fontSize="9"
                    fontFamily="Inter"
                    fontWeight="600"
                    fill={C.stone}
                    textAnchor="middle"
                  >
                    X
                  </text>
                )
              })}
            </svg>
            <span className="rphb-label">Clear space = X (corner height)</span>
          </div>
          <div className="rph-clear__mins">
            <EditableText
              as="p"
              className="rphb-copy rph-clear__rule"
              value={rule}
              {...editableTextProps(studioEdit, 'rule')}
            />
            <div className="rph-clear__min-row">
              <div className="rph-clear__min">
                <TurnMark size={24} />
                <span className="rphb-label">Symbol min · 24 px</span>
              </div>
              <div className="rph-clear__min">
                <LogoHorizontal height={26} />
                <span className="rphb-label">Lockup min · 140 px</span>
              </div>
            </div>
          </div>
        </div>
        <p className="rphb-label rph-clear__dont-title">Incorrect usage</p>
        <div className="rph-clear__donts">
          {donts.map(([label, node]) => (
            <div key={label} className="rph-clear__dont">
              <div className="rph-clear__dont-stage">{node}</div>
              <span className="rph-clear__dont-label">
                <span className="rph-clear__x">✕</span> {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </RPHBoardShell>
  )
}

function OutlineMark() {
  return (
    <svg width="74" height="74" viewBox="0 0 96 96" fill="none">
      <path d={MARK_TILE_PATH} stroke={C.ink} strokeWidth="3" fill="none" />
      <path d={MARK_CORNER_PATH} stroke={C.crest} strokeWidth="3" fill="none" />
    </svg>
  )
}

function BusyMark() {
  return (
    <span className="rph-clear__busy">
      <span className="rph-clear__busy-text">NEW BOOK · OUT NOW</span>
      <TurnMark size={58} base={C.ink} corner={C.crest} />
      <span className="rph-clear__busy-text">LIMITED · ACT NOW</span>
    </span>
  )
}
