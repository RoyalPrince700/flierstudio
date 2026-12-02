import { fynTokens } from '../../design/finalYearNgTokens'

/**
 * FinalYearNG logo system — "The Capstone".
 *
 * Five tiers on a 96×96 grid stack into a stepped summit. The bottom four
 * tiers are ink (Chapters 1–4). The top tier is the capstone — Chapter 5,
 * the final one — in green. Tier height 14, gap 5, radius 4; each tier is
 * 18 units narrower than the one below (9 per side), so the silhouette is a
 * clean 2:1 pyramid that survives at favicon size as "a triangle with a
 * green tip".
 */
export const MARK_TIERS = [
  { x: 4, y: 79, w: 88 },
  { x: 13, y: 60, w: 70 },
  { x: 22, y: 41, w: 52 },
  { x: 31, y: 22, w: 34 },
]
export const MARK_CAP = { x: 40, y: 3, w: 16 }
export const TIER_H = 14
export const TIER_R = 4

const C = fynTokens.colors

export function CapstoneMark({
  size = 64,
  base = C.ink,
  cap = C.green,
  className,
  style,
  title = 'FinalYearNG',
}) {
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
      {MARK_TIERS.map((t) => (
        <rect key={t.y} x={t.x} y={t.y} width={t.w} height={TIER_H} rx={TIER_R} fill={base} />
      ))}
      <rect x={MARK_CAP.x} y={MARK_CAP.y} width={MARK_CAP.w} height={TIER_H} rx={TIER_R} fill={cap} />
    </svg>
  )
}

/**
 * Wordmark. "FinalYear" in the text color, "NG" in the accent (defaults to
 * the same color for one-color lockups).
 */
export function Wordmark({ size = 32, color = C.ink, accent, className, style }) {
  return (
    <span
      className={className}
      style={{
        fontFamily: fynTokens.fonts.display,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: fynTokens.type.trackingDisplay,
        lineHeight: 1,
        color,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      FinalYear
      <span style={{ color: accent || color }}>NG</span>
    </span>
  )
}

export function LogoHorizontal({
  height = 48,
  base = C.ink,
  cap = C.green,
  text = C.ink,
  accent,
  className,
  style,
}) {
  return (
    <span
      className={className}
      style={{ display: 'inline-flex', alignItems: 'center', gap: height * 0.26, ...style }}
    >
      <CapstoneMark size={height} base={base} cap={cap} />
      <Wordmark size={height * 0.5} color={text} accent={accent} />
    </span>
  )
}

export function LogoStacked({
  markSize = 96,
  base = C.ink,
  cap = C.green,
  text = C.ink,
  accent,
  className,
  style,
}) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: markSize * 0.22,
        ...style,
      }}
    >
      <CapstoneMark size={markSize} base={base} cap={cap} />
      <Wordmark size={markSize * 0.28} color={text} accent={accent} />
    </span>
  )
}

/** App icon / favicon tile: ink ground, white tiers, green capstone. */
export function AppIconTile({
  size = 96,
  radius,
  bg = C.ink,
  base = C.white,
  cap = C.greenBright,
  className,
  style,
}) {
  const r = radius ?? size * fynTokens.radius.tile
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      role="img"
      aria-label="FinalYearNG app icon"
    >
      <rect width="96" height="96" rx={(r / size) * 96} fill={bg} />
      <g transform="translate(48 49) scale(0.68) translate(-48 -48)">
        {MARK_TIERS.map((t) => (
          <rect key={t.y} x={t.x} y={t.y} width={t.w} height={TIER_H} rx={TIER_R} fill={base} />
        ))}
        <rect x={MARK_CAP.x} y={MARK_CAP.y} width={MARK_CAP.w} height={TIER_H} rx={TIER_R} fill={cap} />
      </g>
    </svg>
  )
}
