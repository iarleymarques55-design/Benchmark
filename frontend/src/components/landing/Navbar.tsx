import { ExternalLink, Menu, X } from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { GITHUB_URL } from '../../content/links'
import { conteudoLanding, linksDoMenu } from '../../content/landing'
import Botao from '../ui/Botao'
import IconeGitHub from '../ui/IconeGitHub'
import Logo from '../ui/Logo'

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false)
  const botaoMenu = useRef<HTMLButtonElement>(null)

  function fecharMenuComEscape(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && menuAberto) {
      setMenuAberto(false)
      botaoMenu.current?.focus()
    }
  }

  return (
    <>
      <a
        className="sr-only z-[60] rounded bg-bg-950 p-3 text-text focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus-visible:outline-2 focus-visible:outline-accent"
        href={conteudoLanding.nav.pularConteudoHref}
      >
        {conteudoLanding.nav.pularConteudo}
      </a>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-accent/15 bg-bg-950/90 backdrop-blur-md"
        onKeyDown={fecharMenuComEscape}
      >
        <nav
          aria-label={conteudoLanding.nav.ariaLabel}
          className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between gap-6 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10"
        >
          <div className="lg:justify-self-start">
            <Logo tamanho="cabecalho" variante="escura" />
          </div>

          <div className="hidden items-center gap-5 md:flex lg:gap-9 lg:justify-self-center">
            {linksDoMenu.map((link) => (
              <a
                className="whitespace-nowrap rounded-sm text-sm font-medium text-text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:text-[15px]"
                href={link.href}
                key={link.href}
                rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                target={link.target}
              >
                {link.texto}
              </a>
            ))}
          </div>

          <div className="hidden shrink-0 md:flex lg:justify-self-end">
            <Botao
              className="min-h-10 whitespace-nowrap px-4 py-2 text-sm"
              href={GITHUB_URL}
              rel="noopener noreferrer"
              target="_blank"
              variante="contornado"
            >
              <IconeGitHub className="size-4" />
              {conteudoLanding.nav.github}
              <ExternalLink aria-hidden="true" className="size-3.5 opacity-80" />
            </Botao>
          </div>

          <button
            aria-controls="menu-mobile"
            aria-expanded={menuAberto}
            aria-label={
              menuAberto
                ? conteudoLanding.nav.fecharMenu
                : conteudoLanding.nav.abrirMenu
            }
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-accent/30 bg-bg-800/60 px-3 text-sm font-semibold text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            ref={botaoMenu}
            type="button"
          >
            {menuAberto ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
            {menuAberto
              ? conteudoLanding.nav.menuAberto
              : conteudoLanding.nav.menu}
          </button>
        </nav>
        <div
          className="border-t border-accent/15 bg-bg-950 px-5 py-4 shadow-xl md:hidden"
          hidden={!menuAberto}
          id="menu-mobile"
        >
          <div className="mx-auto flex max-w-[1360px] flex-col gap-1">
            {linksDoMenu.map((link) => (
              <a
                className="rounded-lg px-3 py-3 text-sm font-medium text-text hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-accent"
                href={link.href}
                key={link.href}
                onClick={() => setMenuAberto(false)}
                rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                target={link.target}
              >
                {link.texto}
              </a>
            ))}
            <a
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg border border-accent/35 px-3 text-sm font-semibold text-text hover:border-accent focus-visible:outline-2 focus-visible:outline-accent"
              href={GITHUB_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <IconeGitHub className="size-4" />
              {conteudoLanding.nav.github}
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </header>
    </>
  )
}

export default Navbar
