import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ---------------------------------------------------------------------------
// EDIÇÕES — a newsletter semanal.
// Cada edição é um arquivo em src/content/edicoes/ (ex.: 2026-06-08-edicao-12.md)
// ---------------------------------------------------------------------------
const edicoes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/edicoes' }),
  schema: z.object({
    numero: z.number(),                 // 1, 2, 3...
    titulo: z.string(),                 // o título "lavrado" da semana (pode ser uma tirada jurídica)
    data: z.coerce.date(),              // AAAA-MM-DD
    dateline: z.string().optional(),    // ex.: "Lavrado em 30 de maio de 2026, com efeitos retroativos a 23 de maio"
    resumo: z.string(),                 // chamada de 1–2 frases (aparece na lista e no preview)
    destaques: z.array(z.string()).default([]), // bullets do "nesta edição"
    pdf: z.string().optional(),                 // caminho do PDF original em /public (ex.: /relatorios/...pdf)
    editores: z.array(z.string()).default([]),  // curadoria e edição (assina o rodapé da edição)
    rascunho: z.boolean().default(false),       // true = não publica
  }),
});

// ---------------------------------------------------------------------------
// CROCODRILA — vitrine dos projetos de vocês.
// Cada projeto é um arquivo em src/content/crocodrila/ (ex.: conversor-pdf-txt.md)
// ---------------------------------------------------------------------------
const crocodrila = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/crocodrila' }),
  schema: z.object({
    titulo: z.string(),
    subtitulo: z.string(),
    data: z.coerce.date(),
    status: z.enum(['em uso', 'em desenvolvimento', 'experimento', 'aposentado']).default('em uso'),
    tags: z.array(z.string()).default([]),
    repo: z.string().url().optional(),  // link do código, se houver
    demo: z.string().url().optional(),  // link de demonstração, se houver
    credito: z.string().optional(),     // autoria/crédito (ex.: "George Marmelstein · Sistema Marmelstein")
    destaque: z.boolean().default(false), // aparece em destaque na home
    ordem: z.number().default(99),       // ordena os cards (menor = primeiro)
    pose: z.enum(['pensando', 'site', 'lupa', 'papeis', 'tarja', 'balanca', 'martelo', 'caderno', 'grafo', 'microfone', 'medidas', 'oraculo']).optional(),
  }),
});

// ---------------------------------------------------------------------------
// ENTREVISTAS — conversa com um convidado que entende de IA (sem periodicidade fixa).
// Cada entrevista é um arquivo em src/content/entrevistas/ (ex.: 2026-06-joana-silva.md)
// ---------------------------------------------------------------------------
const entrevistas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entrevistas' }),
  schema: z.object({
    convidado: z.string(),              // nome do entrevistado
    papel: z.string(),                  // quem é / o que faz (ex.: "pesquisadora em PLN, USP")
    titulo: z.string(),                 // título/chamada da entrevista
    data: z.coerce.date(),
    resumo: z.string(),                 // 1–2 frases
    foto: z.string().optional(),        // caminho de uma foto em /public (opcional) — usada no compartilhamento/OG e como fallback do avatar
    foto_avatar: z.string().optional(), // recorte fechado no rosto p/ o avatar redondo; se ausente, usa `foto`
    foto_cartao: z.string().optional(), // foto dos cartões (home e lista) quando deve diferir do avatar da página; se ausente, usa `foto_avatar`
    foto_destaque_largura: z.number().optional(), // largura (px) da foto no destaque da lista de entrevistas, para fotos de baixa resolução; se ausente, 220
    foto_inicio: z.string().optional(), // foto do destaque na página inicial, quando deve diferir da dos cartões; se ausente, usa `foto_cartao`
    foto_legenda: z.string().optional(),// legenda da foto (ex.: "Autorretrato")
    linkedin: z.string().url().optional(), // perfil do entrevistado no LinkedIn (link no rodapé)
    curadoria: z.string().optional(),   // curador da entrevista, creditado no rodapé (ex.: "Manuel David Masseno")
    atualizacao: z.string().optional(), // nota de atualização pós-publicação, exibida no rodapé após o crédito
    rascunho: z.boolean().default(false),
  }),
});

