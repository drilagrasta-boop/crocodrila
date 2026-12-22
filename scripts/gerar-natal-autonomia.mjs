// Versão de Natal do desenho da AutonomIA (a Crocodrila na poltrona, de Papai Noel), para a
// divulgação da edição de fim de ano. Não altera o desenho do site: veste o ARTE_AUTONOMIA
// por substituição e gera o selo, o cartão quadrado e o cartão horizontal.
// Uso, na raiz do projeto:  node scripts/gerar-natal-autonomia.mjs <numero> <pasta-de-saida>
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { ARTE_AUTONOMIA, svgDataUri } from '../src/lib/og/artes.mjs';

const C = { papel: '#f2e9d2', terracota: '#9c4a2e', jacare: '#3c5a45' };
const VERMELHO = '#b3352b';
const BRANCO = '#fffdf6';
const TINTA = '#1d2b24';

let arte = ARTE_AUTONOMIA;
const troca = (de, para) => {
  if (arte.split(de).length !== 2) throw new Error('trecho não encontrado ou repetido: ' + de.slice(0, 60));
  arte = arte.replace(de, para);
};

// casaco: tronco vermelho, com gola de pele
troca(
  '<path d="M104,74 Q95,102 104,134 L140,134 Q147,102 134,72 Q118,64 104,74 Z" fill="#3c5a45"/>',
  `<path d="M104,74 Q95,102 104,134 L140,134 Q147,102 134,72 Q118,64 104,74 Z" fill="${VERMELHO}" stroke="${TINTA}" stroke-width="1.6" stroke-linejoin="round"/>`,
);
// calça vermelha, punho de pele e bota
troca(
  '<polyline points="118,126 74,125 69,160" fill="none" stroke="#3c5a45" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>',
  `<polyline points="118,126 74,125 69,160" fill="none" stroke="${VERMELHO}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="71.5" y1="139.5" x2="70.5" y2="148.5" stroke="${TINTA}" stroke-width="18.6" stroke-linecap="butt"/>
  <line x1="71.4" y1="141" x2="70.6" y2="147" stroke="${BRANCO}" stroke-width="15.6" stroke-linecap="butt"/>
  <polyline points="70,152 69,160" fill="none" stroke="${TINTA}" stroke-width="14" stroke-linecap="round"/>`,
);
troca(
  '<ellipse cx="59" cy="164" rx="13" ry="6" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8"/>',
  `<ellipse cx="59" cy="164" rx="13.5" ry="6.2" fill="${TINTA}"/>`,
);
troca(
  `<g stroke="#1d2b24" stroke-width="1.2" stroke-linecap="round">
    <line x1="50" y1="163" x2="50" y2="168"/><line x1="55" y1="162" x2="55" y2="169"/>
  </g>`,
  `<path d="M49,161 Q54,159 60,160" stroke="#f2e9d2" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.7"/>`,
);
// manga vermelha com punho de pele
troca(
  '<polyline points="112,90 102,108 88,104" fill="none" stroke="#3c5a45" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>',
  `<polyline points="112,90 102,108 88,104" fill="none" stroke="${VERMELHO}" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="94" y1="105.8" x2="88.5" y2="104.2" stroke="${TINTA}" stroke-width="13" stroke-linecap="round"/>
  <line x1="94" y1="105.8" x2="88.5" y2="104.2" stroke="${BRANCO}" stroke-width="10" stroke-linecap="round"/>`,
);
troca('<circle cx="112" cy="90" r="7" fill="#3c5a45"/>', `<circle cx="112" cy="90" r="7" fill="${VERMELHO}"/>`);
// gorro (antes dos dentes e dos óculos, para os óculos ficarem por cima) e barba
troca(
  '<polyline points="114,48 104,28 92,38" fill="none" stroke="#c49a3a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.92"/>',
  `<polyline points="114,48 104,28 92,38" fill="none" stroke="#c49a3a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.92"/>
    <path d="M100,62 Q98,60 96,62 L72,60 Q70,68 76,72 Q78,78 85,77 Q89,83 96,80 Q102,82 104,75 Q108,70 104,64 Z" fill="${BRANCO}" stroke="${TINTA}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M92,31 Q97,7 114,5 Q131,5 137,25 Q125,15 118,39 Z" fill="${VERMELHO}" stroke="${TINTA}" stroke-width="2" stroke-linejoin="round"/>
    <line x1="90" y1="30.5" x2="119" y2="39.5" stroke="${TINTA}" stroke-width="11.4" stroke-linecap="round"/>
    <line x1="90" y1="30.5" x2="119" y2="39.5" stroke="${BRANCO}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="137.5" cy="27" r="5.6" fill="${BRANCO}" stroke="${TINTA}" stroke-width="1.8"/>`,
);
// flocos de neve discretos no fundo
troca(
  '<ellipse cx="106" cy="170" rx="84" ry="5" fill="#e4d6b5"/>',
  `<ellipse cx="106" cy="170" rx="84" ry="5" fill="#e4d6b5"/>
  <g fill="${BRANCO}" stroke="#c49a3a" stroke-width="0.8">
    <circle cx="22" cy="40" r="2.6"/><circle cx="52" cy="18" r="2"/><circle cx="178" cy="34" r="2.6"/>
    <circle cx="186" cy="92" r="2"/><circle cx="14" cy="96" r="2"/><circle cx="84" cy="10" r="1.6"/>
  </g>`,
);

