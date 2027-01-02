/* Gerado pela análise da IA em cada jornada (ver CLAUDE.md, "Análise da jornada"). round = jornada da Liga (lr) ou da Champions (ucl). */
window.ANALISE = {
  lr: {
    round: 17, label: '17 (ronda 12)', created: '2027-01-02T10:50:00Z',
    summary: 'Fecha hoje, sábado 2 jan, às 20:15 (Sporting–Santa Clara antecipado para as 20:30), antes de acabar a J16: faltam Moreirense–Académico e Vitória–Rio Ave no domingo 3 jan. A meia-final da Taça da Liga Benfica–Porto é a 5 jan e o vencedor joga a final a 9 jan, pelo que o seu jogo da J17 é adiado (Braga–Porto sai de 10 jan; Arouca–Benfica a 10 jan, um dia depois da final, quase de certeza também). Um dos dois fica a 0, mais ou menos 50/50, e não se sabe qual no fecho. Onze para os dois cenários: 45,3 de média (44,1 sem o Porto, 46,5 sem o Benfica) contra 41,8 do onze da J16. Férias: não.',
    recommendation: [
      'Transferência (plano Dahl): Samu (1,05) → Selvi Clúa (Casa Pia, 0,55), saldo 1,60. O Casa Pia joga a 10 jan em Viseu e não tem nada a ver com a Taça da Liga.',
      'Onze 3-5-2 (45,3 de média nos dois cenários): Diogo Costa · Bednarek, Strata, Spencer · Gabri Veiga ©, Messeguem, Gil Martins, Kahraman, Fukui · Pavlidis, Barbero. Ficam de fora Zaidu, Prestianni e Echeverri para não somar mais Porto/Benfica no onze.',
      'Banco, por esta ordem: Lucas França, Echeverri, Flávio Gonçalves, Buatu. Sem o Porto entram França (Diogo Costa), Echeverri (Gabri Veiga, herda a braçadeira) e Buatu (Bednarek). Sem o Benfica entra o Flávio Gonçalves (Pavlidis) e o capitão continua o Gabri Veiga.',
      'Treinador: Sporting. Joga hoje em casa com o Santa Clara e a Taça da Liga não lhe toca. O do Porto e o do Benfica são uma aposta 50/50.',
      'Férias: não. Valem metade do vencedor (42-49 nas rondas 1-10) e o esperado é ≈45 + treinador. Numa ronda em que todos perdem o Porto ou o Benfica, o vencedor deve fazer menos, e as férias valem menos.',
      'Números aproximados: usam a força das equipas da J16, porque as odds da J17 ainda não foram recolhidas. Corre o coletor do Sofascore antes das 20:15 para afinar.'
    ],
    risks: [
      'Só há 3 substituições. Sem o Porto gastam-se as 3 (Costa, Bednarek, Veiga). Se amanhã Kahraman, Messeguem (Moreirense–Académico) ou Strata (Vitória–Rio Ave) se lesionarem ou forem expulsos, fica um 0 sem substituto.',
      'Datas do Braga–Porto em conflito nas fontes (12 jan no O Jogo; 10 fev no Dia de Jogo). O adiamento do Arouca–Benfica, se o Benfica for à final, não está confirmado em nenhuma fonte.',
      'Bednarek estava a um amarelo do castigo antes do Porto–Nacional: confirma se viu amarelo na J16.',
      'A equipa fica fechada às 20:15 de hoje para toda a jornada: não há mudanças depois da Taça da Liga.'
    ],
    adjust: [],
    sources: [
      { source: 'Sporting–Santa Clara abre a jornada 17 às 20:30 (Dia de Jogo, 2 jan)', url: 'https://diadejogo.pt/noticias/liga-agenda-2027-01-02' },
      { source: 'Braga–Porto depende do clássico com o Benfica (Dia de Jogo, 30 dez)', url: 'https://diadejogo.pt/noticias/braga-fc-porto-depende-do-classico-com-o-benfica-2026-12-30' },
      { source: 'Datas possíveis do Braga–Porto (O Jogo, 30 dez)', url: 'https://www.ojogo.pt/futebol/artigo/dependente-da-taca-da-liga-as-possiveis-datas-para-o-braga-fc-porto/18164160' },
      { source: 'Calendário da Liga (Dia de Jogo)', url: 'https://diadejogo.pt/liga/calendario' },
      { source: 'Final Four da Taça da Liga em Leiria, 5-9 jan (Jornal de Leiria)', url: 'https://www.jornaldeleiria.pt/noticia/final-four-da-taca-da-liga-volta-a-jogar-se-em-leiria' }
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
