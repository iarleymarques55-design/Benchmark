import { SkipForward } from 'lucide-react'
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from 'react'
import cenaMonitor from '../../assets/cena-monitor.webp'
import { conteudoLanding } from '../../content/landing'
import {
  calcularCena,
  medirTela,
  TAMANHO_DA_FOTO,
  TEMPOS,
} from './cenaDaEntrada'
import {
  ajustarCanvas,
  BRANCO,
  criarSorteio,
  LARANJA,
  limitar,
  pintarPonto,
  VERDE,
} from './pontos'

/** Se a foto demorar mais que isso, o site abre sem a entrada. */
const ESPERA_MAXIMA_MS = 3000

type EntradaProps = {
  ativa: boolean
  /** Hora de os pontos começarem a formar o símbolo. */
  aoLiberarPontos: () => void
  aoTerminar: () => void
  children: ReactNode
}

/** Pontos soltos nas sobras da tela que ficam fora da janela. */
function pintarFundo(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const { largura, altura } = ajustarCanvas(canvas, ctx)
  const sortear = criarSorteio(7)
  ctx.globalAlpha = 0.7
  for (let i = 0; i < (largura * altura) / 5200; i++) {
    const sorte = sortear()
    const cor = sorte < 0.7 ? VERDE : sorte < 0.86 ? BRANCO : LARANJA
    ctx.fillStyle = `rgb(${cor.join(' ')})`
    pintarPonto(
      ctx,
      sortear() * largura,
      sortear() * altura,
      2.4 + sortear() * 2,
    )
  }
}

