// Cartão de divulgação de uma edição do radar (1080x1080), para LinkedIn, Instagram e afins.
// Uso, na raiz do projeto:
//   node scripts/gerar-cartao-edicao.mjs <numero> "<data>" "<manchete>" "<item 1|item 2|item 3>" [saida.png]
// Ex.: node scripts/gerar-cartao-edicao.mjs 25 "14 NOV 2026" "O Fable 5.2 volta ao primeiro lugar. A conta por tarefa sobe." "AlphaProof Code prova o código do Signal|Gemini Decision 1 devolve a dúvida em número|Jusbrasil lê o DJEN pelo advogado" docs/divulgacao/edicao-025.png
// A manchete quebra sozinha em até três linhas; os itens são curtos (uma linha cada), separados por "|".
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { CROCODRILA, ARTE_TRIGESIMA, svgDataUri } from '../src/lib/og/artes.mjs';

const C = { papel: '#f2e9d2', tinta: '#1d2b24', jacare: '#3c5a45', terracota: '#9c4a2e', ouro: '#c49a3a' };
const el = (style, children) => ({ type: 'div', props: { style, children } });

// Formato opcional (6º argumento): "quadrado" (padrão, 1080x1080) ou "horizontal" (1200x627, imagem de link do LinkedIn).
// Ex.: node scripts/gerar-cartao-edicao.mjs 26 "21 NOV 2026" "<manchete>" "<itens>" docs/divulgacao/edicao-026-linkedin.png horizontal
const [numero, data, manchete, itensBrutos, saida = `edicao-${String(process.argv[2]).padStart(3, '0')}.png`, formato = 'quadrado', arte = 'mascote'] = process.argv.slice(2);
// Arte opcional (7º argumento, só no formato horizontal): "mascote" (padrão) ou "surfista", a jacaré
// comemorativa da trigésima edição, que acrescenta a legenda "TRIGÉSIMA EDIÇÃO" sob o rótulo.
if (!['mascote', 'surfista'].includes(arte)) throw new Error('arte deve ser "mascote" ou "surfista"');
const surfista = arte === 'surfista';
if (!numero || !data || !manchete || !itensBrutos) {
  throw new Error('uso: node scripts/gerar-cartao-edicao.mjs <numero> "<data>" "<manchete>" "<item 1|item 2|item 3>" [saida.png]');
}
const itens = itensBrutos.split('|').map((s) => s.trim()).filter(Boolean).slice(0, 3);

const mono = { fontFamily: 'JetBrains Mono', fontWeight: 500, display: 'flex' };

const arvore = el({ display: 'flex', width: 1080, height: 1080, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
  el({ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 970, height: 970, border: `10px dashed ${C.terracota}`, borderRadius: 64, paddingTop: 60 }, [
    el({ ...mono, fontSize: 26, letterSpacing: 6, color: C.terracota }, `RADAR SEMANAL · Nº ${numero} · ${data}`),
    el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 66, color: C.tinta, lineHeight: 1.12, width: 820, textAlign: 'center', justifyContent: 'center', marginTop: 26 }, manchete),
    { type: 'img', props: { src: svgDataUri(CROCODRILA), width: 489, height: 180, style: { marginTop: 10 } } },
    el({ display: 'flex', width: 380, height: 4, backgroundColor: C.tinta, marginTop: 6 }),
    el({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 780, marginTop: 30 },
      itens.map((t) => el({ display: 'flex', alignItems: 'flex-start', marginBottom: 16 }, [
        el({ display: 'flex', width: 14, height: 14, borderRadius: 7, backgroundColor: C.ouro, marginTop: 11, marginRight: 20, flexShrink: 0 }),
        el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 32, color: C.jacare, lineHeight: 1.2 }, t),
      ]))),
    el({ ...mono, fontSize: 30, color: C.terracota, marginTop: 'auto', marginBottom: 48 }, 'crocodrila.netlify.app/edicoes'),
  ]),
]);

// Versão horizontal: manchete à esquerda, Crocodrila e itens à direita.
const arvoreHorizontal = el({ display: 'flex', width: 1200, height: 627, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
  el({ display: 'flex', width: 1140, height: 567, border: `8px dashed ${C.terracota}`, borderRadius: 48, padding: '40px 48px' }, [
    el({ display: 'flex', flexDirection: 'column', width: 600, height: '100%' }, [
      el({ ...mono, fontSize: 20, letterSpacing: 4, color: C.terracota }, `RADAR SEMANAL · Nº ${numero} · ${data}`),
      ...(surfista ? [el({ ...mono, fontSize: 18, letterSpacing: 6, color: C.ouro, marginTop: 10 }, 'TRIGÉSIMA EDIÇÃO')] : []),
      el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 56, color: C.tinta, lineHeight: 1.12, width: 600, marginTop: surfista ? 20 : 26 }, manchete),
      el({ ...mono, fontSize: 24, color: C.terracota, marginTop: 'auto' }, 'crocodrila.netlify.app/edicoes'),
    ]),
    el({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 380, height: '100%', marginLeft: 48 }, [
      surfista
        ? el({ display: 'flex', width: 380, justifyContent: 'center', marginTop: -16 }, [{ type: 'img', props: { src: svgDataUri(ARTE_TRIGESIMA), width: 210, height: 210 } }])
        : { type: 'img', props: { src: svgDataUri(CROCODRILA), width: 380, height: 140 } },
      el({ display: 'flex', width: 380, height: 4, backgroundColor: C.tinta, marginTop: 6 }),
      el({ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: 380, marginTop: surfista ? 18 : 24 },
        itens.map((t) => el({ display: 'flex', alignItems: 'flex-start', marginBottom: 14 }, [
          el({ display: 'flex', width: 12, height: 12, borderRadius: 6, backgroundColor: C.ouro, marginTop: 10, marginRight: 14, flexShrink: 0 }),
          el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 25, color: C.jacare, lineHeight: 1.2, width: 354 }, t),
        ]))),
    ]),
  ]),
]);

if (!['quadrado', 'horizontal'].includes(formato)) throw new Error('formato deve ser "quadrado" ou "horizontal"');
const horizontal = formato === 'horizontal';
const [largura, altura] = horizontal ? [1200, 627] : [1080, 1080];

const svg = await satori(horizontal ? arvoreHorizontal : arvore, { width: largura, height: altura, fonts: carregarFontes() });
writeFileSync(saida, new Resvg(svg, { fitTo: { mode: 'width', value: largura } }).render().asPng());
console.log('ok', saida);
