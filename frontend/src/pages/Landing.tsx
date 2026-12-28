import { useCallback, useState } from 'react'
import cenaReflexo from '../assets/cena-reflexo.webp'
import Beneficios from '../components/landing/Beneficios'
import Entrada from '../components/landing/Entrada'
import Footer from '../components/landing/Footer'
import Hero from '../components/landing/Hero'
import Navbar from '../components/landing/Navbar'
import QuebreOBotao from '../components/landing/QuebreOBotao'
import { conteudoLanding, rotas } from '../content/landing'

/** A entrada toca sempre que o site abre na página inicial, e não ao voltar do painel. */
let entradaJaTocou = window.location.pathname !== rotas.landing

function deveTocarEntrada() {
  const linkParaSecao = !['', '#', conteudoLanding.logoHref].includes(
    window.location.hash,
  )
  const movimentoReduzido = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches
  return !entradaJaTocou && !linkParaSecao && !movimentoReduzido
}

function Landing() {
  const [fase, setFase] = useState<'monitor' | 'chegando' | 'pronta'>(() =>
    deveTocarEntrada() ? 'monitor' : 'pronta',
  )
  const liberarPontos = useCallback(() => setFase('chegando'), [])
  const terminar = useCallback(() => {
    entradaJaTocou = true
    setFase('pronta')
  }, [])

  return (
    <Entrada
      aoLiberarPontos={liberarPontos}
      aoTerminar={terminar}
      ativa={fase !== 'pronta'}
    >
      <div className="relative isolate flex min-h-screen flex-col overflow-x-clip bg-bg-900 text-text">
        <Navbar />
        <main
          className="relative z-10 flex-1 pt-[76px] focus-visible:outline-2 focus-visible:outline-mark"
          id="conteudo"
          tabIndex={-1}
        >
          {/* O cenário fica atrás destas duas seções e não passa para fora delas. */}
          <div className="relative isolate overflow-clip bg-bg-900">
            <Hero esperando={fase === 'monitor'} />
            <QuebreOBotao />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-bg-900 to-transparent"
            />
          </div>
          <div className="relative isolate overflow-x-clip">
            {/* O mesmo cenário, refletido no piso. */}
            <img
              alt=""
              className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-[60%_0%] [mask-image:linear-gradient(transparent,black_30%,black_65%,transparent_96%)]"
              height={975}
              loading="lazy"
              src={cenaReflexo}
              width={1885}
            />
            <Beneficios />
          </div>
        </main>
        <div className="corpo-original relative z-10">
          <Footer />
        </div>
      </div>
    </Entrada>
  )
}

export default Landing
