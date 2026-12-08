import {
  BarChart3,
  Code2,
  Cpu,
  Database,
  LayoutDashboard,
  Search,
  ShieldCheck,
  User,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { DOCS_URL, GITHUB_URL, TECH_URL } from './links'

export type LinkDaPagina = {
  texto: string
  href: string
}

export type Camada = {
  numero: number
  titulo: string
  descricao: string
  icone: LucideIcon
}

export type ItemDoMenu = {
  texto: string
  href: string
  target?: '_blank'
}

export type Beneficio = {
  titulo: string
  descricao: string
  icone: LucideIcon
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
  hero: {
    selo: 'Testes de interface mais inteligentes',
    tituloId: 'titulo-principal',
    chamadaInicio: 'Testes que ',
    chamadaDestaque: 'se consertam',
    chamadaFim: ' sozinhos.',
    descricao:
      'Compare o Playwright comum com um motor de reparo que sugere correções quando os seletores falham, e veja o impacto real disso em um benchmark reproduzível.',
    botaoPrincipal: 'Conheça o projeto',
    botaoPrincipalHref: '#como-funciona',
    botaoSecundario: 'Saiba mais',
  },
  laptop: {
    ariaLabel:
      'Notebook metálico com o painel Benchmark e o fluxo de reparo sugerido para revisão.',
    barraLateral: [
      { texto: 'Painel', icone: LayoutDashboard },
      { texto: 'Reparos sugeridos', icone: Wrench },
      { texto: 'Benchmark', icone: BarChart3 },
    ],
    titulo: 'Benchmark',
    subtitulo: 'Teste. Repare. Compare.',
    aviso: 'Reparo sugerido para revisão',
    seloIlustracao: 'Ilustração',
  },
  comoFunciona: {
    id: 'como-funciona',
    titulo: 'Como funciona?',
    subtitulo: 'Um motor de reparo em 4 camadas para recuperar seus testes',
    camadas: [
      {
        numero: 1,
        titulo: 'Seletor salvo',
        descricao: 'Tenta o seletor que você já usou.',
        icone: Database,
      },
      {
        numero: 2,
        titulo: 'Similaridade',
        descricao: 'Busca elementos semelhantes na página.',
        icone: Search,
      },
      {
        numero: 3,
        titulo: 'IA (opcional)',
        descricao: 'Usa inteligência artificial para encontrar o elemento.',
        icone: Cpu,
      },
      {
        numero: 4,
        titulo: 'Pessoa',
        descricao: 'Por fim, sugere para você revisar.',
        icone: User,
      },
    ] satisfies Camada[],
  },
  beneficios: {
    id: 'beneficios',
    titulo: 'Benefícios',
    itens: [
      {
        titulo: 'Reparo inteligente',
        descricao: 'Detecta falhas e sugere correções em 4 camadas.',
        icone: Zap,
      },
      {
        titulo: 'Benchmark real',
        descricao: 'Compare resultados com dados confiáveis.',
        icone: BarChart3,
      },
      {
        titulo: 'Mostra os erros também',
        descricao:
          'Registra quando o reparo passou no elemento errado, o pior caso.',
        icone: ShieldCheck,
      },
      {
        titulo: 'Código aberto',
        descricao: 'Código aberto e transparente.',
        icone: Code2,
      },
    ] satisfies Beneficio[],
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
    voltar: 'Voltar para a página inicial',
  },
} as const

export const linksDoMenu = conteudoLanding.nav.itens
export const camadas = conteudoLanding.comoFunciona.camadas
export const beneficios = conteudoLanding.beneficios.itens
