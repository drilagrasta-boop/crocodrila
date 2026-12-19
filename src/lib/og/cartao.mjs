import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { carregarFontes } from './fontes.mjs';

const C = { papel: '#f2e9d2', tinta: '#1d2b24', jacare: '#3c5a45', ouro: '#c49a3a', terracota: '#9c4a2e', suave: '#4b5a51' };
const el = (type, style, children = undefined) => ({ type, props: { style, children } });
const texto = (style, s) => ({ type: 'div', props: { style, children: s } });

// `largura` só reescala o vetor na rasterização: 800 é o cartão de compartilhamento,
// valores maiores servem para uso avulso (post, slide, impressão).
export async function gerarSelo(numero, arteDataUri, largura = 800) {
  const filhos = numero != null
    ? [
        { type: 'img', props: { src: arteDataUri, width: 400, height: 147, style: {} } },
        texto({ fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: 72, letterSpacing: 8, color: C.terracota, marginTop: 24 }, `VOL. ${String(numero).padStart(3, '0')}`),
      ]
    : [
        { type: 'img', props: { src: arteDataUri, width: 440, height: 162, style: {} } },
      ];
  const arvore = el('div', { display: 'flex', width: 800, height: 800, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
    el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 620, height: 620, border: `9px dashed ${C.terracota}`, borderRadius: 9999, transform: 'rotate(-6deg)' }, filhos),
  ]);
  const svg = await satori(arvore, { width: 800, height: 800, fonts: carregarFontes() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: largura } }).render().asPng();
}

// Variante de festa do selo numerado: o mesmo carimbo, com anel dourado por fora
// e uma legenda curta abaixo do número (ex.: "VIGÉSIMA EDIÇÃO"). `arte` = [largura, altura]
// do desenho: o padrão serve às artes horizontais do mascote; a da trigésima é quadrada.
export async function gerarSeloComemorativo(numero, arteDataUri, legenda, largura = 800, arte = [400, 147]) {
  const arvore = el('div', { display: 'flex', width: 800, height: 800, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 716, height: 716, border: `5px solid ${C.ouro}`, borderRadius: 9999 }, [
      el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 640, height: 640, border: `9px dashed ${C.terracota}`, borderRadius: 9999, transform: 'rotate(-6deg)' }, [
        { type: 'img', props: { src: arteDataUri, width: arte[0], height: arte[1], style: {} } },
        texto({ fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: 72, letterSpacing: 8, color: C.terracota, marginTop: 20 }, `VOL. ${String(numero).padStart(3, '0')}`),
        el('div', { display: 'flex', width: 300, height: 3, backgroundColor: C.ouro, marginTop: 18 }),
        texto({ fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: 26, letterSpacing: 6, color: C.jacare, marginTop: 16 }, legenda),
      ]),
    ]),
  ]);
  const svg = await satori(arvore, { width: 800, height: 800, fonts: carregarFontes() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: largura } }).render().asPng();
}

// Selo da AutonomIA: a Crocodrila lendo o jornal no carimbo tracejado, com o nome
// (o "IA" em verde, como no site) e um rótulo curto: "PILOTO", "Nº 001", "TODA QUARTA".
export async function gerarSeloAutonomia(rotulo, arteDataUri, largura = 800) {
  const nome = { fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: 58, letterSpacing: 7 };
  const arvore = el('div', { display: 'flex', width: 800, height: 800, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
    el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 640, height: 640, border: `9px dashed ${C.terracota}`, borderRadius: 9999, transform: 'rotate(-6deg)' }, [
      { type: 'img', props: { src: arteDataUri, width: 320, height: 288, style: {} } },
      el('div', { display: 'flex', marginTop: 14 }, [
        texto({ ...nome, color: C.terracota }, 'AUTONOM'),
        texto({ ...nome, color: C.jacare }, 'IA'),
      ]),
      texto({ fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: 28, letterSpacing: 6, color: C.terracota, marginTop: 10 }, rotulo.toUpperCase()),
    ]),
  ]);
  const svg = await satori(arvore, { width: 800, height: 800, fonts: carregarFontes() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: largura } }).render().asPng();
}

export async function gerarArte(arteDataUri, largura, altura) {
  const arvore = el('div', { display: 'flex', width: 800, height: 800, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
    { type: 'img', props: { src: arteDataUri, width: largura, height: altura, style: {} } },
  ]);
  const svg = await satori(arvore, { width: 800, height: 800, fonts: carregarFontes() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 800 } }).render().asPng();
}

// Cartão quadrado da AutonomIA, o mesmo de scripts/gerar-cartao-autonomia.mjs: o desenho, o
// número com dois dígitos ("Nº 01") e o link da seção, na moldura tracejada de cantos redondos.
// Desde o nº 1 é a imagem de compartilhamento de cada edição (pedido da editora em 02/12/2026);
// o piloto mantém o selo redondo com que foi compartilhado.
export async function gerarCartaoAutonomia(numero, arteDataUri, largura = 800) {
  const rotulo = `Nº ${String(Number(numero)).padStart(2, '0')}`;
  const arteW = Math.round(720 * 0.9);
  const arvore = el('div', { display: 'flex', width: 1080, height: 1080, backgroundColor: C.papel, alignItems: 'center', justifyContent: 'center' }, [
    el('div', { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 970, height: 970, border: `10px dashed ${C.terracota}`, borderRadius: 64 }, [
      texto({ fontFamily: 'Fraunces', fontWeight: 600, display: 'flex', fontSize: Math.round(38 * 1.7), letterSpacing: 1, color: C.terracota, marginBottom: 24 }, rotulo),
      { type: 'img', props: { src: arteDataUri, width: arteW, height: Math.round(arteW * 0.9), style: {} } },
      texto({ fontFamily: 'JetBrains Mono', fontWeight: 500, display: 'flex', fontSize: 38, letterSpacing: 2, color: C.terracota, marginTop: 36 }, 'crocodrila.netlify.app/autonomia'),
    ]),
  ]);
  const svg = await satori(arvore, { width: 1080, height: 1080, fonts: carregarFontes() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: largura } }).render().asPng();
}
