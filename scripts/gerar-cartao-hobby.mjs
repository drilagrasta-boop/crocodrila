// Cartão de divulgação do hobby do mês, para LinkedIn, Instagram e afins.
// Uso, na raiz do projeto:
//   node scripts/gerar-cartao-hobby.mjs <rotulo-do-mes> <chave-da-arte> "<titulo>" "<frase>" [saida.png] [formato]
// Formatos: quadrado (1080x1080, padrão), feed (1080x1350, feed vertical do Instagram)
// e stories (1080x1920, com margens livres no alto e embaixo para a interface dos stories).
// Ex.: node scripts/gerar-cartao-hobby.mjs "NOVEMBRO" viola-quebrada "Viola quebrada" "Decore uma canção de Mário de Andrade e cante para alguém." public/divulgacao/hobby-2026-11-viola-quebrada.png
// A chave da arte é a mesma do campo `arte` do frontmatter do hobby (ver ARTES_HOBBY em src/lib/og/artes.mjs).
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { ARTES_HOBBY, svgDataUri } from '../src/lib/og/artes.mjs';

const C = { papel: '#f2e9d2', tinta: '#1d2b24', jacare: '#3c5a45', terracota: '#9c4a2e', ouro: '#c49a3a' };
const el = (style, children) => ({ type: 'div', props: { style, children } });

const [mes, chave, titulo, frase, saida = `hobby-${process.argv[3]}.png`, formato = 'quadrado'] = process.argv.slice(2);
if (!mes || !chave || !titulo || !frase) {
  throw new Error('uso: node scripts/gerar-cartao-hobby.mjs <rotulo-do-mes> <chave-da-arte> "<titulo>" "<frase>" [saida.png]');
}
if (!ARTES_HOBBY[chave]) throw new Error(`arte desconhecida: ${chave}. Disponíveis: ${Object.keys(ARTES_HOBBY).join(', ')}`);

const FORMATOS = {
  quadrado: { alt: 1080, topo: 64, base: 50, tituloTopo: 28, arte: [450, 360], arteTopo: 24, fraseTopo: 28 },
  feed: { alt: 1350, topo: 96, base: 70, tituloTopo: 36, arte: [600, 480], arteTopo: 56, fraseTopo: 56 },
  stories: { alt: 1920, topo: 250, base: 250, tituloTopo: 48, arte: [750, 600], arteTopo: 90, fraseTopo: 90 },
};
const F = FORMATOS[formato];
if (!F) throw new Error(`formato desconhecido: ${formato}. Disponíveis: ${Object.keys(FORMATOS).join(', ')}`);

const mono = { fontFamily: 'JetBrains Mono', fontWeight: 500, display: 'flex' };

const arvore = el({ display: 'flex', width: 1080, height: F.alt, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
  el({ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 970, height: F.alt - 110, border: `10px dashed ${C.terracota}`, borderRadius: 64, paddingTop: F.topo }, [
    el({ ...mono, fontSize: 28, letterSpacing: 7, color: C.terracota }, `HABEMOS HOBBY · ${mes}`),
    el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 108, color: C.tinta, lineHeight: 1.1, marginTop: F.tituloTopo }, titulo),
    { type: 'img', props: { src: svgDataUri(ARTES_HOBBY[chave]), width: F.arte[0], height: F.arte[1], style: { marginTop: F.arteTopo } } },
    el({ display: 'flex', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 42, color: C.tinta, lineHeight: 1.3, width: 760, textAlign: 'center', justifyContent: 'center', marginTop: F.fraseTopo }, frase),
    el({ ...mono, fontSize: 32, color: C.terracota, marginTop: 'auto', marginBottom: F.base }, 'crocodrila.netlify.app/hobbies'),
  ]),
]);

const svg = await satori(arvore, { width: 1080, height: F.alt, fonts: carregarFontes() });
writeFileSync(saida, new Resvg(svg, { fitTo: { mode: 'width', value: 1080 } }).render().asPng());
console.log('ok', saida);
