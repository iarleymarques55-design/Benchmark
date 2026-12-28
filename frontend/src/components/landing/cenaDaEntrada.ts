import { retangulo, transformar, type Quadro } from './perspectiva'
import { limitar } from './pontos'

/** Contas da câmera que sai da mesa e entra na tela do monitor. */

export const TAMANHO_DA_FOTO = { largura: 1600, altura: 1200 }

/** Cantos da tela do monitor, em pixels da foto. Trocou a foto, meça de novo. */
const TELA_NA_FOTO: Quadro = [
  [398.6, 125.2],
  [1363.8, 284.2],
  [1381.4, 821.2],
  [383.6, 810.4],
]
/** Área do monitor com a moldura, que precisa caber na janela no começo. */
const MONITOR = { centroX: 880, centroY: 470, largura: 1040, altura: 745 }
const PROPORCAO_DA_TELA = 16 / 9

/** Em segundos. */
export const TEMPOS = {
  carga: { inicio: 0.45, fim: 2.45 },
  camera: { inicio: 2.5, fim: 4.1 },
  /** Quando os pontos começam a formar o símbolo. */
  liberarPontos: 3.2,
}

/** Posição da foto na janela, com o monitor inteiro à vista. */
function enquadrarFoto(largura: number, altura: number) {
  const foto = TAMANHO_DA_FOTO
  const escala = Math.min(
    Math.max(largura / foto.largura, altura / foto.altura),
    (largura * 0.94) / MONITOR.largura,
    (altura * 0.92) / MONITOR.altura,
  )
  const encaixar = (janela: number, tamanho: number, centro: number) => {
    const posicao = janela / 2 - centro * escala
    const sobra = janela - tamanho * escala
    return sobra < 0 ? limitar(posicao, sobra, 0) : posicao
  }
  return {
    escala,
    x: encaixar(largura, foto.largura, MONITOR.centroX),
    y: encaixar(altura, foto.altura, MONITOR.centroY),
  }
}

/** Menor área com a proporção do monitor que cobre a janela inteira. */
export function medirTela(largura: number, altura: number) {
  const larguraDaTela = Math.max(largura, altura * PROPORCAO_DA_TELA)
  const alturaDaTela = larguraDaTela / PROPORCAO_DA_TELA
  return {
    largura: larguraDaTela,
    altura: alturaDaTela,
    x: (largura - larguraDaTela) / 2,
    y: (altura - alturaDaTela) / 2,
  }
}

const cubica = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2)
const parte = (tempo: number, inicio: number, fim: number) =>
  limitar((tempo - inicio) / (fim - inicio))

/** Tudo o que a cena precisa para ser desenhada em um instante. */
export function calcularCena(tempo: number, largura: number, altura: number) {
  const { carga, camera } = TEMPOS
  const foto = enquadrarFoto(largura, altura)
  const tela = medirTela(largura, altura)
  const destino = retangulo(tela.x, tela.y, tela.largura, tela.altura)
  const avanco = cubica(parte(tempo, camera.inicio, camera.fim))
  // A câmera já chega perto bem devagar enquanto a tela carrega.
  const aproximacao = 1 + 0.035 * parte(tempo, 0, camera.fim)

  const cantos = TELA_NA_FOTO.map(([x, y], i) => {
    const naJanelaX = foto.x + x * foto.escala
    const naJanelaY = foto.y + y * foto.escala
    const deX = largura / 2 + (naJanelaX - largura / 2) * aproximacao
    const deY = altura / 2 + (naJanelaY - altura / 2) * aproximacao
    return [
      deX + (destino[i][0] - deX) * avanco,
      deY + (destino[i][1] - deY) * avanco,
    ] as const
  }) as unknown as Quadro

  return {
    foto: transformar(TELA_NA_FOTO, cantos),
    site: transformar(destino, cantos),
    tela: transformar(retangulo(0, 0, tela.largura, tela.altura), cantos),
    luzDaCena: parte(tempo, 0, 0.5),
    luzDaTela: parte(tempo, 0.3, 0.7),
    carregado: cubica(parte(tempo, carga.inicio, carga.fim)),
    opacidadeDaCarga: 1 - parte(tempo, camera.inicio + 0.15, camera.inicio + 0.65),
    opacidadeDoSite: parte(tempo, camera.inicio + 0.75, camera.fim - 0.1),
  }
}
