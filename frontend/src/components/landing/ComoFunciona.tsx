import { ShieldCheck } from 'lucide-react'
import { conteudoLanding } from '../../content/landing'

type Passo = {
  numero: string
  titulo: string
  descricao: string
  tipoIcone: 'database' | 'search' | 'ai' | 'user'
}

const PASSOS: Passo[] = [
  {
    numero: '01',
    titulo: 'Seletor salvo',
    descricao: 'Tenta o seletor que você já usou.',
    tipoIcone: 'database',
  },
  {
    numero: '02',
    titulo: 'Similaridade',
    descricao: 'Busca elementos semelhantes na página.',
    tipoIcone: 'search',
  },
  {
    numero: '03',
    titulo: 'IA (opcional)',
    descricao: 'Usa inteligência artificial para encontrar o elemento.',
    tipoIcone: 'ai',
  },
  {
    numero: '04',
    titulo: 'Pessoa',
    descricao: 'Por fim, sugere para você revisar.',
    tipoIcone: 'user',
  },
]

function IconePasso({ tipo }: { tipo: Passo['tipoIcone'] }) {
  switch (tipo) {
    case 'database':
      return (
        <svg
          aria-hidden="true"
          className="size-11 drop-shadow-[0_0_14px_rgba(39,217,180,0.65)]"
          fill="none"
          viewBox="0 0 48 48"
        >
          <defs>
            <linearGradient id="db-grad" x1="10" x2="38" y1="8" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A5FBF0" />
              <stop offset="1" stopColor="#1BC5A3" />
            </linearGradient>
          </defs>
          <ellipse cx="24" cy="13" fill="url(#db-grad)" rx="12" ry="4.5" />
          <path
            d="M12 13v7c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5v-7"
            stroke="url(#db-grad)"
            strokeLinecap="round"
            strokeWidth="2.4"
          />
          <path
            d="M12 20v7c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5v-7"
            fill="#14B89A"
            fillOpacity="0.28"
            stroke="url(#db-grad)"
            strokeLinecap="round"
            strokeWidth="2.4"
          />
          <path
            d="M12 27v7c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5v-7"
            fill="#14B89A"
            fillOpacity="0.45"
            stroke="url(#db-grad)"
            strokeLinecap="round"
            strokeWidth="2.4"
          />
        </svg>
      )
    case 'search':
      return (
        <svg
          aria-hidden="true"
          className="size-11 drop-shadow-[0_0_14px_rgba(39,217,180,0.65)]"
          fill="none"
          viewBox="0 0 48 48"
        >
          <defs>
            <linearGradient id="search-grad" x1="8" x2="40" y1="8" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#B8FFF4" />
              <stop offset="1" stopColor="#27D9B4" />
            </linearGradient>
          </defs>
          <circle
            cx="21"
            cy="21"
            fill="#27D9B4"
            fillOpacity="0.14"
            r="10.5"
            stroke="url(#search-grad)"
            strokeWidth="3"
          />
          <path
            d="M28.8 28.8L38 38"
            stroke="url(#search-grad)"
            strokeLinecap="round"
            strokeWidth="3.8"
          />
        </svg>
      )
    case 'ai':
      return (
        <svg
          aria-hidden="true"
          className="size-12 drop-shadow-[0_0_14px_rgba(39,217,180,0.65)]"
          fill="none"
          viewBox="0 0 48 48"
        >
          <defs>
            <linearGradient id="ai-grad" x1="10" x2="38" y1="10" y2="38" gradientUnits="userSpaceOnUse">
              <stop stopColor="#B8FFF4" />
              <stop offset="1" stopColor="#27D9B4" />
            </linearGradient>
          </defs>
          <rect
            fill="#073234"
            fillOpacity="0.9"
            height="22"
            rx="4"
            stroke="url(#ai-grad)"
            strokeWidth="2.4"
            width="22"
            x="13"
            y="13"
          />
          <path
            d="M19 8v5M24 8v5M29 8v5M19 35v5M24 35v5M29 35v5M8 19h5M8 24h5M8 29h5M35 19h5M35 24h5M35 29h5"
            stroke="url(#ai-grad)"
            strokeLinecap="round"
            strokeWidth="2.4"
          />
          <text
            fill="#B8FFF4"
            fontFamily="Inter, sans-serif"
            fontSize="11.5"
            fontWeight="800"
            letterSpacing="0.04em"
            textAnchor="middle"
            x="24"
            y="28"
          >
            IA
          </text>
        </svg>
      )
    case 'user':
      return (
        <svg
          aria-hidden="true"
          className="size-11 drop-shadow-[0_0_14px_rgba(39,217,180,0.65)]"
          fill="none"
          viewBox="0 0 48 48"
        >
          <defs>
            <linearGradient id="user-grad" x1="12" x2="36" y1="8" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#C8FFF7" />
              <stop offset="1" stopColor="#1BC5A3" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="16" fill="url(#user-grad)" r="6.5" />
          <path
            d="M12 36.5c0-5.8 5.4-10 12-10s12 4.2 12 10c0 1.4-1.1 2.5-2.5 2.5h-19c-1.4 0-2.5-1.1-2.5-2.5z"
            fill="url(#user-grad)"
          />
        </svg>
      )
  }
}

