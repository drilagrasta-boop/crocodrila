export const svgDataUri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

// CORPO = conteúdo interno do SVG do mascote (de src/components/Crocodrila.astro)
const CORPO = `<path
    d="M10,64 L58,60 L70,46 L82,56 L92,52 L100,40 L108,52 L118,38 L128,52
       L140,36 L152,52 L166,40 L182,50 L210,40 L240,30 L262,18
       L244,42 L214,52 L188,62 L176,64
       L178,90 L170,96 L162,90 L160,66
       L120,68
       L100,68 L102,92 L94,98 L86,92 L84,70
       L44,70 L12,72 Z"
    fill="#3c5a45"
  />
  <polyline
    points="100,40 118,38 140,36 166,40 210,40 240,30 262,18"
    fill="none" stroke="#c49a3a" stroke-width="2.4"
    stroke-linejoin="round" stroke-linecap="round" opacity="0.92"
  />
  <g fill="#f2e9d2" stroke="#1d2b24" stroke-width="0.6">
    <path d="M16,64 L19,71 L22,64 Z" /><path d="M23,64 L26,71 L29,64 Z" />
    <path d="M30,64 L33,71 L36,64 Z" /><path d="M37,64 L40,71 L43,64 Z" />
    <path d="M44,64 L47,71 L50,64 Z" /><path d="M51,64 L54,70 L57,64 Z" />
  </g>
  <path d="M12,64 L60,62" fill="none" stroke="#1d2b24" stroke-width="1.6" stroke-linecap="round" />
  <ellipse cx="16" cy="60" rx="2.6" ry="1.8" fill="#1d2b24" />
  <circle cx="66" cy="49" r="5.4" fill="#c49a3a" />
  <circle cx="66.5" cy="49.5" r="2.3" fill="#1d2b24" />
  <circle cx="64.6" cy="47.4" r="1" fill="#f2e9d2" />`;

const wrap = (extras = '') =>
  `<svg width="272" height="100" viewBox="0 8 272 100" fill="none" xmlns="http://www.w3.org/2000/svg">${CORPO}${extras}</svg>`;

export const CROCODRILA = wrap();
export const POSES = {
  pensando:  wrap(`<circle cx="78" cy="30" r="3" fill="none" stroke="#1d2b24" stroke-width="2"/><circle cx="90" cy="22" r="5" fill="none" stroke="#1d2b24" stroke-width="2"/><ellipse cx="112" cy="14" rx="14" ry="9" fill="none" stroke="#1d2b24" stroke-width="2"/>`),
  site:      wrap(`<rect x="18" y="18" width="46" height="36" rx="3.5" fill="#fffdf6" stroke="#1d2b24" stroke-width="2"/><line x1="18" y1="27" x2="64" y2="27" stroke="#1d2b24" stroke-width="1.6"/><circle cx="24" cy="22.5" r="1.7" fill="#9c4a2e"/><circle cx="30" cy="22.5" r="1.7" fill="#c49a3a"/><circle cx="36" cy="22.5" r="1.7" fill="#3c5a45"/><rect x="23" y="32" width="36" height="7" rx="1.5" fill="#3c5a45"/><g stroke="#c49a3a" stroke-width="1.6" stroke-linecap="round"><line x1="23" y1="44.5" x2="51" y2="44.5"/><line x1="23" y1="49.5" x2="44" y2="49.5"/></g><g stroke="#1d2b24" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="74,21 69,27 74,33"/><polyline points="83,21 88,27 83,33"/></g><line x1="80.5" y1="20" x2="76.5" y2="34" stroke="#c49a3a" stroke-width="1.8" stroke-linecap="round"/>`),
  lupa:      wrap(`<circle cx="34" cy="34" r="13" fill="none" stroke="#1d2b24" stroke-width="2.6"/><line x1="43" y1="43" x2="56" y2="56" stroke="#1d2b24" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="34" r="7" fill="none" stroke="#c49a3a" stroke-width="1.4"/>`),
  // Oráculo: bola de cristal verde-jacaré pousada num livro aberto, com a aspa dourada
  // dentro (a resposta que cita) e uma linha grifada na página (a fonte que a sustenta).
  oraculo:   wrap(`<g fill="#fffdf6" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"><path d="M34,47 Q22,43 10,46 L10,57 Q22,54 34,58 Z"/><path d="M34,47 Q46,43 58,46 L58,57 Q46,54 34,58 Z"/></g><line x1="34" y1="47" x2="34" y2="58" stroke="#1d2b24" stroke-width="1.6"/><g stroke="#3c5a45" stroke-width="1.3" stroke-linecap="round"><line x1="14" y1="50" x2="29" y2="52"/><line x1="14" y1="54" x2="25" y2="55.6"/></g><line x1="39" y1="51.5" x2="54" y2="50.2" stroke="#c49a3a" stroke-width="2.6" stroke-linecap="round"/><circle cx="34" cy="30" r="16" fill="#3c5a45" stroke="#1d2b24" stroke-width="2.4"/><g transform="translate(3.8 12) scale(0.36)" fill="#c49a3a" stroke="#c49a3a" stroke-width="2" stroke-linejoin="round"><path d="M62,40 a9,9 0 1 1 12,8 q1,9 9,13 l-5,7 q-16,-8 -16,-28 Z"/><path d="M92,40 a9,9 0 1 1 12,8 q1,9 9,13 l-5,7 q-16,-8 -16,-28 Z"/></g><path d="M23,22 a13,13 0 0 1 8,-7" fill="none" stroke="#f2e9d2" stroke-width="2" stroke-linecap="round" opacity="0.7"/><g fill="#c49a3a"><path d="M60,14 l1.5,4 l4,1.5 l-4,1.5 l-1.5,4 l-1.5,-4 l-4,-1.5 l4,-1.5 Z"/><path d="M12,16 l1,2.8 l2.8,1 l-2.8,1 l-1,2.8 l-1,-2.8 l-2.8,-1 l2.8,-1 Z"/><path d="M64,32 l0.9,2.3 l2.3,0.9 l-2.3,0.9 l-0.9,2.3 l-0.9,-2.3 l-2.3,-0.9 l2.3,-0.9 Z"/></g>`),
  medidas:   wrap(`<path d="M16,20 h40 l-5,28 a7,7 0 0 1 -7,6 h-16 a7,7 0 0 1 -7,-6 Z" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/><path d="M56,25 a10,9 0 0 1 0,15" fill="none" stroke="#1d2b24" stroke-width="2.2" stroke-linecap="round"/><g stroke="#c49a3a" stroke-width="1.8" stroke-linecap="round"><line x1="21" y1="29" x2="33" y2="29"/><line x1="22" y1="37" x2="31" y2="37"/><line x1="23" y1="45" x2="33" y2="45"/></g>`),
  papeis:    wrap(`<g fill="#fffdf6" stroke="#1d2b24" stroke-width="1.8"><rect x="18" y="20" width="26" height="34" rx="2" transform="rotate(-6 31 37)"/><rect x="26" y="16" width="26" height="34" rx="2" transform="rotate(4 39 33)"/></g><g stroke="#c49a3a" stroke-width="1.4"><line x1="31" y1="26" x2="46" y2="26"/><line x1="31" y1="32" x2="46" y2="32"/><line x1="31" y1="38" x2="42" y2="38"/></g>`),
  tarja:     wrap(`<rect x="52" y="42" width="28" height="13" fill="#1d2b24" transform="rotate(-4 66 48)"/>`),
  balanca:   wrap(`<g transform="translate(60 0)" stroke="#1d2b24" stroke-width="2" fill="none"><line x1="36" y1="14" x2="36" y2="48"/><line x1="16" y1="20" x2="56" y2="20"/><path d="M8,34 a8,8 0 0 0 16,0 M10,20 L8,34 M22,20 L24,34"/><path d="M48,34 a8,8 0 0 0 16,0 M50,20 L48,34 M62,20 L64,34"/></g>`),
  martelo:   wrap(`<g transform="rotate(-30 40 32)"><rect x="28" y="22" width="24" height="11" rx="2.5" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.6"/><rect x="38" y="33" width="5" height="26" rx="2" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.2"/></g>`),
  caderno:   wrap(`<rect x="20" y="20" width="32" height="40" rx="3" fill="#fffdf6" stroke="#1d2b24" stroke-width="2"/><line x1="26" y1="20" x2="26" y2="60" stroke="#c49a3a" stroke-width="1.6"/><g stroke="#1d2b24" stroke-width="1.3"><line x1="31" y1="30" x2="46" y2="30"/><line x1="31" y1="37" x2="46" y2="37"/><line x1="31" y1="44" x2="46" y2="44"/></g>`),
  microfone: wrap(`<rect x="16" y="18" width="16" height="26" rx="8" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.2"/><path d="M10,34 a14,14 0 0 0 28,0" fill="none" stroke="#3c5a45" stroke-width="2.4" stroke-linecap="round"/><line x1="24" y1="48" x2="24" y2="54" stroke="#3c5a45" stroke-width="2.4" stroke-linecap="round"/><g stroke="#c49a3a" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="0.75"><path d="M40,24 q6,7 0,14"/><path d="M47,20 q10,11 0,22"/><path d="M54,16 q14,15 0,30"/></g>`),
  grafo:     wrap(`<g stroke="#1d2b24" stroke-width="1.5" opacity="0.55"><line x1="50" y1="34" x2="26" y2="22"/><line x1="50" y1="34" x2="72" y2="20"/><line x1="50" y1="34" x2="78" y2="46"/><line x1="50" y1="34" x2="44" y2="56"/><line x1="50" y1="34" x2="22" y2="46"/><line x1="26" y1="22" x2="72" y2="20"/><line x1="78" y1="46" x2="44" y2="56"/></g><g stroke="#1d2b24" stroke-width="1.4"><circle cx="26" cy="22" r="4" fill="#3c5a45"/><circle cx="72" cy="20" r="4" fill="#c49a3a"/><circle cx="78" cy="46" r="4" fill="#9c4a2e"/><circle cx="44" cy="56" r="4" fill="#3c5a45"/><circle cx="22" cy="46" r="4" fill="#c49a3a"/></g><circle cx="50" cy="34" r="6" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.6"/><circle cx="50" cy="34" r="2.4" fill="#1d2b24"/>`),
};
// Divulgação dos kits para baixar (out/2026): jacaré DE PÉ, halterofilista. Fica
// sobre as patas de trás, as patas da frente são os braços que erguem a barra acima
// da cabeça, e o rabo apoia no chão (quatro membros, como o bicho tem). Desenho
// próprio, no traço e nas cores do mascote. A cápsula saiu a pedido da autora.
const BRACO = (pts) => `
    <polyline points="${pts}" fill="none" stroke="#1d2b24" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="${pts}" fill="none" stroke="#3c5a45" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>`;
