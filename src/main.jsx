import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Array from './array/Array';


createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <Array/>
  </StrictMode>,
)
