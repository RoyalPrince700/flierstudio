/**
 * Lumo, the Aiboard learning companion.
 * Same ink and chunky shapes as the counting figures (pencil, egg, car).
 * A round sun-seed, not a person, so any child can learn beside them.
 *
 * Faces follow the beats in a Primary 1 whole-number lesson:
 * hello   lesson opens ("Today we learn")
 * watch   a new idea, or a worked example
 * count   tapping pictures, one by one
 * yes     the count is finished, or the choice is right
 * try     class activity, before an answer
 * again   a miss — still kind, count once more
 * wonder  an empty tray, the number 0
 * proud   the lesson closes ("Remember the steps")
 */

const INK = '#2C2416'
const BODY = '#F5C542'
const BELLY = '#FFE58A'
const CHEEK = '#F2849A'
const CREAM = '#FFF8E4'
const WOOD = '#E8C39A'
const CORAL = '#E25C45'
const GOLD = '#E2A423'

export const LUMO_EXPRESSIONS = [
  { id: 'hello', name: 'Hello', when: 'Lesson starts' },
  { id: 'watch', name: 'Watch', when: 'A new idea' },
  { id: 'count', name: 'Count', when: 'Tapping pictures' },
  { id: 'yes', name: 'Yes', when: 'A right answer' },
  { id: 'try', name: 'Try', when: 'Your turn' },
  { id: 'again', name: 'Again', when: 'Count once more' },
  { id: 'wonder', name: 'Wonder', when: 'Zero, nothing there' },
  { id: 'proud', name: 'Proud', when: 'Lesson done' },
]

const POSES = {
  hello: {
    eyes: 'open',
    look: 'center',
    mouth: 'smile',
    limbs: [
      [86, 158, 54, 206, 'wood'],
      [176, 136, 214, 72, 'wood'],
    ],
  },
  watch: {
    eyes: 'wide',
    look: 'right',
    mouth: 'soft',
    limbs: [
      [86, 158, 54, 206, 'wood'],
      [178, 146, 230, 138, 'wood'],
    ],
  },
  count: {
    eyes: 'open',
    look: 'down',
    mouth: 'count',
    limbs: [
      [86, 158, 54, 206, 'wood'],
      [168, 148, 216, 100, 'wood'],
    ],
  },
  yes: {
    eyes: 'happy',
    look: 'center',
    mouth: 'open',
    spark: true,
    limbs: [
      [96, 128, 48, 70, 'wood'],
      [160, 128, 208, 70, 'wood'],
    ],
  },
  try: {
    eyes: 'open',
    look: 'up',
    mouth: 'soft',
    limbs: [
      [86, 158, 54, 206, 'wood'],
      [168, 150, 146, 172, 'wood'],
    ],
  },
  again: {
    eyes: 'open',
    look: 'center',
    mouth: 'soft',
    limbs: [
      [96, 162, 42, 196, 'open'],
      [160, 162, 214, 196, 'open'],
    ],
  },
  wonder: {
    eyes: 'wide',
    look: 'center',
    mouth: 'oh',
    limbs: [
      [92, 146, 36, 118, 'open'],
      [164, 146, 220, 118, 'open'],
    ],
  },
  proud: {
    eyes: 'happy',
    look: 'center',
    mouth: 'smile',
    spark: true,
    limbs: [
      [108, 164, 120, 196, 'wood'],
      [148, 164, 136, 196, 'wood'],
    ],
  },
}

const LABELS = {
  hello: 'Lumo waving hello',
  watch: 'Lumo watching closely',
  count: 'Lumo counting along',
  yes: 'Lumo celebrating',
  try: 'Lumo waiting for an answer',
  again: 'Lumo inviting another try',
  wonder: 'Lumo wondering at nothing',
  proud: 'Lumo proud of the lesson',
}

function Sprout() {
  return (
    <g>
      <ellipse cx="102" cy="66" rx="16" ry="24" fill={INK} transform="rotate(-32 102 66)" />
      <ellipse cx="154" cy="66" rx="16" ry="24" fill={INK} transform="rotate(32 154 66)" />
      <ellipse cx="128" cy="46" rx="16" ry="28" fill={INK} />
      <ellipse cx="102" cy="68" rx="10" ry="16" fill={GOLD} transform="rotate(-32 102 68)" />
      <ellipse cx="154" cy="68" rx="10" ry="16" fill={GOLD} transform="rotate(32 154 68)" />
      <ellipse cx="128" cy="50" rx="10" ry="18" fill={BELLY} />
    </g>
  )
}

