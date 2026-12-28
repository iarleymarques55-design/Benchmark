import { formaDaLogo } from '../ui/formaDaLogo'
import {
  ajustarCanvas,
  areaNoCanvas,
  BRANCO,
  contem,
  criarRampa,
  criarSorteio,
  desacelerar,
  LARANJA,
  limitar,
  observarTela,
  pintarPonto,
  sortearNormal,
  suavizar,
  tomDaRampa,
  VERDE,
} from './pontos'

/** Segundo em que cada uma das 4 camadas do reparo começa. */
const INICIO_DAS_ETAPAS = [0, 1, 2.3, 4.05]
const FIM = 5
/** Os pontos param de flutuar entre este segundo e o FIM; depois só reagem ao mouse. */
const INICIO_DA_CALMA = 3.4
/** Enquanto espera, os pontos flutuam sem passar da primeira etapa. */
const LIMITE_DA_ESPERA = 0.95
/** Vistos de longe, dentro do monitor, os pontos precisam ser maiores. */
const AUMENTO_NA_ESPERA = 1.75
/** Quando o endereço antigo falha e quando a peça verde encaixa. */
const QUEBRA = 2.3
const CONSERTO = 4.5
const RAIO_DO_PONTEIRO = 95

export type FaseDoConserto = 'salvo' | 'quebrado' | 'consertado'

type Ponto = {
  casaX: number
  casaY: number
  alvoX: number
  alvoY: number
  tipo: 'corpo' | 'peca' | 'solto'
  raio: number
  rampa: string[]
  fase: number
  atraso: number
  curva: number
  varredura: number
  desvioX: number
  desvioY: number
  velX: number
  velY: number
}

type Opcoes = {
  canvas: HTMLCanvasElement
  /** Área onde o símbolo se forma. */
  alvo: HTMLElement
  /** Áreas com texto, onde nenhum ponto deve nascer. */
  evitar: HTMLElement[]
  movimentoReduzido: boolean
  /** Segundo da animação em que ela começa. */
  inicio?: number
  /** Se falso, a animação para quando o símbolo fica pronto. */
  continuo?: boolean
  aoMudarFase?: (fase: FaseDoConserto) => void
}

export type SimulacaoDePontos = {
  definirEsperando: (esperando: boolean) => void
  destruir: () => void
}

