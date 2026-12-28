import type {
  AlvoGravado,
  ElementoDaPagina,
} from '../components/landing/motorDeSimilaridade'

export type Mudanca = {
  id: string
  nome: string
  /** O que aconteceu com a página. */
  explicacao: string
  elementos: ElementoDaPagina[]
}

/** O botão como o teste gravou, na página original do portal de teste. */
export const alvoGravado: AlvoGravado = {
  id: 'exportar',
  texto: 'Exportar PDF',
  papel: 'button',
  vizinhos: ['Imprimir', 'Excel'],
}

/** As mesmas variações de backend/tests/fixtures/portal.py. */
export const mudancas: Mudanca[] = [
  {
    id: 'nome',
    nome: 'Mudou de nome',
    explicacao: 'O botão ganhou outro texto e outro endereço.',
    elementos: [
      { id: 'imprimir', texto: 'Imprimir', papel: 'button' },
      { id: 'baixar', texto: 'Exportar em PDF', papel: 'button', certo: true },
      { texto: 'Excel', papel: 'button' },
    ],
  },
  {
    id: 'gemeo',
    nome: 'Ganhou um gêmeo',
    explicacao: 'Agora existem dois botões quase iguais, e só um é o certo.',
    elementos: [
      { texto: 'Imprimir', papel: 'button' },
      { texto: 'Exportar PDF A', papel: 'button', certo: true },
      { texto: 'Exportar PDF B', papel: 'button' },
    ],
  },
  {
    id: 'endereco',
    nome: 'Perdeu o endereço',
    explicacao:
      'O endereço #exportar foi parar em outro botão, e o que você queria saiu da página.',
    elementos: [
      { id: 'imprimir', texto: 'Exportar Excel', papel: 'button' },
      { id: 'exportar', texto: 'Falar com o suporte', papel: 'button' },
      { texto: 'Sair', papel: 'button' },
    ],
  },
  {
    id: 'menu',
    nome: 'Entrou em um menu',
    explicacao:
      'O botão foi para dentro do menu Ações, que está fechado.',
    elementos: [{ id: 'menu', texto: 'Ações', papel: 'button' }],
  },
]

export const textosDoTeste = {
  titulo: 'Quebre o botão',
  subtitulo:
    'Um teste foi gravado para clicar em “Exportar PDF”. Mude a página e veja se o motor acha o botão de novo.',
  escolha: 'O que mudou na página',
  campo: 'Escreva outro nome para o botão',
  portal: { titulo: 'Relatórios', loja: 'Loja 01 - Shopping Norte', mes: '03/2026' },
  semEndereco: 'sem id',
  semNome: 'sem nome',
  leitura: 'Semelhança com o botão gravado',
  minimo: 'mínimo 75%',
  menuFechado: 'O resto está no menu fechado.',
  comum: 'Teste comum',
  motor: 'Com o motor',
  nota: 'Notas calculadas na hora, com a mesma conta do motor e a IA desligada.',
} as const
