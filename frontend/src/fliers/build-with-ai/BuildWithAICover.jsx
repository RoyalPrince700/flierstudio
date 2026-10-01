import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { bwaTokens } from '../../design/bwaTokens'
import { TurnMark } from '../royal-prince-hub/RPHLogo'
import './build-with-ai-cover.css'

const C = bwaTokens.colors

/**
 * Build with AI — front cover.
 * Intent: What is this book? A practical path from zero to shipping
 * full-stack apps with Cursor, by Royal Prince.
 */
export default function BuildWithAICover({
  kicker = 'Practical training for builders',
  titleLine1 = 'Build',
  titleLine2 = 'with',
  titleAccent = 'AI',
  subtitle = 'From zero to full-stack developer with Cursor.',
  author = 'Royal Prince',
  publisher = 'Royal Prince Hub',
  width = 1600,
  height = 2560,
  studioEdit,
}) {
  const t = bwaTokens
  const safe = Math.round(width * 0.068)

  return (
    <article
      className="bwa-cover"
      style={{
        width,
        height,
        '--bwa-ink': C.ink,
        '--bwa-graphite': C.graphite,
        '--bwa-floor2': C.floor2,
        '--bwa-floor3': C.floor3,
        '--bwa-crest': C.crest,
        '--bwa-crest-light': C.crestLight,
        '--bwa-paper': C.paper,
        '--bwa-mist': C.mist,
        '--bwa-stone': C.stone,
        '--bwa-display': t.fonts.display,
        '--bwa-body': t.fonts.body,
        '--bwa-safe': `${safe}px`,
        '--bwa-title': `${Math.round(width * 0.188)}px`,
        '--bwa-sub': `${Math.round(width * 0.027)}px`,
        '--bwa-author': `${Math.round(width * 0.034)}px`,
        '--bwa-meta': `${Math.round(width * 0.015)}px`,
        '--bwa-track-display': t.type.trackingDisplay,
        '--bwa-track-caps': t.type.trackingCaps,
        '--bwa-track-author': t.type.trackingAuthor,
      }}
    >
      <div className="bwa-cover__grid" aria-hidden />
      <div className="bwa-cover__glow" aria-hidden />

      <header className="bwa-cover__head">
        <span className="bwa-cover__publisher">
          <TurnMark size={Math.round(width * 0.034)} base={C.paper} corner={C.crest} />
          <EditableText
            as="span"
            className="bwa-cover__publisher-name"
            value={publisher}
            {...editableTextProps(studioEdit, 'publisher')}
          />
        </span>
        <EditableText
          as="p"
          className="bwa-cover__kicker"
          value={kicker}
          {...editableTextProps(studioEdit, 'kicker')}
        />
      </header>

      <h1 className="bwa-cover__title">
        <EditableText
          as="span"
          className="bwa-cover__title-line"
          value={titleLine1}
          {...editableTextProps(studioEdit, 'titleLine1')}
        />
        <span className="bwa-cover__title-row">
          <EditableText
            as="span"
            className="bwa-cover__title-with"
            value={titleLine2}
            {...editableTextProps(studioEdit, 'titleLine2')}
          />
          <EditableText
            as="span"
            className="bwa-cover__title-ai"
            value={titleAccent}
            {...editableTextProps(studioEdit, 'titleAccent')}
          />
        </span>
      </h1>

      <div className="bwa-cover__mid">
        <EditableText
          as="p"
          className="bwa-cover__sub"
          value={subtitle}
          {...editableTextProps(studioEdit, 'subtitle')}
        />

        <div className="bwa-cover__stack" aria-hidden>
          <div className="bwa-cover__floor bwa-cover__floor--4" />
          <div className="bwa-cover__floor bwa-cover__floor--3" />
          <div className="bwa-cover__floor bwa-cover__floor--2" />
          <div className="bwa-cover__floor bwa-cover__floor--1">
            <TurnMark
              size={Math.round(width * 0.048)}
              base={C.ink}
              corner={C.paper}
            />
          </div>
        </div>
      </div>

      <footer className="bwa-cover__foot">
        <EditableText
          as="p"
          className="bwa-cover__author"
          value={author}
          {...editableTextProps(studioEdit, 'author')}
        />
      </footer>
    </article>
  )
}
