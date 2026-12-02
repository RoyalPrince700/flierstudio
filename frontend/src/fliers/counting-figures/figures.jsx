/**
 * Countable objects for simple arithmetic.
 * Shared ink, chunky shapes, and a similar footprint so a row of them reads evenly.
 * Ink #2C2416. Each mark fills a 256 viewBox with padding so strokes are not clipped.
 */

const INK = '#2C2416'

export function EggFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="Egg">
      <path
        fill={INK}
        d="M128 36c48 0 78 52 78 98 0 50-32 90-78 90s-78-40-78-90c0-46 30-98 78-98z"
      />
      <path
        fill="#F6E4AE"
        d="M128 48c40 0 64 46 64 86 0 44-26 78-64 78s-64-34-64-78c0-40 24-86 64-86z"
      />
      <ellipse cx="104" cy="108" rx="16" ry="24" fill="#FFF8E4" />
      <circle cx="154" cy="142" r="5" fill="#E4CC86" />
      <circle cx="140" cy="168" r="3.5" fill="#E4CC86" />
    </svg>
  )
}

export function PencilFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="Pencil">
      <rect x="92" y="28" width="72" height="36" rx="10" fill={INK} />
      <rect x="100" y="36" width="56" height="24" rx="7" fill="#F2849A" />
      <rect x="92" y="58" width="72" height="28" fill={INK} />
      <rect x="100" y="64" width="56" height="18" fill="#D9D3C8" />
      <path d="M108 64h8v18h-8zM140 64h8v18h-8z" fill="#B7B1A6" />
      <rect x="92" y="80" width="72" height="104" fill={INK} />
      <rect x="100" y="80" width="56" height="100" fill="#F5C542" />
      <path d="M116 96h8v72h-8z" fill="#FFE58A" opacity="0.85" />
      <path fill={INK} d="M92 176h72l-36 52z" />
      <path fill="#E8C39A" d="M104 180h48l-24 38z" />
      <path fill={INK} d="M116 198h24l-12 20z" />
    </svg>
  )
}

export function HouseFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="House">
      <rect x="156" y="58" width="28" height="48" rx="3" fill={INK} />
      <rect x="162" y="64" width="16" height="40" fill="#C46A52" />
      <path fill={INK} d="M40 118 L128 36 L216 118 Z" />
      <path fill="#E25C45" d="M54 114 L128 48 L202 114 Z" />
      <rect x="52" y="108" width="152" height="112" rx="8" fill={INK} />
      <rect x="62" y="118" width="132" height="102" rx="4" fill="#F4EFE4" />
      <rect x="110" y="158" width="36" height="62" rx="4" fill={INK} />
      <rect x="116" y="164" width="24" height="56" fill="#6B4A32" />
      <circle cx="134" cy="194" r="3" fill="#F6E4AE" />
      <rect x="76" y="136" width="36" height="32" rx="4" fill={INK} />
      <rect x="144" y="136" width="36" height="32" rx="4" fill={INK} />
      <rect x="80" y="140" width="28" height="24" fill="#8FD0E8" />
      <rect x="148" y="140" width="28" height="24" fill="#8FD0E8" />
      <path d="M94 140v24M80 152h28M162 140v24M148 152h28" stroke="#F4EFE4" strokeWidth="3" />
    </svg>
  )
}

export function CarFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="Car">
      <path
        fill={INK}
        d="M36 168c0-8 6-14 14-16l16-4 18-40c4-10 14-18 26-18h62c16 0 28 8 34 22l16 36h8c12 0 20 8 20 20v18c0 12-8 20-20 20H56c-12 0-20-8-20-20z"
      />
      <path
        fill="#3B82F6"
        d="M48 164c0-4 4-8 10-8l14-4 16-36c4-8 12-14 22-14h58c12 0 22 6 28 18l14 32h10c8 0 14 6 14 14v12c0 8-6 14-14 14H62c-8 0-14-6-14-14z"
      />
      <path fill="#1D4ED8" d="M62 164h148c6 0 10 4 10 8v6H52v-6c0-4 4-8 10-8z" opacity="0.35" />
      <path
        fill="#D7EEFF"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
        d="M112 108h52c8 0 14 4 18 12l10 24H100l12-36z"
      />
      <path d="M138 112v32" stroke={INK} strokeWidth="4" />
      <circle cx="84" cy="186" r="26" fill={INK} />
      <circle cx="84" cy="186" r="14" fill="#F4EFE4" />
      <circle cx="84" cy="186" r="5" fill={INK} />
      <circle cx="184" cy="186" r="26" fill={INK} />
      <circle cx="184" cy="186" r="14" fill="#F4EFE4" />
      <circle cx="184" cy="186" r="5" fill={INK} />
      <circle cx="206" cy="142" r="7" fill="#FDE68A" stroke={INK} strokeWidth="4" />
    </svg>
  )
}