// ---------------------------------------------------------------------------
// HABEAS HOBBY — o contrapeso humano. Um hobby sugerido por mês, para resguardar
// o que a máquina não faz por você. Arquivos em src/content/hobbies/
// ---------------------------------------------------------------------------
const hobbies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hobbies' }),
  schema: z.object({
    titulo: z.string(),                 // o hobby do mês (ex.: "Desenho de observação")
    categoria: z.string().optional(),   // ex.: "Desenho", "Culinária", "Música"
    data: z.coerce.date(),
    resumo: z.string(),
    desafio: z.string().optional(),     // o convite do mês, em uma frase
    arte: z.string().optional(),
    materiais: z.array(z.string()).default([]), // o que basta para começar
    tags: z.array(z.string()).default([]),
    rascunho: z.boolean().default(false),
  }),
});

// ---------------------------------------------------------------------------
// ENSAIOS — texto autoral sobre IA, da casa ou de convidados, sem periodicidade.
// Não é a notícia da semana (isso é a edição) nem a ferramenta com passo a passo
// (isso é a Crocodrila): é argumento, experiência de uso, crítica ou caso testado.
// Arquivos em src/content/ensaios/ (ex.: 2026-07-31-bajulacao-da-maquina.md)
// ---------------------------------------------------------------------------
const ensaios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ensaios' }),
  schema: z.object({
    titulo: z.string(),
    subtitulo: z.string().optional(),   // linha de apoio, abaixo do título
    data: z.coerce.date(),
    resumo: z.string(),                 // 1–2 frases (lista, home e preview)
    autor: z.string().default('Adriana Aneli'),
    papel: z.string().optional(),       // quem é o autor convidado (ex.: "juíza do trabalho, TRT-2")
    linkedin: z.string().url().optional(), // perfil do autor convidado, se houver
    tags: z.array(z.string()).default([]),
    // aviso ao leitor no alto do texto (ex.: conflito de interesse declarado)
    nota: z.string().optional(),
    pose: z.enum(['pensando', 'site', 'lupa', 'papeis', 'tarja', 'balanca', 'martelo', 'caderno', 'grafo', 'microfone', 'medidas', 'oraculo']).optional(),
    // arte de divulgação própria do ensaio (chave em ARTES_ENSAIO, src/lib/og/artes.mjs);
    // padrão da casa: todo ensaio novo ganha a sua
    arte: z.string().optional(),
    rascunho: z.boolean().default(false),
  }),
});

// ---------------------------------------------------------------------------
// AUTONOMIA — a resenha crítica das quartas, assinada por Adriana Aneli.
// Não é a edição de sábado (só fonte primária): aqui a imprensa entra como fonte,
// e cada nota separa o fato da leitura. numero 0 = edição piloto.
// Arquivos em src/content/autonomia/ (ex.: 2026-12-02-autonomia-001.md).
// A estrutura do texto é conferida por scripts/checar-autonomia.mjs.
// ---------------------------------------------------------------------------
const autonomia = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/autonomia' }),
  schema: z.object({
    numero: z.number(),                 // 0 = piloto; 1, 2, 3...
    titulo: z.string(),
    data: z.coerce.date(),              // a quarta-feira de saída
    periodo_inicio: z.coerce.date(),    // primeiro dia coberto (quarta anterior)
    periodo_fim: z.coerce.date(),       // último dia coberto (terça)
    resumo: z.string(),                 // 1–2 frases (lista, feed e preview)
    // chamada do quadro "Nesta edição": texto simples, ou texto + título exato da nota para onde leva
    destaques: z.array(z.union([z.string(), z.object({ texto: z.string(), nota: z.string() })])).default([]),
    autor: z.string().default('Adriana Aneli'),
    rascunho: z.boolean().default(false), // true = não publica
    atualizacao: z.string().optional(), // nota de atualização pós-publicação, exibida no rodapé
  }),
});

export const collections = { edicoes, crocodrila, entrevistas, hobbies, ensaios, autonomia };
