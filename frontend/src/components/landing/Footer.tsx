import { FileText } from 'lucide-react'
import { conteudoLanding } from '../../content/landing'
import IconeGitHub from '../ui/IconeGitHub'
import Logo from '../ui/Logo'

function Footer() {
  const { rodape } = conteudoLanding

  return (
    <footer
      aria-labelledby="rodape-titulo"
      className="relative z-10 border-t border-accent/20 bg-footer text-text"
    >
      <h2 className="sr-only" id="rodape-titulo">
        {rodape.tituloAcessivel}
      </h2>
      <div className="mx-auto flex w-full max-w-[1360px] flex-col items-center justify-between gap-6 px-5 py-8 sm:px-8 md:flex-row lg:px-10">
        <Logo tamanho="padrao" variante="escura" />
        <nav aria-label={rodape.tituloAcessivel}>
          <ul className="flex flex-wrap items-center justify-center gap-6 border-y border-divider/60 py-3 sm:gap-8 sm:border-x sm:border-y-0 sm:px-8">
            {rodape.links.map((link) => {
              const ehGithub = link.texto === 'GitHub'

              return (
                <li key={link.texto}>
                  <a
                    className="inline-flex items-center gap-2 rounded-sm text-sm font-medium text-text-muted underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {ehGithub ? (
                      <IconeGitHub className="size-4 shrink-0 text-text" />
                    ) : (
                      <FileText
                        aria-hidden="true"
                        className="size-4 shrink-0 text-text"
                      />
                    )}
                    {link.texto}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
        <p className="max-w-sm text-center text-sm text-text-muted md:text-right">
          {rodape.frase}
        </p>
      </div>
    </footer>
  )
}

export default Footer
