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
  const uid = useId().replace(/:/g, '')
  const maskId = `logo-shield-mask-${uid}`
  const gradId = `logo-shield-grad-${uid}`
  const corTexto = variante === 'clara' ? 'text-ink' : 'text-text'
  const corFoco =
    variante === 'clara'
      ? 'focus-visible:outline-brand'
      : 'focus-visible:outline-accent'
  const corIcone =
    variante === 'clara'
      ? 'text-brand'
      : 'text-accent drop-shadow-[0_0_10px_rgba(39,217,180,0.3)]'

  const conteudo = (
    <>
      <svg
        aria-hidden="true"
        className={`shrink-0 ${corIcone} ${tamanhosIcone[tamanho]}`}
        fill="none"
        viewBox="0 0 64 64"
      >
        <defs>
          <linearGradient id={gradId} x1="12" x2="52" y1="8" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor={variante === 'clara' ? '#149B88' : '#8CF6E0'} />
            <stop offset="1" stopColor={variante === 'clara' ? '#09584E' : '#1BC5A3'} />
          </linearGradient>
          <mask id={maskId}>
            <rect fill="white" height="64" width="64" x="0" y="0" />
            <path
              d="m27 42.5 6 6L55 26.5"
              stroke="black"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="9.5"
            />
          </mask>
        </defs>
        <path
          d="M32 6 52 13.5v14.2c0 12.4-8.2 22.3-20 29.8C20.2 50 12 40.1 12 27.7V13.5L32 6Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.14"
        />
        <path
          d="M32 6 52 13.5v14.2c0 12.4-8.2 22.3-20 29.8C20.2 50 12 40.1 12 27.7V13.5L32 6Z"
          mask={`url(#${maskId})`}
          stroke={`url(#${gradId})`}
          strokeLinejoin="round"
          strokeWidth="3.8"
        />
        <path
          d="m24 21.5-5.5 5.5 5.5 5.5m16-11 5.5 5.5-5.5 5.5m-5.2-13.2-5.6 15.4"
          stroke={`url(#${gradId})`}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3.2"
        />
        <path
          d="m27 42.5 6 6L55 26.5"
          stroke={`url(#${gradId})`}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4.2"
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
