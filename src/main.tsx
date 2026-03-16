import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { checkEmailJSConfig } from './utils/checkEmailJS'

// Vérifier la configuration EmailJS au démarrage
checkEmailJSConfig()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
