import { rphTokens } from '../../design/rphTokens'

/**
 * Royal Prince Hub logo system — "The Turn".
 *
 * Same craft as Flier Studio’s Liftoff: a 72×72 rounded tile on a 96 grid,
 * sliced along a 45° diagonal, with the accent piece lifting away. Mirrored
 * to the top-left: a page turning open (books, essays) into the hub of
 * Taskboard and Noteboard. “Hub” in the wordmark is the qualifier — the
 * gathering place — because royalprince.com was not available.
 *
 * Geometry (mirror of Liftoff):
 *  - tile: 72×72 rounded square (r18) at (12,12) with the top-left corner
 *    sliced along the diagonal from (48,12) to (12,48)
 *  - corner: the sliced piece, inset along the diagonal and lifted (−6,−6)
 */
export const MARK_TILE_PATH =
  'M48 12 L12 48 L12 66 Q12 84 30 84 L66 84 Q84 84 84 66 L84 30 Q84 12 66 12 Z'

export const MARK_CORNER_PATH = 'M37 6 L24 6 Q6 6 6 24 L6 37 Z'

/** Closed frame before the turn — construction only. */
export const MARK_FRAME_PATH =
  'M30 12 L66 12 Q84 12 84 30 L84 66 Q84 84 66 84 L30 84 Q12 84 12 66 L12 30 Q12 12 30 12 Z'

/** Corner still attached (construction step). */
export const MARK_CORNER_CLOSED_PATH = 'M37 12 L24 12 Q12 12 12 24 L12 37 Z'

/** @deprecated Use MARK_TILE_PATH */
export const MARK_BODY_PATH = MARK_TILE_PATH
/** @deprecated Use MARK_CORNER_PATH */
export const MARK_STRIDE_PATH = MARK_CORNER_PATH
/** @deprecated Use MARK_CORNER_PATH */
export const MARK_COVER_PATH = MARK_CORNER_PATH
/** @deprecated Use MARK_TILE_PATH */
export const MARK_PAGE_PATH = MARK_TILE_PATH
/** @deprecated Use MARK_CORNER_PATH */
export const MARK_KEYSTONE_PATH = MARK_CORNER_PATH

const C = rphTokens.colors

export function TurnMark({
  size = 64,
  base = C.ink,
  corner = C.crest,
  className,
  style,
  title = 'Royal Prince Hub',
  body,
  cover,
  stride,
  page,
  keystone,
}) {
  const baseFill = page ?? body ?? base
  const cornerFill = keystone ?? stride ?? cover ?? corner
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      role="img"
      aria-label={title}
    >
      <path d={MARK_TILE_PATH} fill={baseFill} />
      <path d={MARK_CORNER_PATH} fill={cornerFill} />
    </svg>
  )
}

/** @deprecated Use TurnMark */
export const CoverMark = TurnMark
/** @deprecated Use TurnMark */
export const StrideMark = TurnMark
/** @deprecated Use TurnMark */
export const KeystoneMark = TurnMark
/** @deprecated Use TurnMark */
export const LiftoffMark = TurnMark

export function Wordmark({
  size = 32,
  color = C.ink,
  accent,
  className,
  style,
}) {
  return (
    <span
      className={className}
      style={{
        fontFamily: rphTokens.fonts.display,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: rphTokens.type.trackingDisplay,
        lineHeight: 1,
        color,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      Royal Prince
      <span
        style={{
          fontFamily: rphTokens.fonts.body,
          fontWeight: 500,
          color: accent || color,
          letterSpacing: '-0.02em',
        }}
      >
        {' '}
        Hub
      </span>
    </span>
  )
}

export function LogoHorizontal({
  height = 48,
  base = C.ink,
  corner = C.crest,
  text = C.ink,
  className,
  style,
  body,
  cover,
  stride,
  page,
  keystone,
}) {
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: height * 0.3, ...style }}
    >
      <TurnMark
        size={height}
        base={page ?? body ?? base}
        corner={keystone ?? stride ?? cover ?? corner}
      />
      <Wordmark size={height * 0.42} color={text} />
    </span>
  )
}

export function LogoStacked({
  markSize = 96,
  base = C.ink,
  corner = C.crest,
  text = C.ink,
  className,
  style,
  body,
  cover,
  stride,
  page,
  keystone,
}) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: markSize * 0.24,
        ...style,
      }}
    >
      <TurnMark
        size={markSize}
        base={page ?? body ?? base}
        corner={keystone ?? stride ?? cover ?? corner}
      />
      <Wordmark size={markSize * 0.22} color={text} />
    </span>
  )
}

/** App icon / favicon tile: Crest ground, ink tile, paper corner. */
export function AppIconTile({
  size = 96,
  radius,
  bg = C.crest,
  base = C.ink,
  corner = C.paper,
  className,
  style,
  body,
  cover,
  stride,
  page,
  keystone,
}) {
  const r = radius ?? size * 0.24
  const baseFill = page ?? body ?? base
  const cornerFill = keystone ?? stride ?? cover ?? corner
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      role="img"
      aria-label="Royal Prince Hub app icon"
    >
      <rect width="96" height="96" rx={(r / size) * 96} fill={bg} />
      <g transform="translate(48 50) scale(0.72) translate(-48 -48)">
        <path d={MARK_TILE_PATH} fill={baseFill} />
        <path d={MARK_CORNER_PATH} fill={cornerFill} />
      </g>
    </svg>
  )
}
