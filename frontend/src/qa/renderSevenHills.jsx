import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LaunchFlier from '../fliers/seven-hills/LaunchFlier'
import LogoBoard from '../fliers/seven-hills/LogoBoard'
import XPost from '../fliers/seven-hills/XPost'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, background: '#111', padding: 24 }}>
      <LogoBoard />
      <LogoBoard mode="light" />
      <LaunchFlier />
      <XPost />
    </div>
  </StrictMode>,
)