/** Mostra o site dentro de um monitor e leva a câmera até entrar na tela. */
function Entrada({
  ativa,
  aoLiberarPontos,
  aoTerminar,
  children,
}: EntradaProps) {
  const palco = useRef<HTMLDivElement>(null)
  const foto = useRef<HTMLImageElement>(null)
  const fundo = useRef<HTMLCanvasElement>(null)
  const site = useRef<HTMLDivElement>(null)
  const carga = useRef<HTMLDivElement>(null)
  const numero = useRef<HTMLSpanElement>(null)
  const linha = useRef<HTMLDivElement>(null)

  // Reserva a barra de rolagem, para a página não mudar de largura no fim.
  useLayoutEffect(() => {
    if (!ativa) return
    const raiz = document.documentElement
    const restauracao = history.scrollRestoration
    history.scrollRestoration = 'manual'
    raiz.style.overflowY = 'scroll'
    window.scrollTo(0, 0)
    return () => {
      raiz.style.overflowY = ''
      history.scrollRestoration = restauracao
    }
  }, [ativa])

  useLayoutEffect(() => {
    if (
      !ativa ||
      !palco.current ||
      !foto.current ||
      !fundo.current ||
      !site.current ||
      !carga.current ||
      !numero.current ||
      !linha.current
    )
      return
    const elPalco = palco.current
    const elSite = site.current
    const elFoto = foto.current
    const elFundo = fundo.current
    const elCarga = carga.current
    const elNumero = numero.current
    const elLinha = linha.current

    let tempo = 0
    let ultimoQuadro = 0
    let quadro = 0
    let liberou = false
    let encerrada = false

    function desenhar() {
      const largura = elPalco.clientWidth
      const altura = elPalco.clientHeight
      const cena = calcularCena(tempo, largura, altura)
      elFoto.style.transform = cena.foto
      elFoto.style.opacity = String(cena.luzDaCena)
      elSite.style.transform = cena.site
      elSite.style.opacity = String(cena.luzDaTela)
      elPalco.style.setProperty('--site', String(cena.opacidadeDoSite))
      elFundo.style.transform = cena.tela
      elFundo.style.opacity = String(cena.luzDaTela)
      elCarga.style.transform = cena.tela
      elCarga.style.opacity = String(cena.luzDaTela * cena.opacidadeDaCarga)
      elNumero.textContent = String(Math.round(cena.carregado * 100)).padStart(
        3,
        '0',
      )
      elLinha.style.transform = `scaleX(${cena.carregado})`
    }

    function medir() {
      const tela = medirTela(elPalco.clientWidth, elPalco.clientHeight)
      for (const el of [elFundo, elCarga]) {
        el.style.width = `${tela.largura}px`
        el.style.height = `${tela.altura}px`
      }
      pintarFundo(elFundo)
      desenhar()
    }

    function animar(agora: number) {
      tempo += limitar((agora - ultimoQuadro) / 1000, 0, 0.1)
      ultimoQuadro = agora
      if (!liberou && tempo >= TEMPOS.liberarPontos) {
        liberou = true
        aoLiberarPontos()
      }
      if (tempo >= TEMPOS.camera.fim) {
        aoTerminar()
        return
      }
      desenhar()
      quadro = requestAnimationFrame(animar)
    }

    const observador = new ResizeObserver(medir)
    observador.observe(elPalco)
    medir()

    const limite = window.setTimeout(aoTerminar, ESPERA_MAXIMA_MS)
    elFoto.decode().then(
      () => {
        if (encerrada) return
        clearTimeout(limite)
        ultimoQuadro = performance.now()
        quadro = requestAnimationFrame(animar)
      },
      () => {
        if (!encerrada) aoTerminar()
      },
    )

    return () => {
      encerrada = true
      clearTimeout(limite)
      cancelAnimationFrame(quadro)
      observador.disconnect()
      elSite.removeAttribute('style')
      elPalco.removeAttribute('style')
    }
  }, [ativa, aoLiberarPontos, aoTerminar])

  // Quem tenta rolar ou aperta Esc quer ver o site logo.
  useEffect(() => {
    if (!ativa) return
    const sair = () => aoTerminar()
    const sairComEsc = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') aoTerminar()
    }
    window.addEventListener('wheel', sair, { passive: true })
    window.addEventListener('touchmove', sair, { passive: true })
    window.addEventListener('keydown', sairComEsc)
    return () => {
      window.removeEventListener('wheel', sair)
      window.removeEventListener('touchmove', sair)
      window.removeEventListener('keydown', sairComEsc)
    }
  }, [ativa, aoTerminar])

  function pularEntrada() {
    aoTerminar()
    // O botão some: o foco segue para o título, já com o site liberado.
    requestAnimationFrame(() =>
      document
        .querySelector<HTMLElement>('main h1')
        ?.focus({ preventScroll: true }),
    )
  }

  const camada = 'absolute left-0 top-0 origin-top-left will-change-transform'

  return (
    <div
      className={
        ativa ? 'relative isolate h-svh overflow-clip bg-bg-950' : undefined
      }
      ref={palco}
    >
      {ativa && (
        <img
          alt=""
          className={`${camada} max-w-none opacity-0`}
          fetchPriority="high"
          height={TAMANHO_DA_FOTO.altura}
          ref={foto}
          src={cenaMonitor}
          width={TAMANHO_DA_FOTO.largura}
        />
      )}
      {ativa && (
        <canvas
          aria-hidden="true"
          className={`${camada} bg-bg-900 opacity-0`}
          ref={fundo}
        />
      )}
      <div
        className={
          ativa ? `${camada} h-full w-full overflow-clip` : undefined
        }
        inert={ativa}
        ref={site}
      >
        {children}
      </div>
      {ativa && (
        <div
          aria-hidden="true"
          className={`${camada} pointer-events-none flex flex-col justify-end px-[3cqw] pb-[6cqh] opacity-0 [container-type:size]`}
          ref={carga}
        >
          <p className="flex items-start px-[3cqw] font-extrabold leading-[0.8] tracking-[-0.04em] tabular-nums text-text">
            <span className="text-[17cqh]" ref={numero}>
              000
            </span>
            <span className="ml-[0.6cqw] text-[4.5cqh] leading-none text-mark">
              %
            </span>
          </p>
          <div className="mx-[3cqw] mb-[6cqh] mt-[4cqh] h-[0.45cqh] overflow-hidden bg-text/15">
            <div
              className="h-full origin-left bg-gradient-to-r from-mark to-mark-warm"
              ref={linha}
            />
          </div>
        </div>
      )}
      {ativa && (
        <button
          className="fixed bottom-5 right-5 z-[70] inline-flex min-h-11 items-center gap-2 rounded-md border border-text-muted/45 bg-bg-950 px-4 text-[15px] font-medium text-text opacity-[calc(1-var(--site,0))] transition-colors hover:border-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mark sm:bottom-8 sm:right-8"
          onClick={pularEntrada}
          type="button"
        >
          {conteudoLanding.entrada.pular}
          <SkipForward aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  )
}

export default Entrada
