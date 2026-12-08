import { beneficios, conteudoLanding } from '../../content/landing'

function Beneficios() {
  const { beneficios: secao } = conteudoLanding

  return (
    <section
      aria-labelledby="beneficios-titulo"
      className="mx-auto w-full max-w-[1360px] scroll-mt-24 px-5 py-16 sm:px-8 lg:px-10 lg:py-24"
      id={secao.id}
    >
      <div className="grid gap-8 rounded-[22px] border border-panel-border bg-gradient-to-br from-panel via-[#062E30] to-bg-800 px-6 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.28)] sm:px-8 sm:py-9 xl:grid-cols-[230px_minmax(0,1fr)] xl:items-center xl:gap-8 xl:px-10 xl:py-10">
        <div className="xl:pr-4">
          <h2
            className="text-2xl font-bold leading-tight tracking-[-0.03em] text-text sm:text-[28px]"
            id="beneficios-titulo"
          >
            {secao.titulo}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-text-muted">
            Mais confiança, menos esforço.
          </p>
        </div>

        <ul className="grid grid-cols-1 divide-y divide-divider/60 sm:grid-cols-2 sm:gap-5 sm:divide-y-0 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,0.9fr)] xl:items-stretch xl:gap-0 xl:divide-x xl:divide-divider/70">
          {beneficios.map((beneficio) => {
            const Icon = beneficio.icone
            const destaque = beneficio.titulo === 'Mostra os erros também'

            return (
              <li
                className="flex items-center py-5 first:pt-0 last:pb-0 sm:py-0 xl:px-5 xl:first:pl-0 xl:last:pr-0"
                key={beneficio.titulo}
              >
                <div
                  className={`flex w-full items-start gap-3.5 rounded-xl transition-colors ${
                    destaque
                      ? 'border border-accent/35 bg-accent/[0.08] p-3.5 sm:p-4'
                      : 'p-1 sm:p-2 xl:px-1 xl:py-2'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl ${
                      destaque
                        ? 'bg-accent/20 text-accent ring-1 ring-accent/50'
                        : 'bg-bg-900/55 text-accent ring-1 ring-accent/20'
                    }`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.9}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold leading-snug text-text">
                      {beneficio.titulo}
                    </h3>
                    <p
                      className={`mt-1.5 text-[13.5px] leading-[1.45] ${
                        destaque ? 'text-text/90' : 'text-text-muted'
                      }`}
                    >
                      {beneficio.descricao}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Beneficios
