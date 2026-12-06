import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ProvedorIdioma } from './idioma/ProvedorIdioma'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProvedorIdioma>
      <App />
    </ProvedorIdioma>
  </StrictMode>,
)
