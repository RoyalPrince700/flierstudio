import {
  BookOpen,
  Bookmark,
  CheckSquare,
  FileText,
  Flag,
  LayoutGrid,
  Library,
  ListTodo,
  NotebookPen,
  PenLine,
  Share2,
  Sparkle,
  StickyNote,
  Target,
  User,
} from 'lucide-react'
import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { rphTokens } from '../../design/rphTokens'
import RPHBoardShell from './RPHBoardShell'
import {
  MARK_CORNER_CLOSED_PATH,
  MARK_CORNER_PATH,
  MARK_FRAME_PATH,
  MARK_TILE_PATH,
  TurnMark,
} from './RPHLogo'
import './rph-boards.css'

const C = rphTokens.colors

export function RPHTypographyBoard({
  headline = 'Literary display, working sans.',
  displayNote = 'Fraunces — display & “Royal Prince” in the lockup. Optical size 72, weight 700. Soft serifs carry the books and the name without costume royalty. Never set body copy in it.',
  bodyNote = 'Inter — UI, body, and “Hub” in the lockup. 400–800, the type already on royalprincehub.com. Calm where Fraunces is voiced.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="10" chapter="Typography">
      <div className="rph-type">
        <EditableText
          as="h1"
          className="rphb-display rph-type__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-type__specimens">
          <div className="rph-type__spec">
            <div className="rph-type__glyph" style={{ fontFamily: rphTokens.fonts.display }}>
              Aa
            </div>
            <div className="rph-type__spec-info">
              <p className="rph-type__spec-name" style={{ fontFamily: rphTokens.fonts.display }}>
                Fraunces
              </p>
              <p className="rph-type__spec-chars" style={{ fontFamily: rphTokens.fonts.display }}>
                ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
              </p>
              <EditableText
                as="p"
                className="rph-type__spec-note"
                value={displayNote}
                {...editableTextProps(studioEdit, 'displayNote')}
              />
            </div>
          </div>
          <div className="rph-type__spec">
            <div
              className="rph-type__glyph rph-type__glyph--body"
              style={{ fontFamily: rphTokens.fonts.body }}
            >
              Aa
            </div>
            <div className="rph-type__spec-info">
              <p className="rph-type__spec-name" style={{ fontFamily: rphTokens.fonts.body }}>
                Inter
              </p>
              <p className="rph-type__spec-chars" style={{ fontFamily: rphTokens.fonts.body }}>
                abcdefghijklmnopqrstuvwxyz 0123456789 ?!&
              </p>
              <EditableText
                as="p"
                className="rph-type__spec-note"
                value={bodyNote}
                {...editableTextProps(studioEdit, 'bodyNote')}
              />
            </div>
          </div>
        </div>
        <div className="rph-type__scale">
          <p className="rphb-label">Scale — 1.333 ratio</p>
          <div className="rph-type__scale-rows">
            {[
              ['Display', 64, 700, rphTokens.fonts.display, 'Ownership. Curiosity. Execution.'],
              ['Headline', 40, 600, rphTokens.fonts.display, 'One home for work and ideas.'],
              ['Title', 27, 600, rphTokens.fonts.body, 'Books, boards, and the work in between.'],
              ['Body', 20, 500, rphTokens.fonts.body, 'I think deeply, design clearly, and ship products people use.'],
              ['Caption', 15, 700, rphTokens.fonts.body, 'ROYALPRINCEHUB.COM · IDENTITY V1.0'],
            ].map(([label, size, weight, family, sample]) => (
              <div key={label} className="rph-type__scale-row">
                <span className="rph-type__scale-meta">
                  {label} · {size}
                </span>
                <span
                  className="rph-type__scale-sample"
                  style={{
                    fontSize: size,
                    fontWeight: weight,
                    fontFamily: family,
                    letterSpacing:
                      family === rphTokens.fonts.display ? '-0.02em' : label === 'Caption' ? '0.14em' : '0',
                  }}
                >
                  {sample}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

export function RPHPatternBoard({
  headline = 'Everything echoes the turn.',
  note = 'Three devices, no decoration: the lifted corner (section marker and card accent), the 45° hatch (grounds), and the turn field (the gold corner, repeated). If an element doesn’t echo the diagonal, it doesn’t ship.',
  photoNote = 'Photography is the person, the books, and real boards — not stock “success” or cartoon crowns. Crop with generous ink or paper; gold is the accent, not the flood.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="11" chapter="Graphic system">
      <div className="rph-pat">
        <EditableText
          as="h1"
          className="rphb-display rph-pat__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rphb-copy rphb-copy--muted rph-pat__note"
          value={note}
          {...editableTextProps(studioEdit, 'note')}
        />
        <div className="rph-pat__grid">
          <div className="rph-pat__cell">
            <div className="rph-pat__turn-demo">
              <span className="rph-pat__turn-corner" />
            </div>
            <span className="rphb-label">The turn — headers & cards</span>
          </div>
          <div className="rph-pat__cell">
            <div className="rph-pat__hatch" />
            <span className="rphb-label">45° hatch — grounds</span>
          </div>
          <div className="rph-pat__cell rph-pat__cell--wide">
            <div className="rph-pat__constellation">
              {Array.from({ length: 24 }).map((_, i) => (
                <svg key={i} width="56" height="56" viewBox="0 0 96 96" fill="none">
                  <path
                    d={MARK_CORNER_PATH}
                    fill={i % 7 === 3 ? C.crest : i % 5 === 1 ? C.ember : C.ink}
                    fillOpacity={i % 7 === 3 || i % 5 === 1 ? 1 : 0.85}
                  />
                </svg>
              ))}
            </div>
            <span className="rphb-label">Turn field — pattern fills</span>
          </div>
        </div>
        <EditableText
          as="p"
          className="rphb-copy rphb-copy--muted rph-pat__photo"
          value={photoNote}
          {...editableTextProps(studioEdit, 'photoNote')}
        />
      </div>
    </RPHBoardShell>
  )
}

const ICONS = [
  [BookOpen, 'Books'],
  [FileText, 'Blog'],
  [CheckSquare, 'Taskboard'],
  [StickyNote, 'Noteboard'],
  [Library, 'Library'],
  [NotebookPen, 'Write'],
  [PenLine, 'Edit'],
  [Target, 'Focus'],
  [Flag, 'Wins'],
  [LayoutGrid, 'Hub'],
  [Bookmark, 'Save'],
  [ListTodo, 'Plan'],
  [User, 'Profile'],
  [Share2, 'Share'],
  [Sparkle, 'Score'],
]

export function RPHIconographyBoard({
  headline = 'One line weight. One family.',
  note = 'Lucide, exclusively — 1.8 px stroke, round joins. Icons name the four surfaces of the hub. Crest marks the active surface only; Ember is never an icon color. The Turn mark is never used as an icon.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="12" chapter="Iconography">
      <div className="rph-ico">
        <EditableText
          as="h1"
          className="rphb-display rph-ico__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rphb-copy rphb-copy--muted rph-ico__note"
          value={note}
          {...editableTextProps(studioEdit, 'note')}
        />
        <div className="rph-ico__grid">
          {ICONS.map(([Icon, label], i) => (
            <div key={label} className={`rph-ico__cell ${i === 0 ? 'rph-ico__cell--active' : ''}`}>
              <Icon size={44} strokeWidth={1.8} />
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="rph-ico__rules">
          <div className="rph-ico__rule">
            <span className="rph-ico__rule-chip">
              <BookOpen size={22} strokeWidth={1.8} />
            </span>
            <span>1.8 px stroke at 24 px — scale stroke with size</span>
          </div>
          <div className="rph-ico__rule">
            <span className="rph-ico__rule-chip rph-ico__rule-chip--active">
              <CheckSquare size={22} strokeWidth={1.8} />
            </span>
            <span>Crest marks the active surface only</span>
          </div>
          <div className="rph-ico__rule">
            <span className="rph-ico__rule-chip">
              <TurnMark size={22} base={C.ink} corner={C.crest} />
            </span>
            <span>The mark is never used as an icon</span>
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

function Frame1() {
  return (
    <svg width="100%" viewBox="0 0 96 96" fill="none">
      <path d={MARK_FRAME_PATH} stroke={C.paper} strokeWidth="1.4" strokeDasharray="4 4" fill="none" opacity="0.5" />
    </svg>
  )
}
function Frame2() {
  return (
    <svg width="100%" viewBox="0 0 96 96" fill="none">
      <path d={MARK_FRAME_PATH} fill={C.paper} />
    </svg>
  )
}
function Frame3() {
  return (
    <svg width="100%" viewBox="0 0 96 96" fill="none">
      <path d={MARK_TILE_PATH} fill={C.paper} />
      <path d={MARK_CORNER_CLOSED_PATH} fill={C.paper} opacity="0.45" />
    </svg>
  )
}
function Frame4() {
  return (
    <svg width="100%" viewBox="0 0 96 96" fill="none">
      <path d={MARK_TILE_PATH} fill={C.paper} />
      <path d={MARK_CORNER_PATH} fill={C.crest} opacity="0.45" />
    </svg>
  )
}
function Frame5() {
  return (
    <svg width="100%" viewBox="0 0 96 96" fill="none">
      <path d={MARK_TILE_PATH} fill={C.paper} />
      <path d={MARK_CORNER_PATH} fill={C.crest} />
    </svg>
  )
}

const FRAMES = [
  ['00:00', 'Empty frame — dashed tile breathes in', Frame1],
  ['00:10', 'The board lands — the page is closed', Frame2],
  ['00:22', 'The slice appears — corner from tile', Frame3],
  ['00:34', 'The corner turns — Crest takes the page', Frame4],
  ['00:48', 'Settle · wordmark fades in · hold', Frame5],
]

export function RPHMotionBoard({
  headline = 'The mark moves the way the work moves.',
  note = 'One idea, about a second: the board lands, the slice appears, the gold corner turns. Ease-out-quint, no bounce, no spin. Idle: the corner breathes ±3 px along the 45° every 6 s.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="14" chapter="Motion" theme="ink">
      <div className="rph-mot">
        <EditableText
          as="h1"
          className="rphb-display rph-mot__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rphb-copy rphb-copy--muted rph-mot__note"
          value={note}
          {...editableTextProps(studioEdit, 'note')}
        />
        <div className="rph-mot__frames">
          {FRAMES.map(([time, cap, Frame]) => (
            <div key={time} className="rph-mot__frame">
              <div className="rph-mot__frame-stage">
                <Frame />
              </div>
              <span className="rph-mot__frame-time">{time}</span>
              <p className="rph-mot__frame-cap">{cap}</p>
            </div>
          ))}
        </div>
      </div>
    </RPHBoardShell>
  )
}
