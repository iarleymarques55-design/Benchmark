import { Link } from 'react-router-dom'
import Logo from '../components/ui/Logo'
import { conteudoLanding, rotas } from '../content/landing'

function PainelEmConstrucao() {
  const { painel } = conteudoLanding

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 bg-canvas px-5 py-12 text-center">
      <Logo />
      <section aria-labelledby="painel-titulo">
        <h1
          className="text-4xl font-bold tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-brand sm:text-5xl"
          id="painel-titulo"
          tabIndex={-1}
        >
          {painel.titulo}
        </h1>
        <Link
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-brand/40 bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm hover:border-brand hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand"
          to={rotas.landing}
        >
          {painel.voltar}
        </Link>
      </section>
    </main>
  )
}

export default PainelEmConstrucao
