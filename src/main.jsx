import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Roteamento simples: /calculadoras/* carrega as calculadoras; o resto, a landing page.
const App = lazy(() => import('./App.jsx'))
const Calculadoras = lazy(() => import('./calculadoras/Calculadoras.jsx'))
const rota = window.location.pathname.replace(/\/+$/, '') || '/'
const Pagina = rota.startsWith('/calculadoras') ? Calculadoras : App

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#004B57' }} />}>
      <Pagina rota={rota} />
    </Suspense>
  </StrictMode>,
)
