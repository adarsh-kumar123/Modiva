import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './components/common/index.css'
import './globalCss/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
