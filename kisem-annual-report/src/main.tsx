import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './site.css'

// foxauditiitgn.com/apply is the audit application form. The server answers every path with
// index.html, so the page is picked here; the form's own code loads only on that path.
// eslint-disable-next-line react-refresh/only-export-components
const ApplyPage = lazy(() => import('./apply/ApplyPage'))
const isApply = /^\/apply\/?$/i.test(location.pathname)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {isApply ? <Suspense fallback={null}><ApplyPage /></Suspense> : <App />}
  </React.StrictMode>,
)
