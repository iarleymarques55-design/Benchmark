/** Cada benefício é provado por uma parte do conserto sugerido. */
export const conteudoBeneficios = {
  titulo: 'Os benefícios aparecem em cada conserto',
  subtitulo:
    'Quando um teste quebra, o motor entrega uma folha como esta. Aceite ou recuse para ver o que acontece.',
  folha: { titulo: 'Conserto sugerido', aviso: 'Exemplo' },
  mudanca: {
    titulo: 'O conserto já vem pronto',
    texto:
      'A linha que quebrou e a linha nova ficam juntas. Você lê em segundos, sem caçar o erro na página.',
    rotulo: 'O que muda no teste',
    sai: { sinal: '−', leitura: 'Sai:', texto: 'clicar em #exportar' },
    entra: {
      sinal: '+',
      leitura: 'Entra:',
      texto: 'clicar no botão “Exportar em PDF”',
    },
  },
  motivo: {
    titulo: 'Você sabe por que ele escolheu',
    texto:
      'Cada botão da página recebe uma nota. Se nenhum chega a 75%, o motor não chuta: ele chama você.',
    rotulo: 'Semelhança com o botão gravado',
  },
  conferencia: {
    titulo: 'Teste verde quer dizer que funcionou',
    texto:
      'Clicar não basta. O conserto só vale depois que o motor confere o resultado, como o PDF baixado.',
    rotulo: 'O que foi conferido',
    resultado: 'O PDF baixou depois do clique',
  },
  decisao: {
    titulo: 'Seu código só muda se você quiser',
    texto: 'O motor sugere e para por aí. A última palavra é sempre sua.',
    rotulo: 'Sua decisão',
    aceitar: 'Aceitar',
    recusar: 'Recusar',
    esperando: 'Nada muda até você escolher.',
    aceito: 'Aceito. A linha nova entra no teste.',
    recusado: 'Recusado. O teste fica como estava.',
  },
} as const
