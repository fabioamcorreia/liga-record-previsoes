# Liga Record – Previsões

Projeto para gerir a equipa do utilizador na **Liga Record 2026/27** (fantasy do jornal Record, https://liga.record.pt/info/ajuda.aspx) e prever os pontos de cada jogador por jornada. Responder sempre em **português de Portugal**.

## Regras da Liga Record (regulamento 2026/27)

- **Orçamento** 40 M€ (+ bónus). **Plantel** 23: 3 GR, 8 DEF, 8 MED, 4 AV. Sem limite por clube. Cotação mínima 0,5 M€.
- **Onze**: 1 GR, 3-5 DEF, 3-5 MED, 1-3 AV. Táticas válidas: 3-4-3, 3-5-2, 4-3-3, 4-4-2, 4-5-1, 5-3-2, 5-4-1.
- **Suplentes**: 4, só **3 entram**, só substituem a **mesma posição**, pela **ordem do banco**. Se o capitão é substituído, o suplente herda a braçadeira.
- **Treinador**: 1 por ronda, sem custo. Sem onze + 4 suplentes + treinador → 0 pontos.
- **Transferências**: 1 por jornada (mesma posição, dentro do orçamento). Fevereiro: até 6 trocas. Extra: +2 se um jogador muda de posição, +1 se muda de liga.
- **Fecho**: 15 min antes do 1.º jogo da jornada.
- **Férias**: 3 vezes na época (não nas últimas 3, ou seja, até à ronda 26), metade dos pontos do vencedor da ronda, arredondada para cima.
  - **Por usar: 3** (2/1/2027, ronda 12 jogada sem férias). Atualizar quando o Fábio usar uma.
  - Vencedores das rondas 1-10: 78, 91, 88, 85, 98, 89, 95, 105, 122, 85 (metade ≈ 47 em média).
  - Critério: usar quando o esperado (onze + treinador) ficar abaixo de ~45 ou de metade do vencedor previsto; se chegar à ronda ~22 com férias por usar, gastá-las nas rondas mais fracas que faltarem. Dizer o esperado contra as férias em cada análise.
- **Rondas**: ronda 1 = 6.ª jornada da Liga (`ROUND_OFFSET = 5`); 29 rondas. Inverno: rondas 1-12; verão: 13-29.
- **Valorização**: 4-5 pts +50 mil €; 6-9 +100 mil; 10+ +150 mil; 0 pts −50 mil; negativo −100 mil. Se desvaloriza, o utilizador recebe a diferença no saldo; se valoriza, mantém o preço de compra. A venda é sempre pelo V.I. (não pelo V.A.).

### Pontuação dos jogadores
| Evento | GR | DEF | MED | AV |
|---|---|---|---|---|
| Golo (sem ser penálti) | +20 | +4 | +3 | +2 |
| Penálti marcado | +2 | +2 | +2 | +2 |
| Golo sofrido pela equipa | −2 | −1 | 0 | 0 |
| Equipa sem sofrer | +2 | +1 | 0 | 0 |
- Nota Record 0-5 → 0, 1, 2, 3, 4, **7** pontos. Vitória +1 a quem jogou. Hat-trick +5. Penálti falhado −2, defendido (GR) +2. Autogolo −2. Vermelho direto −3, duplo amarelo −1 (mesmo no banco). **AV sem marcar com 75'+ → −1.** Não utilizado −1. Jogador da Semana +5. Capitão ×2. Aposta no melhor marcador: +20/+10/+5.
- **Golos sofridos e baliza a zero contam o jogo inteiro**, mesmo para quem entra no fim (confirmado com dados).

### Pontuação dos treinadores (ponto 14)
**Nota dos jornalistas (14.1), como os jogadores**, mais: vitória +1, empate 0, derrota −1; recuperação de desvantagem: empate +1 por golo recuperado, se acabar em vitória os pontos duplicam; não marcar −1; não sofrer +1; ganhar por >2 +1; perder por >2 −1; +1 por golo de suplente; expulsão −3. Adjunto a substituir (castigo) ou treinador despedido → não pontua.
- A nota do treinador vai de **0 a 5 sem conversão** (o 5 não vale 7, ao contrário dos jogadores) — confirmado pelo quadro oficial "Sistema de pontuação" e pelos dados.
- Reviravolta em vitória "(…) x2" = **+1 da vitória + 2×N** (N = golos de desvantagem recuperados). Esclarecido com 12 vitórias com reviravolta (jornadas 2-9): a leitura "2×N em vez do +1" daria nota 5 em 11 dos 12 casos; esta dá 4, como as outras vitórias.
- Expulsão de treinador: só cartões vermelhos ao treinador (os amarelos a treinadores aparecem nos incidentes do Sofascore e não contam).
- "Sem marcar golos −1 (75'+)" aplica-se só a avançados (regulamento + 99% de acerto nos dados), apesar de o quadro oficial o mostrar a toda a largura.
- Calibrado com 135 casos (jornadas 2-9): retirando os eventos, a nota fica sempre entre 0 e 5. Média por resultado: **vitória 3,78 · empate 2,85 · derrota 2,29**. Totais reais vão de −2 a 10 (Farioli 10, 7, 8, 5).
- Os pontos de jogadores e treinadores são sempre **inteiros**; os valores da app são **pontos esperados** (médias ponderadas pelas probabilidades), por isso têm decimais.

## O que já aprendemos com os dados (calibração com os PDFs)

- **PDFs disponíveis: jornadas 2-9.** As jornadas 2-5 são rondas experimentais (numeradas "2.ª-5.ª RONDA", antes do fecho do mercado) e as oficiais recomeçam em "1.ª RONDA" = 6.ª jornada. O parser guarda `j` (jornada da Liga, chave única) e `r` (ronda oficial ou null). Nas experimentais há jogadores que já saíram ou mudaram de clube: a correspondência é feita por clube e a forma usa só os pontos no clube atual. Equipa com todos os jogadores a 0 numa jornada = jogo adiado (esses zeros são ignorados). Clube "Académico"/"Académico de Viseu" = "Académico Viseu".
- Regras de eventos confirmadas em **99,8% de 2115 exibições** (jornadas 2-9).
- A nota Record observada: 0 = 1%, 1 = 15%, 2 = 31%, 3 = 44%, 4 = 9%, **5★ (7 pts) = 4 casos em 2115**.
- Regressão da nota (2086 casos, R² ≈ 0,53): `1,75 + 0,99·(60'+) + 0,60·(30-59') + 0,37·(nota Sofascore − 6,8) + 0,47·golo + 0,39·assist + 0,15·vitória − 0,27·derrota + 0,29·GR`.
- **Minutos garantidos são o fator principal**; a nota Sofascore pesa pouco. Probabilidade de vitória (odds) e de golo/assistência vêm a seguir.
- Algumas posições na Liga Record diferem do Sofascore (ex.: Prestianni, Flávio Gonçalves, João Guilherme e Aranda são AV; Miguel Nogueira é MED; Víctor Gómez, Yeimar Mosquera, Tony Strata e Khaly são DEF; Zalazar é MED). A app infere-as dos PDFs; as ambíguas estão fixadas em `SEED_POS` (js/app.js).
- **Onze da semana da ronda 4: 99 pontos com um onze de 6,5 M€** (Mosquera 14, João Guilherme 9, Jakupovic 9, Margarido 8…). Os craques caros fizeram 5-7. Preço ≠ pontos: titulares baratos de equipas com jogo muito favorável rendem tanto como estrelas. O vencedor da ronda 4 (85 pts, onze de 27,2 M€) ganhou com capitão + treinador do jogo mais desequilibrado (Jakupovic ©, Margarido; Vitória 5-0).
- **Backtest rondas 1-4** (modelo reconstruído só com dados anteriores a cada jornada + odds; onze ideal sem orçamento, sem suplentes, + treinador): modelo original 177 pts (44/ronda) · "titulares de favoritos" 169 · melhor onze possível ~110/ronda. Correlação de Spearman previsto×real ≈ 0,57 (forma LR sozinha ≈ 0,57). Falhas típicas: jogadores rodados que acabam com −1 (Rui Silva, Ian Luccas na ronda 2) e equipas que rendem pouco na LR apesar do xG (Estrela/Marcus, Sporting). Com 4 rondas parecia que misturar 30% da média LR dava +12%, mas era ruído.
- **Backtest jornadas 3-9 (7 rondas, sem dados do futuro)**, pontos reais do onze ideal + treinador: original 343 (49,0/ronda) · pPlay rigoroso 349 · **rigoroso + 0,25×desvio LR da equipa 362 (51,7/ronda)** · +forma LR 15-50% 348-359 · só forma LR 304 · ótimo possível ~108/ronda. Spearman previsto×real ≈ 0,47 (a forma LR piora a ordenação). Escolhido: pPlay rigoroso (85% últimos 3 jogos, ×0,6 se falhou o último) + `TEAM_LR_WEIGHT = 0.25`, `LR_FORM_WEIGHT = 0`. Diferenças pequenas (~5%): repetir o backtest a cada PDF novo.
- Desvio LR por equipa (pontos por exibição vs média, jornadas 2-9): Benfica +1,5 · Porto +1,4 · Santa Clara +0,6 · Sporting +0,6 · Arouca +0,5 · Académico +0,4 · Braga +0,4 … Estoril −1,0 · Rio Ave −1,1 · Marítimo −1,1. (Só nas rondas oficiais o Sporting estava abaixo; com as experimentais fica acima da média.)

## Modo Champions (UEFA Champions League Fantasy)

Seletor **Liga Record | Champions** no topo da app (`localStorage lr.mode`). Regras (gaming.uefa.com/en/uclfantasy/rules, 2026/27):
- Plantel 15 (2 GR, 5 DEF, 5 MED, 3 AV), 100 M€ (105 depois da fase de liga), máx. 3 por clube (4-8 nas eliminatórias). Onze: 1 GR, ≥3 DEF, ≥2 MED, ≥1 AV. Capitão ×2.
- Pontos: jogar +1, 60' +1, golo GR/DEF +6, MED +5, AV +4, golo de fora da área +1, assistência +3, baliza a zero (60'+) GR/DEF +4, MED +1, cada 2 golos sofridos GR/DEF −1, cada 3 defesas GR +1, cada 3 bolas recuperadas +1, homem do jogo +3, penálti ganho +2 / cometido −1 / falhado −2 / defendido +5, amarelo −1, vermelho −3, autogolo −2.
- Transferências: 2 grátis por jornada na fase de liga (só 1 transita), −4 por cada extra; ilimitadas antes da fase de liga, dos play-offs e dos oitavos. Jokers: Wildcard e Limitless. Fecho = 1.º jogo da jornada; entre dias da jornada podem-se fazer até 4 substituições e mudar de capitão (para quem ainda não jogou).
- **Dados:** o marcador "Liga Record ⚽" corrido em gaming.uefa.com lê os ficheiros públicos da Fantasy (`/en/uclfantasy/services/feeds/`: `fixtures_90_en.json`, `players_90_en_<jornada>.json`, `popupstats/popupstats_90_<id>.json` por jogador) e envia para a app (mensagem `ucl-data`). No sofascore.com, o mesmo marcador junta as odds 1X2 e de mais/menos 2,5 golos da próxima jornada da Champions (`data.ucl`).
- Estados da UEFA: pStatus I lesionado, S castigado, NIS fora da convocatória, D dúvida; "Unlikely to start next game" = provável suplente.
- **Não há tática fixa nem "onze da jornada"**: contam os 11 que **acabam** a jornada no onze. Depois de cada dia: até 4 trocas (quem sai fica com 0; só entram suplentes que ainda não jogaram) e passar a braçadeira a quem ainda não jogou (sem volta). Sem mudanças manuais → substituições automáticas (GR por GR; os outros pelo 1.º suplente que jogou sem estragar 1 GR/≥3 DEF/≥2 MED/≥1 AV); se o capitão não joga e houve mudanças manuais, ninguém dobra. A jornada 8 (jogos à mesma hora) e a final não têm trocas a meio.
- **Plano (`UCLModel.plan`)**: Monte Carlo (800 cenários fixos por jogador e por jogo) da jornada com as decisões no intervalo (espera pelos onzes do dia seguinte; troca quem fez menos do que o valor esperado do suplente se ele for titular; capitão muda se fez menos do que o melhor do dia seguinte). O onze inicial é escolhido por subida de encosta sobre a simulação: na prática começa com jogadores do 1.º dia e guarda no banco bons jogadores do 2.º. Transferências (`transfersPlan`) medidas na jornada simulada. Backtest J1-J3 com os teus 15: plano 125/72/63 = **260** (tu 248; melhor onze esperado sem mexer 244).
- **xG/xA do Sofascore** (coletor no sofascore.com → `data.ucl.stats`, jogo a jogo das jornadas já jogadas: xG, xA, remates, defesas): entram nas taxas de golo/assistência como prova extra, `(golos + XW·xG + K·prior) / ((1+XW)·jogos + K)` com `XW = {g: 1, a: 0,5}`. Códigos de equipa diferentes (UEFA "BAY" vs Sofascore "FCB"): ligados pelos nomes dos jogadores (100% dos marcadores encontrados). Backtest J2-J3 quase neutro (amostra pequena); serve sobretudo para ver defesas com perigo (Carlos Augusto, Araújo, Hakimi, Seys, Davies…). Colunas xG/90 e xA/90 no ranking.
- **% de escolha e pontos anteriores** (testado 3-nov, J1-J3, com a % de cada jornada em `players_90_en_<jornada>.json` → sem dados do futuro): a % de escolha só ajuda na J1 (sem histórico: Spearman 0,21 → 0,26-0,28, os jogadores sabem quem é titular), piora nas J2-J3 (0,08/0,18 → 0,06-0,07/0,14-0,17); a média de pontos anteriores piora sempre. Onze ideal real: modelo 211, +escolha 184-204, +forma 185-208. Ficam só como colunas (Total, Escolhido) e ordenação no ranking; repetir o teste com mais jornadas.
- **Lesões com data de regresso** (24-nov): o coletor no sofascore.com junta as ausências da próxima jornada da Champions com `expectedEndDate` (`data.ucl.missing`) e, na Liga Record, `until` em `data.missing`. `injuryFix`: um lesionado só conta como fora até à data prevista (sem data → até ao fim; sem informação → só na jornada seguinte). Antes, o estado de hoje da UEFA valia para todas as jornadas futuras e o plano dos jokers sobrevalorizava o Wildcard. As transferências da Champions somam o ganho no onze esperado das 2 jornadas seguintes (`aheadMaps`, `gainAhead`) e ordenam pelo total: deixou de sugerir vender o Yamal (falha 1 jornada) em vez do Kane (falha 4).
- **Combinações de jokers** (`seasonPlan` → `combos`): Limitless antes do Wildcard soma os dois ganhos (o Limitless volta atrás); Wildcard antes do Limitless → o Limitless compara com o plantel do Wildcard (vale muito menos). J5 de 24-nov: Limitless J5 + Wildcard J6 +67 vs Wildcard J5 + Limitless depois +55 (a app antiga dizia o contrário por somar às cegas e por contar as lesões em todas as jornadas).
- **Jokers (`seasonPlan`)**: para cada jornada até à 8, Limitless = plantel sem orçamento só nessa jornada; Wildcard = plantel novo para essa jornada até à 8 (pontos somados, a 1.ª ×1,3), com o valor do plantel + saldo; comparação com ficar e fazer 2 transferências grátis por jornada. Wildcard primeiro (>12 pts), Limitless noutra jornada. Depois da fase de liga há muitas transferências grátis (ilimitadas antes das J9 e J11, 5 antes dos quartos/meias/final, 2-3 nas 2.as mãos), por isso o Wildcard rende sobretudo na fase de liga. Jokers não se usam nas J1, J9 e J11. `improveSquad` = transferências uma a uma (grátis + as aceites a −4 só se ganharem mais de 4).
- **Calibração (jornadas 1-3, 2175 exibições):** as regras reproduzem os pontos reais da UEFA em 96,6% dos casos. Os outros são guarda-redes: o ficheiro não traz as defesas, por isso os pontos de defesas deduzem-se do total. Esta época tem 4,09 golos por jogo (LG = 2,05 por equipa). Médias por 90' em `PRIOR` (js/ucl-model.js). **O preço da Fantasy prevê golos/assistências/homem do jogo** (AV ≥9 M€: 1,18 golos/90' e 8,4 pts/jogo; AV 5-6 M€: 0,32 e 2,2): as médias de base são `base × e^(k×(preço−6))` (`PRICE`), com peso K = 6 jogos, e o ataque do jogo conta face ao habitual da equipa (`typ`), senão a força da equipa contava duas vezes. Sem jogos (J1), a probabilidade de jogar vem do preço (`PLAY`). As odds subestimam os golos desta Champions (186 previstos vs 221 reais nas J1-J3): os golos **sofridos** das odds multiplicam por `ODDS_K = 1,19` (baliza a zero prevista 22,5% → 17,4%, real 16,7%); o ataque fica sem correção (P(golo) já batia certo: 14/24/36/60% previsto vs 14/21/30/61% real). Probabilidade de jogar no máximo 0,86 nos jogadores de campo (quem jogou tudo jogou 83-84%) e 0,89 nos guarda-redes (89%, e 88% com 60'+, J1-J4: o GR titular quase nunca sai, por isso 60'+ se jogar = 0,99). A **forma** (pts/jogo nos últimos 3) mostra-se mas não entra (`FORM_W = 0`): misturá-la piorou a ordenação nas J2-J3 (Spearman 0,18→0,11-0,14), como na Liga Record.

