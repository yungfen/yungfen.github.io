import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import './Case.css'
import WesternFestivals from './WesternFestivals.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WesternFestivals />
  </StrictMode>
)
