import { NOTA_MINIMA } from './motorDeSimilaridade'

const TOTAL_DE_PONTOS = 12

type NotaEmPontosProps = {
  /** De 0 a 1. */
  nota: number
  cor: string
  corVazia?: string
  corDoMinimo?: string
}

/** A nota de um elemento, com um traço marcando o mínimo para o motor aceitar. */
function NotaEmPontos({
  nota,
  cor,
  corVazia = 'fill-text/15',
  corDoMinimo = 'stroke-text-muted',
}: NotaEmPontosProps) {
  const minimo = NOTA_MINIMA * TOTAL_DE_PONTOS * 10
  return (
    <svg
      aria-hidden="true"
      className="block w-full"
      viewBox={`0 0 ${TOTAL_DE_PONTOS * 10} 14`}
    >
      {Array.from({ length: TOTAL_DE_PONTOS }, (_, i) => (
        <circle
          className={`motion-safe:transition-[fill] motion-safe:duration-300 ${(i + 1) / TOTAL_DE_PONTOS <= nota + 1e-9 ? cor : corVazia}`}
          cx={i * 10 + 5}
          cy="7"
          key={i}
          r="3.4"
          style={{ transitionDelay: `${i * 25}ms` }}
        />
      ))}
      <line
        className={corDoMinimo}
        strokeWidth="1.2"
        x1={minimo}
        x2={minimo}
        y1="0"
        y2="14"
      />
    </svg>
  )
}

export default NotaEmPontos
