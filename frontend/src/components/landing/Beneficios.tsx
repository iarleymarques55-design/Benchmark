import {
  ArrowRight,
  Code2,
  ShieldCheck,
  Star,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { conteudoLanding } from '../../content/landing'
import { GITHUB_URL } from '../../content/links'

type CardBeneficio = {
  titulo: string
  descricao: string
  icone: LucideIcon
  href: string
  externo?: boolean
  ariaLabel: string
}

const CARDS_ESQUERDA: CardBeneficio[] = [
  {
    titulo: 'Reparo inteligente',
    descricao: 'Detecta falhas e sugere correções em 4 camadas.',
    icone: Zap,
    href: '#como-funciona',
    ariaLabel: 'Ir para a seção Como funciona sobre Reparo inteligente',
  },
  {
    titulo: 'Benchmark real',
    descricao: 'Compare resultados com dados confiáveis.',
    icone: TrendingUp,
    href: GITHUB_URL,
    externo: true,
    ariaLabel: 'Abrir repositório no GitHub sobre Benchmark real',
  },
]

const CARDS_DIREITA: CardBeneficio[] = [
  {
    titulo: 'Mostra os erros também',
    descricao: 'Registra quando o reparo passou no elemento errado, o pior caso.',
    icone: ShieldCheck,
    href: GITHUB_URL,
    externo: true,
    ariaLabel: 'Abrir repositório no GitHub sobre Mostra os erros também',
  },
  {
    titulo: 'Código aberto',
    descricao: 'Código aberto e transparente.',
    icone: Code2,
    href: GITHUB_URL,
    externo: true,
    ariaLabel: 'Abrir repositório no GitHub sobre Código aberto',
  },
]

function CardBeneficioItem({ card }: { card: CardBeneficio }) {
  const Icon = card.icone

  return (
    <article className="group relative flex items-center gap-4 rounded-2xl border border-accent/30 bg-[#052325]/85 p-4 shadow-[0_0_24px_rgba(39,217,180,0.08)] backdrop-blur-sm transition-colors hover:border-accent/60 hover:bg-[#072B2E]/90 sm:p-5">
      {/* Brilho sutil no canto superior esquerdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-px -top-px h-12 w-12 rounded-tl-2xl border-l-2 border-t-2 border-accent/55 opacity-75 transition-opacity group-hover:opacity-100"
      />

      {/* Ícone */}
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-gradient-to-br from-[#0B4345] to-[#042123] text-accent shadow-[0_0_18px_rgba(39,217,180,0.22)] sm:size-14">
        <Icon aria-hidden="true" className="size-6 sm:size-7" strokeWidth={2} />
      </div>

      {/* Texto */}
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-bold leading-snug text-text sm:text-[17px]">
          {card.titulo}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-[13.5px]">
          {card.descricao}
        </p>
      </div>

      {/* Botão de seta */}
      <a
        aria-label={card.ariaLabel}
        className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-text-muted transition-colors hover:border-accent/60 hover:bg-accent/15 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        href={card.href}
        rel={card.externo ? 'noreferrer noopener' : undefined}
        target={card.externo ? '_blank' : undefined}
      >
        <ArrowRight aria-hidden="true" className="size-4" />
      </a>
    </article>
  )
}

function EscudoCentral() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72 lg:h-80 lg:w-80"
    >
      {/* Brilho radial de fundo */}
      <div className="landing-pulse-glow absolute inset-6 rounded-full bg-accent/20 blur-3xl" />

      <svg
        className="relative h-full w-full"
        fill="none"
        viewBox="0 0 320 320"
      >
        <defs>
          <linearGradient id="shield-body" x1="160" x2="160" y1="48" y2="215" gradientUnits="userSpaceOnUse">
            <stop stopColor="#27D9B4" stopOpacity="0.35" />
            <stop offset="1" stopColor="#052C2E" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="shield-stroke" x1="95" x2="225" y1="50" y2="210" gradientUnits="userSpaceOnUse">
            <stop stopColor="#B8FFF4" />
            <stop offset="1" stopColor="#1BC5A3" />
          </linearGradient>
          <linearGradient id="pedestal-top" x1="80" x2="240" y1="220" y2="260" gradientUnits="userSpaceOnUse">
            <stop stopColor="#146362" />
            <stop offset="1" stopColor="#042224" />
          </linearGradient>
        </defs>

        {/* Anéis em órbita */}
        <g className="landing-orbit-slow">
          <ellipse
            cx="160"
            cy="152"
            rx="126"
            ry="44"
            stroke="#27D9B4"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            transform="rotate(-16 160 152)"
          />
          <circle cx="278" cy="122" fill="#7DF0D7" r="4" />
          <circle cx="44" cy="182" fill="#27D9B4" r="3" />
        </g>

        <ellipse
          cx="160"
          cy="158"
          rx="108"
          ry="34"
          stroke="#7DF0D7"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          transform="rotate(14 160 158)"
        />

        {/* Pedestal em camadas */}
        <ellipse
          cx="160"
          cy="264"
          fill="#03181A"
          rx="86"
          ry="18"
          stroke="#1C6866"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path
          d="M84 242 v14 c0 9 34 16 76 16 s76-7 76-16 v-14"
          fill="#042224"
          stroke="#27D9B4"
          strokeOpacity="0.4"
          strokeWidth="1.2"
        />
        <ellipse
          cx="160"
          cy="242"
          fill="url(#pedestal-top)"
          rx="76"
          ry="15"
          stroke="#27D9B4"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <ellipse
          cx="160"
          cy="236"
          fill="#0A4546"
          rx="54"
          ry="10"
          stroke="#7DF0D7"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />

        {/* Escudo */}
        <path
          d="M160 54 L218 76 V134 C218 172 192 200 160 214 C128 200 102 172 102 134 V76 L160 54 Z"
          fill="url(#shield-body)"
          stroke="url(#shield-stroke)"
          strokeLinejoin="round"
          strokeWidth="3.2"
        />
        <path
          d="M160 66 L206 84 V132 C206 163 185 186 160 198 C135 186 114 163 114 132 V84 L160 66 Z"
          stroke="#7DF0D7"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />

        {/* Check */}
        <path
          d="M137 135 L153 151 L186 116"
          stroke="#B8FFF4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="8"
        />
      </svg>
    </div>
  )
}