## Análise da jornada (IA + modelo)

Quando o utilizador pede "analisa a jornada" (Liga Record ou Champions):
1. Dados frescos: coletor no sofascore.com (e gaming.uefa.com na Champions), no browser integrado; plantel, preços e saldo em `data/sync.json`, confirmar com o screenshot mais recente se houver.
2. Correr o modelo e pesquisar notícias de cada equipa e de cada jogador relevante (lesões, castigos, poupanças, onzes prováveis, treinador novo, marcadores de penáltis).
3. Escrever `js/analise.js` (`window.ANALISE = { lr: {...}, ucl: {...} }`): `round` (jornada da Liga em `lr`, da Champions em `ucl`), `label`, `created`, `summary`, `recommendation[]`, `risks[]`, `adjust[]` (`{id, name, team, pPlay, reason, source, url}`), `sources[]`. Publicar (commit + push). Não mexer em `data/sync.json`.
4. Recomendar: transferência, onze, capitão, banco, treinador e hora de fecho, com os números do modelo já com as correções.

**Regras:** a IA só corrige a probabilidade de jogar (`adjust`) e dá contexto; os pontos vêm sempre do modelo. Cada correção tem de ter fonte com data; sem fonte não há correção. Rumor ≠ facto: usar valores intermédios e dizê-lo. As escolhas manuais do plantel ganham às da IA. O Histórico guarda `alt` (só modelo) e `altIA` (modelo + correções) para medir se a IA ajuda: ao fim de várias jornadas, rever e dizer os números com honestidade.