function ComoFunciona() {
  const { comoFunciona } = conteudoLanding

  return (
    <section
      aria-labelledby="como-funciona-titulo"
      className="relative scroll-mt-24 overflow-x-clip"
      id={comoFunciona.id}
    >
      {/* Fundo com brilhos e ondas suaves */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -left-24 top-10 size-[340px] rounded-full bg-accent/12 blur-[110px]" />
        <div className="absolute right-0 top-1/3 size-[300px] rounded-full bg-accent/10 blur-[120px]" />
        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1440 520"
        >
          <path
            d="M-40 120C220 40 420 220 720 150C1020 80 1220 190 1480 90"
            stroke="#27D9B4"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <path
            d="M-40 420C280 330 560 460 880 380C1140 315 1300 410 1480 340"
            stroke="#27D9B4"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        {/* Cabeçalho */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-[#062729]/90 px-4 py-1.5 text-xs font-medium text-accent-300 shadow-[0_0_20px_rgba(39,217,180,0.12)] sm:text-[13px]">
            <ShieldCheck aria-hidden="true" className="size-4 text-accent" />
            <span>Processo simples e poderoso</span>
          </div>

          <h2
            className="mt-4 text-3xl font-bold tracking-[-0.03em] text-text sm:text-4xl lg:text-[42px]"
            id="como-funciona-titulo"
          >
            Como <span className="text-accent">funciona?</span>
          </h2>

          <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-[17px]">
            {comoFunciona.subtitulo}
          </p>
        </div>

        {/* Passos em linha (sem cards) */}
        <div className="relative mt-14 lg:mt-16">
          {/* Linha ondulada com pontos luminosos (apenas desktop) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] top-[58px] hidden h-12 w-[76%] lg:block"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 1000 48"
          >
            <defs>
              <linearGradient id="wave-line-grad" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#27D9B4" stopOpacity="0.25" />
                <stop offset="0.5" stopColor="#7DF0D7" stopOpacity="0.7" />
                <stop offset="1" stopColor="#27D9B4" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <path
              d="M 0 24 Q 83 8, 166 24 T 333 24 T 500 24 T 666 24 T 833 24 T 1000 24"
              stroke="url(#wave-line-grad)"
              strokeWidth="1.6"
            />
            <circle cx="166" cy="24" fill="#7DF0D7" r="4" />
            <circle cx="166" cy="24" fill="#27D9B4" fillOpacity="0.35" r="9" />
            <circle cx="500" cy="24" fill="#7DF0D7" r="4" />
            <circle cx="500" cy="24" fill="#27D9B4" fillOpacity="0.35" r="9" />
            <circle cx="833" cy="24" fill="#7DF0D7" r="4" />
            <circle cx="833" cy="24" fill="#27D9B4" fillOpacity="0.35" r="9" />
          </svg>

          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-4 lg:gap-6">
            {PASSOS.map((passo, index) => (
              <li
                className="relative flex flex-col items-center text-center"
                key={passo.numero}
              >
                {/* Conector vertical sutil apenas no mobile */}
                {index < PASSOS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-7 left-1/2 h-5 w-px -translate-x-1/2 bg-gradient-to-b from-accent/50 to-transparent sm:hidden"
                  />
                )}

                {/* Área da plataforma 3D + número + ícone */}
                <div className="relative flex h-32 w-40 items-center justify-center">
                  {/* Número em círculo */}
                  <span className="absolute left-1 top-2 z-20 flex size-8 items-center justify-center rounded-full bg-accent text-xs font-extrabold tracking-tight text-bg-950 shadow-[0_0_16px_rgba(39,217,180,0.65)]">
                    {passo.numero}
                  </span>

                  {/* Brilho radial atrás da plataforma */}
                  <div
                    aria-hidden="true"
                    className="landing-pulse-glow absolute bottom-3 h-10 w-28 rounded-full bg-accent/25 blur-xl"
                  />

                  {/* Plataforma 3D isométrica */}
                  <svg
                    aria-hidden="true"
                    className="absolute bottom-1 h-20 w-36"
                    fill="none"
                    viewBox="0 0 144 80"
                  >
                    <defs>
                      <linearGradient id={`plat-top-${passo.numero}`} x1="20" x2="124" y1="18" y2="58" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#0C4A4B" />
                        <stop offset="1" stopColor="#042224" />
                      </linearGradient>
                    </defs>
                    {/* Base / profundidade */}
                    <path
                      d="M22 44 L72 68 L122 44 L122 51 L72 75 L22 51 Z"
                      fill="#03191B"
                      stroke="#1C6866"
                      strokeOpacity="0.65"
                      strokeWidth="1"
                    />
                    {/* Face superior */}
                    <path
                      d="M72 20 L122 44 L72 68 L22 44 Z"
                      fill={`url(#plat-top-${passo.numero})`}
                      stroke="#27D9B4"
                      strokeOpacity="0.7"
                      strokeWidth="1.4"
                    />
                    {/* Borda interna luminosa */}
                    <path
                      d="M72 26 L112 44 L72 62 L32 44 Z"
                      stroke="#7DF0D7"
                      strokeOpacity="0.25"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Ícone flutuando sobre a plataforma */}
                  <div className="landing-float-subtle relative z-10 -mt-5">
                    <IconePasso tipo={passo.tipoIcone} />
                  </div>
                </div>

                <h3 className="mt-2 text-lg font-bold tracking-tight text-text">
                  {passo.titulo}
                </h3>
                <p className="mt-1.5 max-w-[24ch] text-sm leading-relaxed text-text-muted">
                  {passo.descricao}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default ComoFunciona
