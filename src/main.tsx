import React from 'react'
import ReactDOM from 'react-dom/client'
import './sentry'
import App from './App'
import { ErrorBoundary } from './components/ErrorBoundary'
import { ErrorToast } from './components/ErrorToast'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
      <ErrorToast />
    </ErrorBoundary>
  </React.StrictMode>,
)
