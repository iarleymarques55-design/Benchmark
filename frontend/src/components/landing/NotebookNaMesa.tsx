import { useLayoutEffect, useRef } from 'react'
import cenaMesa from '../../assets/cena-mesa.webp'
import notebook from '../../assets/notebook.webp'
import { textosDoTeste } from '../../content/quebreOBotao'
import {
  type Diagnostico,
  type ElementoDaPagina,
} from './motorDeSimilaridade'
import NotaEmPontos from './NotaEmPontos'
import { retangulo, transformar, type Quadro } from './perspectiva'

const FOTO = { largura: 932, altura: 598 }
/** Cantos da tela, em pixels da foto do notebook. */
const TELA_NA_FOTO: Quadro = [
  [367.6, 35.7],
  [900.7, 47.8],
  [860.4, 451.6],
  [324.9, 399.2],
]
const TELA = { largura: 420, altura: 281 }

const emPorcento = (valor: number) => `${Math.round(valor * 100)}%`

type NotebookNaMesaProps = {
  elementos: ElementoDaPagina[]
  diagnostico: Diagnostico
}

function NotebookNaMesa({ elementos, diagnostico }: NotebookNaMesaProps) {
  const { portal, semEndereco, semNome, leitura, minimo, menuFechado } =
    textosDoTeste
  const { candidatos, escolhido, motivo, noEndereco } = diagnostico
  const moldura = useRef<HTMLDivElement>(null)
  const tela = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const elMoldura = moldura.current
    const elTela = tela.current
    if (!elMoldura || !elTela) return
    const encaixar = () => {
      const escala = elMoldura.offsetWidth / FOTO.largura
      const cantos = TELA_NA_FOTO.map(
        ([x, y]) => [x * escala, y * escala] as const,
      ) as unknown as Quadro
      elTela.style.transform = transformar(
        retangulo(0, 0, TELA.largura, TELA.altura),
        cantos,
      )
    }
    const observador = new ResizeObserver(encaixar)
    observador.observe(elMoldura)
    encaixar()
    return () => observador.disconnect()
  }, [])

  const empatados =
    motivo === 'empate' ? candidatos.slice(0, 2).map((c) => c.elemento) : []
  const itens = elementos.map((elemento) => {
    const nota = candidatos.find((c) => c.elemento === elemento)?.nota ?? 0
    if (elemento === escolhido)
      return {
        elemento,
        nota,
        contorno: 'outline-mark-dark',
        texto: 'text-mark',
        ponto: 'fill-mark',
      }
    if (empatados.includes(elemento))
      return {
        elemento,
        nota,
        contorno: 'outline-[#B45A0A] outline-dashed',
        texto: 'text-mark-warm',
        ponto: 'fill-mark-warm',
      }
    return {
      elemento,
      nota,
      contorno:
        elemento === noEndereco ? 'outline-[#C4281B]' : 'outline-transparent',
      texto: 'text-text',
      ponto: 'fill-text-muted',
    }
  })
  const descricao = itens
    .map(({ elemento, nota }) => `${elemento.texto.trim() || semNome}, ${emPorcento(nota)}`)
    .join('; ')

  return (
    <div
      aria-label={`${leitura}: ${descricao}.`}
      className="relative aspect-[932/598] w-full"
      ref={moldura}
      role="img"
    >
      {/* O cenário sobe pela abertura da página; a mesa fica na altura do notebook. */}
      <img
        alt=""
        className="pointer-events-none absolute left-[-138%] top-[-381.6%] -z-10 w-[324.8%] max-w-none opacity-[var(--site,1)]"
        height={1950}
        src={cenaMesa}
        width={1885}
      />
      {/* Sombra do notebook na mesa */}
      <div className="absolute bottom-[-3%] left-[3%] h-[16%] w-[92%] rounded-[50%] bg-black/70 blur-xl" />
      <img
        alt=""
        className="absolute inset-0 size-full brightness-[0.82]"
        height={FOTO.altura}
        loading="lazy"
        src={notebook}
        width={FOTO.largura}
      />

      <div
        aria-hidden="true"
        className="absolute left-0 top-0 flex origin-top-left flex-col overflow-hidden bg-[#DFE8E7] text-ink"
        ref={tela}
        style={{ width: TELA.largura, height: TELA.altura }}
      >
        <div className="flex-1 px-6 pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-xl font-semibold">{portal.titulo}</p>
            <p className="truncate text-xs text-muted">
              {portal.loja}, {portal.mes}
            </p>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-4">
            {itens.map(({ elemento, contorno }, i) => (
              <div className="min-w-0" key={i}>
                <p
                  className={`flex h-12 items-center justify-center rounded-[3px] border border-ink/30 bg-white px-1.5 text-center text-sm font-medium leading-[1.15] outline-2 outline-offset-2 transition-[outline-color] duration-300 [overflow-wrap:anywhere] ${contorno}`}
                >
                  <span className="line-clamp-2">{elemento.texto}</span>
                </p>
                <p className="mt-2 truncate text-[13px] text-muted">
                  {elemento.id ? `#${elemento.id}` : semEndereco}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-bg-900 px-6 pb-5 pt-3.5 text-text">
          <div className="flex justify-between text-[13px] text-text-muted">
            <p>{leitura}</p>
            <p>{minimo}</p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-4">
            {itens.map(({ nota, texto, ponto }, i) => (
              <div key={i}>
                <p
                  className={`text-[26px] font-medium leading-none tabular-nums ${texto}`}
                >
                  {emPorcento(nota)}
                </p>
                <div className="mt-2">
                  <NotaEmPontos cor={ponto} nota={nota} />
                </div>
              </div>
            ))}
            {itens.length === 1 && (
              <p className="col-span-2 text-sm leading-snug text-text-muted">
                {menuFechado}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotebookNaMesa
