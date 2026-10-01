import EditableText from '../../components/studio/EditableText'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { rphTokens } from '../../design/rphTokens'
import RPHBoardShell from './RPHBoardShell'
import { LogoStacked } from './RPHLogo'
import './rph-boards.css'

const C = rphTokens.colors

export function RPHStrategyBoard({
  headline = 'One home for work, ideas, and tools.',
  narrative = 'Royal Prince Hub is the public home of Joseph Adesunkanmi — books, essays, and the boards he actually uses to think and ship. Portfolio, library, Taskboard, and Noteboard live on one domain so the person, the writing, and the work are not three different brands.',
  purpose = 'Give readers, collaborators, and the founder himself one place to learn, plan, and publish — without splitting the voice across products.',
  positioning = 'A personal operating system on the web: leadership writing plus the tools that turn ideas into done work.',
  audience = 'Readers of the books and blog; people who plan on Taskboard and think on Noteboard; anyone meeting the builder behind Flier Studio, TestMancer, and the rest of the stack.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="01" chapter="Strategy">
      <div className="rph-strat">
        <p className="rphb-eyebrow">Purpose · Positioning · Personality</p>
        <EditableText
          as="h1"
          className="rphb-display rph-strat__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rphb-copy rph-strat__narrative"
          value={narrative}
          {...editableTextProps(studioEdit, 'narrative')}
        />
        <div className="rph-strat__grid">
          <div className="rph-strat__cell">
            <p className="rphb-label">Purpose</p>
            <EditableText
              as="p"
              className="rph-strat__cell-copy"
              value={purpose}
              {...editableTextProps(studioEdit, 'purpose')}
            />
          </div>
          <div className="rph-strat__cell">
            <p className="rphb-label">Positioning</p>
            <EditableText
              as="p"
              className="rph-strat__cell-copy"
              value={positioning}
              {...editableTextProps(studioEdit, 'positioning')}
            />
          </div>
          <div className="rph-strat__cell">
            <p className="rphb-label">Audience</p>
            <EditableText
              as="p"
              className="rph-strat__cell-copy"
              value={audience}
              {...editableTextProps(studioEdit, 'audience')}
            />
          </div>
        </div>
        <div className="rph-strat__traits">
          <p className="rphb-label">Personality</p>
          <div className="rph-strat__trait-row">
            {['Owned', 'Curious', 'Literary', 'Built', 'Quietly royal'].map((t) => (
              <span key={t} className="rph-strat__trait">
                {t}
              </span>
            ))}
          </div>
          <p className="rphb-label" style={{ marginTop: 34 }}>
            Values
          </p>
          <div className="rph-strat__trait-row">
            {['Ownership', 'Curiosity', 'Execution', 'Think deep. Build clear.'].map((t) => (
              <span key={t} className="rph-strat__trait rph-strat__trait--ghost">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

export function RPHVoiceBoard({
  headline = 'Say it the way you ship it.',
  principle1 = 'Direct. Short sentences that respect the reader’s time — then stop.',
  principle2 = 'Earned, not hype. Leadership language only when the work behind it is real.',
  principle3 = 'Concrete. Name the book, the board, the next step. Never “unleash potential.”',
  sampleHero = 'Ownership. Curiosity. Execution.',
  sampleSupport = 'Books, boards, and the work in between — one home.',
  sampleCta = 'Open the hub',
  sampleEmpty = 'Nothing on this board yet. Write the first note, or pick up a task.',
  studioEdit,
}) {
  const principles = [
    ['principle1', principle1],
    ['principle2', principle2],
    ['principle3', principle3],
  ]
  return (
    <RPHBoardShell index="13" chapter="Voice">
      <div className="rph-voice">
        <p className="rphb-eyebrow">Brand voice</p>
        <EditableText
          as="h1"
          className="rphb-display rph-voice__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-voice__cols">
          <div className="rph-voice__principles">
            {principles.map(([path, value], i) => (
              <div key={path} className="rph-voice__principle">
                <span className="rph-voice__num">{String(i + 1).padStart(2, '0')}</span>
                <EditableText
                  as="p"
                  className="rph-voice__principle-copy"
                  value={value}
                  {...editableTextProps(studioEdit, path)}
                />
              </div>
            ))}
          </div>
          <div className="rph-voice__samples">
            <p className="rphb-label">In use</p>
            <div className="rph-voice__sample rph-voice__sample--hero">
              <span className="rph-voice__sample-tag">Hero headline</span>
              <EditableText
                as="p"
                className="rph-voice__sample-hero"
                value={sampleHero}
                {...editableTextProps(studioEdit, 'sampleHero')}
              />
              <EditableText
                as="p"
                className="rph-voice__sample-sub"
                value={sampleSupport}
                {...editableTextProps(studioEdit, 'sampleSupport')}
              />
              <span className="rph-voice__sample-btn">
                <EditableText
                  as="span"
                  value={sampleCta}
                  {...editableTextProps(studioEdit, 'sampleCta')}
                />
              </span>
            </div>
            <div className="rph-voice__sample">
              <span className="rph-voice__sample-tag">Empty state</span>
              <EditableText
                as="p"
                className="rph-voice__sample-body"
                value={sampleEmpty}
                {...editableTextProps(studioEdit, 'sampleEmpty')}
              />
            </div>
            <div className="rph-voice__dodont">
              <div>
                <p className="rph-voice__do">We say</p>
                <p className="rph-voice__phrase">“Take ownership.”</p>
                <p className="rph-voice__phrase">“Ideas are good. Getting them done is what counts.”</p>
              </div>
              <div>
                <p className="rph-voice__dont">We never say</p>
                <p className="rph-voice__phrase rph-voice__phrase--strike">“Unleash your potential!”</p>
                <p className="rph-voice__phrase rph-voice__phrase--strike">“Your royal journey starts here.”</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

export function RPHOverviewBoard({
  headline = 'Turn the page.',
  support = 'One mark, two typefaces, one crest gold — a system that can sit on a book spine, a favicon, a Taskboard header, and a letter without changing voice.',
  contact = 'royalprincehub.com',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="18" chapter="Overview" theme="ink">
      <div className="rph-over">
        <div className="rph-over__logo">
          <LogoStacked markSize={190} base={C.paper} corner={C.crest} text={C.paper} />
        </div>
        <EditableText
          as="h1"
          className="rphb-display rph-over__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rphb-copy rph-over__support"
          value={support}
          {...editableTextProps(studioEdit, 'support')}
        />
        <div className="rph-over__swatches">
          {[C.crest, C.ember, C.paper, C.graphite].map((hex) => (
            <span key={hex} className="rph-over__swatch" style={{ background: hex }} />
          ))}
        </div>
        <div className="rph-over__meta">
          <span className="rphb-label">Identity system V1.0</span>
          <EditableText
            as="span"
            className="rph-over__contact"
            value={contact}
            {...editableTextProps(studioEdit, 'contact')}
          />
        </div>
      </div>
    </RPHBoardShell>
  )
}
