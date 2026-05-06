import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import LookBuilder from './components/LookBuilder.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LookBuilder />
  </StrictMode>
)