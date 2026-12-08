import { Play } from 'lucide-react'
import { GITHUB_URL } from '../../content/links'
import { conteudoLanding } from '../../content/landing'
import Botao from '../ui/Botao'
import IconeGitHub from '../ui/IconeGitHub'
import Logo from '../ui/Logo'
import LaptopMock from './LaptopMock'

function Hero() {
  const { hero } = conteudoLanding

  return (
    <section
      aria-labelledby={hero.tituloId}
      className="mx-auto grid w-full max-w-[1360px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12 lg:px-10 lg:pb-20 lg:pt-14 xl:gap-14"
      id="topo"
    >
      <div className="relative z-10 min-w-0">
        <p className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1.5 text-sm font-medium text-accent-300">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full border-2 border-accent bg-accent/30"
          />
          {hero.selo}
        </p>
        <div className="flex items-center gap-4 sm:gap-5">
          <Logo compacto decorativo tamanho="grande" />
          <span
            aria-hidden="true"
            className="whitespace-nowrap bg-gradient-to-b from-text via-text to-text-muted bg-clip-text text-[clamp(2.5rem,4.5vw,4.5rem)] font-bold leading-none tracking-[-0.045em] text-transparent"
          >
            {conteudoLanding.marca}
          </span>
        </div>
        <h1
          className="mt-4 text-[clamp(1.65rem,2.4vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.03em] text-text focus-visible:outline-2 focus-visible:outline-accent"
          id={hero.tituloId}
          tabIndex={-1}
        >
          {hero.chamadaInicio}
          <span className="text-accent">{hero.chamadaDestaque}</span>
          {hero.chamadaFim}
        </h1>
        <p className="mt-4 max-w-[540px] text-base leading-[1.6] text-text-muted sm:text-[1.0625rem]">
          {hero.descricao}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <Botao href={hero.botaoPrincipalHref}>
            <span className="flex size-5 items-center justify-center rounded-full bg-white/20">
              <Play aria-hidden="true" className="ml-px size-3 fill-current" />
            </span>
            {hero.botaoPrincipal}
          </Botao>
          <Botao
            href={GITHUB_URL}
            rel="noopener noreferrer"
            target="_blank"
            variante="contornado"
          >
            <IconeGitHub className="size-4" />
            {hero.botaoSecundario}
          </Botao>
        </div>
      </div>

      <div className="relative z-10 flex min-w-0 items-center justify-center lg:justify-end">
        <LaptopMock />
      </div>
    </section>
  )
}

export default Hero
