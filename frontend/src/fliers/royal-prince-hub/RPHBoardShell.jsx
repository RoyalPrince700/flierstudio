import { rphTokens } from '../../design/rphTokens'
import { TurnMark } from './RPHLogo'
import './rph-shell.css'

const C = rphTokens.colors

const THEMES = {
  paper: {
    '--rph-bg': C.paper,
    '--rph-ink': C.ink,
    '--rph-muted': C.stone,
    '--rph-line': C.mist,
    '--rph-accent': C.crest,
    '--rph-card': C.white,
  },
  ink: {
    '--rph-bg': C.ink,
    '--rph-ink': C.paper,
    '--rph-muted': '#A39A88',
    '--rph-line': '#242220',
    '--rph-accent': C.crest,
    '--rph-card': C.graphite,
  },
  crest: {
    '--rph-bg': C.crest,
    '--rph-ink': C.ink,
    '--rph-muted': '#6B5410',
    '--rph-line': '#B89120',
    '--rph-accent': C.ink,
    '--rph-card': '#D4AE3A',
  },
  ember: {
    '--rph-bg': C.ember,
    '--rph-ink': C.paper,
    '--rph-muted': '#F0C9BC',
    '--rph-line': '#D06A4A',
    '--rph-accent': C.crestLight,
    '--rph-card': '#D06A4A',
  },
}

/**
 * Shared chrome for every Royal Prince Hub identity board.
 * One header rhythm + one footer rhythm = one continuous document.
 */
export default function RPHBoardShell({
  index,
  chapter,
  theme = 'paper',
  markBase,
  markCorner,
  className = '',
  children,
}) {
  const vars = THEMES[theme] || THEMES.paper
  const isDark = theme === 'ink' || theme === 'ember'
  const isCrest = theme === 'crest'
  return (
    <article
      className={`rphb rphb--${theme} ${className}`}
      style={{
        width: rphTokens.board.width,
        height: rphTokens.board.height,
        '--rph-display': rphTokens.fonts.display,
        '--rph-body': rphTokens.fonts.body,
        '--rph-crest': C.crest,
        '--rph-ember': C.ember,
        '--rph-paper': C.paper,
        '--rph-black': C.ink,
        ...vars,
      }}
    >
      <header className="rphb__head">
        <span className="rphb__head-brand">
          <TurnMark
            size={34}
            base={markBase || (isDark ? C.paper : C.ink)}
            corner={markCorner || (isCrest ? C.ink : C.crest)}
          />
          <span className="rphb__head-name">Royal Prince Hub — Identity System</span>
        </span>
        <span className="rphb__head-meta">
          <span className="rphb__head-chapter">{chapter}</span>
          <span className="rphb__head-index">{index} / 18</span>
        </span>
      </header>
      <div className="rphb__body">{children}</div>
      <footer className="rphb__foot">
        <span>Brand Guidelines · V1.0 · 2026</span>
        <span className="rphb__foot-url">royalprincehub.com</span>
      </footer>
    </article>
  )
}