export function AppleFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="Apple">
      <path
        fill={INK}
        d="M128 72c-10 0-22 10-34 10-26 0-48 22-48 54 0 42 34 78 82 78s82-36 82-78c0-32-22-54-48-54-12 0-24-10-34-10z"
      />
      <path
        fill="#E23B3B"
        d="M128 84c-8 0-18 8-28 8-22 0-40 18-40 46 0 36 28 66 68 66s68-30 68-66c0-28-18-46-40-46-10 0-20-8-28-8z"
      />
      <path
        fill="#C42E2E"
        d="M150 100c18 8 28 24 30 42 2 16-4 34-18 46-6-20-8-40-2-62-4-10-8-18-10-26z"
        opacity="0.55"
      />
      <ellipse cx="104" cy="128" rx="14" ry="20" fill="#FF9B9B" opacity="0.75" />
      <path
        d="M128 78c4-22 16-36 34-44"
        fill="none"
        stroke="#6B4A32"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        fill="#3F9D55"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
        d="M150 48c22-4 36 10 38 26-18 4-32-2-38-26z"
      />
    </svg>
  )
}

export function BalloonFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="Balloon">
      <ellipse cx="128" cy="104" rx="70" ry="78" fill={INK} />
      <ellipse cx="128" cy="100" rx="58" ry="66" fill="#F472B6" />
      <ellipse cx="104" cy="78" rx="16" ry="24" fill="#FBCFE8" />
      <path fill={INK} d="M110 162h36l-18 28z" />
      <path fill="#F472B6" d="M116 164h24l-12 18z" />
      <path
        d="M128 196c0 16-14 22-22 36"
        fill="none"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function FlowerFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="Flower">
      <path
        d="M128 150v62"
        fill="none"
        stroke="#2F8F4E"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        fill="#3F9D55"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
        d="M128 176c22-6 36 8 28 24-16 2-28-8-28-24z"
      />
      <path
        fill="#3F9D55"
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
        d="M128 168c-20-2-34 14-24 28 14 0 26-10 24-28z"
      />
      <g fill="#F4A261" stroke={INK} strokeWidth="6">
        <ellipse cx="128" cy="78" rx="24" ry="34" />
        <ellipse cx="128" cy="78" rx="24" ry="34" transform="rotate(60 128 112)" />
        <ellipse cx="128" cy="78" rx="24" ry="34" transform="rotate(120 128 112)" />
        <ellipse cx="128" cy="78" rx="24" ry="34" transform="rotate(180 128 112)" />
        <ellipse cx="128" cy="78" rx="24" ry="34" transform="rotate(240 128 112)" />
        <ellipse cx="128" cy="78" rx="24" ry="34" transform="rotate(300 128 112)" />
      </g>
      <circle cx="128" cy="112" r="24" fill="#F6D35B" stroke={INK} strokeWidth="6" />
      <circle cx="120" cy="108" r="4" fill="#E2B43A" />
      <circle cx="136" cy="116" r="3" fill="#E2B43A" />
    </svg>
  )
}

export function StarFigure() {
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label="Star">
      <polygon
        points="128,36 151.4,96.2 216,100 166.2,140.8 182.6,204 128,168.6 73.4,204 89.8,140.8 40,100 104.6,96.2"
        fill="#F5C518"
        stroke={INK}
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <path
        fill="#FFE58A"
        d="M128 78l10 24h26l-20 16 8 26-24-16-24 16 8-26-20-16h26z"
      />
    </svg>
  )
}

export const COUNTING_FIGURES = [
  { id: 'egg', name: 'Egg', plural: 'Eggs', Component: EggFigure },
  { id: 'pencil', name: 'Pencil', plural: 'Pencils', Component: PencilFigure },
  { id: 'house', name: 'House', plural: 'Houses', Component: HouseFigure },
  { id: 'car', name: 'Car', plural: 'Cars', Component: CarFigure },
  { id: 'apple', name: 'Apple', plural: 'Apples', Component: AppleFigure },
  { id: 'balloon', name: 'Balloon', plural: 'Balloons', Component: BalloonFigure },
  { id: 'flower', name: 'Flower', plural: 'Flowers', Component: FlowerFigure },
  { id: 'star', name: 'Star', plural: 'Stars', Component: StarFigure },
]
