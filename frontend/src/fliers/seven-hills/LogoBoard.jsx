import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import SevenHillsMark from './SevenHillsMark'
import { sevenHills as t } from './tokens'
import './logo-board.css'

/** Square logo lockup. Intent: what is the mark, and what is it called? */
export default function LogoBoard({
  width = 1080,
  height = 1080,
  mode = 'dark',
  name = 'SEVEN HILLS',
  place = 'IBADAN',
  tagline = 'ONE MICRA',
  studioEdit,
}) {
  const dark = mode === 'dark'
  return (
    <article
      className={`sh-logo${dark ? ' sh-logo--dark' : ''}`}
      style={{
        width,
        height,
        '--sh-display': t.fonts.display,
        '--sh-body': t.fonts.body,
      }}
    >
      <SevenHillsMark size={460} tone={dark ? 'onDark' : 'onLight'} />
      <EditableText
        as="h1"
        className="sh-logo__name"
        value={name}
        {...editableTextProps(studioEdit, 'name')}
      />
      <EditableText
        as="p"
        className="sh-logo__place"
        value={place}
        {...editableTextProps(studioEdit, 'place')}
      />
      <EditableText
        as="p"
        className="sh-logo__tag"
        value={tagline}
        {...editableTextProps(studioEdit, 'tagline')}
      />
    </article>
  )
}
