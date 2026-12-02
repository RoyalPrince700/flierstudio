/**
 * Quick render of FinalYearNG identity + logo-download boards for visual QA.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  FYNConstructionBoard,
  FYNFamilyBoard,
  FYNRevealBoard,
  FYNSymbolBoard,
} from '../fliers/finalyearng/FYNLogoBoards'
import { LOGO_DOWNLOAD_BOARDS } from '../fliers/finalyearng/FYNLogoDownloads'
import { FYNChaptersPost, FYNCoverBanner, FYNIntroPost } from '../fliers/finalyearng/FYNSocial'
import '../styles/global.css'

const SOCIAL = [
  ['cover', FYNCoverBanner, 1500],
  ['intro', FYNIntroPost, 1080],
  ['chapters', FYNChaptersPost, 1080],
]

const IDENTITY = [
  ['reveal', FYNRevealBoard],
  ['construction', FYNConstructionBoard],
  ['family', FYNFamilyBoard],
  ['symbol', FYNSymbolBoard],
]

function App() {
  return (
    <div style={{ background: '#1a1a1a', padding: 32, display: 'grid', gap: 32, justifyContent: 'start' }}>
      {SOCIAL.map(([id, Component, width]) => (
        <div key={id} data-board={`fyn-${id}`} style={{ width }}>
          <Component width={width} height={id === 'cover' ? 500 : 1080} />
        </div>
      ))}
      {IDENTITY.map(([id, Component]) => (
        <div key={id} data-board={`fyn-${id}`} style={{ width: 1080 }}>
          <Component />
        </div>
      ))}
      {LOGO_DOWNLOAD_BOARDS.map(({ id, Component }) => (
        <div key={id} data-board={`fyn-dl-${id}`} style={{ width: 1080 }}>
          <Component />
        </div>
      ))}
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