export const ARTE_HALTEROFILISTA = `<svg width="200" height="220" viewBox="0 -10 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="118" cy="204" rx="74" ry="5" fill="#e4d6b5"/>
  <path d="M112,140 Q150,172 192,194 Q194,200 186,202 Q140,190 106,162 Z" fill="#3c5a45"/>
  <path d="M116,142 Q152,170 190,193" stroke="#c49a3a" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.92"/>
  <g fill="#3c5a45">
    <path d="M86,148 L80,196 L70,203 L94,203 L98,154 Z"/>
    <path d="M104,154 L106,196 L98,203 L122,203 L118,148 Z"/>
  </g>
  ${BRACO('84,84 34,72 36,8')}
  ${BRACO('116,84 166,72 164,8')}
  <path d="M80,76 Q70,118 86,162 L116,162 Q132,118 120,76 Q100,66 80,76 Z" fill="#3c5a45"/>
  <g fill="#3c5a45">
    <circle cx="84" cy="84" r="7"/>
    <circle cx="116" cy="84" r="7"/>
  </g>
  <g fill="#56785f" stroke="#1d2b24" stroke-width="1.3">
    <rect x="90" y="92" width="9" height="13" rx="3"/><rect x="101" y="92" width="9" height="13" rx="3"/>
    <rect x="90" y="108" width="9" height="13" rx="3"/><rect x="101" y="108" width="9" height="13" rx="3"/>
    <rect x="90" y="124" width="9" height="13" rx="3"/><rect x="101" y="124" width="9" height="13" rx="3"/>
  </g>
  <g fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8">
    <ellipse cx="60" cy="74" rx="11" ry="7.5" transform="rotate(13 60 74)"/>
    <ellipse cx="140" cy="74" rx="11" ry="7.5" transform="rotate(-13 140 74)"/>
  </g>
  <g fill="none" stroke="#c49a3a" stroke-width="1.8" stroke-linecap="round">
    <path d="M53,71 q6,-5 13,-3"/>
    <path d="M147,71 q-6,-5 -13,-3"/>
  </g>
  <path d="M114,72 L114,42 L104,28 L92,38 L46,44 L42,52 L46,58 L96,62 L102,74 Z" fill="#3c5a45"/>
  <polyline points="114,48 104,28 92,38" fill="none" stroke="#c49a3a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.92"/>
  <g fill="#f2e9d2" stroke="#1d2b24" stroke-width="0.6">
    <path d="M50,52 L53,58 L56,52 Z"/><path d="M57,52 L60,58 L63,52 Z"/><path d="M64,52 L67,58 L70,52 Z"/>
    <path d="M71,52 L74,58 L77,52 Z"/><path d="M78,52 L81,58 L84,52 Z"/><path d="M85,52 L88,57 L91,52 Z"/>
  </g>
  <path d="M45,52 L94,52" stroke="#1d2b24" stroke-width="1.6" stroke-linecap="round"/>
  <ellipse cx="49" cy="47" rx="2.4" ry="1.6" fill="#1d2b24"/>
  <circle cx="100" cy="40" r="5.2" fill="#c49a3a"/>
  <circle cx="100.5" cy="40.5" r="2.2" fill="#1d2b24"/>
  <circle cx="98.7" cy="38.5" r="0.9" fill="#f2e9d2"/>
  <rect x="12" y="2.5" width="176" height="5" rx="2.5" fill="#4b5a51" stroke="#1d2b24" stroke-width="1.4"/>
  <g fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8">
    <rect x="30" y="-1" width="12" height="12" rx="4"/>
    <rect x="158" y="-1" width="12" height="12" rx="4"/>
  </g>
  <g stroke="#1d2b24" stroke-width="1.1" stroke-linecap="round">
    <line x1="34" y1="-0.5" x2="34" y2="10.5"/><line x1="38" y1="-0.5" x2="38" y2="10.5"/>
    <line x1="162" y1="-0.5" x2="162" y2="10.5"/><line x1="166" y1="-0.5" x2="166" y2="10.5"/>
  </g>
  <g stroke="#1d2b24" stroke-width="2" stroke-linejoin="round">
    <rect x="12" y="-9" width="9" height="29" rx="2.5" fill="#9c4a2e"/>
    <rect x="21" y="-4.5" width="6" height="20" rx="2" fill="#c49a3a"/>
    <rect x="179" y="-9" width="9" height="29" rx="2.5" fill="#9c4a2e"/>
    <rect x="173" y="-4.5" width="6" height="20" rx="2" fill="#c49a3a"/>
  </g>
  <g fill="#c49a3a">
    <path d="M18,36 l1.4,3.6 l3.6,1.4 l-3.6,1.4 l-1.4,3.6 l-1.4,-3.6 l-3.6,-1.4 l3.6,-1.4 Z"/>
    <path d="M178,40 l1,2.6 l2.6,1 l-2.6,1 l-1,2.6 l-1,-2.6 l-2.6,-1 l2.6,-1 Z"/>
    <path d="M26,120 l1,2.6 l2.6,1 l-2.6,1 l-1,2.6 l-1,-2.6 l-2.6,-1 l2.6,-1 Z"/>
  </g>
</svg>`;