export function criarSimulacaoDePontos({
  canvas,
  alvo,
  evitar,
  movimentoReduzido,
  inicio = 0,
  continuo = true,
  aoMudarFase,
}: Opcoes): SimulacaoDePontos {
  const contexto = canvas.getContext('2d')
  if (!contexto) {
    aoMudarFase?.('consertado')
    return {
      definirEsperando: () => {},
      destruir: () => {},
    }
  }
  const ctx = contexto

  let pontos: Ponto[] = []
  let largura = 0
  let altura = 0
  let escala = 1
  let tempo = movimentoReduzido ? FIM : inicio
  let balanco = tempo
  let esperando = false
  let aumento = 1
  let ultimoQuadro = 0
  let quadro = 0
  let visivel = false
  let faseAtual: FaseDoConserto | undefined
  const ponteiro = { x: -9999, y: -9999 }

  function montar() {
    ;({ largura, altura } = ajustarCanvas(canvas, ctx))
    if (!largura || !altura) return

    const caixa = areaNoCanvas(canvas, alvo)
    const textos = evitar.map((el) => areaNoCanvas(canvas, el, 14))
    const centroX = (caixa.x0 + caixa.x1) / 2
    const centroY = (caixa.y0 + caixa.y1) / 2
    escala = Math.min((caixa.x1 - caixa.x0) / 50, (caixa.y1 - caixa.y0) / 60)
    const tamanho = escala * 60

    const sortear = criarSorteio(26)
    const normal = () => sortearNormal(sortear)

    const sortearCasa = (espalhado: boolean) => {
      let x = 0
      let y = 0
      for (let tentativa = 0; tentativa < 14; tentativa++) {
        x = espalhado
          ? sortear() * largura
          : centroX + normal() * tamanho * 0.29
        y = espalhado ? sortear() * altura : centroY + normal() * tamanho * 0.27
        const dentro = x > 6 && x < largura - 6 && y > 6 && y < altura - 6
        const sobreTexto = textos.some((area) => contem(area, x, y))
        if (dentro && !sobreTexto) return { x, y }
      }
      return {
        x: caixa.x0 + sortear() * (caixa.x1 - caixa.x0),
        y: caixa.y0 + sortear() * (caixa.y1 - caixa.y0),
      }
    }

    const novoPonto = (
      tipo: Ponto['tipo'],
      raio: number,
      destino?: { x: number; y: number },
    ): Ponto => {
      const casa = sortearCasa(tipo === 'solto' || sortear() < 0.24)
      const sorte = sortear()
      const corInicial = sorte < 0.7 ? VERDE : sorte < 0.86 ? BRANCO : LARANJA
      const corFinal =
        tipo === 'corpo' ? BRANCO : tipo === 'peca' ? VERDE : corInicial
      return {
        casaX: casa.x,
        casaY: casa.y,
        alvoX: destino?.x ?? casa.x,
        alvoY: destino?.y ?? casa.y,
        tipo,
        raio,
        rampa: criarRampa(corInicial, corFinal),
        fase: sortear() * Math.PI * 2,
        atraso: sortear() * 0.45,
        curva: (sortear() - 0.5) * 0.5,
        varredura: casa.x / largura,
        desvioX: 0,
        desvioY: 0,
        velX: 0,
        velY: 0,
      }
    }

    const sonda = document.createElement('canvas').getContext('2d')
    const formas = [
      { tipo: 'corpo', caminho: new Path2D(formaDaLogo.corpo) },
      { tipo: 'peca', caminho: new Path2D(formaDaLogo.peca) },
    ] as const
    const passo = limitar(tamanho / 48, 5.6, 9.5)
    const raio = passo * 0.36
    pontos = []

    const quantidadeSolta = Math.round(limitar((largura * altura) / 5200, 60, 240))
    for (let i = 0; i < quantidadeSolta; i++) {
      pontos.push(novoPonto('solto', raio * (0.45 + sortear() * 0.4)))
    }

    const passoY = (passo * Math.sqrt(3)) / 2 / escala
    const passoX = passo / escala
    for (let linha = 0, y = 4.3; y < 60.2; y += passoY, linha++) {
      for (let x = 9.9 + (linha % 2) * (passoX / 2); x < 55; x += passoX) {
        const forma = formas.find((f) => sonda?.isPointInPath(f.caminho, x, y))
        if (!forma) continue
        pontos.push(
          novoPonto(forma.tipo, raio, {
            x: centroX + (x - 32) * escala,
            y: centroY + (y - 32) * escala,
          }),
        )
      }
    }
  }

  function desenhar(dt: number) {
    ctx.clearRect(0, 0, largura, altura)

    const encaixe = desacelerar((tempo - INICIO_DAS_ETAPAS[3]) / 0.75)
    const folgaDaPeca = (1 - encaixe) * escala * 11
    const flutuar = movimentoReduzido
      ? 0
      : 1 - suavizar((tempo - INICIO_DA_CALMA) / (FIM - INICIO_DA_CALMA))

    for (const p of pontos) {
      const chegada = suavizar(
        (tempo - INICIO_DAS_ETAPAS[2] - p.atraso) / 1.25,
      )
      const achado = limitar(
        (tempo - INICIO_DAS_ETAPAS[1] - p.varredura * 0.8) / 0.3,
      )
      const ondaX = Math.sin(balanco * 0.7 + p.fase) * flutuar
      const ondaY = Math.cos(balanco * 0.6 + p.fase * 1.7) * flutuar

      let x = p.casaX + ondaX * 7
      let y = p.casaY + ondaY * 7
      let opacidade = 0.8
      let raio = p.raio

      if (p.tipo === 'solto') {
        opacidade = 0.7 - achado * 0.35
      } else {
        const saida = p.tipo === 'peca' ? folgaDaPeca : 0
        const destinoX = p.alvoX + saida * 0.84 + ondaX * 0.7
        const destinoY = p.alvoY - saida * 0.54 + ondaY * 0.7
        const arco = Math.sin(Math.PI * chegada) * p.curva
        const dx = destinoX - x
        const dy = destinoY - y
        x += dx * chegada - dy * arco
        y += dy * chegada + dx * arco
        opacidade = 0.62 + achado * 0.38
        raio *= 0.72 + Math.max(chegada, achado * 0.45) * 0.28
      }

      if (dt > 0) {
        const px = x + p.desvioX - ponteiro.x
        const py = y + p.desvioY - ponteiro.y
        const distancia = Math.hypot(px, py)
        let forcaX = -90 * p.desvioX - 13 * p.velX
        let forcaY = -90 * p.desvioY - 13 * p.velY
        if (distancia < RAIO_DO_PONTEIRO && distancia > 0.01) {
          const empurrao = (1 - distancia / RAIO_DO_PONTEIRO) ** 2 * 3600
          forcaX += (px / distancia) * empurrao
          forcaY += (py / distancia) * empurrao
        }
        p.velX += forcaX * dt
        p.velY += forcaY * dt
        p.desvioX += p.velX * dt
        p.desvioY += p.velY * dt
      }

      ctx.globalAlpha = opacidade
      ctx.fillStyle = tomDaRampa(p.rampa, chegada)
      pintarPonto(ctx, x + p.desvioX, y + p.desvioY, raio * aumento)
    }
    ctx.globalAlpha = 1
  }

  const terminou = () => !continuo && tempo > FIM

  function informarFase() {
    const fase =
      tempo >= CONSERTO ? 'consertado' : tempo >= QUEBRA ? 'quebrado' : 'salvo'
    if (fase === faseAtual) return
    faseAtual = fase
    aoMudarFase?.(fase)
  }

  function animar(agora: number) {
    // O horário do primeiro quadro pode ser anterior ao performance.now() do início.
    const passou = limitar((agora - ultimoQuadro) / 1000, 0, 0.25)
    ultimoQuadro = agora
    balanco += passou
    tempo = esperando
      ? Math.min(tempo + passou, LIMITE_DA_ESPERA)
      : tempo + passou
    if (!esperando) aumento += (1 - aumento) * Math.min(passou * 3.5, 1)
    informarFase()
    // Passo curto na física do ponteiro, para a mola não disparar em quadros lentos.
    desenhar(Math.min(passou, 1 / 30))
    quadro = terminou() ? 0 : requestAnimationFrame(animar)
  }

  function atualizarExecucao() {
    cancelAnimationFrame(quadro)
    quadro = 0
    if (movimentoReduzido || !visivel || terminou()) return
    ultimoQuadro = performance.now()
    quadro = requestAnimationFrame(animar)
  }

  function moverPonteiro(evento: PointerEvent) {
    if (evento.pointerType !== 'mouse' || esperando) return
    const area = canvas.getBoundingClientRect()
    ponteiro.x = evento.clientX - area.left
    ponteiro.y = evento.clientY - area.top
  }

  function soltarPonteiro() {
    ponteiro.x = -9999
    ponteiro.y = -9999
  }

  const observadorDeTamanho = new ResizeObserver(() => {
    montar()
    desenhar(0)
  })
  for (const el of [canvas, alvo, ...evitar]) observadorDeTamanho.observe(el)

  const pararDeObservar = observarTela(canvas, (naTela) => {
    visivel = naTela
    atualizarExecucao()
  })

  if (continuo && !movimentoReduzido) {
    window.addEventListener('pointermove', moverPonteiro, { passive: true })
    document.documentElement.addEventListener('pointerleave', soltarPonteiro)
  }

  montar()
  informarFase()
  desenhar(0)

  return {
    definirEsperando(novoValor) {
      esperando = novoValor
      if (esperando) aumento = AUMENTO_NA_ESPERA
    },
    destruir() {
      cancelAnimationFrame(quadro)
      observadorDeTamanho.disconnect()
      pararDeObservar()
      window.removeEventListener('pointermove', moverPonteiro)
      document.documentElement.removeEventListener(
        'pointerleave',
        soltarPonteiro,
      )
    },
  }
}
