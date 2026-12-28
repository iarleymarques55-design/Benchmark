/**
 * A mesma conta das camadas 1 e 2 do motor, para a demonstração rodar no navegador.
 * Origem: backend/app/services/engine/matcher.py e locator.py. Mudou lá, mude aqui.
 */

const PESOS = { texto: 0.5, vizinhos: 0.2, papel: 0.15 }
export const NOTA_MINIMA = 0.75
export const FOLGA_MINIMA = 0.05
const TEXTO_MINIMO_PELO_ENDERECO = 0.6
const PAPEIS_CLICAVEIS = ['button', 'link', 'menuitem', 'tab', 'option', 'generic']

export type ElementoDaPagina = {
  id?: string
  texto: string
  papel: 'button' | 'menuitem'
  /** É o botão que o teste queria, mesmo que tenha mudado. */
  certo?: boolean
}

export type AlvoGravado = {
  id: string
  texto: string
  papel: string
  vizinhos: string[]
}

export type Candidato = {
  elemento: ElementoDaPagina
  nota: number
  /** De 0 a 1, quanto cada sinal combinou com o gravado. */
  sinais: { texto: number; vizinhos: number; papel: number }
}

/** Maior trecho em comum, com o mesmo desempate do SequenceMatcher do Python. */
function maiorTrecho(
  a: string[],
  b: string[],
  [aIni, aFim, bIni, bFim]: number[],
) {
  let melhor = { i: aIni, j: bIni, tamanho: 0 }
  let anteriores = new Map<number, number>()
  for (let i = aIni; i < aFim; i++) {
    const atuais = new Map<number, number>()
    for (let j = bIni; j < bFim; j++) {
      if (a[i] !== b[j]) continue
      const tamanho = (anteriores.get(j - 1) ?? 0) + 1
      atuais.set(j, tamanho)
      if (tamanho > melhor.tamanho)
        melhor = { i: i - tamanho + 1, j: j - tamanho + 1, tamanho }
    }
    anteriores = atuais
  }
  return melhor
}

export function semelhanca(primeiro: string, segundo: string) {
  const a = [...primeiro.trim().toLowerCase()]
  const b = [...segundo.trim().toLowerCase()]
  if (!a.length || !b.length) return 0

  let iguais = 0
  const faltam = [[0, a.length, 0, b.length]]
  while (faltam.length) {
    const area = faltam.pop()!
    const { i, j, tamanho } = maiorTrecho(a, b, area)
    if (!tamanho) continue
    iguais += tamanho
    faltam.push([area[0], i, area[2], j], [i + tamanho, area[1], j + tamanho, area[3]])
  }
  return (2 * iguais) / (a.length + b.length)
}

function semelhancaDosVizinhos(gravados: string[], atuais: string[]) {
  if (!atuais.length) return 0
  const soma = gravados.reduce(
    (total, vizinho) =>
      total + Math.max(...atuais.map((atual) => semelhanca(vizinho, atual))),
    0,
  )
  return soma / gravados.length
}

function semelhancaDoPapel(gravado: string, atual: string) {
  if (gravado === atual) return 1
  return PAPEIS_CLICAVEIS.includes(gravado) && PAPEIS_CLICAVEIS.includes(atual)
    ? 0.7
    : 0
}

/** Camada 2: dá uma nota a cada elemento visível, da maior para a menor. */
export function darNotas(alvo: AlvoGravado, elementos: ElementoDaPagina[]) {
  const pesoTotal = PESOS.texto + PESOS.vizinhos + PESOS.papel
  return elementos
    .map((elemento): Candidato => {
      const vizinhos = elementos
        .filter((outro) => outro !== elemento && outro.texto.trim())
        .map((outro) => outro.texto)
        .slice(0, 4)
      const sinais = {
        texto: semelhanca(alvo.texto, elemento.texto),
        vizinhos: semelhancaDosVizinhos(alvo.vizinhos, vizinhos),
        papel: semelhancaDoPapel(alvo.papel, elemento.papel),
      }
      const nota =
        (PESOS.texto * sinais.texto +
          PESOS.vizinhos * sinais.vizinhos +
          PESOS.papel * sinais.papel) /
        pesoTotal
      return { elemento, nota, sinais }
    })
    .sort((a, b) => b.nota - a.nota)
}

/** Camada 1: procura pelo nome exato e, depois, pelo endereço gravado. */
function procurarPeloGravado(alvo: AlvoGravado, elementos: ElementoDaPagina[]) {
  const mesmoNome = elementos.filter((el) => el.texto.trim() === alvo.texto)
  if (mesmoNome.length === 1) return { achado: mesmoNome[0] }
  const noEndereco = elementos.find((el) => el.id === alvo.id)
  if (!noEndereco) return {}
  return semelhanca(alvo.texto, noEndereco.texto) >= TEXTO_MINIMO_PELO_ENDERECO
    ? { achado: noEndereco }
    : { recusado: noEndereco }
}

export type Diagnostico = {
  candidatos: Candidato[]
  /** O que está hoje no endereço gravado: é nele que um teste comum clica. */
  noEndereco?: ElementoDaPagina
  /** Estava no endereço gravado, mas o motor viu que é outro botão. */
  recusado?: ElementoDaPagina
  escolhido?: ElementoDaPagina
  motivo: 'gravado' | 'semelhante' | 'empate' | 'nota-baixa'
}

export function diagnosticar(
  alvo: AlvoGravado,
  elementos: ElementoDaPagina[],
): Diagnostico {
  const candidatos = darNotas(alvo, elementos)
  const noEndereco = elementos.find((el) => el.id === alvo.id)
  const { achado, recusado } = procurarPeloGravado(alvo, elementos)
  const base = { candidatos, noEndereco, recusado }
  if (achado) return { ...base, escolhido: achado, motivo: 'gravado' }

  const [primeiro, segundo] = candidatos
  if (!primeiro || primeiro.nota < NOTA_MINIMA)
    return { ...base, motivo: 'nota-baixa' }
  if (segundo && primeiro.nota - segundo.nota < FOLGA_MINIMA)
    return { ...base, motivo: 'empate' }
  return { ...base, escolhido: primeiro.elemento, motivo: 'semelhante' }
}