const CHAPEU_FESTA = `
  <g>
    <path d="M75,19 L63,44 L87,44 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
    <path d="M71,28 L82,28 M67,36 L86,36" stroke="#9c4a2e" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="75" cy="14" r="4" fill="#f2e9d2" stroke="#1d2b24" stroke-width="1.8"/>
  </g>`;

// Comemorativa da vigésima edição: o chapéu de festa da décima, agora com confete.
export const ARTE_VIGESIMA = wrap(`${CHAPEU_FESTA}
  <g fill="#c49a3a">
    <rect x="120" y="14" width="9" height="4" rx="1.2" transform="rotate(25 123 15)"/>
    <rect x="196" y="20" width="9" height="4" rx="1.2" transform="rotate(-30 199 21)"/>
    <rect x="30" y="86" width="9" height="4" rx="1.2" transform="rotate(40 33 87)"/>
    <rect x="222" y="74" width="9" height="4" rx="1.2" transform="rotate(-15 225 75)"/>
    <circle cx="160" cy="16" r="3"/>
    <circle cx="132" cy="90" r="3"/>
  </g>
  <g fill="#9c4a2e">
    <rect x="96" y="12" width="9" height="4" rx="1.2" transform="rotate(-35 99 13)"/>
    <rect x="178" y="10" width="9" height="4" rx="1.2" transform="rotate(50 181 11)"/>
    <rect x="58" y="88" width="9" height="4" rx="1.2" transform="rotate(-20 61 89)"/>
    <rect x="248" y="56" width="9" height="4" rx="1.2" transform="rotate(30 251 57)"/>
    <circle cx="36" cy="30" r="3"/>
    <circle cx="204" cy="86" r="3"/>
  </g>
`);

