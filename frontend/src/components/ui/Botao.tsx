import type { AnchorHTMLAttributes } from 'react'

type VarianteBotao = 'principal' | 'contornado'

type BotaoProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variante?: VarianteBotao
}

const variantes: Record<VarianteBotao, string> = {
  principal:
    'border border-mark bg-mark text-bg-950 hover:border-text hover:bg-text',
  contornado:
    'border border-text-muted/45 bg-bg-900 text-text hover:border-text hover:bg-bg-800',
}

function Botao({
  variante = 'principal',
  className = '',
  ...props
}: BotaoProps) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 py-2.5 text-[15px] font-semibold motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-mark ${variantes[variante]} ${className}`}
      {...props}
    />
  )
}

export default Botao