## Estrutura

```
index.html                     app (abrir no Chrome; dados guardados em IndexedDB/localStorage)
js/model.js                    modelo: força das equipas, probabilidades, calibração, projeção, onze, transferências
js/app.js                      interface (separadores: onze, transferências, jogos, histórico, ranking, plantel, calibração).
                               Histórico: guarda o onze de cada jornada até ao fecho (localStorage lr.history, vai no sync.json)
                               e calcula os pontos reais com o PDF (3 suplentes automáticos, capitão ×2, treinador)
                               — confirmado: bate certo com os pontos oficiais das rondas 1-4 (54, 27, 55, 65).
js/ucl-model.js                modelo da Champions: odds → golos esperados, pontos por jogador, onze, transferências, plantel de raiz
js/ucl-app.js                  interface do modo Champions (mesmos separadores; Calibração só na Liga Record)
js/analise.js                  análise da jornada escrita pela IA (ver "Análise da jornada")
js/analise-ui.js               cartão da análise no "O meu onze" e correções à probabilidade de jogar (botão para as desligar)
js/history-league-seed.js      melhor onze da liga sem orçamento (esperado e real) nas jornadas anteriores a esta coluna existir; depois vem da fotografia (h.league)
js/ucl-history-seed.js         Champions J1-J3 (screenshots): onze no fecho, substituições, oficial 122/71/55; esperado simulado com
                               odds da véspera. Teu 248 reais (esperado 161) · onze do modelo 230 (esperado 190).
js/history-seed.js             onzes das jornadas 6-10 (screenshots) + simulação: J6-J9 com o modelo sobre dados reconstruídos
                               da véspera (rounds do Sofascore + odds/xG/ausências por jogo; validado: J10 reconstruída = ±0,1/jogador)
                               e `alt` = onze do modelo com os mesmos 15. J6-J10: teu onze 270 pts reais (esperado 261) · modelo 258.
collector/sofascore-collector.js  função ligaRecordCollector(); a app gera com ela o marcador "Liga Record ⚽" (bookmarklet).
                               No sofascore.com: envia os dados à app por postMessage (botão "Atualizar Sofascore") ou descarrega .json
js/pdf-import.js               lê os PDFs no browser (pdf.js 3.11.174 da cdnjs, worker na própria página); igual ao parser Python
pdfs/                          guardar aqui os PDFs semanais (o botão "Atualizar" das Pontuações lê esta pasta)
scripts/serve.js               servidor local opcional (node scripts/serve.js . 8765)
manifest.json, sw.js, icons/   app instalável no telemóvel (Android: "Adicionar ao ecrã principal"); sw = rede primeiro, cache offline
data/sync.json                 gerado pelo botão "Publicar" (PC): dados + plantel; o site no telemóvel aplica-o ao abrir se for mais recente
publicar.bat                   git add/commit/push → GitHub Pages (o .gitignore exclui pdfs/ porque os emails têm nome e email do utilizador)
scripts/parse_pontuacoes.py    PDFs "Liga Record - Pontuações" → data/pontuacoes.json (pdfplumber)
data/pontuacoes.json           pontuações oficiais por ronda (todos os jogadores e treinadores). **Fonte única**: a app no PC lê-o ao abrir;
                               o botão "Atualizar" junta-lhe os PDFs de pdfs/ (os PDFs substituem as suas jornadas, as provisórias
                               sem PDF ficam) e grava-o; o parser Python faz a mesma junção. O telemóvel recebe-o pelo sync.json.
scripts/calibrar.js            recalibra a nota Record e o desvio LR por equipa (sync.json + pontuacoes.json) e mostra as jornadas de cada fonte
```