// Comemorativa da trigésima edição (19/12/2026): a jacaré DE PÉ, de férias na praia,
// com prancha de surf, calção vermelho de bolinhas brancas, óculos escuros e drinque
// de guarda-chuvinha. Mesmo corpo da halterofilista, no traço e nas cores do mascote;
// o mar e a areia ficam recortados num círculo para assentar no selo redondo.
// Arte quadrada (240x240): quem a usa precisa reservar altura igual à largura.
export const ARTE_TRIGESIMA = `<svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <clipPath id="surf-calcao">
      <path d="M75,134 Q100,128 125,134 L128,162 L121,174 L103,174 L100,163 L97,174 L79,174 L72,162 Z"/>
    </clipPath>
    <clipPath id="surf-cena"><circle cx="120" cy="112" r="116"/></clipPath>
  </defs>
  <!-- sol -->
  <g transform="translate(221 23) scale(0.8) translate(-212 -32)">
    <g stroke="#c49a3a" stroke-width="2.6" stroke-linecap="round">
      <line x1="212" y1="6" x2="212" y2="0"/><line x1="230" y1="14" x2="235" y2="10"/>
      <line x1="236" y1="32" x2="242" y2="32"/><line x1="194" y1="14" x2="189" y2="10"/>
      <line x1="230" y1="50" x2="235" y2="54"/>
    </g>
    <circle cx="212" cy="32" r="16" fill="#c49a3a" stroke="#1d2b24" stroke-width="2"/>
    <path d="M203,26 a11,11 0 0 1 7,-5" stroke="#f2e9d2" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
  </g>
  <!-- gaivotas -->
  <g stroke="#1d2b24" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M84,14 q5,-5 10,0 q5,-5 10,0"/>
    <path d="M112,28 q3.5,-3.5 7,0 q3.5,-3.5 7,0"/>
  </g>
  <g clip-path="url(#surf-cena)">
  <!-- mar -->
  <path d="M-18,170 q12,-8 24,0 t 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 L240,200 L0,200 L0,170 Z" fill="#8fb0a9" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
  <g stroke="#f2e9d2" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.9">
    <path d="M18,182 q8,-5 16,0"/><path d="M60,186 q8,-5 16,0"/><path d="M178,184 q8,-5 16,0"/><path d="M210,188 q6,-4 12,0"/>
  </g>
  <!-- areia -->
  <path d="M0,204 Q60,188 120,192 Q180,188 240,204 L240,240 L0,240 Z" fill="#e4d6b5" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
  <g fill="#c9b78f"><circle cx="40" cy="206" r="1.4"/><circle cx="170" cy="204" r="1.4"/><circle cx="210" cy="208" r="1.4"/><circle cx="90" cy="212" r="1.2"/></g>
  </g>
  <g transform="translate(30 14)">
    <!-- sombra -->
    <ellipse cx="104" cy="197" rx="66" ry="4.5" fill="#c9b78f"/>
    <!-- rabo -->
    <path d="M112,140 Q150,172 192,194 Q194,200 186,202 Q140,190 106,162 Z" fill="#3c5a45"/>
    <path d="M116,142 Q152,170 190,193" stroke="#c49a3a" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.92"/>
    <!-- pernas -->
    <g fill="#3c5a45">
      <path d="M86,148 L80,190 L70,197 L94,197 L98,154 Z"/>
      <path d="M104,154 L106,190 L98,197 L122,197 L118,148 Z"/>
    </g>
    <!-- braço que segura a prancha (atrás do tronco) -->
    <polyline points="84,84 62,104 26,110" fill="none" stroke="#1d2b24" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="84,84 62,104 26,110" fill="none" stroke="#3c5a45" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="22" cy="110" rx="7" ry="6" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8"/>
    <!-- prancha: na frente do braço; só as pontas dos dedos aparecem na borda -->
    <g transform="translate(-30 -14)">
  <g transform="rotate(-8 46 120)">
    <path d="M46,28 C66,56 68,170 52,208 Q46,214 40,208 C24,170 26,56 46,28 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M46,34 C60,60 61,166 49,202" stroke="#f2e9d2" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M38,62 Q46,58 54,62 M37,72 Q46,68 55,72" stroke="#c49a3a" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  </g>
    </g>
    <g fill="#3c5a45" stroke="#1d2b24" stroke-width="1.5">
      <ellipse cx="37" cy="103" rx="3.4" ry="2.6"/><ellipse cx="38" cy="109" rx="3.4" ry="2.6"/><ellipse cx="37.5" cy="115" rx="3.4" ry="2.6"/>
    </g>
    <!-- tronco -->
    <path d="M80,76 Q70,118 86,162 L116,162 Q132,118 120,76 Q100,66 80,76 Z" fill="#3c5a45"/>
    <g fill="#3c5a45"><circle cx="84" cy="84" r="7"/><circle cx="116" cy="84" r="7"/></g>
    <g fill="#56785f" stroke="#1d2b24" stroke-width="1.3">
      <rect x="90" y="92" width="9" height="12" rx="3"/><rect x="101" y="92" width="9" height="12" rx="3"/>
      <rect x="90" y="107" width="9" height="12" rx="3"/><rect x="101" y="107" width="9" height="12" rx="3"/>
      <rect x="90" y="122" width="9" height="9" rx="3"/><rect x="101" y="122" width="9" height="9" rx="3"/>
    </g>
    <!-- calção vermelho de bolinhas brancas -->
    <path d="M75,134 Q100,128 125,134 L128,162 L121,174 L103,174 L100,163 L97,174 L79,174 L72,162 Z" fill="#c8352e"/>
    <g clip-path="url(#surf-calcao)" fill="#fffdf6">
      <circle cx="80" cy="142" r="2.6"/><circle cx="116" cy="140" r="2.6"/>
      <circle cx="86" cy="151" r="2.6"/><circle cx="98" cy="150" r="2.6"/><circle cx="110" cy="151" r="2.6"/><circle cx="122" cy="150" r="2.6"/>
      <circle cx="78" cy="160" r="2.6"/><circle cx="92" cy="160" r="2.6"/><circle cx="110" cy="161" r="2.6"/><circle cx="122" cy="161" r="2.6"/>
      <circle cx="84" cy="169" r="2.6"/><circle cx="116" cy="169" r="2.6"/>
    </g>
    <path d="M75,134 Q100,128 125,134 L128,162 L121,174 L103,174 L100,163 L97,174 L79,174 L72,162 Z" fill="none" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
    <path d="M75,138 Q100,132 125,138" stroke="#1d2b24" stroke-width="1.4" fill="none"/>
    <g stroke="#fffdf6" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M100,136 q-6,-4 -6,1 q0,4 6,-1 q6,-4 6,1 q0,4 -6,-1"/><path d="M99,137 l-3,8 M101,137 l4,7"/></g>
    <!-- braço do drinque -->
    <polyline points="116,84 146,104 152,84" fill="none" stroke="#1d2b24" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="116,84 146,104 152,84" fill="none" stroke="#3c5a45" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(-4 14)">
    <!-- drinque: taça, bebida, limão, canudo e guarda-chuvinha -->
    <line x1="168" y1="14" x2="160" y2="44" stroke="#9c4a2e" stroke-width="2.2" stroke-linecap="round"/>
    <g>
      <line x1="150" y1="40" x2="144" y2="14" stroke="#1d2b24" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M130,18 Q143,2 158,10 Q146,12 130,18 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M137,13 L144,14 M146,9 L144,14" stroke="#9c4a2e" stroke-width="1.4" stroke-linecap="round"/>
    </g>
    <path d="M140,40 L172,40 L156,60 Z" fill="#fffdf6" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
    <path d="M144.5,44 L167.5,44 L156,58 Z" fill="#e08a3c"/>
    <path d="M144.5,44 L167.5,44 L163,49.5 L149,49.5 Z" fill="#c8352e" opacity="0.55"/>
    <circle cx="171" cy="39" r="6" fill="#9fbf5a" stroke="#1d2b24" stroke-width="1.6"/>
    <path d="M171,33 L171,45 M165,39 L177,39 M167,35 L175,43 M175,35 L167,43" stroke="#f2e9d2" stroke-width="0.9"/>
    <line x1="156" y1="60" x2="156" y2="78" stroke="#1d2b24" stroke-width="2"/>
    <ellipse cx="156" cy="79" rx="8" ry="2.2" fill="#fffdf6" stroke="#1d2b24" stroke-width="1.6"/>
    <ellipse cx="156" cy="70" rx="7" ry="6" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8"/>
    </g>
    <!-- cabeça -->
    <path d="M114,72 L114,42 L104,28 L92,38 L46,44 L42,52 L46,58 L96,62 L102,74 Z" fill="#3c5a45"/>
    <polyline points="114,48 104,28 92,38" fill="none" stroke="#c49a3a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.92"/>
    <g fill="#f2e9d2" stroke="#1d2b24" stroke-width="0.6">
      <path d="M50,52 L53,58 L56,52 Z"/><path d="M57,52 L60,58 L63,52 Z"/><path d="M64,52 L67,58 L70,52 Z"/>
      <path d="M71,52 L74,58 L77,52 Z"/><path d="M78,52 L81,58 L84,52 Z"/><path d="M85,52 L88,57 L91,52 Z"/>
    </g>
    <path d="M45,52 Q70,54 94,51" stroke="#1d2b24" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <path d="M94,51 q4,-1 5,-5" stroke="#1d2b24" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <ellipse cx="49" cy="47" rx="2.4" ry="1.6" fill="#1d2b24"/>
    <!-- óculos escuros -->
    <g transform="translate(0 3)">
    <line x1="106" y1="38" x2="116" y2="36" stroke="#1d2b24" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M84,35 L106,34 Q108,46 98,47 Q88,48 85,41 Z" fill="#1d2b24" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M78,37 L84,36" stroke="#1d2b24" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M89,38 L93,38 M90,42 L98,37" stroke="#f2e9d2" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
    </g>
  </g>
  <!-- brilhos -->
  <g fill="#c49a3a">
    <path d="M12,40 l1.4,3.6 l3.6,1.4 l-3.6,1.4 l-1.4,3.6 l-1.4,-3.6 l-3.6,-1.4 l3.6,-1.4 Z"/>
    <path d="M226,96 l1,2.6 l2.6,1 l-2.6,1 l-1,2.6 l-1,-2.6 l-2.6,-1 l2.6,-1 Z"/>
    <path d="M14,140 l1,2.6 l2.6,1 l-2.6,1 l-1,2.6 l-1,-2.6 l-2.6,-1 l2.6,-1 Z"/>
  </g>
</svg>`;

