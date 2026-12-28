import { useEffect, useRef, type RefObject } from 'react'
import { useMovimentoReduzido } from '../../hooks/useMovimentoReduzido'
import {
  criarSimulacaoDePontos,
  type FaseDoConserto,
  type SimulacaoDePontos,
} from './simulacaoDePontos'

type CampoDePontosProps = {
  alvo: RefObject<HTMLElement | null>
  texto: RefObject<HTMLElement | null>
  /** Mantém os pontos espalhados até a página estar à vista. */
  esperando?: boolean
  inicio?: number
  continuo?: boolean
  aoMudarFase?: (fase: FaseDoConserto) => void
}

function CampoDePontos({
  alvo,
  texto,
  esperando = false,
  inicio,
  continuo,
  aoMudarFase,
}: CampoDePontosProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const simulacao = useRef<SimulacaoDePontos>(null)
  const movimentoReduzido = useMovimentoReduzido()

  useEffect(() => {
    if (!canvas.current || !alvo.current) return
    simulacao.current = criarSimulacaoDePontos({
      canvas: canvas.current,
      alvo: alvo.current,
      evitar: texto.current ? [texto.current] : [],
      movimentoReduzido,
      inicio,
      continuo,
      aoMudarFase,
    })
    return () => simulacao.current?.destruir()
  }, [alvo, texto, movimentoReduzido, inicio, continuo, aoMudarFase])

  useEffect(() => {
    simulacao.current?.definirEsperando(esperando)
  }, [esperando, movimentoReduzido])

  return (
    <canvas
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
      ref={canvas}
    />
  )
}

export default CampoDePontos
