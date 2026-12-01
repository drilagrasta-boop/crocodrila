// Cartão de divulgação de uma entrevista da série "O Outro Lado da Tela" (1080x1080),
// para LinkedIn, Facebook, Instagram, WhatsApp e afins.
// Uso, na raiz do projeto:
//   node scripts/gerar-cartao-entrevista.mjs <foto-avatar> "<titulo>" "<convidado>" "<papel curto>" "<frase>" [saida.png]
// No título, "|" marca a quebra de linha (sem ele, o texto quebra sozinho, nem sempre bem).
// Ex.: node scripts/gerar-cartao-entrevista.mjs public/entrevistas/mariana-duailibe-avatar.jpg "A máquina imita,|a mão faz" "Mariana Duailibe" "ARQUITETA · DUMA ARQUITETURA" "Uma casa não precisa se reinventar a cada estação para continuar fazendo sentido." docs/divulgacao/entrevista-2026-11-mariana-duailibe.png
// A foto é o recorte quadrado do rosto (o `foto_avatar` do frontmatter). A frase deve ser
// citação literal do entrevistado: o cartão acrescenta as aspas.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { carregarFontes } from '../src/lib/og/fontes.mjs';
import { CROCODRILA, svgDataUri } from '../src/lib/og/artes.mjs';

const C = { papel: '#f2e9d2', tinta: '#1d2b24', jacare: '#3c5a45', terracota: '#9c4a2e', ouro: '#c49a3a' };
const el = (style, children) => ({ type: 'div', props: { style, children } });

const [foto, titulo, convidado, papel, frase, saida = 'entrevista.png'] = process.argv.slice(2);
if (!foto || !titulo || !convidado || !papel || !frase) {
  throw new Error('uso: node scripts/gerar-cartao-entrevista.mjs <foto-avatar> "<titulo>" "<convidado>" "<papel curto>" "<frase>" [saida.png]');
}

const mime = extname(foto).toLowerCase() === '.png' ? 'image/png' : 'image/jpeg';
const fotoDataUri = `data:${mime};base64,${readFileSync(foto).toString('base64')}`;

const mono = { fontFamily: 'JetBrains Mono', fontWeight: 500, display: 'flex' };
const serifa = { fontFamily: 'Fraunces', fontWeight: 600, display: 'flex', textAlign: 'center', justifyContent: 'center' };
const AVATAR = 250;

const arvore = el({ display: 'flex', width: 1080, height: 1080, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
  el({ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 970, height: 970, border: `10px dashed ${C.terracota}`, borderRadius: 64, paddingTop: 50 }, [
    el({ ...mono, fontSize: 28, letterSpacing: 7, color: C.terracota }, 'O OUTRO LADO DA TELA · ENTREVISTA'),
    el({ display: 'flex', width: AVATAR + 16, height: AVATAR + 16, borderRadius: 9999, border: `5px solid ${C.ouro}`, alignItems: 'center', justifyContent: 'center', marginTop: 30 }, [
      { type: 'img', props: { src: fotoDataUri, width: AVATAR, height: AVATAR, style: { borderRadius: 9999, objectFit: 'cover' } } },
    ]),
    el({ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 26 },
      titulo.split('|').map((linha) => el({ ...serifa, fontSize: 70, color: C.tinta, lineHeight: 1.1, width: 860 }, linha.trim()))),
    el({ ...serifa, fontSize: 40, color: C.jacare, marginTop: 20 }, convidado),
    el({ ...mono, fontSize: 22, letterSpacing: 4, color: C.terracota, marginTop: 8 }, papel),
    el({ display: 'flex', width: 120, height: 3, backgroundColor: C.ouro, marginTop: 24 }),
    el({ ...serifa, fontSize: 31, color: C.tinta, lineHeight: 1.32, width: 780, marginTop: 22 }, `“${frase}”`),
    el({ display: 'flex', alignItems: 'center', marginTop: 'auto', marginBottom: 44 }, [
      { type: 'img', props: { src: svgDataUri(CROCODRILA), width: 120, height: 44, style: { marginRight: 22 } } },
      el({ ...mono, fontSize: 30, color: C.terracota }, 'crocodrila.netlify.app/entrevistas'),
    ]),
  ]),
]);

const svg = await satori(arvore, { width: 1080, height: 1080, fonts: carregarFontes() });
writeFileSync(saida, new Resvg(svg, { fitTo: { mode: 'width', value: 1080 } }).render().asPng(), { flag: 'wx' });
console.log('ok', saida);
