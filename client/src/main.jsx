import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './contextapi/AuthContext.jsx'
import { HelmetProvider } from "react-helmet-async"
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <HelmetProvider>
    <App />
      </HelmetProvider>
    </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
