import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import SevenHillsMark from './SevenHillsMark'
import { sevenHills as t } from './tokens'
import './x-post.css'

/**
 * X / Twitter post.
 * Intent: why is this the Ibadan game, not another Lagos danfo game?
 */
export default function XPost({
  width = 1600,
  height = 900,
  eyebrow = 'NEW · IBADAN',
  line1 = 'LAGOS GET DANFO.',
  line2 = 'IBADAN GET THE HILLS.',
  support = 'Drive a Micra through Toll Gate, Iwo Road, Bodija, Mokola, Dugbe, Mapo and up to Bower’s Tower.',
  cta = 'PLAY IN THE BROWSER',
  studioEdit,
}) {
  return (
    <article
      className="sh-x"
      style={{
        width,
        height,
        '--sh-display': t.fonts.display,
        '--sh-body': t.fonts.body,
      }}
    >
      <div className="sh-x__mark">
        <SevenHillsMark size={280} tone="onDark" />
        <p className="sh-x__word">SEVEN HILLS</p>
        <p className="sh-x__place">IBADAN</p>
      </div>
      <div className="sh-x__copy">
        <EditableText
          as="p"
          className="sh-x__eye"
          value={eyebrow}
          {...editableTextProps(studioEdit, 'eyebrow')}
        />
        <EditableText
          as="h1"
          className="sh-x__line"
          value={line1}
          {...editableTextProps(studioEdit, 'line1')}
        />
        <EditableText
          as="h1"
          className="sh-x__line sh-x__line--rust"
          value={line2}
          {...editableTextProps(studioEdit, 'line2')}
        />
        <EditableText
          as="p"
          className="sh-x__support"
          value={support}
          {...editableTextProps(studioEdit, 'support')}
        />
        <EditableText
          as="p"
          className="sh-x__cta"
          value={cta}
          {...editableTextProps(studioEdit, 'cta')}
        />
      </div>
    </article>
  )
}
