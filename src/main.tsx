import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { resolveExtraRoute } from './pages/routes'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// /admin, /case-studies/* and /blog/* are normal client-rendered pages (not pre-rendered)
const extraPage = resolveExtraRoute(window.location.pathname)

if (extraPage) {
  root.innerHTML = ''
  ReactDOM.createRoot(root).render(<React.StrictMode>{extraPage}</React.StrictMode>)
} else if (root.hasChildNodes()) {
  // Pre-rendered HTML present -> hydrate
  ReactDOM.hydrateRoot(root, app)
} else {
  // dev server (nothing pre-rendered) -> normal render
  ReactDOM.createRoot(root).render(app)
}
