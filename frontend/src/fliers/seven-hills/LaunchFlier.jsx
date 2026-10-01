import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import SevenHillsMark from './SevenHillsMark'
import { sevenHills as t } from './tokens'
import './launch-flier.css'

/**
 * Launch poster.
 * Intent: what should an Ibadan person play, and where does the drive go?
 */
export default function LaunchFlier({
  width = 1080,
  height = 1350,
  kicker = 'A MICRA GAME',
  titleLine1 = 'SEVEN',
  titleLine2 = 'HILLS',
  support = 'Drive Ibadan. From Toll Gate to Bower’s Tower.',
  saying = 'Ibadan lo mo, o mo layipo.',
  route = 'Toll Gate  ·  Iwo Road  ·  Bodija  ·  Mokola  ·  Dugbe  ·  Mapo  ·  Oke Are',
  cta = 'PLAY IN THE BROWSER',
  note = 'No download. One Micra. Seven hills.',
  studioEdit,
}) {
  return (
    <article
      className="sh-launch"
      style={{
        width,
        height,
        '--sh-display': t.fonts.display,
        '--sh-body': t.fonts.body,
        '--sh-safe': `${t.spacing.safe}px`,
      }}
    >
      <header className="sh-launch__top">
        <SevenHillsMark size={72} tone="onLight" />
        <EditableText
          as="p"
          className="sh-launch__kicker"
          value={kicker}
          {...editableTextProps(studioEdit, 'kicker')}
        />
      </header>

      <div className="sh-launch__hero">
        <EditableText
          as="h1"
          className="sh-launch__title"
          value={titleLine1}
          {...editableTextProps(studioEdit, 'titleLine1')}
        />
        <EditableText
          as="h1"
          className="sh-launch__title sh-launch__title--rust"
          value={titleLine2}
          {...editableTextProps(studioEdit, 'titleLine2')}
        />
        <EditableText
          as="p"
          className="sh-launch__support"
          value={support}
          {...editableTextProps(studioEdit, 'support')}
        />
      </div>

      <div className="sh-launch__scene" aria-hidden>
        <Scene />
        <EditableText
          as="p"
          className="sh-launch__saying"
          value={saying}
          {...editableTextProps(studioEdit, 'saying')}
        />
      </div>

      <EditableText
        as="p"
        className="sh-launch__route"
        value={route}
        {...editableTextProps(studioEdit, 'route')}
      />

      <footer className="sh-launch__foot">
        <EditableText
          as="p"
          className="sh-launch__cta"
          value={cta}
          {...editableTextProps(studioEdit, 'cta')}
        />
        <EditableText
          as="p"
          className="sh-launch__note"
          value={note}
          {...editableTextProps(studioEdit, 'note')}
        />
      </footer>
    </article>
  )
}

function Scene() {
  return (
    <svg className="sh-launch__svg" viewBox="0 0 936 460" preserveAspectRatio="xMidYMax slice">
      <rect width="936" height="460" fill="#E7B56A" />
      <rect width="936" height="210" fill="#F6D7A4" />
      <circle cx="760" cy="84" r="46" fill="#F5C400" />
      <path fill="#8C3B22" d="M0 250C80 180 140 210 220 190C310 168 340 230 430 210C520 190 560 140 660 150C760 160 800 120 936 150V460H0Z" />
      <path fill="#C4512C" d="M0 300C90 250 160 280 250 260C360 236 390 300 500 280C610 260 640 210 760 220C840 228 880 190 936 210V460H0Z" />
      <g fill="#6E3018">
        <rect x="80" y="268" width="36" height="16" />
        <rect x="130" y="258" width="28" height="22" />
        <rect x="180" y="274" width="40" height="14" />
        <rect x="250" y="250" width="32" height="20" />
        <rect x="300" y="262" width="26" height="16" />
        <rect x="360" y="246" width="38" height="22" />
        <rect x="430" y="258" width="30" height="18" />
        <rect x="490" y="240" width="44" height="24" />
        <rect x="560" y="252" width="28" height="16" />
      </g>
      <path fill="#4E463E" d="M0 390C180 340 260 370 420 350C600 328 700 360 936 330V460H0Z" />
      <path stroke="#F4E6C8" strokeWidth="8" fill="none" d="M40 430C220 390 340 410 520 388C700 366 800 400 920 370" />
      <g transform="translate(250 300)">
        <ellipse cx="70" cy="78" rx="78" ry="10" fill="rgba(0,0,0,0.25)" />
        <rect x="8" y="36" width="150" height="42" rx="10" fill="#F5C400" />
        <path fill="#F5C400" d="M28 36l18-28h48l14 28" />
        <path fill="#14352C" d="M40 36l12-18h32l10 18" />
        <rect x="8" y="52" width="150" height="8" fill="#1B4D3E" />
        <circle cx="42" cy="80" r="16" fill="#1A120B" />
        <circle cx="128" cy="80" r="16" fill="#1A120B" />
        <circle cx="42" cy="80" r="6" fill="#F4E6C8" />
        <circle cx="128" cy="80" r="6" fill="#F4E6C8" />
        <rect x="146" y="46" width="10" height="8" rx="2" fill="#F4E6C8" />
      </g>
      <g transform="translate(760 118)">
        <rect x="18" y="20" width="16" height="78" fill="#A34422" />
        <rect x="8" y="52" width="36" height="8" fill="#F4E6C8" />
        <path fill="#F5C400" d="M10 20h32L26 0Z" />
      </g>
    </svg>
  )
}