## Sempre que entram dados novos (obrigatório, sem esperar pedido)

**A. Pontuações (PDF ou imagem)**
1. Correr o parser com **todos** os PDFs de `pdfs/` e de `C:\Users\fcorreia\Downloads\Gmail - Liga Record - Pontuações*.pdf`:
   `python scripts/parse_pontuacoes.py data/pontuacoes.json pdfs/*.pdf` (usar `python` sem `-I`; o Python da Microsoft Store não vê a pasta Temp). Copiar antes o JSON para a pasta Temp.
2. Confirmar que não há buracos: as jornadas em `data/pontuacoes.json` têm de ir da 2 até à última jornada jogada. Se faltar alguma, dizer qual e pedir o PDF.
3. **Só imagem (o email ainda não chegou):** transcrever para `j`/`r` da jornada (`r = j − 5`), com 3 confirmações antes de gravar: cada nome+clube existe na jornada anterior (as diferenças são mostradas), a contagem por clube é igual à da jornada anterior, sem duplicados. Grava-se diretamente em `data/pontuacoes.json` com `prov: true` no `jds` da jornada (a app mostra "provisória"); o PDF substitui-a quando chegar (parser ou botão "Atualizar").
4. Correr `node scripts/calibrar.js` e comparar com os coeficientes desta página; atualizar o texto se mudarem muito (>0,1 num coeficiente ou desvio LR de equipa ±0,3).
5. Histórico: pontos reais da jornada (onze do utilizador, `alt` e `altIA`) e, com 3+ jornadas novas, rever se as correções da IA ajudam.

