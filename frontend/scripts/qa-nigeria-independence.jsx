import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import IndependenceFlier from '../src/fliers/nigeria-independence/IndependenceFlier'

const params = new URLSearchParams(window.location.search)
const variant = params.get('variant') === 'story' ? 'story' : 'portrait'
const width = 1080
const height = variant === 'story' ? 1920 : 1350

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IndependenceFlier width={width} height={height} variant={variant} />
  </StrictMode>,
)
