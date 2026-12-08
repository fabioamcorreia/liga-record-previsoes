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
  ucl: {
    round: 6, label: 'jornada 6', created: '2026-12-08T11:15:00Z',
    summary: 'Fecha hoje às 17:45 (Lisboa). O teu plantel tem Kane, Yamal e Gravenberch fora (confirmado pela UEFA), e Barcola e Ferran Torres não estão nos onzes prováveis: sem mexer, o esperado é só 39. Com o Limitless já usado na J5, esta é a jornada do Wildcard: o plano das jornadas 6-8 dá +39,7 pontos face a fazer só as 2 transferências grátis em cada jornada (J7 dá +25, J8 +11).',
    recommendation: [
      'Ativar o Wildcard hoje. Plantel (101,0 M€ = 100,5 do plantel + 0,5 de saldo): GR Luiz Júnior (VIL 3,8), Alisson (LIV 5,9) · DEF Mouriño (VIL 4,3), Hermoso (ROM 4,7), Beukema (NAP 3,8), Archie Brown (FEN 4,6), Tornich (LASK 3,9) · MED Bruno Fernandes (MUN 9,0), McTominay (NAP 7,5), Raphinha (BAR 9,6), Tripić (VFK 5,8), Bellingham (RMA 8,5) · AV Haaland (MCI 11,2), Tresoldi (BRU 7,3), Mbappé (RMA 11,1).',
      'Esperado: 71,6 nesta jornada (com as trocas ao intervalo), 74 na J7 e 74 na J8. O botão "Wildcard" da app monta um plantel só para esta jornada (75,9 hoje, mas 65 e 68 depois): este é melhor nas 3 jornadas juntas.',
      'Onze inicial com os jogadores de terça: Luiz Júnior · Mouriño, Hermoso, Beukema · Bruno Fernandes ©, McTominay, Raphinha, Tripić · Haaland, Tresoldi, Mbappé. Banco (quarta): Alisson, Archie Brown, Bellingham, Tornich.',
      'Depois de terça: troca quem fez pouco pelos de quarta, se forem titulares. Se o Bruno Fernandes fizer menos de ~7, passa a braçadeira ao Mbappé (se jogar).',
      'Sem Wildcard, as 2 grátis seriam Kane → Haaland e Yamal → Bruno Fernandes (esperado 52,7).'
    ],
    risks: [
      'Mbappé está em dúvida (muscular) segundo a UEFA: conta com 60% de jogar. Joga na quarta, por isso podes decidir depois de ver o onze do Real Madrid.',
      'Luiz Júnior: 50% no modelo por ter falhado jogos, mas está no onze provável da UEFA. O Villarreal–Sabah é o 1.º jogo (17:45): se não for titular, o Alisson entra ao intervalo.',
      'Plantel do Wildcard com equipas fracas (Viking, LASK, Fenerbahçe) escolhidas pelos jogos desta e das próximas jornadas; nas J7-J8 não há odds ainda, o modelo usa a força das equipas.',
      'Os preços podem ter mudado desde as 10:30; confirma que o total não passa dos 101,0 M€ e o máximo de 3 por clube.'
    ],
    adjust: [
      { id: 250076574, name: 'Kylian Mbappé', team: 'Real Madrid', pPlay: 0.6, reason: 'Em dúvida por problema muscular.', source: 'UEFA.com, onzes prováveis J6, 8 dez', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' },
      { id: 250210287, name: 'Luiz Júnior', team: 'Villarreal', pPlay: 0.89, reason: 'No onze provável do Villarreal contra o Sabah.', source: 'UEFA.com, onzes prováveis J6, 8 dez', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' },
      { id: 250171278, name: 'David Raya', team: 'Arsenal', pPlay: 0.89, reason: 'De volta ao onze provável do Arsenal contra o Real Madrid.', source: 'UEFA.com, onzes prováveis J6, 8 dez', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' },
      { id: 250113392, name: 'Riccardo Calafiori', team: 'Arsenal', pPlay: 0.8, reason: 'No onze provável do Arsenal.', source: 'UEFA.com, onzes prováveis J6, 8 dez', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' },
      { id: 250056189, name: 'Federico Dimarco', team: 'Inter', pPlay: 0.6, reason: 'No onze provável da UEFA.com, mas a Fantasy dá-o como provável suplente: valor intermédio.', source: 'UEFA.com, onzes prováveis J6, 8 dez', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' },
      { id: 250134138, name: 'Bradley Barcola', team: 'Liverpool', pPlay: 0.4, reason: 'Fora do onze provável do Liverpool (Muñoz, Wirtz, Ngumoha); pode entrar do banco.', source: 'UEFA.com, onzes prováveis J6, 8 dez', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' },
      { id: 250088320, name: 'Ferran Torres', team: 'Paris', pPlay: 0.4, reason: 'Fora do onze provável do PSG (Akliouche, Dembélé, Mayulu); pode entrar do banco.', source: 'UEFA.com, onzes prováveis J6, 8 dez', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' }
    ],
    sources: [
      { source: 'Onzes prováveis, lesionados e castigados da J6 (UEFA.com, 8 dez)', url: 'https://www.uefa.com/uefachampionsleague/news/02ac-223fe667cad3-596597a381b6-1000--champions-league-predicted-line-ups-matchday-6-team-news-/' },
      { source: 'Barcelona sem Yamal até ao fim do ano (beIN Sports, 6 dez)', url: 'https://www.beinsports.com/en-us/soccer/uefa-champions-league/articles/injuries-complicate-barcelona-s-preparations-ahead-of-manchester-city-clash-2026-12-06' }
    ]
  }
};