function Sticks({ limbs }) {
  return (
    <g>
      {limbs.map(([x1, y1, x2, y2]) => (
        <g key={`${x1}-${y1}-${x2}`}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="30" strokeLinecap="round" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={BODY} strokeWidth="16" strokeLinecap="round" />
        </g>
      ))}
    </g>
  )
}

function Hands({ limbs }) {
  return (
    <g>
      {limbs.map(([,, x2, y2, hand]) => (
        <g key={`${x2}-${y2}`}>
          <circle cx={x2} cy={y2} r="15" fill={INK} />
          <circle cx={x2} cy={y2} r="10" fill={hand === 'open' ? CREAM : WOOD} />
        </g>
      ))}
    </g>
  )
}

function Eyes({ kind, look }) {
  if (kind === 'happy') {
    return (
      <g fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round">
        <path d="M86 116c8 14 24 14 32 0" />
        <path d="M138 116c8 14 24 14 32 0" />
      </g>
    )
  }

  const wide = kind === 'wide'
  const rx = wide ? 16 : 13
  const ry = wide ? 18 : 15
  const dx = look === 'right' ? 4 : look === 'left' ? -4 : 0
  const dy = look === 'up' ? -4 : look === 'down' ? 4 : 0
  const centers = [104, 152]

  return (
    <g>
      {centers.map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="118" rx={rx + 5} ry={ry + 5} fill={INK} />
          <ellipse cx={cx} cy="118" rx={rx} ry={ry} fill={CREAM} />
          <circle cx={cx + dx} cy={120 + dy} r={wide ? 7 : 6} fill={INK} />
          <circle cx={cx + dx - 3} cy={115 + dy} r="2.6" fill={CREAM} />
        </g>
      ))}
    </g>
  )
}

function Mouth({ kind }) {
  if (kind === 'oh') {
    return (
      <g>
        <ellipse cx="128" cy="158" rx="14" ry="16" fill={INK} />
        <ellipse cx="128" cy="160" rx="8" ry="9" fill={CORAL} />
      </g>
    )
  }
  if (kind === 'count') {
    return (
      <g>
        <ellipse cx="128" cy="156" rx="12" ry="13" fill={INK} />
        <ellipse cx="128" cy="158" rx="6" ry="7" fill={CREAM} />
      </g>
    )
  }
  if (kind === 'open') {
    return (
      <g>
        <path fill={INK} d="M104 146h48c0 26-10 36-24 36s-24-10-24-36z" />
        <path fill={CORAL} d="M112 150h32c0 16-6 24-16 24s-16-8-16-24z" />
        <path fill={CREAM} d="M118 166h20c0 6-4 10-10 10s-10-4-10-10z" />
      </g>
    )
  }
  if (kind === 'soft') {
    return (
      <path
        d="M112 154c6 12 26 12 32 0"
        fill="none"
        stroke={INK}
        strokeWidth="7"
        strokeLinecap="round"
      />
    )
  }
  return (
    <path
      d="M104 150c8 18 40 18 48 0"
      fill="none"
      stroke={INK}
      strokeWidth="8"
      strokeLinecap="round"
    />
  )
}

function Spark() {
  return <path fill={CORAL} d="M210 48l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
}

export function LumoFigure({ expression = 'hello' }) {
  const pose = POSES[expression] ?? POSES.hello
  return (
    <svg viewBox="0 0 256 256" width="100%" height="100%" role="img" aria-label={LABELS[expression]}>
      <Sprout />
      <Sticks limbs={pose.limbs} />
      <ellipse cx="128" cy="232" rx="52" ry="9" fill={INK} opacity="0.14" />
      <ellipse cx="100" cy="214" rx="26" ry="15" fill={INK} />
      <ellipse cx="156" cy="214" rx="26" ry="15" fill={INK} />
      <ellipse cx="100" cy="210" rx="18" ry="10" fill={WOOD} />
      <ellipse cx="156" cy="210" rx="18" ry="10" fill={WOOD} />
      <ellipse cx="128" cy="142" rx="74" ry="78" fill={INK} />
      <ellipse cx="128" cy="144" rx="62" ry="66" fill={BODY} />
      <ellipse cx="128" cy="176" rx="36" ry="26" fill={BELLY} />
      <ellipse cx="78" cy="140" rx="10" ry="7" fill={CHEEK} />
      <ellipse cx="178" cy="140" rx="10" ry="7" fill={CHEEK} />
      <Eyes kind={pose.eyes} look={pose.look} />
      <Mouth kind={pose.mouth} />
      <Hands limbs={pose.limbs} />
      {pose.spark && <Spark />}
    </svg>
  )
}