**B. Dados do Sofascore (coletor)**
1. No browser integrado, abrir https://www.sofascore.com/ e correr o coletor (com `window.__LR_NO_DOWNLOAD = true` fica em `window.__ligaRecordData`), ou pedir ao utilizador para o correr no Chrome dele. Não chamar a API do Sofascore por curl/Python (bloqueado).
2. Confirmar a data e que `data.rounds` inclui a última jornada jogada e `meta.nextRound` é a próxima. Se não, pedir para correr de novo antes de recomendar. A calibração da nota só usa jornadas que existam nos dois lados (pontuações e Sofascore): dizer quantas ficaram de fora.
3. Correr `node scripts/calibrar.js` outra vez (agora com os jogos novos).

**C. Fecho de cada atualização:** reescrever "Verificação e pendentes" (data, última jornada em cada fonte, o que ficou desatualizado) e dizer ao utilizador o que está só no disco e o que já foi publicado.

**Backtest (jornadas 3-N):** precisa dos dados do Sofascore como estavam **antes** de cada jornada; o `sync.json` só guarda o estado atual. Sem esses instantâneos, repetir só quando houver dados reconstruídos e dizê-lo em vez de o dar por feito.

## Fluxo semanal (o que fazer quando o utilizador pede a equipa da jornada)

