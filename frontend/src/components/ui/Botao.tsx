import type { AnchorHTMLAttributes } from 'react'

type VarianteBotao = 'principal' | 'contornado'

type BotaoProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variante?: VarianteBotao
}

const variantes: Record<VarianteBotao, string> = {
  principal:
    'border border-accent/40 bg-gradient-to-r from-accent-600 to-accent-700 text-text shadow-[0_10px_28px_rgba(39,217,180,0.22)] hover:border-accent/70 hover:brightness-110',
  contornado:
    'border border-text-muted/35 bg-bg-800/40 text-text hover:border-accent hover:bg-accent/10',
}

function Botao({
  variante = 'principal',
  className = '',
  ...props
}: BotaoProps) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-[15px] font-semibold motion-safe:transition-all focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent ${variantes[variante]} ${className}`}
      {...props}
    />
  )
}

export default Botao
