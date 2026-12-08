import { AlertTriangle, ArrowRight, Check, Search } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { camadas, conteudoLanding } from '../../content/landing'
import Logo from '../ui/Logo'

const LARGURA_BASE = 932
const ALTURA_BASE = 598
const LARGURA_TELA = 560
const ALTURA_TELA = 375
const MATRIZ_TELA =
  'matrix3d(0.7922421, 0.0131137, 0, -0.0001753, -0.124316, 0.9537481, 0, -0.000032, 0, 0, 1, 0, 368.1531612, 36.2762082, 0, 1)'

function LaptopMock() {
  const { laptop } = conteudoLanding
  const stageRef = useRef<HTMLDivElement>(null)
  const [escala, setEscala] = useState(0.72)

  useLayoutEffect(() => {
    const el = stageRef.current
    if (!el) return

    const atualizarEscala = () => {
      const largura = el.getBoundingClientRect().width
      if (largura > 0) {
        setEscala(largura / LARGURA_BASE)
      }
    }

    atualizarEscala()

    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(atualizarEscala)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative mx-auto w-full max-w-[680px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 60% 45%, rgba(39, 217, 180, 0.16), rgba(15, 123, 108, 0.08) 52%, transparent 78%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 left-[6%] right-[4%] h-8 rounded-[100%] blur-md"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.28) 55%, transparent 78%)',
        }}
      />

      <div
        aria-label={laptop.ariaLabel}
        className="relative aspect-[932/598] w-full overflow-hidden"
        ref={stageRef}
        role="img"
        style={{ contain: 'layout' }}
      >
        <img
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full select-none object-contain"
          draggable={false}
          src="/laptop-hardware.png"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 origin-top-left"
          style={{
            width: `${LARGURA_BASE}px`,
            height: `${ALTURA_BASE}px`,
            transform: `scale(${escala})`,
          }}
        >
          <div
            className="relative origin-top-left overflow-hidden rounded-[5px] bg-screen shadow-[inset_0_0_12px_rgba(0,0,0,0.45)]"
            style={{
              width: `${LARGURA_TELA}px`,
              height: `${ALTURA_TELA}px`,
              transform: MATRIZ_TELA,
            }}
          >
            <div className="grid h-full grid-cols-[142px_minmax(0,1fr)]">
              <div className="flex flex-col border-r border-white/10 bg-sidebar px-3 py-4 text-text">
                <div className="mb-5 flex items-center gap-2 px-1">
                  <Logo compacto decorativo tamanho="mini" />
                </div>
                <ul className="space-y-1.5">
                  {laptop.barraLateral.map((item) => {
                    const Icon = item.icone
                    const ativo = item.texto === 'Painel'

                    return (
                      <li
                        className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[10.5px] font-medium leading-tight ${
                          ativo
                            ? 'border border-accent/25 bg-panel text-accent shadow-sm'
                            : 'text-text-muted'
                        }`}
                        key={item.texto}
                      >
                        <Icon className="size-3.5 shrink-0" />
                        <span className="whitespace-nowrap">{item.texto}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="flex min-w-0 flex-col justify-between bg-screen px-6 py-5 text-screen-ink">
                <div>
                  <h2 className="text-[20px] font-bold tracking-tight text-screen-ink">
                    {laptop.titulo}
                  </h2>
                  <p className="mt-0.5 border-b border-screen-ink/12 pb-3 text-[11.5px] font-medium text-screen-muted">
                    {laptop.subtitulo}
                  </p>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-1.5 py-2">
                  {camadas.map((camada, index) => {
                    const Icon =
                      index === 0
                        ? AlertTriangle
                        : index === 1
                          ? Search
                          : camada.icone

                    return (
                      <div className="contents" key={camada.numero}>
                        <div className="flex min-w-0 flex-col items-center text-center">
                          <div
                            className={`mb-2 flex size-10 items-center justify-center rounded-full shadow-xs ${
                              index === 0
                                ? 'bg-alert text-alert-ink ring-1 ring-alert-ink/20'
                                : 'bg-accent/18 text-accent-600 ring-1 ring-accent-600/20'
                            }`}
                          >
                            <Icon className="size-4.5" strokeWidth={2} />
                          </div>
                          <span className="text-[10px] font-semibold leading-snug text-screen-ink">
                            {camada.numero}. {camada.titulo}
                          </span>
                        </div>
                        {index < camadas.length - 1 && (
                          <ArrowRight className="mt-3 size-3.5 shrink-0 text-accent-600" />
                        )}
                      </div>
                    )
                  })}
                </div>

                <div className="flex items-center justify-center gap-2 rounded-xl border border-accent-600/20 bg-screen-highlight px-3.5 py-2.5 text-[11.5px] font-semibold text-screen-ink shadow-xs">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-600 text-white">
                    <Check className="size-3" strokeWidth={2.8} />
                  </span>
                  <span>{laptop.aviso}</span>
                </div>
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 34%, transparent 52%, rgba(0,0,0,0.08) 100%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LaptopMock
