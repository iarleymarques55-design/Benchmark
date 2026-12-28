import { DOCS_URL, GITHUB_URL, TECH_URL } from './links'

export type LinkDaPagina = {
  texto: string
  href: string
}

export type ItemDoMenu = {
  texto: string
  href: string
  target?: '_blank'
}

export const rotas = {
  landing: '/',
  painel: '/painel',
} as const

export const conteudoLanding = {
  marca: 'Benchmark',
  titulosDocumento: {
    landing: 'Benchmark — Testes de interface mais inteligentes',
    painel: 'Painel em construção — Benchmark',
  },
  logoHref: '#topo',
  nav: {
    ariaLabel: 'Navegação principal',
    abrirMenu: 'Abrir menu',
    fecharMenu: 'Fechar menu',
    menu: 'Menu',
    menuAberto: 'Fechar',
    pularConteudo: 'Pular para o conteúdo',
    pularConteudoHref: '#conteudo',
    github: 'Ver no GitHub',
    itens: [
      { texto: 'Sobre', href: '#topo' },
      { texto: 'Tecnologia', href: TECH_URL, target: '_blank' },
      { texto: 'Como funciona', href: '#como-funciona' },
      { texto: 'Benefícios', href: '#beneficios' },
    ] satisfies ItemDoMenu[],
  },
  entrada: {
    pular: 'Pular entrada',
  },
  hero: {
    tituloId: 'titulo-principal',
    titulo: 'Testes que se\u00a0consertam sozinhos.',
    descricao:
      'Compare o Playwright comum com um motor de reparo que sugere correções quando os seletores falham, e veja o impacto real disso em um benchmark reproduzível.',
    conserto: {
      acao: 'clicar em',
      antigo: '#exportar',
      novo: 'botão “Exportar em PDF”',
      salvo: 'endereço salvo no teste',
      quebrou: 'parou de funcionar',
      sugerido: 'conserto sugerido',
      descricao:
        'Exemplo: o teste clicava em #exportar, que parou de funcionar. O conserto sugerido é clicar no botão “Exportar em PDF”.',
    },
    animacao: {
      descricao:
        'Pontos espalhados se juntam e formam o símbolo do Benchmark. A última peça, verde, se encaixa no fim, como um teste consertado.',
    },
  },
  comoFunciona: {
    id: 'como-funciona',
  },
  beneficios: {
    id: 'beneficios',
  },
  rodape: {
    tituloAcessivel: 'Links e informações do Benchmark',
    links: [
      { texto: 'GitHub', href: GITHUB_URL },
      { texto: 'Documentação', href: DOCS_URL },
      { texto: 'Política de Privacidade', href: '#politica-de-privacidade' },
    ] satisfies LinkDaPagina[],
  },
  painel: {
    titulo: 'Painel em construção',
    descricao:
      'Aqui vão aparecer as execuções, os reparos sugeridos e o gráfico do benchmark.',
    voltar: 'Voltar para a página inicial',
  },
} as const

export const linksDoMenu = conteudoLanding.nav.itens
