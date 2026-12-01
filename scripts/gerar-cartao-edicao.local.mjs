// Cartão de divulgação de uma edição do radar (1080x1080), para LinkedIn e afins.
// Uso, na raiz do projeto:  node scripts/gerar-cartao-edicao.mjs <numero> <slug> [saida.png]  (o slug hoje não aparece no cartão)
// Ex.: node scripts/gerar-cartao-edicao.mjs 23 2026-10-31-edicao-023 public/divulgacao/edicao-023-linkedin.png
// As manchetes saem do campo `destaques` do frontmatter; o cartão usa as quatro primeiras, encurtadas à mão em MANCHETES.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { CROCODRILA, svgDataUri } from '../src/lib/og/artes.mjs';

const C = { papel: '#f2e9d2', tinta: '#1d2b24', jacare: '#3c5a45', terracota: '#9c4a2e', ouro: '#c49a3a' };
const el = (style, children) => ({ type: 'div', props: { style, children } });

const [numero, slug, saida = `edicao-${process.argv[2]}-linkedin.png`] = process.argv.slice(2);
if (!numero || !slug) throw new Error('uso: node scripts/gerar-cartao-edicao.mjs <numero> <slug> [saida.png]');

// Para uma nova edição, acrescentar aqui as quatro manchetes dela.
const MANCHETES_POR_EDICAO = {
  23: [
    'Gemini 4 Carbon assume a ponta e lidera a pesquisa jurídica da Vals',
    'Mistral Large 4 abre os pesos do melhor modelo aberto para código',
    'OpenAI diz ter refutado a Hipótese do Tempo Exponencial',
    'FGV: em 43,5% dos casos, só o próprio profissional confere o resultado',
  ],
  24: [
    'GPT-6 Cyber: 948 ataques ao kernel do Linux, a US$ 1.279 cada',
    'Memória de agentes: com wiki, 87% dos critérios; só com busca, 73%',
    'Inkling 2 Small anuncia a intenção de abrir os pesos',
    'Pedir citações faz a fabricação disparar em modelos abertos',
  ],
};
const MANCHETES = MANCHETES_POR_EDICAO[numero];
if (!MANCHETES) throw new Error(`faltam as manchetes da edição ${numero} em MANCHETES_POR_EDICAO`);

const mono = { fontFamily: 'JetBrains Mono', fontWeight: 500, display: 'flex' };
const manchete = (t) =>
  el({ display: 'flex', alignItems: 'flex-start', marginTop: 20 }, [
    el({ display: 'flex', width: 16, height: 16, backgroundColor: C.ouro, marginRight: 22, marginTop: 14 }),
    el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 34, color: C.tinta, lineHeight: 1.25, width: 760 }, t),
  ]);

const arvore = el({ display: 'flex', width: 1080, height: 1080, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
  el({ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 970, height: 970, border: `10px dashed ${C.terracota}`, borderRadius: 64, paddingTop: 54 }, [
    el({ ...mono, fontSize: 28, letterSpacing: 7, color: C.terracota }, `RADAR SEMANAL · EDIÇÃO Nº ${numero}`),
    el({ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 16 }, [
      el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 70, color: C.tinta, lineHeight: 1.1 }, 'IA em Cognição'),
      el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 70, color: C.tinta, lineHeight: 1.1 }, 'Nada Exauriente'),
    ]),
    { type: 'img', props: { src: svgDataUri(CROCODRILA), width: 260, height: 96, style: { marginTop: 22 } } },
    el({ display: 'flex', flexDirection: 'column', marginTop: 16 }, MANCHETES.map(manchete)),
    el({ ...mono, fontSize: 32, color: C.terracota, marginTop: 'auto', marginBottom: 50 }, 'crocodrila.netlify.app/edicoes'),
  ]),
]);

const svg = await satori(arvore, { width: 1080, height: 1080, fonts: carregarFontes() });
writeFileSync(saida, new Resvg(svg, { fitTo: { mode: 'width', value: 1080 } }).render().asPng());
console.log('ok', saida);
