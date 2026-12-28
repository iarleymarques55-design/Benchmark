import { useRef } from 'react'
import { Link } from 'react-router-dom'
import CampoDePontos from '../components/landing/CampoDePontos'
import Logo from '../components/ui/Logo'
import { conteudoLanding, rotas } from '../content/landing'

function PainelEmConstrucao() {
  const { painel } = conteudoLanding
  const alvo = useRef<HTMLDivElement>(null)
  const texto = useRef<HTMLDivElement>(null)

  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden">
      <CampoDePontos alvo={alvo} continuo={false} inicio={1.8} texto={texto} />
      <div className="relative mx-auto flex w-full max-w-[1360px] flex-1 flex-col px-5 py-5 sm:px-8 lg:px-10">
        <div>
          <Logo href={rotas.landing} tamanho="cabecalho" />
        </div>
        <section
          aria-labelledby="painel-titulo"
          className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-2"
        >
          <div ref={texto}>
            <h1
              className="max-w-[10ch] text-[clamp(2.75rem,6vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] focus-visible:outline-2 focus-visible:outline-mark"
              id="painel-titulo"
              tabIndex={-1}
            >
              {painel.titulo}
            </h1>
            <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-[1.6] text-text-muted sm:text-lg">
              {painel.descricao}
            </p>
            <Link
              className="mt-8 inline-flex min-h-12 items-center rounded-md border border-mark bg-mark px-6 py-2.5 text-[15px] font-semibold text-bg-950 transition-colors hover:border-text hover:bg-text focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-mark"
              to={rotas.landing}
            >
              {painel.voltar}
            </Link>
          </div>
          <div className="h-60 lg:h-[min(56svh,30rem)]" ref={alvo} />
        </section>
      </div>
    </main>
  )
}

export default PainelEmConstrucao
