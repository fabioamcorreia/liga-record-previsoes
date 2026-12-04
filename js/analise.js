/* Gerado pela análise da IA em cada jornada (ver CLAUDE.md, "Análise da jornada"). round = jornada da Liga (lr) ou da Champions (ucl). */
window.ANALISE = {
  lr: {
    round: 13, label: '13 (ronda 8)', created: '2026-12-04T10:30:00Z',
    summary: 'Fecha hoje às 20:00 (Sporting–Marítimo às 20:15). Jornada má para o Arouca (vai a Braga, 15% de vitória): Fontán, Javi Sánchez, Fukui e Barbero saem do onze. Entram os do Porto em Ponta Delgada (Diogo Costa, Bednarek, Zaidu, Gabri Veiga) e Altimira, que joga em casa com o Marítimo. Guzzo está castigado (expulso no dérbi com o Nacional) e Flávio Gonçalves não está no onze provável do Sporting. Benfica deve repetir o onze dos 4-0 ao Famalicão, com Pavlidis e Prestianni.',
    recommendation: [
      'Transferência: o objetivo é vender o Flávio Gonçalves (0,55 M€, 41% de probabilidade de jogar). Com o saldo de 0,25 M€ tens 0,80 M€: se Dawda Camara (Alverca, 4,2 pts esperados) ou Koutsias (Famalicão, 3,8) custarem até isso, troca o Flávio por um deles. Se não, Barbero (0,9) → André Clóvis (Académico, 0,85; saldo fica 0,30) dá +0,5 nesta jornada, mas o Barbero tem melhor média na Liga Record (3,9 contra 3,6): é opcional.',
      'Onze 3-4-3 com o Clóvis: Diogo Costa · Bednarek, Zaidu, Lagerbielke · Gabri Veiga, Altimira, Samu, Messeguem · Pavlidis ©, Prestianni, Clóvis — 58,9 pts esperados com o treinador. Sem transferência: 3-5-2 com Kahraman em vez do Clóvis, 58,3.',
      'Banco, por esta ordem: Fontán, Kahraman, Fukui, Barbero (ou Flávio Gonçalves).',
      'Capitão: Pavlidis (6,2 pts esperados; Benfica com 82% de vitória na Madeira). Treinador: Sporting (5,7, joga hoje com o Marítimo); Benfica é quase igual (5,5).'
    ],
    risks: [
      'Lagerbielke: o Braga não tem o Travassos (castigado) e ele deve continuar a titular, mas o Arrey-Mbi pode voltar. Por isso o Fontán é o 1.º suplente: entra se o Lagerbielke não jogar.',
      'Porto em Ponta Delgada: 4 jogadores no onze (Diogo Costa, Bednarek, Zaidu, Gabri Veiga). O Porto só tem Smalling e Vasco Sousa no boletim clínico; Farioli fala hoje às 14:00.',
      'Benfica: Marco Silva fala hoje às 13:30, depois desta análise. O onze repetido é uma previsão da imprensa, não uma confirmação.',
      'Paulo Henrique joga hoje em Alvalade (Marítimo com 5% de vitória): fica fora do onze e do banco.',
      'Sem notícias datadas desta semana sobre Samu, Messeguem, Kahraman, Gil Martins, Van Breemen e Lucão: ficam com o valor do modelo.'
    ],
    adjust: [
      { id: 965263, name: 'Gustaf Lagerbielke', team: 'Braga', pPlay: 0.8, reason: 'Deve continuar a titular (Travassos castigado; marcou o golo do empate em Casa Pia). Previsão de onze, não confirmação, e o Arrey-Mbi pode voltar: valor intermédio.', source: 'Sports Mole, 3 dez', url: 'https://www.sportsmole.co.uk/football/braga/preview/braga-vs-arouca-prediction-team-news-lineups_610467.html' }
    ],
    sources: [
      { source: 'Sporting x Marítimo: Guzzo castigado, onzes prováveis (zerozero, 3 dez)', url: 'https://www.zerozero.pt/noticias/sporting-x-maritimo-antevisao-ausencias-e-onzes-provaveis/1277334' },
      { source: 'Onze provável do Sporting contra o Marítimo (O Jogo)', url: 'https://www.ojogo.pt/futebol/artigo/mudam-se-as-pecas-do-puzzle-o-onze-provavel-do-sporting-contra-o-maritimo/18155286' },
      { source: 'Benfica pode repetir o onze (A Bola, 3 dez)', url: 'https://www.abola.pt/noticias/benfica-marco-silva-pode-fazer-o-que-nao-faz-ha-tres-meses-2026120317453896173' },
      { source: 'FC Porto: Gabriel Mec apto, Smalling e Vasco Sousa fora (Mais Futebol)', url: 'https://maisfutebol.iol.pt/fc-porto/liga/fc-porto-gabriel-mec-totalmente-apto-para-a-visita-ao-santa-clara' },
      { source: 'Académico sem Anthony Correia em Famalicão (Estação Diária)', url: 'https://estacaodiariajornal.sapo.pt/i-liga-baixa-na-defesa-do-academico-de-viseu-para-o-jogo-em-famalicao/' },
      { source: 'Estrela sem Scholze e Marcus contra o Gil Vicente (Dia de Jogo, 3 dez)', url: 'https://diadejogo.pt/noticias/fun-zone-do-estrela-da-amadora-antes-do-gil-vicente-2026-12-03' }
    ]
  },
  ucl: null
};