// Comemorativa da décima edição: jacaré de chapéu de festa, com bolo e vela.
export const ARTE_ANIVERSARIO = wrap(`${CHAPEU_FESTA}
  <g>
    <line x1="8" y1="56" x2="54" y2="56" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <rect x="12" y="35" width="38" height="21" rx="2.5" fill="#f2e9d2" stroke="#1d2b24" stroke-width="2.2"/>
    <path d="M12,35 h38 v-4 a2,2 0 0 0 -2,-2 h-34 a2,2 0 0 0 -2,2 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
    <g fill="#1d2b24">
      <rect x="22" y="40" width="4" height="12" rx="1"/>
      <path d="M17,43 L22,39 L22,43 Z"/>
    </g>
    <ellipse cx="38" cy="46" rx="6" ry="6.4" fill="none" stroke="#1d2b24" stroke-width="3.4"/>
    <rect x="29.5" y="17" width="3" height="12" rx="1.5" fill="#fffdf6" stroke="#1d2b24" stroke-width="1.5"/>
    <path d="M31,16 q-3,-4 0,-7 q3,4 0,7 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.2"/>
  </g>
`);

export const ARTE_ENSAIOS = `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="56" y="24" width="104" height="116" rx="6" fill="#f2e9d2" stroke="#1d2b24" stroke-width="2" opacity="0.55"/>
  <rect x="44" y="18" width="104" height="116" rx="6" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.4"/>
  <g fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round">
    <path d="M62,40 a9,9 0 1 1 12,8 q1,9 9,13 l-5,7 q-16,-8 -16,-28 Z"/>
    <path d="M92,40 a9,9 0 1 1 12,8 q1,9 9,13 l-5,7 q-16,-8 -16,-28 Z"/>
  </g>
  <g stroke="#3c5a45" stroke-width="3" stroke-linecap="round">
    <line x1="58" y1="86" x2="134" y2="86"/>
    <line x1="58" y1="98" x2="134" y2="98"/>
    <line x1="58" y1="110" x2="118" y2="110"/>
  </g>
  <line x1="58" y1="122" x2="86" y2="122" stroke="#9c4a2e" stroke-width="3" stroke-linecap="round"/>
</svg>`;

