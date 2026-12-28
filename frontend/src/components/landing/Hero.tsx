import { useRef, useState } from 'react'
import { conteudoLanding } from '../../content/landing'
import CampoDePontos from './CampoDePontos'
import LinhaDoConserto from './LinhaDoConserto'
import type { FaseDoConserto } from './simulacaoDePontos'

type HeroProps = {
  /** Verdadeiro enquanto a página ainda aparece dentro do monitor. */
  esperando: boolean
}

function Hero({ esperando }: HeroProps) {
  const { hero } = conteudoLanding
  const [fase, setFase] = useState<FaseDoConserto>('salvo')
  const alvo = useRef<HTMLDivElement>(null)
  const texto = useRef<HTMLDivElement>(null)

  return (
    <section
      aria-labelledby={hero.tituloId}
      className="relative flex min-h-[calc(100svh-76px)] flex-col"
      id="topo"
    >
      <CampoDePontos
        alvo={alvo}
        aoMudarFase={setFase}
        esperando={esperando}
        texto={texto}
      />

      <div className="relative mx-auto grid w-full max-w-[1360px] flex-1 items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:px-10 lg:py-8">
        <div className="min-w-0 opacity-[var(--site,1)]" ref={texto}>
          <h1
            className="max-w-[12ch] text-balance text-[clamp(2.75rem,min(6vw,11.5svh),5.5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-text focus-visible:outline-2 focus-visible:outline-mark"
            id={hero.tituloId}
            tabIndex={-1}
          >
            {hero.titulo}
          </h1>
          <p className="mt-6 max-w-[34rem] text-[1.0625rem] leading-[1.6] text-text-muted sm:text-lg">
            {hero.descricao}
          </p>
          <LinhaDoConserto fase={fase} />
        </div>

        <div
          aria-label={hero.animacao.descricao}
          className="h-[min(72vw,19rem)] w-full lg:h-[min(56svh,32rem)]"
          ref={alvo}
          role="img"
        />
      </div>
    </section>
  )
}

export default Hero