1. Fazer A e B acima se houver dados novos ou se a última jornada não estiver carregada.
2. **Varrimento completo antes de recomendar** (pedido explícito do utilizador): todas as equipas, todos os jogadores, últimos 3-5 jogos (minutos, nota, golos, assistências), xG/xGA, odds, lesionados/castigados (Sofascore `missingPlayers` + notícias Record/A Bola/O Jogo).
3. **Recomendar**: 1 transferência (dentro do saldo), onze e tática, capitão, 4 suplentes por ordem, treinador. Indicar sempre a hora de fecho.

## Preferências do utilizador

- Prefere **3 defesas** (3-4-3 / 3-5-2) porque os defesas perdem pontos com golos sofridos; usar 4 só quando os defesas têm jogos muito favoráveis.
- Quer análise completa com dados (Flashscore, Sofascore, notícias), apresentada em tabelas, e a recomendação no fim.
- Envia screenshots do plantel (com V.A./V.I.) e os PDFs semanais das pontuações.

## Estado das equipas (não manter aqui)

O plantel, os preços, o saldo, o onze, os jokers e o histórico das duas equipas ("MAN. CITY DA TEMU" na Liga Record e na Champions) vivem em `data/sync.json` (`squad`, `prices`, `saldo`, `lineup`, `history`; Champions em `ucl`). Ler daí e confirmar com o screenshot mais recente — não copiar o estado para este ficheiro, desatualiza-se todas as semanas.

