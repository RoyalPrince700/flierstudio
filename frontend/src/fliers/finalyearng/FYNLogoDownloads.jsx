import { fynTokens } from '../../design/finalYearNgTokens'
import { AppIconTile, CapstoneMark, LogoHorizontal, LogoStacked, Wordmark } from './FYNLogo'

const C = fynTokens.colors
const S = 1080

/** Logo-only export artboard — solid ground, centered logo, nothing else. */
function Board({ bg, children }) {
  return (
    <article
      className="fyn-logo-dl"
      style={{
        width: S,
        height: S,
        background: bg,
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        margin: 0,
        padding: 0,
      }}
    >
      {children}
    </article>
  )
}

/* ---- Mark ---------------------------------------------------------- */
const DlMarkOnWhite = () => (
  <Board bg={C.white}>
    <CapstoneMark size={520} base={C.ink} cap={C.green} />
  </Board>
)
const DlMarkOnInk = () => (
  <Board bg={C.ink}>
    <CapstoneMark size={520} base={C.white} cap={C.greenBright} />
  </Board>
)
const DlMarkOnGreen = () => (
  <Board bg={C.green}>
    <CapstoneMark size={520} base={C.white} cap={C.ink} />
  </Board>
)
const DlMarkBlack = () => (
  <Board bg={C.white}>
    <CapstoneMark size={520} base={C.ink} cap={C.ink} />
  </Board>
)
const DlMarkWhite = () => (
  <Board bg={C.ink}>
    <CapstoneMark size={520} base={C.white} cap={C.white} />
  </Board>
)

/* ---- Horizontal ---------------------------------------------------- */
const DlHorizontalOnWhite = () => (
  <Board bg={C.white}>
    <LogoHorizontal height={168} base={C.ink} cap={C.green} text={C.ink} accent={C.green} />
  </Board>
)
const DlHorizontalOnInk = () => (
  <Board bg={C.ink}>
    <LogoHorizontal height={168} base={C.white} cap={C.greenBright} text={C.white} accent={C.greenBright} />
  </Board>
)
const DlHorizontalOnGreen = () => (
  <Board bg={C.green}>
    <LogoHorizontal height={168} base={C.white} cap={C.ink} text={C.white} accent={C.ink} />
  </Board>
)
const DlHorizontalBlack = () => (
  <Board bg={C.white}>
    <LogoHorizontal height={168} base={C.ink} cap={C.ink} text={C.ink} />
  </Board>
)
const DlHorizontalWhite = () => (
  <Board bg={C.ink}>
    <LogoHorizontal height={168} base={C.white} cap={C.white} text={C.white} />
  </Board>
)

/* ---- Stacked ------------------------------------------------------- */
const DlStackedOnWhite = () => (
  <Board bg={C.white}>
    <LogoStacked markSize={360} base={C.ink} cap={C.green} text={C.ink} accent={C.green} />
  </Board>
)
const DlStackedOnInk = () => (
  <Board bg={C.ink}>
    <LogoStacked markSize={360} base={C.white} cap={C.greenBright} text={C.white} accent={C.greenBright} />
  </Board>
)
const DlStackedOnGreen = () => (
  <Board bg={C.green}>
    <LogoStacked markSize={360} base={C.white} cap={C.ink} text={C.white} accent={C.ink} />
  </Board>
)

/* ---- Wordmark ------------------------------------------------------ */
const DlWordmarkOnWhite = () => (
  <Board bg={C.white}>
    <Wordmark size={120} color={C.ink} accent={C.green} />
  </Board>
)
const DlWordmarkOnInk = () => (
  <Board bg={C.ink}>
    <Wordmark size={120} color={C.white} accent={C.greenBright} />
  </Board>
)
const DlWordmarkBlack = () => (
  <Board bg={C.white}>
    <Wordmark size={120} color={C.ink} />
  </Board>
)

/* ---- App icon ------------------------------------------------------ */
const DlAppIconInk = () => (
  <Board bg={C.ink}>
    <AppIconTile size={S} radius={0} bg={C.ink} base={C.white} cap={C.greenBright} />
  </Board>
)
const DlAppIconWhite = () => (
  <Board bg={C.white}>
    <AppIconTile size={S} radius={0} bg={C.white} base={C.ink} cap={C.green} />
  </Board>
)
const DlAppIconGreen = () => (
  <Board bg={C.green}>
    <AppIconTile size={S} radius={0} bg={C.green} base={C.white} cap={C.ink} />
  </Board>
)

export const LOGO_DOWNLOAD_BOARDS = [
  { id: 'mark-on-white', name: 'Mark · White', Component: DlMarkOnWhite, description: 'Full-color mark on white' },
  { id: 'mark-on-ink', name: 'Mark · Ink', Component: DlMarkOnInk, description: 'Reversed mark on ink' },
  { id: 'mark-on-green', name: 'Mark · Green', Component: DlMarkOnGreen, description: 'White mark, ink capstone on green' },
  { id: 'mark-black', name: 'Mark · One-color black', Component: DlMarkBlack, description: 'One-color black mark' },
  { id: 'mark-white', name: 'Mark · One-color white', Component: DlMarkWhite, description: 'One-color white mark on ink' },
  { id: 'horizontal-on-white', name: 'Horizontal · White', Component: DlHorizontalOnWhite, description: 'Primary lockup on white' },
  { id: 'horizontal-on-ink', name: 'Horizontal · Ink', Component: DlHorizontalOnInk, description: 'Primary lockup on ink' },
  { id: 'horizontal-on-green', name: 'Horizontal · Green', Component: DlHorizontalOnGreen, description: 'Lockup on green' },
  { id: 'horizontal-black', name: 'Horizontal · One-color black', Component: DlHorizontalBlack, description: 'One-color black lockup' },
  { id: 'horizontal-white', name: 'Horizontal · One-color white', Component: DlHorizontalWhite, description: 'One-color white lockup on ink' },
  { id: 'stacked-on-white', name: 'Stacked · White', Component: DlStackedOnWhite, description: 'Stacked lockup on white' },
  { id: 'stacked-on-ink', name: 'Stacked · Ink', Component: DlStackedOnInk, description: 'Stacked lockup on ink' },
  { id: 'stacked-on-green', name: 'Stacked · Green', Component: DlStackedOnGreen, description: 'Stacked lockup on green' },
  { id: 'wordmark-on-white', name: 'Wordmark · White', Component: DlWordmarkOnWhite, description: 'Wordmark on white' },
  { id: 'wordmark-on-ink', name: 'Wordmark · Ink', Component: DlWordmarkOnInk, description: 'Wordmark on ink' },
  { id: 'wordmark-black', name: 'Wordmark · One-color black', Component: DlWordmarkBlack, description: 'One-color wordmark' },
  { id: 'app-icon-ink', name: 'App icon · Ink', Component: DlAppIconInk, description: 'Primary app icon (full-bleed ink)' },
  { id: 'app-icon-white', name: 'App icon · White', Component: DlAppIconWhite, description: 'App icon on white' },
  { id: 'app-icon-green', name: 'App icon · Green', Component: DlAppIconGreen, description: 'App icon on green' },
]
