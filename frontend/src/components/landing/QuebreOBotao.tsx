import { useId, useState } from 'react'
import { conteudoLanding } from '../../content/landing'
import {
  alvoGravado,
  mudancas,
  textosDoTeste,
} from '../../content/quebreOBotao'
import { diagnosticar, type Diagnostico } from './motorDeSimilaridade'
import NotebookNaMesa from './NotebookNaMesa'

const TAMANHO_DO_NOME = 28

function explicarComum({ noEndereco }: Diagnostico) {
  return noEndereco
    ? {
        veredito: 'Clicou no botão errado.',
        cor: 'text-mark-error',
        detalhe: `Em #${alvoGravado.id} agora está “${noEndereco.texto}”.`,
      }
    : {
        veredito: 'Falhou.',
        cor: 'text-mark-warm',
        detalhe: `Não existe mais nada em #${alvoGravado.id}.`,
      }
}

function explicarMotor({ motivo, candidatos }: Diagnostico) {
  switch (motivo) {
    case 'gravado':
      return {
        veredito: 'Achou de primeira.',
        cor: 'text-mark',
        detalhe: 'O nome continua igual.',
      }
    case 'semelhante':
      return {
        veredito: 'Achou o botão.',
        cor: 'text-mark',
        detalhe: 'Clica, confere se o PDF baixou e sugere o conserto.',
      }
    case 'empate':
      return {
        veredito: 'Chamou você.',
        cor: 'text-text',
        detalhe: 'Dois botões ficaram quase iguais, e ele não chuta.',
      }
    case 'nota-baixa':
      return {
        veredito: 'Chamou você.',
        cor: 'text-text',
        detalhe: `O mais parecido chegou só a ${Math.round(candidatos[0].nota * 100)}%.`,
      }
  }
}

function QuebreOBotao() {
  const [mudancaId, setMudancaId] = useState(mudancas[0].id)
  const [nome, setNome] = useState(
    () => mudancas[0].elementos.find((el) => el.certo)?.texto ?? '',
  )
  const grupo = useId()

  const mudanca = mudancas.find(({ id }) => id === mudancaId) ?? mudancas[0]
  const podeEscrever = mudanca === mudancas[0]
  const elementos = podeEscrever
    ? mudanca.elementos.map((el) => (el.certo ? { ...el, texto: nome } : el))
    : mudanca.elementos
  const diagnostico = diagnosticar(alvoGravado, elementos)
  const vereditos = [
    { quem: textosDoTeste.comum, ...explicarComum(diagnostico) },
    { quem: textosDoTeste.motor, ...explicarMotor(diagnostico) },
  ]

  return (
    <section
      aria-labelledby="como-funciona-titulo"
      className="relative font-tecnica"
      id={conteudoLanding.comoFunciona.id}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[9] h-32 bg-gradient-to-t from-bg-900 to-transparent"
      />
      <div className="mx-auto grid w-full max-w-[1360px] gap-x-12 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:px-10 lg:py-14 xl:gap-x-20">
        <div className="relative z-10">
          <h2
            className="text-[clamp(2rem,3.2vw,2.75rem)] font-medium leading-[1.1] tracking-[-0.02em]"
            id="como-funciona-titulo"
          >
            {textosDoTeste.titulo}
          </h2>
          <p className="mt-4 text-[1.0625rem] leading-[1.6] text-text-muted">
            {textosDoTeste.subtitulo}
          </p>

          <fieldset className="mt-5 sm:grid sm:grid-cols-2">
            <legend className="sr-only">{textosDoTeste.escolha}</legend>
            {mudancas.map(({ id, nome: rotulo }) => (
              <label
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-sm text-base text-text-muted transition-colors hover:text-text has-checked:font-medium has-checked:text-text has-focus-visible:outline-2 has-focus-visible:outline-mark"
                key={id}
              >
                <input
                  checked={id === mudancaId}
                  className="peer sr-only"
                  name={grupo}
                  onChange={() => setMudancaId(id)}
                  type="radio"
                  value={id}
                />
                <span
                  aria-hidden="true"
                  className="size-3 rounded-full border border-text-muted transition-colors peer-checked:border-mark peer-checked:bg-mark"
                />
                {rotulo}
              </label>
            ))}
          </fieldset>

          <div className="mt-4 min-h-[5.25rem]">
            {podeEscrever ? (
              <label className="block text-[15px] text-text-muted">
                {textosDoTeste.campo}
                <input
                  autoComplete="off"
                  className="mt-2 block h-11 w-full rounded-[4px] border border-text-muted/60 bg-bg-950/70 px-3 text-base text-text focus-visible:border-mark focus-visible:outline-2 focus-visible:outline-mark"
                  maxLength={TAMANHO_DO_NOME}
                  onChange={(evento) => setNome(evento.target.value)}
                  spellCheck={false}
                  type="text"
                  value={nome}
                />
              </label>
            ) : (
              <p className="text-base leading-[1.6] text-text-muted">
                {mudanca.explicacao}
              </p>
            )}
          </div>
        </div>

        {/* No celular o notebook sangra para a esquerda, para a tela dele caber inteira. */}
        <div className="-ml-[50%] mt-8 w-[152%] max-w-none self-center sm:ml-0 sm:w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <NotebookNaMesa diagnostico={diagnostico} elementos={elementos} />
        </div>

        <div className="relative z-10 mt-10 lg:mt-4">
          <dl aria-live="polite" className="space-y-4">
            {vereditos.map(({ quem, veredito, cor, detalhe }) => (
              <div className="border-t border-text/15 pt-4" key={quem}>
                <dt className="text-[15px] text-text-muted">{quem}</dt>
                <dd className="mt-1 text-[1.0625rem] leading-[1.5]">
                  <strong className={`font-semibold ${cor}`}>{veredito}</strong>{' '}
                  {detalhe}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-[1.55] text-text-muted">
            {textosDoTeste.nota}
          </p>
        </div>
      </div>
    </section>
  )
}

export default QuebreOBotao
