import { useId } from 'react'
import { conteudoLanding } from '../../content/landing'

type LogoProps = {
  variante?: 'clara' | 'escura'
  compacto?: boolean
  decorativo?: boolean
  tamanho?: 'padrao' | 'cabecalho' | 'grande' | 'mini'
}

const tamanhosIcone: Record<NonNullable<LogoProps['tamanho']>, string> = {
  mini: 'h-8 w-8',
  padrao: 'h-9 w-9',
  cabecalho: 'h-10 w-10',
  grande: 'h-16 w-16 sm:h-[4.75rem] sm:w-[4.75rem] xl:h-[5.5rem] xl:w-[5.5rem]',
}

function Logo({
  variante = 'escura',
  compacto = false,
  decorativo = false,
  tamanho = 'padrao',
}: LogoProps) {
  const maskId = `logo-shield-mask-${useId().replace(/:/g, '')}`
  const corTexto = variante === 'clara' ? 'text-ink' : 'text-text'
  const corFoco =
    variante === 'clara'
      ? 'focus-visible:outline-brand'
      : 'focus-visible:outline-accent'
  const corIcone = variante === 'clara' ? 'text-brand' : 'text-accent'

  const conteudo = (
    <>
      <svg
        aria-hidden="true"
        className={`shrink-0 ${corIcone} ${tamanhosIcone[tamanho]}`}
        fill="none"
        viewBox="0 0 64 64"
      >
        <defs>
          <mask id={maskId}>
            <rect fill="white" height="64" width="64" x="0" y="0" />
            <path
              d="m26 42 6.5 6.5L56 25"
              stroke="black"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="9.5"
            />
          </mask>
        </defs>
        <path
          d="M32 5.5 53 13.5v14.2c0 12.6-8.4 22.8-21 30.3C19.4 50.5 11 40.3 11 27.7V13.5l21-8Z"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <path
          d="M32 5.5 53 13.5v14.2c0 12.6-8.4 22.8-21 30.3C19.4 50.5 11 40.3 11 27.7V13.5l21-8Z"
          mask={`url(#${maskId})`}
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="4.2"
        />
        <path
          d="m24.5 22-6.2 6.2 6.2 6.2m15-12.4 6.2 6.2-6.2 6.2m-4.8-14.6-5.4 16.8"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.5"
        />
        <path
          d="m26.5 42 6 6L55 25.5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4.4"
        />
      </svg>
      {!compacto && (
        <span
          className={`font-bold tracking-tight ${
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
      href={conteudoLanding.logoHref}
    >
      {conteudo}
    </a>
  )
}

export default Logo
