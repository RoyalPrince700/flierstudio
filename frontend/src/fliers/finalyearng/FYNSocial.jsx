import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { fynTokens } from '../../design/finalYearNgTokens'
import { CapstoneMark, LogoHorizontal, Wordmark } from './FYNLogo'
import './fyn-social.css'

const C = fynTokens.colors

const CHAPTERS = [
  { num: '01', nameKey: 'ch1' },
  { num: '02', nameKey: 'ch2' },
  { num: '03', nameKey: 'ch3' },
  { num: '04', nameKey: 'ch4' },
  { num: '05', nameKey: 'ch5' },
]

function TopBar({ dark, eyebrow, eyebrowPath, studioEdit }) {
  return (
    <header className="fyn-social__top">
      <LogoHorizontal
        height={52}
        base={dark ? C.white : C.ink}
        cap={dark ? C.greenBright : C.green}
        text={dark ? C.white : C.ink}
        accent={dark ? C.greenBright : C.green}
      />
      <EditableText
        as="p"
        className="fyn-social__eyebrow"
        value={eyebrow}
        {...editableTextProps(studioEdit, eyebrowPath)}
      />
    </header>
  )
}

/**
 * X header, also the Facebook page cover.
 * Intent: whose account is this, and what is it?
 * Lockup stays centered so avatar overlap and the Facebook side crop miss it.
 */
export function FYNCoverBanner({
  width = 1500,
  height = 500,
  support = 'The AI workspace for Nigerian final year projects.',
  url = 'finalyearng.com',
  studioEdit,
}) {
  return (
    <article className="fyn-banner" style={{ width, height }}>
      <div className="fyn-banner__lockup">
        <CapstoneMark size={188} base={C.white} cap={C.greenBright} />
        <div className="fyn-banner__copy">
          <Wordmark size={80} color={C.white} accent={C.greenBright} />
          <EditableText
            as="p"
            className="fyn-banner__support"
            value={support}
            {...editableTextProps(studioEdit, 'support')}
          />
          <EditableText
            as="p"
            className="fyn-banner__url"
            value={url}
            {...editableTextProps(studioEdit, 'url')}
          />
        </div>
      </div>
    </article>
  )
}

/**
 * First feed post.
 * Intent: what should a new follower do with FinalYearNG?
 */
export function FYNIntroPost({
  width = 1080,
  height = 1080,
  eyebrow = 'Introducing',
  line1 = 'Plan it.',
  line2 = 'Draft it.',
  line3 = 'Defend it.',
  support = 'An AI workspace for Nigerian undergraduates — topics, five chapters, and a project you can defend.',
  url = 'finalyearng.com',
  studioEdit,
}) {
  return (
    <article className="fyn-intro" style={{ width, height }}>
      <TopBar dark eyebrow={eyebrow} eyebrowPath="eyebrow" studioEdit={studioEdit} />
      <div className="fyn-intro__main">
        <div className="fyn-intro__lines">
          <EditableText
            as="h1"
            className="fyn-intro__line"
            value={line1}
            {...editableTextProps(studioEdit, 'line1')}
          />
          <EditableText
            as="h1"
            className="fyn-intro__line"
            value={line2}
            {...editableTextProps(studioEdit, 'line2')}
          />
          <EditableText
            as="h1"
            className="fyn-intro__line fyn-intro__line--accent"
            value={line3}
            {...editableTextProps(studioEdit, 'line3')}
          />
        </div>
        <EditableText
          as="p"
          className="fyn-intro__support"
          value={support}
          {...editableTextProps(studioEdit, 'support')}
        />
      </div>
      <footer className="fyn-social__foot">
        <span className="fyn-intro__sig" aria-hidden>
          <i style={{ width: 92 }} />
          <i style={{ width: 74 }} />
          <i style={{ width: 56 }} />
          <i style={{ width: 38 }} />
          <i className="is-cap" style={{ width: 22 }} />
        </span>
        <EditableText
          as="p"
          className="fyn-social__url"
          value={url}
          {...editableTextProps(studioEdit, 'url')}
        />
      </footer>
    </article>
  )
}

/**
 * Second feed post.
 * Intent: what are the five chapters, and where does the work end?
 */
export function FYNChaptersPost({
  width = 1080,
  height = 1080,
  eyebrow = 'The path',
  line1 = 'Five chapters.',
  line2 = 'One summit.',
  support = 'Draft them in order. Export a project you can defend.',
  ch1 = 'Introduction',
  ch2 = 'Literature review',
  ch3 = 'Methodology',
  ch4 = 'Results',
  ch5 = 'Conclusion',
  note = 'You stay the author.',
  url = 'finalyearng.com',
  studioEdit,
}) {
  const names = { ch1, ch2, ch3, ch4, ch5 }
  return (
    <article className="fyn-path" style={{ width, height }}>
      <TopBar eyebrow={eyebrow} eyebrowPath="eyebrow" studioEdit={studioEdit} />
      <div className="fyn-path__hero">
        <EditableText
          as="h1"
          className="fyn-path__line"
          value={line1}
          {...editableTextProps(studioEdit, 'line1')}
        />
        <EditableText
          as="h1"
          className="fyn-path__line fyn-path__line--accent"
          value={line2}
          {...editableTextProps(studioEdit, 'line2')}
        />
        <EditableText
          as="p"
          className="fyn-path__support"
          value={support}
          {...editableTextProps(studioEdit, 'support')}
        />
      </div>
      <ol className="fyn-path__list">
        {CHAPTERS.map((chapter) => (
          <li key={chapter.num} className={chapter.num === '05' ? 'is-cap' : undefined}>
            <span className="fyn-path__num">{chapter.num}</span>
            <EditableText
              as="span"
              className="fyn-path__name"
              value={names[chapter.nameKey]}
              {...editableTextProps(studioEdit, chapter.nameKey)}
            />
          </li>
        ))}
      </ol>
      <footer className="fyn-social__foot">
        <EditableText
          as="p"
          className="fyn-path__note"
          value={note}
          {...editableTextProps(studioEdit, 'note')}
        />
        <EditableText
          as="p"
          className="fyn-social__url fyn-social__url--ink"
          value={url}
          {...editableTextProps(studioEdit, 'url')}
        />
      </footer>
    </article>
  )
}
