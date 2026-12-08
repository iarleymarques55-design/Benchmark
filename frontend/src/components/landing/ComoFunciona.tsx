import { ArrowRight } from 'lucide-react'
import { camadas, conteudoLanding } from '../../content/landing'

function ComoFunciona() {
  const { comoFunciona } = conteudoLanding

  return (
    <section
      aria-labelledby="como-funciona-titulo"
      className="scroll-mt-24 border-y border-white/[0.06] bg-bg-800/30"
      id={comoFunciona.id}
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mb-12 text-center">
          <div className="mx-auto flex max-w-[680px] items-center gap-6 sm:gap-8">
            <span aria-hidden="true" className="h-px flex-1 bg-accent/30" />
            <h2
              className="shrink-0 text-3xl font-bold tracking-[-0.035em] text-text sm:text-4xl"
              id="como-funciona-titulo"
            >
              Como <span className="text-accent">funciona</span>?
            </h2>
            <span aria-hidden="true" className="h-px flex-1 bg-accent/30" />
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            {comoFunciona.subtitulo}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_32px_minmax(0,1fr)_32px_minmax(0,1fr)_32px_minmax(0,1fr)] xl:items-stretch xl:gap-4">
          {camadas.map((camada, index) => {
            const Icon = camada.icone

            return (
              <div className="contents" key={camada.numero}>
                <article className="relative flex h-full flex-col items-center rounded-2xl border border-card-border bg-card/90 px-6 pb-7 pt-9 text-center shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition-colors hover:border-accent/40">
                  <span className="absolute left-4 top-4 flex size-7 items-center justify-center rounded-full bg-accent text-xs font-bold text-bg-950">
                    {camada.numero}
                  </span>
                  <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-accent/20 bg-bg-900/65 text-text">
                    <Icon
                      aria-hidden="true"
                      className="size-8"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-text">
                    {camada.titulo}
                  </h3>
                  <p className="mt-2 max-w-[26ch] text-[15px] leading-[1.45] text-text-muted">
                    {camada.descricao}
                  </p>
                </article>
                {index < camadas.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center xl:flex"
                  >
                    <ArrowRight className="size-6 text-accent" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ComoFunciona
