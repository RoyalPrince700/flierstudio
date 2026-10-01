import { BookOpen, CheckSquare, FileText, StickyNote } from 'lucide-react'
import EditableText from '../../components/studio/EditableText'
import EditableImageSlot from '../../components/studio/EditableImageSlot'
import { editableTextProps } from '../../components/studio/editableTextProps'
import { rphTokens } from '../../design/rphTokens'
import RPHBoardShell from './RPHBoardShell'
import { AppIconTile, LogoHorizontal, TurnMark, Wordmark } from './RPHLogo'
import './rph-apps.css'

const C = rphTokens.colors

export function RPHSocialBoard({
  headline = 'A feed that sounds like one person.',
  handle = '@royalprincecube',
  bio = 'Books, boards, and the work in between. Ownership. Curiosity. Execution.',
  post1 = 'Ownership.',
  post2 = 'Curiosity.',
  post3 = 'Execution.',
  post4 = 'New essay',
  post5 = 'On the board',
  avatarSrc = '',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="15" chapter="Social">
      <div className="rph-soc">
        <EditableText
          as="h1"
          className="rphb-display rph-soc__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-soc__phone">
          <div className="rph-soc__profile">
            <EditableImageSlot
              path="avatarSrc"
              editable={Boolean(studioEdit?.enabled)}
              focused={studioEdit?.focusedPath === 'avatarSrc'}
              hasImage={Boolean(avatarSrc)}
              onFocusField={studioEdit?.onFocusField}
              onPickImage={studioEdit?.onPickImage}
              onClearImage={studioEdit?.onClearImage}
              imageFits={studioEdit?.imageFits}
              onImageFitChange={studioEdit?.onImageFitChange}
              emptyHint="Avatar"
              filledHint="Select"
              className="rph-soc__avatar-slot"
            >
              <div className="rph-soc__avatar">
                {avatarSrc ? (
                  <img src={avatarSrc} alt="" className="rph-soc__avatar-img" />
                ) : (
                  <AppIconTile size={104} radius={52} />
                )}
              </div>
            </EditableImageSlot>
            <div className="rph-soc__profile-info">
              <EditableText
                as="p"
                className="rph-soc__handle"
                value={handle}
                {...editableTextProps(studioEdit, 'handle')}
              />
              <div className="rph-soc__stats">
                <span>
                  <b>Books</b> & blog
                </span>
                <span>
                  <b>Boards</b> live
                </span>
              </div>
              <EditableText
                as="p"
                className="rph-soc__bio"
                value={bio}
                {...editableTextProps(studioEdit, 'bio')}
              />
            </div>
          </div>
          <div className="rph-soc__actions">
            <span className="rph-soc__btn rph-soc__btn--primary">Follow</span>
            <span className="rph-soc__btn">Message</span>
          </div>
          <div className="rph-soc__grid">
            <div className="rph-soc__post rph-soc__post--crest">
              <TurnMark size={36} base={C.ink} corner={C.ink} />
              <EditableText
                as="p"
                className="rph-soc__post-display"
                value={post1}
                {...editableTextProps(studioEdit, 'post1')}
              />
            </div>
            <div className="rph-soc__post rph-soc__post--ink">
              <EditableText
                as="p"
                className="rph-soc__post-display rph-soc__post-display--paper"
                value={post2}
                {...editableTextProps(studioEdit, 'post2')}
              />
            </div>
            <div className="rph-soc__post rph-soc__post--paper">
              <EditableText
                as="p"
                className="rph-soc__post-display"
                value={post3}
                {...editableTextProps(studioEdit, 'post3')}
              />
            </div>
            <div className="rph-soc__post rph-soc__post--ember">
              <EditableText
                as="p"
                className="rph-soc__post-display rph-soc__post-display--paper"
                value={post4}
                {...editableTextProps(studioEdit, 'post4')}
              />
            </div>
            <div className="rph-soc__post rph-soc__post--ink">
              <TurnMark size={28} base={C.paper} corner={C.crest} />
              <EditableText
                as="p"
                className="rph-soc__post-display rph-soc__post-display--paper"
                value={post5}
                {...editableTextProps(studioEdit, 'post5')}
              />
            </div>
            <div className="rph-soc__post rph-soc__post--crest">
              <Wordmark size={18} color={C.ink} />
            </div>
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

export function RPHWebBoard({
  headline = 'The site is the identity, running.',
  heroTitle = 'Ownership. Curiosity. Execution.',
  heroSub = 'Books, leadership, and the boards I use to think and ship.',
  heroCta = 'View my work',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="16" chapter="Website">
      <div className="rph-web">
        <EditableText
          as="h1"
          className="rphb-display rph-web__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <div className="rph-web__browser">
          <div className="rph-web__chrome">
            <span className="rph-web__dot" />
            <span className="rph-web__dot" />
            <span className="rph-web__dot" />
            <span className="rph-web__url">royalprincehub.com</span>
          </div>
          <div className="rph-web__page">
            <div className="rph-web__nav">
              <LogoHorizontal height={28} />
              <div className="rph-web__nav-links">
                <span>Work</span>
                <span>Books</span>
                <span>Blog</span>
                <span className="rph-web__nav-cta">Sign in</span>
              </div>
            </div>
            <div className="rph-web__hero">
              <div className="rph-web__hero-copy">
                <EditableText
                  as="h2"
                  className="rph-web__hero-title"
                  value={heroTitle}
                  {...editableTextProps(studioEdit, 'heroTitle')}
                />
                <EditableText
                  as="p"
                  className="rph-web__hero-sub"
                  value={heroSub}
                  {...editableTextProps(studioEdit, 'heroSub')}
                />
                <span className="rph-web__hero-btn">
                  <EditableText
                    as="span"
                    value={heroCta}
                    {...editableTextProps(studioEdit, 'heroCta')}
                  />
                </span>
              </div>
              <div className="rph-web__hero-art">
                <TurnMark size={180} base={C.ink} corner={C.crest} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}

const SURFACES = [
  { icon: BookOpen, name: 'Books', note: 'Library & reader' },
  { icon: FileText, name: 'Blog', note: 'Essays' },
  { icon: CheckSquare, name: 'Taskboard', note: 'Plan & ship' },
  { icon: StickyNote, name: 'Noteboard', note: 'Think freeform' },
]

export function RPHProductBoard({
  headline = 'Four surfaces. One mark.',
  note = 'Nav and product chrome stay Ink on Paper. Crest is the turn and the active surface. Ember is the Taskboard primary action — never the logo.',
  studioEdit,
}) {
  return (
    <RPHBoardShell index="17" chapter="Product">
      <div className="rph-prod">
        <EditableText
          as="h1"
          className="rphb-display rph-prod__headline"
          value={headline}
          {...editableTextProps(studioEdit, 'headline')}
        />
        <EditableText
          as="p"
          className="rphb-copy rphb-copy--muted rph-prod__note"
          value={note}
          {...editableTextProps(studioEdit, 'note')}
        />
        <div className="rph-prod__app">
          <div className="rph-prod__topbar">
            <span className="rph-prod__brand">
              <TurnMark size={22} base={C.paper} corner={C.crest} />
              <span>Royal Prince Hub</span>
            </span>
            <span className="rph-prod__nav">
              <b>Books</b>
              <span>Blog</span>
              <span>Taskboard</span>
              <span>Noteboard</span>
            </span>
          </div>
          <div className="rph-prod__tiles">
            {SURFACES.map(({ icon: Icon, name, note: n }, i) => (
              <div key={name} className={`rph-prod__tile ${i === 0 ? 'rph-prod__tile--active' : ''}`}>
                <Icon size={28} strokeWidth={1.8} />
                <p className="rph-prod__tile-name">{name}</p>
                <p className="rph-prod__tile-note">{n}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RPHBoardShell>
  )
}
