import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { rphTokens } from '../../design/rphTokens'
import RPHBoardShell from './RPHBoardShell'
import { LogoHorizontal, TurnMark } from './RPHLogo'
import './rph-boards.css'

const C = rphTokens.colors

export function RPHPrimaryColorBoard({
  headline = 'Crest.',
  support = 'The gold already on the site — named, not guessed. Crest is leadership without costume jewelry: used for the turned corner, for display accents, never as a flood fill behind body text.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="07" chapter="Color" theme="crest">
      <div className="rph-prime">
        <div className="rph-prime__specs">
          <span className="rphb-label rph-prime__spec">HEX C9A227</span>
          <span className="rphb-label rph-prime__spec">RGB 201 · 162 · 39</span>
          <span className="rphb-label rph-prime__spec">CMYK 0 · 19 · 81 · 21</span>
          <span className="rphb-label rph-prime__spec">PANTONE 7753 C</span>
        </div>
        <EditableText
          as="h1"
          className="rph-prime__name"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rph-prime__support"
          value={support}
          {...editableTextProps(studioEdit, 'support')}
        />
        <div className="rph-prime__mark">
          <TurnMark size={132} base={C.ink} corner={C.ink} />
        </div>
      </div>
    </RPHBoardShell>
  )
}

const PALETTE = [
  { name: 'Crest', hex: '#C9A227', role: 'Primary · turn, display accents', ink: C.ink, big: true },
  { name: 'Ink', hex: '#0A0A0A', role: 'Text · dark grounds', ink: C.paper, big: true },
  { name: 'Paper', hex: '#F7F1E8', role: 'Boards · reading grounds', ink: C.ink, big: true, border: true },
  { name: 'Ember', hex: '#C45C3E', role: 'Product action · Taskboard', ink: '#fff' },
  { name: 'Crest Deep', hex: '#8A6A16', role: 'Small gold text on paper', ink: '#fff' },
  { name: 'Graphite', hex: '#141414', role: 'Surfaces on ink', ink: C.paper },
  { name: 'Stone', hex: '#525252', role: 'Muted text', ink: C.paper },
  { name: 'Mist', hex: '#E8E0D4', role: 'Hairlines', ink: C.ink },
]

const SEMANTIC = [
  { name: 'Success', hex: '#1E9E6A' },
  { name: 'Warning', hex: '#D98E04' },
  { name: 'Danger', hex: '#D64530' },
  { name: 'Info', hex: '#3D4A6B' },
]

export function RPHPaletteBoard({
  headline = 'One palette for the person and the tools.',
  note = 'Crest on Ink is display-only (large type and the mark). Body text on Paper is always Ink. Ember is the Taskboard/Noteboard action color — it never replaces Crest in the logo. Porcelain (#FAFAFA) is the portfolio canvas; Paper is the desk.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="08" chapter="Palette">
      <div className="rph-pal">
        <EditableText
          as="h1"
          className="rphb-display rph-pal__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-pal__grid">
          {PALETTE.map((c) => (
            <div
              key={c.name}
              className={`rph-pal__chip ${c.big ? 'rph-pal__chip--big' : ''}`}
              style={{
                background: c.hex,
                color: c.ink,
                boxShadow: c.border ? `inset 0 0 0 1.5px ${C.mist}` : 'none',
              }}
            >
              <span className="rph-pal__chip-name">{c.name}</span>
              <span className="rph-pal__chip-meta">
                {c.hex.toUpperCase()}
                <em>{c.role}</em>
              </span>
            </div>
          ))}
        </div>
        <div className="rph-pal__bottom">
          <div className="rph-pal__semantic">
            <p className="rphb-label">Semantic — product UI only</p>
            <div className="rph-pal__sem-row">
              {SEMANTIC.map((s) => (
                <div key={s.name} className="rph-pal__sem">
                  <span className="rph-pal__sem-dot" style={{ background: s.hex }} />
                  <span>{s.name}</span>
                  <code>{s.hex.toUpperCase()}</code>
                </div>
              ))}
            </div>
          </div>
          <EditableText
            as="p"
            className="rph-pal__note"
            value={note}
            {...editableTextProps(studioEdit, 'note')}
          />
        </div>
      </div>
    </RPHBoardShell>
  )
}

export function RPHLogoOnColorBoard({
  headline = 'The mark holds on every ground.',
  studioEdit,
}) {
  const cells = [
    { bg: C.paper, base: C.ink, corner: C.crest, text: C.ink, label: 'On Paper — full color' },
    { bg: C.ink, base: C.paper, corner: C.crest, text: C.paper, label: 'On Ink — reversed' },
    { bg: C.crest, base: C.ink, corner: C.ink, text: C.ink, label: 'On Crest — one-color ink' },
    { bg: C.ember, base: C.paper, corner: C.crestLight, text: C.paper, label: 'On Ember — paper + crest' },
  ]
  return (
    <RPHBoardShell index="09" chapter="Color + logo">
      <div className="rph-onc">
        <EditableText
          as="h1"
          className="rphb-display rph-onc__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-onc__grid">
          {cells.map((cell) => (
            <div key={cell.label} className="rph-onc__cell" style={{ background: cell.bg }}>
              <LogoHorizontal
                height={64}
                base={cell.base}
                corner={cell.corner}
                text={cell.text}
              />
              <span className="rph-onc__cell-label" style={{ color: cell.text }}>
                {cell.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </RPHBoardShell>
  )
}
