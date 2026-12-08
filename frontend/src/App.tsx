import { useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import PainelEmConstrucao from './pages/PainelEmConstrucao'
import { conteudoLanding, rotas } from './content/landing'

function GerenciadorDaRota() {
  const { pathname } = useLocation()
  const rotaAnterior = useRef(pathname)

  useEffect(() => {
    const estaNoPainel = pathname === rotas.painel
    document.title = estaNoPainel
      ? conteudoLanding.titulosDocumento.painel
      : conteudoLanding.titulosDocumento.landing
    if (rotaAnterior.current !== pathname) {
      document.querySelector<HTMLElement>('main h1')?.focus()
      rotaAnterior.current = pathname
    }
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <GerenciadorDaRota />
      <Routes>
        <Route element={<Landing />} path={rotas.landing} />
        <Route element={<PainelEmConstrucao />} path={rotas.painel} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
