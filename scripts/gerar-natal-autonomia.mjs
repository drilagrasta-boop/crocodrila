// Versão de Natal do desenho da AutonomIA (a Crocodrila na poltrona, de Papai Noel), para a
// divulgação da edição de fim de ano. O desenho vem de src/lib/og/arte-natal.mjs; aqui saem
// o selo, o cartão quadrado e o cartão horizontal.
// Uso, na raiz do projeto:  node scripts/gerar-natal-autonomia.mjs <numero> <pasta-de-saida>
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { svgDataUri } from '../src/lib/og/artes.mjs';
import { ARTE_AUTONOMIA_NATAL } from '../src/lib/og/arte-natal.mjs';

const C = { papel: '#f2e9d2', terracota: '#9c4a2e', jacare: '#3c5a45' };
const arte = ARTE_AUTONOMIA_NATAL;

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
