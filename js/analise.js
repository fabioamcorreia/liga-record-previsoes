/* Gerado pela análise da IA em cada jornada (ver CLAUDE.md, "Análise da jornada"). round = jornada da Liga (lr) ou da Champions (ucl). */
window.ANALISE = {
  lr: {
    round: 15, label: '15 (ronda 10)', created: '2026-12-18T10:35:58Z',
    summary: 'Fecha sábado, 19 dez, às 17:45 (Alverca–Gil Vicente às 18:00). O Rio Ave–Benfica (Benfica a 1,14) é o jogo mais desequilibrado: Pavlidis, Prestianni e o treinador do Benfica são a base. Sporting–Estoril (1,21) vem a seguir. O Porto vai a Famalicão (1,47), menos favorável do que na jornada passada. Contas feitas com as odds e os resultados da J14, mas os minutos e o xG são de 11 dez: atualiza o Sofascore na app antes do fecho.',
    recommendation: [
      'Transferência: Bednarek (4,85 M€) → Samuel Dahl (Benfica, 2,65 M€). Ganha só 0,4 pts nesta jornada, mas deixa cerca de 2,4 M€ de saldo para reforçar o meio-campo na próxima. O Bah dá mais 0,1, mas esteve em dúvida antes do Braga por um problema na anca. Preços de 11 dez: confirma-os. Se preferires guardar o Bednarek, perdes pouco.',
      'Onze 3-4-3 com a troca (56,3 pts esperados com o capitão): Diogo Costa · Dahl, Fontán, Javi Sánchez · Gabri Veiga, Altimira, Fukui, Samu · Pavlidis ©, Prestianni, Barbero. O 4-3-3 com o Zaidu em vez do Samu dá o mesmo (56,4). Sem a troca joga o Bednarek: 55,9.',
      'Banco, por esta ordem: Zaidu, Gil Martins, Messeguem, Flávio Gonçalves.',
      'Capitão: Pavlidis (7,1; a seguir Gabri Veiga com 5,6). Marcou 2 ao Tondela na quinta, a sair do banco. Treinador: Benfica (5,9), quase igual ao Sporting (5,8).'
    ],
    risks: [
      'O fecho é no sábado e Benfica e Porto só jogam na segunda, Sporting e Braga na terça: não se sabem os onzes deles.',
      'Zaidu não aparece no onze nem no banco do Porto em Leiria (17 dez) e não encontrei explicação. Sem fonte não há correção, mas por isso fica no banco.',
      'Lagerbielke lesionou-se contra o Arouca, não jogou na Luz e a recuperação é incerta: fica fora do onze e do banco.',
      'Fontán, Javi Sánchez, Kahraman e Messeguem tinham 4 amarelos antes da J14. Não encontrei nenhum amarelado no Académico–Arouca, mas não vi a lista completa de cartões: confirma antes do fecho.',
      'Três jogadores do Benfica mais o treinador: se o Benfica falhar em Vila do Conde, a ronda ressente-se.'
    ],
    adjust: [
      { id: 965263, name: 'Gustaf Lagerbielke', team: 'Braga', pPlay: 0.3, reason: 'Lesionado contra o Arouca; recuperação incerta e fora do onze provável de 17 dez. Valor intermédio.', source: 'zerozero, antevisão Braga–Egnatia, 17 dez', url: 'https://www.zerozero.pt/noticias/sc-braga-x-egnatia-antevisao-ausencias-e-onzes-provaveis/1288976' },
      { id: 929193, name: 'Maximiliano Araújo', team: 'Sporting', pPlay: 0, reason: 'Castigado: quinto amarelo em Barcelos.', source: 'Dia de Jogo, Sporting–Estoril, 17 dez', url: 'https://diadejogo.pt/prognosticos/prognostico-sporting-cp-estoril-2026-12-17' }
    ],
    sources: [
      { source: 'Jogos e horários da 15.ª jornada (CA Notícias, 18 dez)', url: 'https://canoticias.pt/15-a-jornada-da-liga-portugal-betclic-jogos-horas-tv-arbitros-e-classificacao/' },
      { source: 'Odds Rio Ave–Benfica (Dia de Jogo, 18 dez)', url: 'https://diadejogo.pt/prognosticos/prognostico-rio-ave-benfica-2026-12-18' },
      { source: 'Odds Famalicão–Porto (Dia de Jogo, 18 dez)', url: 'https://diadejogo.pt/prognosticos/prognostico-famalicao-fc-porto-2026-12-18' },
      { source: 'Arouca–Casa Pia: impedimentos (zerozero)', url: 'https://www.zerozero.pt/jogo/2026-12-19-fc-arouca-casa-pia-ac/12278341' },
      { source: 'Leiria–Porto: onze e banco (Observador, 17 dez)', url: 'https://observador.pt/liveblogs/uniao-de-leiria-fc-porto-souza-nehuen-perez-e-hwang-in-beom-no-onze-inicial-dos-dragoes/' },
      { source: 'Pavlidis entra e bisa ao Tondela (O Jogo, 17 dez)', url: 'https://www.ojogo.pt/futebol/artigo/benfica-tondela-pavlidis-entra-e-demora-15-minutos-a-bisar-veja-o-golo/18160197' },
      { source: 'Bah titular contra o Braga depois da dúvida (Dia de Jogo, 14 dez)', url: 'https://diadejogo.pt/noticias/benfica-braga-banjaqui-entra-por-bah-na-luz-2026-12-14' }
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
