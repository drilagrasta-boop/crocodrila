// Cartão de divulgação só com o selo numerado da edição e o endereço do site (1080x1080).
// Uso, na raiz do projeto:  node scripts/gerar-cartao-selo.mjs <numero> <saida.png>
// Ex.: node scripts/gerar-cartao-selo.mjs 24 public/divulgacao/edicao-024-linkedin.png
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { CROCODRILA, svgDataUri } from '../src/lib/og/artes.mjs';

const C = { papel: '#f2e9d2', terracota: '#9c4a2e' };
const el = (style, children) => ({ type: 'div', props: { style, children } });

const [numero, saida] = process.argv.slice(2);
if (!numero || !saida) throw new Error('uso: node scripts/gerar-cartao-selo.mjs <numero> <saida.png>');

const mono = { display: 'flex', fontFamily: 'JetBrains Mono', fontWeight: 500, color: C.terracota };
const arvore = el({ display: 'flex', flexDirection: 'column', width: 1080, height: 1080, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
  el({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 760, height: 760, border: `11px dashed ${C.terracota}`, borderRadius: 9999, transform: 'rotate(-6deg)' }, [
    { type: 'img', props: { src: svgDataUri(CROCODRILA), width: 490, height: 180, style: {} } },
    el({ ...mono, fontSize: 88, letterSpacing: 10, marginTop: 29 }, `VOL. ${String(numero).padStart(3, '0')}`),
  ]),
  el({ ...mono, fontSize: 36, marginTop: 64 }, 'crocodrila.netlify.app/edicoes'),
]);

const svg = await satori(arvore, { width: 1080, height: 1080, fonts: carregarFontes() });
writeFileSync(saida, new Resvg(svg, { fitTo: { mode: 'width', value: 1080 } }).render().asPng());
console.log('ok', saida);
