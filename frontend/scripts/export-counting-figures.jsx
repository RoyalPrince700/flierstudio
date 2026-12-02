/**
 * Isolated marks for PNG export. Open via /export-counting-figures.html.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CountingSheet from '../src/fliers/counting-figures/CountingSheet'
import { COUNTING_FIGURES } from '../src/fliers/counting-figures/figures'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 16,
        padding: 16,
        background: 'transparent',
      }}
    >
      {COUNTING_FIGURES.map((figure) => {
        const Art = figure.Component
        return (
          <div
            key={figure.id}
            data-figure={figure.id}
            style={{ width: 256, height: 256, background: 'transparent' }}
          >
            <Art />
          </div>
        )
      })}
    </div>
    <div style={{ marginTop: 32 }}>
      <CountingSheet />
    </div>
  </StrictMode>,
)
