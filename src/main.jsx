import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { contarVisitas } from './visitas.js'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)

// Solo en la web publicada, no al probarla en el ordenador
if (import.meta.env.PROD) contarVisitas()
