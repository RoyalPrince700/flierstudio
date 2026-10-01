/**
 * Native 1600×2560 mount for exporting the Build with AI cover PNG.
 * Open via /export-bwa-cover.html while `npm run dev` is running.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BuildWithAICover from '../src/fliers/build-with-ai/BuildWithAICover'
import '../src/styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div data-shot="bwa-cover-kindle">
      <BuildWithAICover width={1600} height={2560} />
    </div>
  </StrictMode>,
)