const [numero, pasta] = process.argv.slice(2);
if (!numero || !pasta) throw new Error('uso: node scripts/gerar-natal-autonomia.mjs <numero> <pasta-de-saida>');
const el = (style, children) => ({ type: 'div', props: { style, children } });
const src = svgDataUri(arte);
const fonts = carregarFontes();
const nnn = String(numero).padStart(3, '0');
const grava = async (arvore, w, h, largura, nome) => {
  const svg = await satori(arvore, { width: w, height: h, fonts });
  writeFileSync(`${pasta}/${nome}`, new Resvg(svg, { fitTo: { mode: 'width', value: largura } }).render().asPng());
  console.log('ok', nome);
};
writeFileSync(`${pasta}/autonomia-${nnn}-natal.svg`, arte);

// selo (ícone): o desenho dentro do carimbo tracejado
const mono = { display: 'flex', fontFamily: 'JetBrains Mono', fontWeight: 500, color: C.terracota, letterSpacing: 12 };
await grava(
  el({ display: 'flex', width: 1080, height: 1080, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
    el({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 860, height: 860,
         border: `14px dashed ${C.terracota}`, borderRadius: 9999, transform: 'rotate(-6deg)' }, [
      { type: 'img', props: { src, width: 500, height: 450, style: {} } },
      el({ ...mono, fontSize: 66, marginTop: 22 }, [
        { type: 'span', props: { children: 'AUTONOM' } },
        { type: 'span', props: { style: { color: C.jacare }, children: 'IA' } },
      ]),
      el({ ...mono, fontSize: 66, marginTop: 8 }, `Nº ${nnn}`),
    ]),
  ]), 1080, 1080, 600, `autonomia-${nnn}-natal-selo.png`);

// cartões: quadrado (1080) e horizontal (1200x627), no molde do cartão simples
const LINK = 'crocodrila.netlify.app/autonomia';
const rotulo = `Nº ${String(Number(numero)).padStart(2, '0')}`;
for (const horizontal of [false, true]) {
  const [largura, altura] = horizontal ? [1200, 627] : [1080, 1080];
  const [moldW, moldH, borda, raio] = horizontal ? [1140, 567, 8, 48] : [970, 970, 10, 64];
  const fonteLink = horizontal ? 30 : 38;
  const arteW = Math.round((horizontal ? 440 : 720) * (horizontal ? 0.86 : 0.9));
  await grava(
    el({ display: 'flex', width: largura, height: altura, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
      el({ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: moldW, height: moldH, border: `${borda}px dashed ${C.terracota}`, borderRadius: raio }, [
        el({ fontFamily: 'Fraunces', fontWeight: 600, display: 'flex', fontSize: Math.round(fonteLink * 1.7), letterSpacing: 1, color: C.terracota, marginBottom: horizontal ? 6 : 24 }, rotulo),
        { type: 'img', props: { src, width: arteW, height: Math.round(arteW * 0.9) } },
        el({ fontFamily: 'JetBrains Mono', fontWeight: 500, display: 'flex', fontSize: fonteLink, letterSpacing: 2, color: C.terracota, marginTop: horizontal ? 14 : 36 }, LINK),
      ]),
    ]), largura, altura, largura, `autonomia-${nnn}-natal${horizontal ? '-linkedin' : ''}.png`);
}