function Beneficios() {
  const { beneficios: secao } = conteudoLanding

  return (
    <section
      aria-labelledby="beneficios-titulo"
      className="relative scroll-mt-24 overflow-x-clip"
      id={secao.id}
    >
      {/* Fundo com brilhos e ondas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute left-1/2 top-1/2 size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />
        <svg
          className="absolute inset-0 h-full w-full opacity-30"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1440 620"
        >
          <path
            d="M-40 240C240 120 520 340 820 220C1080 116 1260 200 1480 120"
            stroke="#27D9B4"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <path
            d="M-40 520C300 430 600 570 920 470C1180 390 1320 480 1480 410"
            stroke="#27D9B4"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-[#062729]/90 px-4 py-1.5 text-xs font-medium text-accent-300 shadow-[0_0_20px_rgba(39,217,180,0.12)] sm:text-[13px]">
            <Star aria-hidden="true" className="size-3.5 fill-accent text-accent" />
            <span>Benefícios que fazem a diferença</span>
          </div>

          <div className="mt-4 flex items-center justify-center gap-4 sm:gap-6">
            <div aria-hidden="true" className="hidden flex-1 items-center sm:flex">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/60" />
              <span className="size-2 rounded-full bg-accent shadow-[0_0_10px_rgba(39,217,180,0.85)]" />
            </div>

            <h2
              className="shrink-0 text-4xl font-extrabold tracking-[-0.03em] text-text sm:text-5xl lg:text-[54px]"
              id="beneficios-titulo"
            >
              Benef<span className="text-accent">ícios</span>
            </h2>

            <div aria-hidden="true" className="hidden flex-1 items-center sm:flex">
              <span className="size-2 rounded-full bg-accent shadow-[0_0_10px_rgba(39,217,180,0.85)]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/60" />
            </div>
          </div>

          <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-[17px]">
            Mais confiança, menos esforço.
          </p>
        </div>

        {/* Grade principal: 2 cards esquerda | Escudo central | 2 cards direita */}
        <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_300px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[minmax(0,1fr)_340px_minmax(0,1fr)] xl:gap-8">
          <div className="order-2 flex flex-col gap-5 lg:order-1">
            {CARDS_ESQUERDA.map((card) => (
              <CardBeneficioItem card={card} key={card.titulo} />
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <EscudoCentral />
          </div>

          <div className="order-3 flex flex-col gap-5">
            {CARDS_DIREITA.map((card) => (
              <CardBeneficioItem card={card} key={card.titulo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Beneficios
