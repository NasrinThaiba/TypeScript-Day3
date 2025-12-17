import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import Images from './Images'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Images />
  </StrictMode>,
)
