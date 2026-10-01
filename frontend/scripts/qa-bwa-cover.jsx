/**
 * Dev-only visual QA mount for the Build with AI book cover.
 * Open via /qa-bwa-cover.html while `npm run dev` is running.
 * Scaled to fit the viewport; artboard stays native 1600×2560.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BuildWithAICover from '../src/fliers/build-with-ai/BuildWithAICover'
import '../src/styles/global.css'

const SCALE = 0.4
const WIDTH = 1600
const HEIGHT = 2560
const VIEW_W = Math.round(WIDTH * SCALE)
const VIEW_H = Math.round(HEIGHT * SCALE)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div
      style={{
        width: VIEW_W + 48,
        height: VIEW_H + 48,
        padding: 24,
        background: '#111',
        boxSizing: 'border-box',
        overflow: 'visible',
      }}
    >
      <div
        data-shot="bwa-cover-kindle"
        style={{
          width: VIEW_W,
          height: VIEW_H,
          overflow: 'hidden',
          boxShadow: '0 18px 48px rgba(0,0,0,0.45)',
        }}
      >
        <div
          style={{
            width: WIDTH,
            height: HEIGHT,
            transform: `scale(${SCALE})`,
            transformOrigin: 'top left',
          }}
        >
          <BuildWithAICover width={WIDTH} height={HEIGHT} />
        </div>
      </div>
    </div>
  </StrictMode>,
)
