import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { despertarAplicaciones } from './despertar.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (document.readyState === 'complete') despertarAplicaciones()
else window.addEventListener('load', () => despertarAplicaciones(), { once: true })
