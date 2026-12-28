/** Peças em comum dos desenhos feitos de pontos. */

export type Cor = readonly number[]

export const VERDE: Cor = [43, 213, 118]
export const BRANCO: Cor = [238, 247, 241]
export const LARANJA: Cor = [255, 154, 61]

const TONS_POR_RAMPA = 17

export const limitar = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v))

export const suavizar = (v: number) => {
  const p = limitar(v)
  return p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2
}

export const desacelerar = (v: number) => 1 - (1 - limitar(v)) ** 4

/** Sorteio com semente: redimensionar a janela não embaralha os pontos. */
export function criarSorteio(semente: number) {
  let estado = semente
  return () => {
    estado = (estado + 0x6d2b79f5) | 0
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Número aleatório em torno de zero, com mais chance de cair perto dele. */
export const sortearNormal = (sortear: () => number) =>
  Math.sqrt(-2 * Math.log(1 - sortear())) * Math.cos(2 * Math.PI * sortear())

export function criarRampa(de: Cor, para: Cor) {
  return Array.from({ length: TONS_POR_RAMPA }, (_, i) => {
    const p = i / (TONS_POR_RAMPA - 1)
    const [r, g, b] = de.map((v, canal) =>
      Math.round(v + (para[canal] - v) * p),
    )
    return `rgb(${r} ${g} ${b})`
  })
}

export const tomDaRampa = (rampa: string[], progresso: number) =>
  rampa[Math.round(limitar(progresso) * (TONS_POR_RAMPA - 1))]

export type Area = { x0: number; y0: number; x1: number; y1: number }

export const contem = (a: Area, x: number, y: number) =>
  x > a.x0 && x < a.x1 && y > a.y0 && y < a.y1

/** Posição na página sem contar transformações, como a câmera da entrada. */
function posicaoNoLayout(el: HTMLElement) {
  let x = 0
  let y = 0
  let atual: Element | null = el
  while (atual instanceof HTMLElement) {
    x += atual.offsetLeft
    y += atual.offsetTop
    atual = atual.offsetParent
  }
  return { x, y }
}

/** Posição de um elemento em relação ao canvas. */
export function areaNoCanvas(
  canvas: HTMLCanvasElement,
  el: HTMLElement,
  folga = 0,
): Area {
  const pai = canvas.offsetParent
  const base =
    pai instanceof HTMLElement ? posicaoNoLayout(pai) : { x: 0, y: 0 }
  const { x, y } = posicaoNoLayout(el)
  const x0 = x - base.x
  const y0 = y - base.y
  return {
    x0: x0 - folga,
    y0: y0 - folga,
    x1: x0 + el.offsetWidth + folga,
    y1: y0 + el.offsetHeight + folga,
  }
}

/** Ajusta a resolução do canvas à tela e devolve o tamanho em pixels de CSS. */
export function ajustarCanvas(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
) {
  const largura = canvas.offsetWidth
  const altura = canvas.offsetHeight
  const densidade = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(largura * densidade)
  canvas.height = Math.round(altura * densidade)
  ctx.setTransform(densidade, 0, 0, densidade, 0, 0)
  return { largura, altura }
}

export function pintarPonto(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  raio: number,
) {
  ctx.beginPath()
  ctx.arc(x, y, raio, 0, Math.PI * 2)
  ctx.fill()
}

/** Avisa quando o elemento entra ou sai da tela. */
export function observarTela(
  el: Element,
  aoMudar: (visivel: boolean) => void,
) {
  const observador = new IntersectionObserver(([entrada]) =>
    aoMudar(entrada.isIntersecting),
  )
  observador.observe(el)
  return () => observador.disconnect()
}
