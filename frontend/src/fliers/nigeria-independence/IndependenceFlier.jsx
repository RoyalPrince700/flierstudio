import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { NIGERIA_LOCKUP, LogoHorizontal } from '../flier-studio/FSLogo'
import { nigeria66 as t } from './tokens'
import './independence-flier.css'

/**
 * Happy Independence — Nigeria at 66.
 * Intent: Flier Studio is wishing you a happy Independence, in Nigeria’s 66th year.
 * The top band is the flag at its real 1:2 proportion. The year sits in
 * the white stripe. The Nigeria lockup signs the wish on the paper below.
 */
export default function IndependenceFlier({
  width = 1080,
  height = 1350,
  variant = 'portrait',
  numeral = '66',
  wish = 'wishes you',
  greet = 'Happy',
  greetLine = 'Independence',
  date = '1 October 2026',
  span = '1960 – 2026',
  studioEdit,
}) {
  const isStory = variant === 'story' || height >= 1600
  const flagHeight = Math.round(width / 2)

  return (
    <article
      className={`n66${isStory ? ' n66--story' : ''}`}
      style={{
        width,
        height,
        '--n66-green': t.colors.green,
        '--n66-white': t.colors.white,
        '--n66-paper': t.colors.paper,
        '--n66-ink': t.colors.ink,
        '--n66-display': t.fonts.display,
        '--n66-body': t.fonts.body,
        '--n66-safe': `${t.spacing.safe}px`,
        '--n66-flag-h': `${flagHeight}px`,
      }}
    >
      <div className="n66__flag">
        <div className="n66__band n66__band--green" />
        <div className="n66__band n66__band--white">
          <EditableText
            as="p"
            className="n66__numeral"
            value={numeral}
            {...editableTextProps(studioEdit, 'numeral')}
          />
        </div>
        <div className="n66__band n66__band--green" />
      </div>

      <div className="n66__lower">
        <div className="n66__body">
          <div className="n66__sign">
            <LogoHorizontal
              height={isStory ? 72 : 64}
              base={NIGERIA_LOCKUP.base}
              corner={NIGERIA_LOCKUP.corner}
              text={NIGERIA_LOCKUP.text}
            />
          </div>
          <EditableText
            as="p"
            className="n66__wish"
            value={wish}
            {...editableTextProps(studioEdit, 'wish')}
          />
          <EditableText
            as="h1"
            className="n66__greet"
            value={greet}
            {...editableTextProps(studioEdit, 'greet')}
          />
          <EditableText
            as="h1"
            className="n66__greet n66__greet--line"
            value={greetLine}
            {...editableTextProps(studioEdit, 'greetLine')}
          />
        </div>

        <footer className="n66__foot">
          <span className="n66__rule" aria-hidden="true" />
          <EditableText
            as="p"
            className="n66__date"
            value={date}
            {...editableTextProps(studioEdit, 'date')}
          />
          <EditableText
            as="p"
            className="n66__span"
            value={span}
            {...editableTextProps(studioEdit, 'span')}
          />
        </footer>
      </div>
    </article>
  )
}
