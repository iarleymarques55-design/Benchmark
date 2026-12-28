import { conteudoLanding } from '../../content/landing'
import { formaDaLogo } from './formaDaLogo'

type LogoProps = {
  variante?: 'clara' | 'escura'
  compacto?: boolean
  decorativo?: boolean
  tamanho?: 'padrao' | 'cabecalho' | 'grande' | 'mini'
  href?: string
}

const tamanhosIcone: Record<NonNullable<LogoProps['tamanho']>, string> = {
  mini: 'h-7',
  padrao: 'h-8',
  cabecalho: 'h-9',
  grande: 'h-14 sm:h-[4.25rem] xl:h-20',
}

function Logo({
  variante = 'escura',
  compacto = false,
  decorativo = false,
  tamanho = 'padrao',
  href = conteudoLanding.logoHref,
}: LogoProps) {
  const corTexto = variante === 'clara' ? 'text-ink' : 'text-text'
  const corFoco =
    variante === 'clara'
      ? 'focus-visible:outline-brand'
      : 'focus-visible:outline-mark'
  const corPeca = variante === 'clara' ? 'fill-mark-dark' : 'fill-mark'

  const conteudo = (
    <>
      <svg
        aria-hidden="true"
        className={`w-auto shrink-0 ${corTexto} ${tamanhosIcone[tamanho]}`}
        viewBox="9 3 46 58"
      >
        <path
          className="fill-current"
          d={formaDaLogo.corpo}
        />
        <path
          className={corPeca}
          d={formaDaLogo.peca}
        />
      </svg>
      {!compacto && (
        <span
          className={`font-sans font-extrabold tracking-[-0.03em] ${
            tamanho === 'cabecalho'
              ? 'text-xl sm:text-[1.375rem]'
              : 'text-lg sm:text-xl'
          } ${corTexto}`}
        >
          {conteudoLanding.marca}
        </span>
      )}
    </>
  )

  if (decorativo) {
    return (
      <span aria-hidden="true" className="inline-flex shrink-0 items-center">
        {conteudo}
      </span>
    )
  }

  return (
    <a
      aria-label={conteudoLanding.marca}
      className={`inline-flex items-center gap-2.5 rounded-lg ${corTexto} focus-visible:outline-2 focus-visible:outline-offset-4 ${corFoco}`}
      href={href}
    >
      {conteudo}
    </a>
  )
}

export default Logo
