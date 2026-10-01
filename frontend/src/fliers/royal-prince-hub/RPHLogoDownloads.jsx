import { rphTokens } from '../../design/rphTokens'
import { AppIconTile, LogoHorizontal, LogoStacked, TurnMark, Wordmark } from './RPHLogo'

const C = rphTokens.colors
const S = 1080

function LogoDownloadBoard({ bg, children }) {
  return (
    <article
      className="rph-logo-dl"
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

export function DlMarkOnPaper() {
  return (
    <LogoDownloadBoard bg={C.paper}>
      <TurnMark size={420} base={C.ink} corner={C.crest} />
    </LogoDownloadBoard>
  )
}

export function DlMarkOnWhite() {
  return (
    <LogoDownloadBoard bg={C.white}>
      <TurnMark size={420} base={C.ink} corner={C.crest} />
    </LogoDownloadBoard>
  )
}

export function DlMarkOnInk() {
  return (
    <LogoDownloadBoard bg={C.ink}>
      <TurnMark size={420} base={C.paper} corner={C.crest} />
    </LogoDownloadBoard>
  )
}

export function DlMarkOnCrest() {
  return (
    <LogoDownloadBoard bg={C.crest}>
      <TurnMark size={420} base={C.ink} corner={C.ink} />
    </LogoDownloadBoard>
  )
}

export function DlMarkBlackOnPaper() {
  return (
    <LogoDownloadBoard bg={C.paper}>
      <TurnMark size={420} base={C.ink} corner={C.ink} />
    </LogoDownloadBoard>
  )
}

export function DlMarkWhiteOnInk() {
  return (
    <LogoDownloadBoard bg={C.ink}>
      <TurnMark size={420} base={C.white} corner={C.white} />
    </LogoDownloadBoard>
  )
}

export function DlHorizontalOnPaper() {
  return (
    <LogoDownloadBoard bg={C.paper}>
      <LogoHorizontal height={148} base={C.ink} corner={C.crest} text={C.ink} />
    </LogoDownloadBoard>
  )
}

export function DlHorizontalOnInk() {
  return (
    <LogoDownloadBoard bg={C.ink}>
      <LogoHorizontal height={148} base={C.paper} corner={C.crest} text={C.paper} />
    </LogoDownloadBoard>
  )
}

export function DlHorizontalOnCrest() {
  return (
    <LogoDownloadBoard bg={C.crest}>
      <LogoHorizontal height={148} base={C.ink} corner={C.ink} text={C.ink} />
    </LogoDownloadBoard>
  )
}

export function DlStackedOnPaper() {
  return (
    <LogoDownloadBoard bg={C.paper}>
      <LogoStacked markSize={280} base={C.ink} corner={C.crest} text={C.ink} />
    </LogoDownloadBoard>
  )
}

export function DlStackedOnInk() {
  return (
    <LogoDownloadBoard bg={C.ink}>
      <LogoStacked markSize={280} base={C.paper} corner={C.crest} text={C.paper} />
    </LogoDownloadBoard>
  )
}

export function DlWordmarkOnPaper() {
  return (
    <LogoDownloadBoard bg={C.paper}>
      <Wordmark size={72} color={C.ink} />
    </LogoDownloadBoard>
  )
}

export function DlWordmarkOnInk() {
  return (
    <LogoDownloadBoard bg={C.ink}>
      <Wordmark size={72} color={C.paper} />
    </LogoDownloadBoard>
  )
}

export function DlAppIconCrest() {
  return (
    <LogoDownloadBoard bg={C.crest}>
      <AppIconTile size={1080} radius={0} bg={C.crest} base={C.ink} corner={C.porcelain} />
    </LogoDownloadBoard>
  )
}

export function DlAppIconInk() {
  return (
    <LogoDownloadBoard bg={C.ink}>
      <AppIconTile size={1080} radius={0} bg={C.ink} base={C.paper} corner={C.crest} />
    </LogoDownloadBoard>
  )
}

export function DlAppIconPaper() {
  return (
    <LogoDownloadBoard bg={C.paper}>
      <AppIconTile size={1080} radius={0} bg={C.paper} base={C.ink} corner={C.crest} />
    </LogoDownloadBoard>
  )
}

export const LOGO_DOWNLOAD_BOARDS = [
  { id: 'logo-mark-on-paper', name: 'Mark · Paper', Component: DlMarkOnPaper, description: 'Full-color mark on Paper' },
  { id: 'logo-mark-on-white', name: 'Mark · White', Component: DlMarkOnWhite, description: 'Full-color mark on White' },
  { id: 'logo-mark-on-ink', name: 'Mark · Ink', Component: DlMarkOnInk, description: 'Reversed mark on Ink' },
  { id: 'logo-mark-on-crest', name: 'Mark · Crest', Component: DlMarkOnCrest, description: 'One-color ink mark on Crest' },
  { id: 'logo-mark-black-on-paper', name: 'Mark · Black on Paper', Component: DlMarkBlackOnPaper, description: 'One-color black mark on Paper' },
  { id: 'logo-mark-white-on-ink', name: 'Mark · White on Ink', Component: DlMarkWhiteOnInk, description: 'One-color white mark on Ink' },
  { id: 'logo-horizontal-on-paper', name: 'Horizontal · Paper', Component: DlHorizontalOnPaper, description: 'Full-color horizontal lockup on Paper' },
  { id: 'logo-horizontal-on-ink', name: 'Horizontal · Ink', Component: DlHorizontalOnInk, description: 'Reversed horizontal lockup on Ink' },
  { id: 'logo-horizontal-on-crest', name: 'Horizontal · Crest', Component: DlHorizontalOnCrest, description: 'Horizontal lockup on Crest' },
  { id: 'logo-stacked-on-paper', name: 'Stacked · Paper', Component: DlStackedOnPaper, description: 'Full-color stacked lockup on Paper' },
  { id: 'logo-stacked-on-ink', name: 'Stacked · Ink', Component: DlStackedOnInk, description: 'Reversed stacked lockup on Ink' },
  { id: 'logo-wordmark-on-paper', name: 'Wordmark · Paper', Component: DlWordmarkOnPaper, description: 'Ink wordmark on Paper' },
  { id: 'logo-wordmark-on-ink', name: 'Wordmark · Ink', Component: DlWordmarkOnInk, description: 'Paper wordmark on Ink' },
  { id: 'logo-app-icon-crest', name: 'App icon · Crest', Component: DlAppIconCrest, description: 'Primary app icon (full-bleed Crest)' },
  { id: 'logo-app-icon-ink', name: 'App icon · Ink', Component: DlAppIconInk, description: 'App icon on Ink' },
  { id: 'logo-app-icon-paper', name: 'App icon · Paper', Component: DlAppIconPaper, description: 'App icon on Paper' },
]
