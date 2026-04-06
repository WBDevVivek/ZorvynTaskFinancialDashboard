import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ZorvynContextProvider } from './context/ZorvynContextProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ZorvynContextProvider>
      <App />
    </ZorvynContextProvider>
  </StrictMode>,
)
