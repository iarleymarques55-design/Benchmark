/** Encaixa um retângulo em outro visto em perspectiva, como uma tela em uma foto. */

type Canto = readonly [x: number, y: number]
/** Cantos na ordem: superior esquerdo, superior direito, inferior direito, inferior esquerdo. */
export type Quadro = readonly [Canto, Canto, Canto, Canto]
type Matriz = readonly number[]

export const retangulo = (x: number, y: number, l: number, a: number): Quadro => [
  [x, y],
  [x + l, y],
  [x + l, y + a],
  [x, y + a],
]

function doQuadradoUnitario([
  [x0, y0],
  [x1, y1],
  [x2, y2],
  [x3, y3],
]: Quadro): Matriz {
  const dx1 = x1 - x2
  const dy1 = y1 - y2
  const dx2 = x3 - x2
  const dy2 = y3 - y2
  const sx = x0 - x1 + x2 - x3
  const sy = y0 - y1 + y2 - y3
  const divisor = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / divisor
  const h = (dx1 * sy - sx * dy1) / divisor
  return [
    x1 - x0 + g * x1,
    x3 - x0 + h * x3,
    x0,
    y1 - y0 + g * y1,
    y3 - y0 + h * y3,
    y0,
    g,
    h,
    1,
  ]
}

const inverter = ([a, b, c, d, e, f, g, h, i]: Matriz): Matriz => [
  e * i - f * h,
  c * h - b * i,
  b * f - c * e,
  f * g - d * i,
  a * i - c * g,
  c * d - a * f,
  d * h - e * g,
  b * g - a * h,
  a * e - b * d,
]

const multiplicar = (m: Matriz, n: Matriz): Matriz =>
  Array.from({ length: 9 }, (_, i) => {
    const linha = Math.floor(i / 3) * 3
    const coluna = i % 3
    return (
      m[linha] * n[coluna] +
      m[linha + 1] * n[coluna + 3] +
      m[linha + 2] * n[coluna + 6]
    )
  })

/** `matrix3d` que leva os quatro cantos de um quadro para os do outro. */
export function transformar(de: Quadro, para: Quadro) {
  const m = multiplicar(
    doQuadradoUnitario(para),
    inverter(doQuadradoUnitario(de)),
  )
  const [a, b, c, d, e, f, g, h] = m.map((v) => v / m[8])
  return `matrix3d(${[a, d, 0, g, b, e, 0, h, 0, 0, 1, 0, c, f, 0, 1].map((v) => v.toFixed(9)).join()})`
}
