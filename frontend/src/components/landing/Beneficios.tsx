import { Check } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { conteudoBeneficios } from '../../content/beneficios'
import { conteudoLanding } from '../../content/landing'
import { alvoGravado, mudancas } from '../../content/quebreOBotao'
import { diagnosticar } from './motorDeSimilaridade'
import NotaEmPontos from './NotaEmPontos'

const PONTOS_DA_LIGACAO = 5

/** O mesmo caso de “Mudou de nome”, com as notas calculadas pelo motor. */
const { candidatos, escolhido } = diagnosticar(
  alvoGravado,
  mudancas[0].elementos,
)

type BeneficioProps = {
  titulo: string
  texto: string
  rotulo: string
  /** A parte da folha que prova o benefício. */
  children: ReactNode
}

/** Em telas largas, a prova fica na folha e o benefício ao lado. No celular, tudo na folha. */
function Beneficio({ titulo, texto, rotulo, children }: BeneficioProps) {
  return (
    <li className="lg:grid lg:grid-cols-[54%_6.5rem_minmax(0,1fr)] lg:items-center">
      <div className="mx-5 border-t border-ink/15 pt-6 sm:mx-8 lg:order-3 lg:mx-0 lg:border-0 lg:py-4">
        <h3 className="text-xl font-medium leading-snug text-ink lg:text-[1.375rem] lg:text-text">
          {titulo}
        </h3>
        <p className="mt-1.5 max-w-[34rem] text-base leading-[1.6] text-muted lg:text-text-muted">
          {texto}
        </p>
      </div>
      <span
        aria-hidden="true"
        className="hidden justify-center gap-1.5 lg:order-2 lg:flex"
      >
        {Array.from({ length: PONTOS_DA_LIGACAO }, (_, i) => (
          <span className="size-1.5 rounded-full bg-mark" key={i} />
        ))}
      </span>
      <div className="mx-5 pb-7 pt-4 text-ink sm:mx-8 lg:order-1 lg:mx-10 lg:self-stretch lg:border-t lg:border-ink/15 lg:py-4">
        <p className="text-[15px] text-muted">{rotulo}</p>
        <div className="mt-2">{children}</div>
      </div>
    </li>
  )
}

function Beneficios() {
  const { titulo, subtitulo, folha, mudanca, motivo, conferencia, decisao } =
    conteudoBeneficios
  const [escolha, setEscolha] = useState<'aceito' | 'recusado' | null>(null)

  const linhas = [
    { ...mudanca.sai, cor: 'text-[#A33A12]', riscada: escolha === 'aceito' },
    { ...mudanca.entra, cor: 'text-[#08703A]', riscada: escolha === 'recusado' },
  ]
  const botoes = [
    { valor: 'aceito', nome: decisao.aceitar },
    { valor: 'recusado', nome: decisao.recusar },
  ] as const

  return (
    <section
      aria-labelledby="beneficios-titulo"
      className="relative font-tecnica"
      id={conteudoLanding.beneficios.id}
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 pb-20 pt-14 sm:px-8 lg:px-10 lg:pb-24">
        <h2
          className="max-w-[18ch] text-balance text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em]"
          id="beneficios-titulo"
        >
          {titulo}
        </h2>
        <p className="mt-4 max-w-[34rem] text-[1.0625rem] leading-[1.6] text-text-muted">
          {subtitulo}
        </p>

        <div className="relative mt-9">
          {/* A folha, com outra por baixo, na luz da luminária. */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-full lg:w-[54%]"
          >
            <div className="absolute inset-0 origin-bottom-left rotate-[0.35deg] sm:rotate-[0.7deg] lg:rotate-[1.1deg] rounded-[3px] bg-[#93A5A4] shadow-[0_30px_60px_rgba(0,0,0,0.5)]" />
            <div className="absolute inset-0 rounded-[3px] bg-[#DCE5E4] bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,rgba(255,178,102,0.22),transparent)] shadow-[0_2px_10px_rgba(0,0,0,0.3)]" />
          </div>

          <div className="relative">
            <div className="flex items-baseline justify-between gap-4 px-5 pb-5 pt-7 text-ink sm:px-8 lg:w-[54%] lg:px-10 lg:pt-8">
              <p className="text-2xl font-semibold tracking-[-0.01em]">
                {folha.titulo}
              </p>
              <p className="text-[15px] text-muted">{folha.aviso}</p>
            </div>

            <ul className="lg:pb-4">
              <Beneficio {...mudanca}>
                {linhas.map(({ sinal, leitura, texto, cor, riscada }) => (
                  <p
                    className={`flex gap-3 text-[1.0625rem] font-medium leading-7 ${cor}`}
                    key={sinal}
                  >
                    <span aria-hidden="true" className="w-3 shrink-0">
                      {sinal}
                    </span>
                    <span className="sr-only">{leitura}</span>
                    <span
                      className={
                        riscada ? 'line-through decoration-2' : undefined
                      }
                    >
                      {texto}
                    </span>
                  </p>
                ))}
              </Beneficio>

              <Beneficio {...motivo}>
                <ul className="space-y-1">
                  {candidatos.map(({ elemento, nota }) => {
                    const certo = elemento === escolhido
                    return (
                      <li
                        className={`grid grid-cols-[minmax(0,1fr)_6.5rem_3rem] items-center gap-3 leading-7 sm:grid-cols-[minmax(0,1fr)_9rem_3rem] ${certo ? 'text-[1.0625rem] font-medium text-[#08703A]' : 'text-base text-muted'}`}
                        key={elemento.texto}
                      >
                        <span>{elemento.texto}</span>
                        <NotaEmPontos
                          cor={certo ? 'fill-mark-dark' : 'fill-muted'}
                          corDoMinimo="stroke-ink"
                          corVazia="fill-ink/15"
                          nota={nota}
                        />
                        <span className="text-right tabular-nums">
                          {Math.round(nota * 100)}%
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </Beneficio>

              <Beneficio {...conferencia}>
                <p className="flex items-center gap-3 text-[1.0625rem] font-medium leading-7">
                  <Check
                    aria-hidden="true"
                    className="size-5 shrink-0 text-mark-dark"
                    strokeWidth={2.5}
                  />
                  {conferencia.resultado}
                </p>
              </Beneficio>

              <Beneficio {...decisao}>
                <div className="flex flex-wrap items-center gap-3">
                  {botoes.map(({ valor, nome }) => {
                    const ativo = escolha === valor
                    const cheio = ativo || (!escolha && valor === 'aceito')
                    return (
                      <button
                        aria-pressed={ativo}
                        className={`min-h-11 rounded-[4px] border px-5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${cheio ? 'border-ink bg-ink text-white' : 'border-ink/50 text-ink hover:border-ink hover:bg-ink/10'}`}
                        key={valor}
                        onClick={() => setEscolha(ativo ? null : valor)}
                        type="button"
                      >
                        {nome}
                      </button>
                    )
                  })}
                </div>
                <p
                  aria-live="polite"
                  className={`mt-3 text-base leading-6 ${escolha ? 'font-medium' : ''}`}
                >
                  {escolha ? decisao[escolha] : decisao.esperando}
                </p>
              </Beneficio>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Beneficios