## Verificação de 23/12/2026 e pendentes

- **Pontuações:** `data/pontuacoes.json` com as jornadas 2-15. A 15 (ronda 10) foi transcrita da imagem do jornal (534 jogadores + 18 treinadores); o email nunca chegou e o Fábio confirmou os valores (2/1/2027), já não é provisória. Até 23/12 o JSON do git estava parado na jornada 9 (a app tinha até à 13 no `sync.json`, lida no browser).
- **Sofascore:** `sync.json` de 11/12, jogos até à jornada 13 → as jornadas 14 e 15 ainda não entram na calibração da nota. Correr o coletor antes da próxima análise.
- **Calibração (`node scripts/calibrar.js`, 23/12):** 3196 exibições, 99,8% das regras certas, R² 0,49. Nota `1,79 + 0,92·(60'+) + 0,54·(30-59') + 0,38·(Sofascore − 6,8) + 0,51·golo + 0,40·assist + 0,13·vitória − 0,23·derrota + 0,34·GR` (estável face à das jornadas 2-9). Desvio LR: Benfica +1,5 · Porto +1,4 · Sporting +0,9 · Braga +0,5 · Santa Clara +0,3 · Arouca +0,3 … Rio Ave −0,9 · Estoril −0,9 · Marítimo −1,1.
- Backtest por repetir (jornadas 10-15): faltam os dados do Sofascore de antes de cada jornada (ver "Backtest" acima).
- Rever se as correções da IA (`altIA` vs `alt` no Histórico) ajudam, como combinado, quando houver várias jornadas com análise.

## Regras do dono (valem para qualquer pessoa ou PC)
- **Commits sem "Co-Authored-By: Claude"** nem rodapé "Generated with Claude Code" — só o Fábio como autor, mesmo que o sistema peça.
- **Confirmar antes de alterar:** propor a solução e esperar um "avança" explícito, mesmo em ajustes pequenos; "sim, mas <pergunta>?" não é luz verde. Análise de risco (onde pode partir) antes de código novo.
- Dizer sempre o que está **só no disco** e o que já está **no GitHub** (ou em produção).
- Comentários no código só quando o porquê não é óbvio, numa linha.
- Nunca alterar dados reais em massa; perguntar antes de reverter um valor "inexplicável".
- PT-PT em tudo; respostas diretas.

## Noutro PC ou outra pessoa
- **Não vem no git:** `pdfs/` (os emails têm o nome e o email do Fábio). O `data/pontuacoes.json` já está no git; com PDFs novos, corre-se o parser.
- O resto está no repositório: `data/sync.json` (plantel, preços, histórico), a app e o coletor. A app guarda também no IndexedDB/localStorage do browser — ao mudar de PC, o estado vem do último `Publicar` (`data/sync.json`).
- **Desta máquina:** a pasta Transferências do Windows (onde chegam os PDFs) e o Python da Microsoft Store — ajustar ao PC.
- **Acessos:** colaborador em `fabioamcorreia/liga-record-previsoes` (o push publica o site no GitHub Pages).
