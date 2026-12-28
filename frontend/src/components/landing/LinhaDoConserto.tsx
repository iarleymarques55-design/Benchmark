import { conteudoLanding } from '../../content/landing'
import type { FaseDoConserto } from './simulacaoDePontos'

const PONTOS_DA_LIGACAO = 5

/** O passo de um teste sendo consertado, no mesmo ritmo dos pontos da logo. */
function LinhaDoConserto({ fase }: { fase: FaseDoConserto }) {
  const { acao, antigo, novo, salvo, quebrou, sugerido, descricao } =
    conteudoLanding.hero.conserto
  const quebrado = fase !== 'salvo'
  const consertado = fase === 'consertado'

  return (
    <div className="mt-9 font-tecnica">
      <p className="sr-only">{descricao}</p>
      <div
        aria-hidden="true"
        className="flex flex-col gap-x-4 gap-y-3 sm:flex-row sm:items-start"
      >
        <div className="shrink-0">
          <p className="text-lg leading-7 text-text-muted">
            {acao}{' '}
            <span
              className="relative ml-0.5 font-medium text-text"
            >
              {antigo}
              <span
                className={`absolute inset-x-[-2px] top-[56%] h-0.5 origin-left bg-mark-warm motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out ${quebrado ? 'scale-x-100' : 'scale-x-0'}`}
              />
            </span>
          </p>
          <p className="mt-1 text-[15px] leading-6 text-text-muted">
            {quebrado ? quebrou : salvo}
          </p>
        </div>

        <span className="hidden h-7 shrink-0 items-center gap-1.5 sm:flex">
          {Array.from({ length: PONTOS_DA_LIGACAO }, (_, i) => (
            <span
              className={`size-1.5 rounded-full motion-safe:transition-colors motion-safe:duration-300 ${consertado ? 'bg-mark' : 'bg-text/20'}`}
              key={i}
              style={{ transitionDelay: `${i * 60}ms` }}
            />
          ))}
        </span>

        <div
          className={`motion-safe:transition-opacity motion-safe:delay-300 motion-safe:duration-500 ${consertado ? 'opacity-100' : 'opacity-0'}`}
        >
          <p className="text-lg font-medium leading-7 text-mark">{novo}</p>
          <p className="mt-1 text-[15px] leading-6 text-text-muted">
            {sugerido}
          </p>
        </div>
      </div>
    </div>
  )
}

export default LinhaDoConserto
