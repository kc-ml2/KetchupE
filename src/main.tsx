import { lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Electron navigates the whole window to file:// when a dropped file/folder
// isn't handled by a listener, so block the default outside our drop zones.
window.addEventListener('dragover', (e) => e.preventDefault())
window.addEventListener('drop', (e) => e.preventDefault())

const maintenance = document.getElementById('maintenance')
if (!maintenance || maintenance.hidden) {
  const App = lazy(() => import('./App.tsx'))
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
