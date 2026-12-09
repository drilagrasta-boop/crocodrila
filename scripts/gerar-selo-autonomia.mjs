// Selo da AutonomIA como imagem (para e-mail e afins): o desenho da página, dentro do carimbo tracejado.
// Uso, na raiz do projeto:  node scripts/gerar-selo-autonomia.mjs <numero> <saida.png> [lado]
// Ex.: node scripts/gerar-selo-autonomia.mjs 2 public/divulgacao/autonomia-002-selo.png 600
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { ARTE_AUTONOMIA, svgDataUri } from '../src/lib/og/artes.mjs';

const C = { papel: '#f2e9d2', terracota: '#9c4a2e', jacare: '#3c5a45' };
const el = (style, children) => ({ type: 'div', props: { style, children } });

const [numero, saida, ladoArg] = process.argv.slice(2);
if (!numero || !saida) throw new Error('uso: node scripts/gerar-selo-autonomia.mjs <numero> <saida.png> [lado]');
const L = 1080; // desenha em 1080 e reduz na exportação
const lado = Number(ladoArg || 600);

const mono = { display: 'flex', fontFamily: 'JetBrains Mono', fontWeight: 500, color: C.terracota, letterSpacing: 12 };
const arvore = el({ display: 'flex', width: L, height: L, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
  el({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 860, height: 860,
       border: `14px dashed ${C.terracota}`, borderRadius: 9999, transform: 'rotate(-6deg)' }, [
    { type: 'img', props: { src: svgDataUri(ARTE_AUTONOMIA), width: 500, height: 450, style: {} } },
    el({ ...mono, fontSize: 66, marginTop: 22 }, [
      { type: 'span', props: { children: 'AUTONOM' } },
      { type: 'span', props: { style: { color: C.jacare }, children: 'IA' } },
    ]),
    el({ ...mono, fontSize: 66, marginTop: 8 }, `Nº ${String(numero).padStart(3, '0')}`),
  ]),
]);

const svg = await satori(arvore, { width: L, height: L, fonts: carregarFontes() });
writeFileSync(saida, new Resvg(svg, { fitTo: { mode: 'width', value: lado } }).render().asPng());
console.log('ok', saida);
