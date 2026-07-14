import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
import './video-loop.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('SeepDeek could not start because the root element is missing.')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