// Arte própria de cada ensaio (padrão da casa: todo ensaio novo ganha a sua).
// A chave entra no frontmatter do ensaio como `arte`.
export const ARTES_ENSAIO = {
  // "Inteligência artificial e uma reflexão..." (Alessandro Trovato): a escada
  // dos quatro níveis — do chat gratuito (balão no chão) à bandeira no topo,
  // com a linha dourada do lombo do jacaré subindo os degraus.
  'escada-de-niveis': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="12" y1="140" x2="188" y2="140" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <g fill="#fffdf6" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round">
      <rect x="28" y="116" width="36" height="24"/>
      <rect x="64" y="92" width="36" height="48"/>
      <rect x="100" y="68" width="36" height="72"/>
      <rect x="136" y="44" width="36" height="96"/>
    </g>
    <polyline points="28,116 64,116 64,92 100,92 100,68 136,68 136,44 172,44"
      fill="none" stroke="#c49a3a" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <g>
      <line x1="154" y1="44" x2="154" y2="16" stroke="#1d2b24" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M154,16 L176,22 L154,28 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    </g>
    <g>
      <rect x="14" y="98" width="26" height="17" rx="5" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8"/>
      <path d="M22,115 L20,122 L29,115 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
      <g stroke="#f2e9d2" stroke-width="1.6" stroke-linecap="round">
        <line x1="19" y1="104" x2="35" y2="104"/>
        <line x1="19" y1="109" x2="30" y2="109"/>
      </g>
    </g>
    <g stroke="#c49a3a" stroke-width="2" stroke-linecap="round">
      <line x1="184" y1="24" x2="184" y2="34"/>
      <line x1="179" y1="29" x2="189" y2="29"/>
    </g>
  </svg>`,
  // "A máquina leu ou só concordou?" (Adriana Aneli): o livro aberto sob a lupa,
  // com a citação conferida em dourado — a leitura que se deixa provar.
  'leitura-provada': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="16" y1="128" x2="184" y2="128" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <g fill="#fffdf6" stroke="#1d2b24" stroke-width="2.4" stroke-linejoin="round">
      <path d="M100,48 Q66,38 30,48 L30,114 Q66,104 100,114 Z"/>
      <path d="M100,48 Q134,38 170,48 L170,114 Q134,104 100,114 Z"/>
    </g>
    <line x1="100" y1="48" x2="100" y2="114" stroke="#1d2b24" stroke-width="2"/>
    <g stroke="#3c5a45" stroke-width="2.6" stroke-linecap="round">
      <line x1="40" y1="62" x2="88" y2="58"/>
      <line x1="40" y1="74" x2="88" y2="70"/>
      <line x1="40" y1="86" x2="76" y2="83"/>
    </g>
    <g stroke="#3c5a45" stroke-width="2.6" stroke-linecap="round">
      <line x1="112" y1="58" x2="160" y2="62"/>
      <line x1="112" y1="82" x2="148" y2="85"/>
    </g>
    <line x1="112" y1="70" x2="160" y2="74" stroke="#c49a3a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="138" cy="72" r="21" fill="none" stroke="#1d2b24" stroke-width="2.8"/>
    <circle cx="138" cy="72" r="13" fill="none" stroke="#c49a3a" stroke-width="1.6"/>
    <line x1="153" y1="87" x2="172" y2="106" stroke="#1d2b24" stroke-width="3.4" stroke-linecap="round"/>
    <polyline points="129,72 136,80 149,63" fill="none" stroke="#9c4a2e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  // "O que escrever na caixa vazia" (Adriana Aneli): a caixa de texto vazia, com
  // o cursor dourado, diante da porta entreaberta — "eu te levo até a porta;
  // quem entra é você". A luz dourada sai pela fresta e chega até o chão.
  'porta-entreaberta': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M120,134 L150,134 L184,152 L112,152 Z" fill="#c49a3a" opacity="0.35"/>
    <line x1="12" y1="134" x2="188" y2="134" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <rect x="96" y="22" width="54" height="112" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.4" stroke-linejoin="round"/>
    <rect x="120" y="25" width="27" height="109" fill="#c49a3a" opacity="0.45"/>
    <path d="M96,22 L122,30 L122,128 L96,134 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="116" cy="82" r="3" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.4"/>
    <g>
      <rect x="18" y="62" width="58" height="28" rx="6" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.2"/>
      <path d="M30,90 L27,100 L40,90 Z" fill="#fffdf6" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
      <line x1="31" y1="69" x2="31" y2="83" stroke="#c49a3a" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g stroke="#9c4a2e" stroke-width="2" stroke-linecap="round" fill="none">
      <path d="M80,76 L90,76"/>
      <polyline points="86,72 90,76 86,80" stroke-linejoin="round"/>
    </g>
  </svg>`,
  // "Inteligência Artificial e Direitos Humanos: a trilogia..." (Adriana Aneli):
  // três volumes na estante, e a pessoa, em dourado, no volume do meio.
  'tres-cadernos': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="16" y1="136" x2="184" y2="136" stroke="#1d2b24" stroke-width="2.4" stroke-linecap="round"/>
    <g stroke="#1d2b24" stroke-width="2.4" stroke-linejoin="round">
      <rect x="30" y="42" width="40" height="94" rx="3" fill="#3c5a45"/>
      <rect x="76" y="24" width="48" height="112" rx="3" fill="#fffdf6"/>
      <rect x="130" y="42" width="40" height="94" rx="3" fill="#9c4a2e"/>
    </g>
    <g stroke="#f2e9d2" stroke-width="2.4" stroke-linecap="round">
      <line x1="38" y1="56" x2="62" y2="56"/>
      <line x1="38" y1="122" x2="62" y2="122"/>
      <line x1="138" y1="56" x2="162" y2="56"/>
      <line x1="138" y1="122" x2="162" y2="122"/>
    </g>
    <g stroke="#3c5a45" stroke-width="2.4" stroke-linecap="round">
      <line x1="86" y1="38" x2="114" y2="38"/>
      <line x1="86" y1="122" x2="114" y2="122"/>
    </g>
    <circle cx="100" cy="66" r="9" fill="#c49a3a" stroke="#1d2b24" stroke-width="2"/>
    <path d="M84,104 q0,-22 16,-22 q16,0 16,22 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
  </svg>`,
};

export const ARTES_HOBBY = {
  'desenho-observacao': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="20" y="40" width="120" height="90" rx="6" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.4"/>
    <line x1="36" y1="40" x2="36" y2="130" stroke="#c49a3a" stroke-width="2"/>
    <path d="M50,100 Q70,70 90,95 T125,85" fill="none" stroke="#3c5a45" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="rotate(38 150 70)"><rect x="142" y="30" width="14" height="64" rx="3" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8"/><path d="M142,94 L149,110 L156,94 Z" fill="#f2e9d2" stroke="#1d2b24" stroke-width="1.8"/><circle cx="149" cy="106" r="2.2" fill="#1d2b24"/></g>
    <circle cx="60" cy="62" r="6" fill="none" stroke="#9c4a2e" stroke-width="1.6"/>
  </svg>`,
  'modelar-com-as-maos': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="18" y1="131" x2="182" y2="131" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="150" cy="107" rx="24" ry="22" fill="#3c5a45" stroke="#1d2b24" stroke-width="2.2" transform="rotate(-5 150 107)"/>
    <path d="M138,96 q7,-6 15,-3" fill="none" stroke="#f2e9d2" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
    <ellipse cx="62" cy="104" rx="31" ry="27" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2" transform="rotate(4 62 104)"/>
    <path d="M46,108 q7,6 15,1" fill="none" stroke="#1d2b24" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
    <ellipse cx="59" cy="63" rx="23" ry="21" fill="#c49a3a" stroke="#1d2b24" stroke-width="2.2" transform="rotate(-6 59 63)"/>
    <circle cx="52" cy="60" r="2.7" fill="#1d2b24"/>
    <circle cx="66" cy="58.5" r="2.2" fill="#1d2b24"/>
    <path d="M53,70 q7,5 14,-0.5" fill="none" stroke="#1d2b24" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="44" y="124" width="13" height="13" rx="4.5" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8"/>
    <rect x="70" y="124" width="13" height="8" rx="4" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8"/>
  </svg>`,
  'cozinhar-de-vo': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="16" y1="136" x2="184" y2="136" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <g stroke="#c49a3a" stroke-width="2.2" fill="none" stroke-linecap="round" opacity="0.7">
      <path d="M78,52 q-7,-11 0,-21 q7,-10 0,-20"/>
      <path d="M100,48 q-7,-12 0,-23 q7,-11 0,-21"/>
      <path d="M122,52 q-7,-11 0,-21 q7,-10 0,-20"/>
    </g>
    <rect x="34" y="76" width="26" height="11" rx="5.5" fill="#3c5a45" stroke="#1d2b24" stroke-width="2.2"/>
    <rect x="140" y="76" width="26" height="11" rx="5.5" fill="#3c5a45" stroke="#1d2b24" stroke-width="2.2"/>
    <path d="M56,66 h88 l-9,62 a8,8 0 0 1 -8,7 h-54 a8,8 0 0 1 -8,-7 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M60,92 q40,12 80,0" fill="none" stroke="#f2e9d2" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
    <rect x="46" y="60" width="108" height="10" rx="5" fill="#c49a3a" stroke="#1d2b24" stroke-width="2.2"/>
    <g transform="rotate(19 168 96)">
      <rect x="163" y="52" width="9" height="62" rx="4" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.8"/>
      <ellipse cx="167.5" cy="118" rx="12" ry="14" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.8"/>
    </g>
  </svg>`,
  'plantar-e-esperar': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="16" y1="136" x2="184" y2="136" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <circle cx="162" cy="38" r="12" fill="#c49a3a" stroke="#1d2b24" stroke-width="2"/>
    <g stroke="#c49a3a" stroke-width="2.2" stroke-linecap="round">
      <line x1="162" y1="15" x2="162" y2="21"/>
      <line x1="162" y1="55" x2="162" y2="61"/>
      <line x1="139" y1="38" x2="145" y2="38"/>
      <line x1="179" y1="38" x2="185" y2="38"/>
      <line x1="146" y1="22" x2="150" y2="26"/>
      <line x1="174" y1="50" x2="178" y2="54"/>
      <line x1="178" y1="22" x2="174" y2="26"/>
      <line x1="150" y1="50" x2="146" y2="54"/>
    </g>
    <path d="M40,62 q5,8 0,12 q-5,-4 0,-12" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M86,60 Q70,58 61,44 Q79,41 87,55 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M88,58 Q103,54 110,40 Q92,38 86,53 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M85,88 q-2,-16 2,-30" fill="none" stroke="#3c5a45" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="52" y="86" width="66" height="12" rx="4" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2"/>
    <path d="M59,98 h52 l-7,38 h-38 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M67,106 q18,6 36,0" fill="none" stroke="#f2e9d2" stroke-width="1.8" stroke-linecap="round" opacity="0.4"/>
    <g transform="rotate(-12 140 130)">
      <ellipse cx="140" cy="130" rx="9" ry="5.5" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.8"/>
      <path d="M136,128 q3,-2 6,0" fill="none" stroke="#f2e9d2" stroke-width="1.4" stroke-linecap="round"/>
    </g>
  </svg>`,
  'bilhetes-de-bolso': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="16" y1="136" x2="184" y2="136" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <g transform="rotate(-14 38 44)">
      <rect x="24" y="34" width="28" height="20" rx="2" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8"/>
      <path d="M24,34 L38,46 L52,34" fill="none" stroke="#1d2b24" stroke-width="1.6" stroke-linejoin="round"/>
    </g>
    <path d="M44,74 L100,64 L100,128 L44,134 Z" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M100,64 L156,74 L156,134 L100,128 Z" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="100" y1="64" x2="100" y2="128" stroke="#c49a3a" stroke-width="2"/>
    <g fill="none" stroke="#3c5a45" stroke-width="1.8" stroke-linecap="round">
      <path d="M52,86 q6,-3 12,-1 t12,-2 t12,-1"/>
      <path d="M52,97 q6,-3 12,-1 t12,-2 t14,-1"/>
      <path d="M52,108 q6,-3 12,-1 t12,-2"/>
      <path d="M108,80 q6,-2 12,0 t12,1 t12,1"/>
      <path d="M108,91 q6,-2 12,0 t12,1"/>
    </g>
    <path d="M60,118 q4,-6 8,0 q4,-6 8,0" fill="none" stroke="#9c4a2e" stroke-width="1.8" stroke-linecap="round"/>
    <g transform="rotate(40 150 84)">
      <rect x="144" y="40" width="12" height="62" rx="3" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8"/>
      <path d="M144,102 L150,116 L156,102 Z" fill="#f2e9d2" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="146" y1="52" x2="154" y2="52" stroke="#1d2b24" stroke-width="1.6"/>
    </g>
    <circle cx="167" cy="124" r="4" fill="none" stroke="#9c4a2e" stroke-width="2.2"/>
    <circle cx="167" cy="131" r="4" fill="none" stroke="#9c4a2e" stroke-width="2.2"/>
    <path d="M171,124 L188,131 M171,131 L188,124" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  'viola-quebrada': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="16" y1="146" x2="184" y2="146" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <g transform="rotate(-24 100 84)">
      <rect x="94" y="8" width="12" height="62" rx="3" fill="#c49a3a" stroke="#1d2b24" stroke-width="2"/>
      <rect x="90" y="4" width="20" height="14" rx="3" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2"/>
      <path d="M100,64 C70,64 62,84 72,98 C60,108 64,132 100,134 C136,132 140,108 128,98 C138,84 130,64 100,64 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="100" cy="100" r="9" fill="#1d2b24"/>
      <path d="M100,64 L92,84 L106,96 L94,118 L104,134" fill="none" stroke="#f2e9d2" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M97,18 L97,86" stroke="#f2e9d2" stroke-width="1.4" opacity="0.7"/>
      <path d="M103,18 q-2,24 6,34 q6,8 -2,16" fill="none" stroke="#f2e9d2" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
    </g>
    <g stroke="#3c5a45" stroke-width="2.2" stroke-linecap="round" fill="none">
      <path d="M150,60 q8,-4 12,-12"/>
      <path d="M158,76 q10,-2 16,-10"/>
      <path d="M152,92 q10,0 18,-6"/>
    </g>
  </svg>`,
  // Dezembro: o galo da missa, o livro aberto no chão, a voz subindo da página e a lua da noite de Natal.
  'missa-do-galo': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="10" y1="140" x2="190" y2="140" stroke="#1d2b24" stroke-width="2" stroke-linecap="round"/>
    <path d="M172,14 A15,15 0 1 0 188,38 A12,12 0 0 1 172,14 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="146" cy="22" r="1.8" fill="#c49a3a"/>
    <circle cx="126" cy="38" r="1.4" fill="#c49a3a"/>
    <path d="M30,104 C14,94 10,72 20,58 C24,78 30,90 40,98 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M30,110 C10,108 4,90 8,76 C16,94 26,102 38,104 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="46" y1="116" x2="43" y2="140" stroke="#1d2b24" stroke-width="2.4" stroke-linecap="round"/>
    <line x1="56" y1="116" x2="59" y2="140" stroke="#1d2b24" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M60,98 L63,80 L78,80 L74,102 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="50" cy="104" rx="22" ry="15" fill="#c49a3a" stroke="#1d2b24" stroke-width="2.2"/>
    <path d="M36,100 q14,-8 26,1 q-6,11 -20,6 q-6,-2 -6,-7 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M63,74 q1,-8 5,-3 q3,-7 6,-1 q5,-4 4,4 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="70" cy="81" r="9" fill="#c49a3a" stroke="#1d2b24" stroke-width="2"/>
    <path d="M78,77 L87,80 L78,83 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.6" stroke-linejoin="round"/>
    <ellipse cx="76" cy="91" rx="3" ry="4.5" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.4"/>
    <circle cx="72" cy="79" r="1.8" fill="#1d2b24"/>
    <path d="M94,122 L139,113 L184,122 L184,140 L94,140 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M98,121 L139,110 L139,136 L98,137 Z" fill="#fffdf6" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
    <path d="M139,110 L180,121 L180,137 L139,136 Z" fill="#fffdf6" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
    <line x1="139" y1="110" x2="139" y2="136" stroke="#c49a3a" stroke-width="2"/>
    <g stroke="#3c5a45" stroke-width="1.6" stroke-linecap="round">
      <line x1="104" y1="125" x2="133" y2="118"/>
      <line x1="104" y1="131" x2="133" y2="125"/>
      <line x1="145" y1="118" x2="174" y2="125"/>
      <line x1="145" y1="125" x2="166" y2="130"/>
    </g>
    <g stroke="#9c4a2e" stroke-width="2.4" stroke-linecap="round" fill="none">
      <path d="M126,100 q13,-7 26,0"/>
      <path d="M119,88 q20,-11 40,0"/>
      <path d="M112,76 q27,-15 54,0"/>
    </g>
  </svg>`,
  // Dezembro (troca): a barca no rio escuro, a lanterna de luz vacilante, a mãe de manto
  // com o filho no colo, a lua e as estrelas da noite de Natal.
  'natal-na-barca': `<svg width="200" height="160" viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M176,14 A15,15 0 1 0 190,38 A12,12 0 0 1 176,14 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="146" cy="40" r="1.6" fill="#c49a3a"/>
    <circle cx="22" cy="20" r="1.8" fill="#c49a3a"/>
    <circle cx="44" cy="34" r="1.4" fill="#c49a3a"/>
    <circle cx="100" cy="16" r="1.6" fill="#c49a3a"/>
    <line x1="56" y1="112" x2="56" y2="56" stroke="#1d2b24" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M56,58 L70,58 L70,64" stroke="#1d2b24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="70" cy="74" r="15" stroke="#c49a3a" stroke-width="1.6" stroke-dasharray="3 4"/>
    <path d="M64,66 L76,66 L74,82 L66,82 Z" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
    <line x1="70" y1="70" x2="70" y2="78" stroke="#9c4a2e" stroke-width="2" stroke-linecap="round"/>
    <path d="M95,112 C95,92 99,75 112,75 C125,75 129,92 129,112 Z" fill="#3c5a45" stroke="#1d2b24" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="112" cy="86" r="6" fill="#fffdf6" stroke="#1d2b24" stroke-width="1.6"/>
    <ellipse cx="113" cy="102" rx="10" ry="5" fill="#fffdf6" stroke="#1d2b24" stroke-width="1.6"/>
    <circle cx="105" cy="101" r="3" fill="#fffdf6" stroke="#1d2b24" stroke-width="1.4"/>
    <path d="M24,110 L176,110 L160,134 L40,134 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="32" y1="120" x2="168" y2="120" stroke="#1d2b24" stroke-width="1.4"/>
    <g stroke="#3c5a45" stroke-width="2.2" stroke-linecap="round" fill="none">
      <path d="M8,140 q12,-6 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0"/>
      <path d="M22,150 q12,-6 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 t24,0"/>
    </g>
  </svg>`,
};

// Selo da AutonomIA (nov/2026, a pedido da editora): a Crocodrila de óculos, sentada numa
// poltrona, lendo o jornal aberto, com um café ao lado. Desenho próprio, no traço e nas
// cores do mascote.
export const ARTE_AUTONOMIA = `<svg width="200" height="180" viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="106" cy="170" rx="84" ry="5" fill="#e4d6b5"/>
  <!-- rabo -->
  <path d="M140,138 Q170,140 178,154 Q183,163 197,158 Q194,170 180,169 Q160,169 150,158 Z" fill="#3c5a45"/>
  <path d="M158,141 Q172,145 178,154 Q183,162 195,159" stroke="#c49a3a" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.92"/>
  <!-- poltrona: encosto, base e pés -->
  <g fill="#1d2b24">
    <rect x="92" y="156" width="7" height="13" rx="2"/><rect x="146" y="156" width="7" height="13" rx="2"/>
  </g>
  <path d="M130,150 L134,74 Q136,58 150,58 Q164,58 164,74 L160,150 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
  <g fill="#c49a3a" stroke="#1d2b24" stroke-width="1"><circle cx="150" cy="80" r="2.2"/><circle cx="149" cy="100" r="2.2"/></g>
  <rect x="86" y="134" width="74" height="24" rx="6" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2"/>
  <rect x="90" y="126" width="48" height="11" rx="5" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.8"/>
  <!-- tronco -->
  <path d="M104,74 Q95,102 104,134 L140,134 Q147,102 134,72 Q118,64 104,74 Z" fill="#3c5a45"/>
  <!-- perna: coxa, canela e pé -->
  <polyline points="118,126 74,125 69,160" fill="none" stroke="#1d2b24" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="118,126 74,125 69,160" fill="none" stroke="#3c5a45" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="59" cy="164" rx="13" ry="6" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.8"/>
  <g stroke="#1d2b24" stroke-width="1.2" stroke-linecap="round">
    <line x1="50" y1="163" x2="50" y2="168"/><line x1="55" y1="162" x2="55" y2="169"/>
  </g>
  <!-- braço da poltrona -->
  <rect x="92" y="112" width="14" height="44" rx="3" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2"/>
  <rect x="88" y="106" width="56" height="13" rx="6.5" fill="#9c4a2e" stroke="#1d2b24" stroke-width="2.2"/>
  <!-- jornal aberto -->
  <g transform="rotate(-7 63 107)">
    <rect x="36" y="80" width="54" height="54" rx="1.5" fill="#fffdf6" stroke="#1d2b24" stroke-width="2.2" stroke-linejoin="round"/>
    <line x1="63" y1="80" x2="63" y2="134" stroke="#1d2b24" stroke-width="1.2"/>
    <rect x="41" y="86" width="44" height="5" rx="1" fill="#9c4a2e"/>
    <g stroke="#3c5a45" stroke-width="1.8" stroke-linecap="round">
      <line x1="41" y1="98" x2="58" y2="98"/><line x1="41" y1="104" x2="58" y2="104"/><line x1="41" y1="110" x2="58" y2="110"/>
      <line x1="41" y1="116" x2="58" y2="116"/><line x1="41" y1="122" x2="58" y2="122"/><line x1="41" y1="128" x2="52" y2="128"/>
      <line x1="68" y1="116" x2="85" y2="116"/><line x1="68" y1="122" x2="85" y2="122"/><line x1="68" y1="128" x2="79" y2="128"/>
    </g>
    <rect x="68" y="97" width="17" height="13" fill="#c49a3a" stroke="#1d2b24" stroke-width="1.2"/>
  </g>
  <!-- braço e mãos -->
  <polyline points="112,90 102,108 88,104" fill="none" stroke="#1d2b24" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  <polyline points="112,90 102,108 88,104" fill="none" stroke="#3c5a45" stroke-width="8.2" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse cx="36" cy="112" rx="5.5" ry="4.2" fill="#3c5a45" stroke="#1d2b24" stroke-width="1.6" transform="rotate(-20 36 112)"/>
  <circle cx="112" cy="90" r="7" fill="#3c5a45"/>
  <!-- cabeça -->
  <g transform="translate(16 0)">
    <path d="M114,74 L114,42 L104,28 L92,38 L46,44 L42,52 L46,58 L96,62 L100,76 Z" fill="#3c5a45"/>
    <polyline points="114,48 104,28 92,38" fill="none" stroke="#c49a3a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.92"/>
    <g fill="#f2e9d2" stroke="#1d2b24" stroke-width="0.6">
      <path d="M50,52 L53,58 L56,52 Z"/><path d="M57,52 L60,58 L63,52 Z"/><path d="M64,52 L67,58 L70,52 Z"/>
      <path d="M71,52 L74,58 L77,52 Z"/><path d="M78,52 L81,58 L84,52 Z"/><path d="M85,52 L88,57 L91,52 Z"/>
    </g>
    <path d="M45,52 L94,52" stroke="#1d2b24" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="49" cy="47" rx="2.4" ry="1.6" fill="#1d2b24"/>
    <circle cx="100" cy="41" r="5.2" fill="#c49a3a"/>
    <circle cx="99" cy="42.6" r="2.2" fill="#1d2b24"/>
    <circle cx="98" cy="40" r="0.9" fill="#f2e9d2"/>
    <!-- óculos de leitura -->
    <circle cx="100" cy="41" r="8.6" fill="#fffdf6" fill-opacity="0.28" stroke="#1d2b24" stroke-width="1.8"/>
    <path d="M108.4,40 L114,44" stroke="#1d2b24" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M91.6,41 L86,43" stroke="#1d2b24" stroke-width="1.8" stroke-linecap="round"/>
  </g>
  <!-- xícara de café -->
  <path d="M19,154 h17 v9 a5,5 0 0 1 -5,5 h-7 a5,5 0 0 1 -5,-5 Z" fill="#9c4a2e" stroke="#1d2b24" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M36,157 q7,0 7,4 q0,4 -7,4" fill="none" stroke="#1d2b24" stroke-width="1.8" stroke-linecap="round"/>
  <g fill="none" stroke="#c49a3a" stroke-width="1.8" stroke-linecap="round">
    <path d="M24,149 q-3,-4 0,-8 q3,-4 0,-8"/>
    <path d="M31,149 q-3,-4 0,-8 q3,-4 0,-7"/>
  </g>
</svg>`;
