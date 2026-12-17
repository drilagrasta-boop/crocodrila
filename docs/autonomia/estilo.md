# AutonomIA: guia de estilo e de produção

Decisões da editora consolidadas na produção do nº 1 (01/12/2026). Valem para toda edição e
prevalecem sobre o desenho original quando divergem. O roteiro `/autonomia` lê este arquivo
antes da redação e o entrega a cada redator e conferente.

## Texto

1. **Leitura sem pergunta final.** A leitura termina em afirmação. Pergunta retórica no fecho
   soa "metida a esperta". Também não usar pergunta no meio como muleta.
2. **Leitura didática.** Escrever para quem não é da área: frase direta, sem metáfora que
   precise de decodificação, sem trocadilho. Se a imagem exige explicação, explicar ou cortar.
3. **Nada de remeter à edição anterior sem explicar.** O leitor novo não leu o piloto nem o
   número passado. Se a nota retoma um assunto, diz o fato em meia frase ("Washington exigiu
   licença para vender chips a cinco países"), em vez de "na edição passada...". A abertura
   pode situar o leitor sobre a publicação.
4. **Siglas explicadas na primeira ocorrência no corpo**, por extenso ou com aposto ("o Cade,
   Conselho Administrativo de Defesa Econômica"). Os destaques do quadro "Nesta edição" podem
   ficar com a sigla. Dispensam explicação: IA, ONU, EUA. A expansão se confere na fonte ou no
   site oficial da instituição, não de memória.
5. **Jargão de imprensa traduzido.** Ex.: link com cota de textos grátis vira "(acesso medido,
   ou seja, abre alguns textos grátis por mês)"; link fechado, "(para assinantes)"; página com
   verificação, "(o site pede verificação ao leitor)".
6. **Sem rima nem eco.** Evitar rima interna ("atacar"/"olhar") e a mesma palavra forte duas
   vezes na mesma leitura ("susto", "medo", "autonomia").
7. **Sem letra de música** nem citação cultural de enfeite. Referência cultural só se a
   editora pedir, e então pelo título, nunca transcrevendo versos.
8. **Contraponto termina na sua própria imagem**, ligado ao título da edição, sem pergunta.
9. **Aviso de uso de IA na abertura** quando a Anthropic aparece em notas: a resenha é feita com
   auxílio do Claude, e esses trechos pedem leitura mais dura (decisão do nº 1). Desde o nº 2:
   aviso sutil, numa frase, só na abertura; não repetir nas notas.
9a. **Leitura sóbria** (nº 2): clara, didática e perspicaz, sem tom de quem ensina, sem receita
   e sem julgar ninguém. A ironia dispensa reforço: não explicá-la nem sublinhá-la.
9b. **Sem palavra repetida na mesma frase ou no mesmo trecho** (no nº 2: "mãos", "números",
   "em... em") e **sem pronome ambíguo** ("quebrá-la" depois de "internet" e "criptografia").
9c. **Chamadas do quadro "Nesta edição" diretas e elegantes**, dizendo qual órgão e de onde
   ("a Câmara dos Deputados", "a Comissão Europeia").
9d. **Abertura até 150 palavras.** Não repetir em toda edição a explicação de que o fato vem
   separado da leitura. "Tradução nossa" sai das notas e vira nota única ao fim da edição.

9e. **Língua estrangeira sai sempre que possível** (nº 3): citação só em português, entre aspas,
   coberta pela nota final de tradução; nome de órgão estrangeiro vira descrição com a sigla.
9f. **O que o rodapé do site já diz não se repete no texto** (nº 3). O aviso de uso do Claude sai
   da abertura; esta regra prevalece sobre o item 9.
9g. **Relato fluido** (nº 3): primeiro o fato, depois a fonte; sujeito explícito; agência de
   notícias por extenso na primeira menção; termo próprio de um grupo explicado na mesma frase;
   nada de "a regra" sem dizer qual; título de nota assertivo.

## Pauta

10. **A pauta não fica presa aos debates do grupo IDEIA** (decisão do nº 2): as sugestões são
    uma entrada entre outras, e a Parada 1 mostra quais notas vieram de fora delas. **Sugestões
    do IDEIA entram** quando a editora indica; fato de antes da janela entra
    com a data dita na frase, sem fingir novidade. O agradecimento ao IDEIA fica só no rodapé;
    não há rubrica própria. O agradecimento é fixo (`AGRADECIMENTO_AUTONOMIA` em `src/lib/autonomia.mjs`).
11. **Tamanho:** o desenho previa 8 a 12 notas e ~2 mil palavras; o nº 1 saiu com 13 notas e
    ~5,4 mil, por decisão da editora. Antes de acrescentar, propor o que sai.
12. **Contraponto com voz de quem é afetado.** Antes de declarar que "as fontes não trazem fala
    da comunidade", procurar a organização representativa (no nº 1, a Conaq tinha falado).
13. **Pistas também do grupo de WhatsApp "AutonomIA"** da editora: só os links, nunca nome ou
    fala de quem encaminhou.

## Conferência

14. **Correções dos conferentes se aplicam por padrão**; a editora só decide as divergências
    entre conferentes. Todo trecho acrescentado depois da conferência volta a ela.
15. **Fonte única e números de terceiros sempre atribuídos na frase**; previsão de banco ou
    consultoria é "estimativa de X citada por Y".
16. **Sites que barram leitura automática** (Nasdaq, GMC Online, sis.sirp.pt, Politico,
    elpais.com, nytimes.com) se leem pelo navegador da editora. O El País bloqueia a rede depois
    de poucas navegações automáticas: pedir à editora que cole o texto. Nunca contornar bloqueio
    com identidade falsa ou cabeçalho forjado.
17. **Acréscimo depois da publicação** (decisão de 02/12/2026, no nº 1): passa pela conferência
    como qualquer trecho novo, pela prévia e pelo aval da editora, e a edição ganha nota de
    atualização no rodapé, pelo campo `atualizacao` do frontmatter. Molde: "Atualizada em 2 de
    dezembro de 2026, para acrescentar ao Contraponto o Observatório Goiano das Comunidades
    Quilombolas." A nota diz a data e o que mudou, sem repetir o conteúdo.
17a. **Atualização ressaltada** (decisão de 17/12/2026, no nº 3): se um fato novo muda a edição
    publicada, o aviso com a data aparece também no topo, antes da abertura, no início de cada nota
    alterada e no destaque do quadro "Nesta edição". Rever ainda resumo, abertura, Contraponto e
    Memória, e preparar mensagem breve para os grupos.

## Produção (técnico)

18. **Prévia local estável:** gerar o site com os rascunhos numa pasta temporária
    (`MOSTRAR_RASCUNHOS=1 npx astro build --outDir <pasta temporária>`) e servir essa pasta
    (`python -m http.server 4321 --bind 127.0.0.1`). Regenerar a cada alteração e reabrir a
    página. Não usar `astro dev` para a prévia: no Windows ele perde o cache depois de salvar o
    arquivo, e reinícios deixam processos órfãos disputando a mesma pasta `.astro`.
19. **Encerrar os servidores** que a sessão abriu ao terminar.
20. **Fechamento no dia da saída** (nº 2): o que depende do relógio vai com marcador
    `[A CONFERIR NO FECHAMENTO: ...]` e se resolve de manhã, antes do aval. Se o dado ainda não
    existe (texto oficial não publicado, relatório não entregue), a frase diz isso com a hora
    ("Até a manhã de 9 de dezembro, a ONU não havia publicado o texto oficial").
21. **Publicar a partir de `origin/main`** numa cópia de trabalho limpa (`git worktree add`),
    copiando só os arquivos da edição; nunca rebase, `reset --hard` nem push forçado.
