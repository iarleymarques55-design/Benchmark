import { Image as ImageIcon } from 'lucide-react'
import { conteudoLanding } from '../../content/landing'

function SeloIlustracao() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-muted shadow-sm">
      <ImageIcon aria-hidden="true" className="size-3.5 text-brand" />
      {conteudoLanding.laptop.seloIlustracao}
    </span>
  )
}

export default SeloIlustracao
