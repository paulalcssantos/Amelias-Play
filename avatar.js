/**
 * ==========================================================================
 * AMELIAS PLAY | MOTOR VETORIAL DE AVATAR 2D (ALTO CONTRASTE & INCLUSIVO)
 * Identidade: Amelias em Tech (por Paula Luiza)
 * Regra: Português correto e acentuado. Apenas Amelia/Amelias sem acento.
 * ==========================================================================
 */

// --------------------------------------------------------------------------
// 1. PALETAS DE CORES DO ESTÚDIO (COM RÓTULOS CURTOS PARA O CELULAR)
// --------------------------------------------------------------------------
const avatarPalette = {
  skins: [
    { id: '#fbe0c4', name: 'Clara',    isDark: false },
    { id: '#e4b078', name: 'Dourada',  isDark: false },
    { id: '#c68642', name: 'Bronze',   isDark: false },
    { id: '#8d5524', name: 'Castanha', isDark: true  },
    { id: '#4a2916', name: 'Marrom escuro', isDark: true }
  ],
  hairColors: [
    { id: '#1c1c21', name: 'Preto',    highlight: '#4d4d59' },
    { id: '#4e2e16', name: 'Castanho', highlight: '#7a4c29' },
    { id: '#9a6332', name: 'Mel',      highlight: '#c98e54' },
    { id: '#ecc054', name: 'Loiro',    highlight: '#fae08c' },
    { id: '#c44d21', name: 'Ruivo',    highlight: '#e87a48' },
    { id: '#e1345e', name: 'Rosa',     highlight: '#f47292' },
    { id: '#56589c', name: 'Roxo',     highlight: '#8486c9' },
    { id: '#2563eb', name: 'Azul',     highlight: '#60a5fa' }
  ],
  outfitColors: [
    { id: '#4c4e80', name: 'Roxo' },
    { id: '#e1345e', name: 'Rosa' },
    { id: '#fbd45c', name: 'Amarelo' },
    { id: '#262324', name: 'Preto' },
    { id: '#065f46', name: 'Verde' },
    { id: '#2563eb', name: 'Azul' },
    { id: '#ea580c', name: 'Laranja' },
    { id: '#ffffff', name: 'Branco' }
  ],
  auras: [
    { id: '#fadaa3', name: 'Pastel' },
    { id: '#fbd45c', name: 'Sol' },
    { id: '#fda4af', name: 'Rosa' },
    { id: '#c4b5fd', name: 'Lavanda' },
    { id: '#93c5fd', name: 'Céu' },
    { id: '#a7f3d0', name: 'Menta' },
    { id: '#fde68a', name: 'Mel' },
    { id: '#e5e7eb', name: 'Neve' }
  ]
};

// --------------------------------------------------------------------------
// 2. CATÁLOGO DE ESTILOS (USANDO ÍCONES FONTAWESOME)
// --------------------------------------------------------------------------
const avatarAssets = {
  hairStyles: [
    { id: 'afro',     name: 'Afro Power', icon: 'fa-crown' },
    { id: 'braids',   name: 'Tranças',    icon: 'fa-grip-lines-vertical' },
    { id: 'curly',    name: 'Cacheado',   icon: 'fa-cloud' },
    { id: 'buns',     name: 'Space Buns', icon: 'fa-circle-nodes' },
    { id: 'straight', name: 'Liso',       icon: 'fa-water' },
    { id: 'short',    name: 'Curto',      icon: 'fa-bolt' }
  ],
  outfits: [
    { id: 'hoodie',    name: 'Moletom',    icon: 'fa-shirt' },
    { id: 'jacket',    name: 'Jaqueta',    icon: 'fa-vest' },
    { id: 'tech_tee',  name: 'Camiseta',   icon: 'fa-sun' },
    { id: 'dungarees', name: 'Jardineira', icon: 'fa-user-astronaut' }
  ],
  accessories: [
    { id: 'cat_headphones', name: 'Fone Gato', icon: 'fa-headphones' },
    { id: 'glasses',        name: 'Óculos',    icon: 'fa-glasses' },
    { id: 'sunglasses',     name: 'Sol',       icon: 'fa-sun' },
    { id: 'sunflower',      name: 'Girassol',  icon: 'fa-spa' },
    { id: 'hoops',          name: 'Argolas',   icon: 'fa-ring' },
    { id: 'none',           name: 'Nenhum',    icon: 'fa-ban' }
  ]
};

// Helper: busca se o tom de pele é escuro e qual o brilho do cabelo
function getSkinMeta(hex) {
  return avatarPalette.skins.find(s => s.id.toLowerCase() === String(hex).toLowerCase()) || avatarPalette.skins[1];
}

function getHairMeta(hex) {
  return avatarPalette.hairColors.find(c => c.id.toLowerCase() === String(hex).toLowerCase()) || {
    id: hex,
    highlight: 'rgba(255,255,255,0.22)'
  };
}

// --------------------------------------------------------------------------
// 3. MOTOR PRINCIPAL DE RENDERIZAÇÃO SVG
// --------------------------------------------------------------------------
function renderAvatarSVG(custom = {}, size = 120) {
  const skinHex = custom.skin || avatarPalette.skins[1].id;
  const skinMeta = getSkinMeta(skinHex);
  const hairHex = custom.hairColor || avatarPalette.hairColors[0].id;
  const hairMeta = getHairMeta(hairHex);
  const hairStyle = custom.hairStyle || 'afro';
  const outfit = custom.outfit || 'hoodie';
  const outfitColor = custom.outfitColor || '#4c4e80';
  const accessory = custom.accessory || 'cat_headphones';
  const aura = custom.aura || '#fadaa3';

  // Contraste adaptativo impecável para TODOS os tons de pele
  const isDarkSkin = skinMeta.isDark;
  const browColor = isDarkSkin ? '#180c06' : '#262324';
  const irisColor = isDarkSkin ? '#3b2012' : '#4a2c11';
  const blushColor = isDarkSkin ? '#ff7092' : '#e1345e';
  const blushOpacity = isDarkSkin ? '0.46' : '0.32';
  const noseStroke = isDarkSkin ? 'rgba(255,220,195,0.45)' : 'rgba(38,35,36,0.38)';
  const neckShadow = isDarkSkin ? 'rgba(0,0,0,0.28)' : 'rgba(0,0,0,0.12)';
  const earInner = isDarkSkin ? 'rgba(255,220,195,0.22)' : 'rgba(0,0,0,0.12)';
  const faceRim = isDarkSkin ? 'rgba(255,215,180,0.32)' : 'rgba(0,0,0,0.06)';
  const hairRim = isDarkSkin ? hairMeta.highlight : 'rgba(255,255,255,0.18)';

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" class="avatar-vector">
      <!-- CAMADA 1: AURA CIRCULAR DE FUNDO -->
      <circle cx="100" cy="100" r="94" fill="${aura}" stroke="#ffffff" stroke-width="6"/>

      <!-- CAMADA 2: CABELO TRASEIRO (COM VOLUME E BRILHO) -->
      ${renderBackHairSVG(hairStyle, hairHex, hairRim)}

      <!-- CAMADA 3: TRONCO E ROUPA -->
      ${renderOutfitSVG(outfit, outfitColor)}

      <!-- CAMADA 4: PESCOÇO, ORELHAS E CABEÇA -->
      <rect x="89" y="112" width="22" height="27" rx="6" fill="${skinHex}"/>
      <path d="M89 118 Q100 126 111 118" stroke="${neckShadow}" stroke-width="4" stroke-linecap="round" fill="none"/>

      <!-- Orelhas -->
      <circle cx="58" cy="89" r="9" fill="${skinHex}" stroke="${faceRim}" stroke-width="1"/>
      <circle cx="58" cy="89" r="4" fill="${earInner}"/>
      <circle cx="142" cy="89" r="9" fill="${skinHex}" stroke="${faceRim}" stroke-width="1"/>
      <circle cx="142" cy="89" r="4" fill="${earInner}"/>

      <!-- Rosto com contorno sutil (destaca em peles escuras e claras) -->
      <ellipse cx="100" cy="88" rx="41" ry="45" fill="${skinHex}" stroke="${faceRim}" stroke-width="1.5"/>

      <!-- CAMADA 5: TRAÇOS FACIAIS EXPRESSIVOS DE ALTO CONTRASTE -->
      <!-- Brancos dos olhos (esclera): dá vida imediata em TODOS os tons de pele -->
      <ellipse cx="83" cy="87" rx="8.5" ry="7" fill="#ffffff"/>
      <ellipse cx="117" cy="87" rx="8.5" ry="7" fill="#ffffff"/>
      <!-- Íris -->
      <circle cx="83.5" cy="87" r="4.6" fill="${irisColor}"/>
      <circle cx="117.5" cy="87" r="4.6" fill="${irisColor}"/>
      <!-- Pupilas -->
      <circle cx="83.5" cy="87" r="2.4" fill="#111111"/>
      <circle cx="117.5" cy="87" r="2.4" fill="#111111"/>
      <!-- Brilhos nos olhos -->
      <circle cx="85.5" cy="84.8" r="1.7" fill="#ffffff"/>
      <circle cx="119.5" cy="84.8" r="1.7" fill="#ffffff"/>
      <!-- Delineado delicado superior -->
      <path d="M74.5 85 Q83 78.5 91.5 85" stroke="${browColor}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M108.5 85 Q117 78.5 125.5 85" stroke="${browColor}" stroke-width="2.2" stroke-linecap="round" fill="none"/>

      <!-- Sobrancelhas confiantes -->
      <path d="M74 75 Q83 70.5 92 75" stroke="${browColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M108 75 Q117 70.5 126 75" stroke="${browColor}" stroke-width="3" stroke-linecap="round" fill="none"/>
      ${isDarkSkin ? `
        <path d="M74.5 73.5 Q83 69.2 91.5 73.5" stroke="rgba(255,220,195,0.2)" stroke-width="1.2" stroke-linecap="round" fill="none"/>
        <path d="M108.5 73.5 Q117 69.2 125.5 73.5" stroke="rgba(255,220,195,0.2)" stroke-width="1.2" stroke-linecap="round" fill="none"/>
      ` : ''}

      <!-- Nariz delicado com ponto de luz -->
      <path d="M96.5 94 Q100 97.5 103.5 94" stroke="${noseStroke}" stroke-width="2" stroke-linecap="round" fill="none"/>
      <circle cx="100" cy="91.5" r="1.8" fill="rgba(255,235,215,0.28)"/>

      <!-- Bochechas coradas vibrantes -->
      <ellipse cx="71" cy="98" rx="7.5" ry="5" fill="${blushColor}" opacity="${blushOpacity}"/>
      <ellipse cx="129" cy="98" rx="7.5" ry="5" fill="${blushColor}" opacity="${blushOpacity}"/>

      <!-- Sorriso alegre com dentes claros (altíssimo contraste em qualquer tom!) -->
      <path d="M88 105 Q100 120 112 105 Z" fill="#ffffff" stroke="${browColor}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M90.5 110 Q100 118 109.5 110 Q100 113 90.5 110 Z" fill="#e1345e" opacity="0.82"/>

      <!-- CAMADA 6: CABELO FRONTAL (EMOLDURA SEM COBRIR O ROSTO) -->
      ${renderFrontHairSVG(hairStyle, hairHex, hairRim)}

      <!-- CAMADA 7: ACESSÓRIOS TECH -->
      ${renderAccessorySVG(accessory)}
    </svg>
  `;
}

// --------------------------------------------------------------------------
// 4. CAMADA DO CABELO TRASEIRO (COM VOLUME E BRILHO DE CONTORNO)
// --------------------------------------------------------------------------
function renderBackHairSVG(style, color, rim) {
  switch (style) {
    case 'afro':
      return `
        <circle cx="100" cy="78" r="67" fill="${color}" stroke="${rim}" stroke-width="2"/>
        <circle cx="52" cy="74" r="31" fill="${color}"/>
        <circle cx="148" cy="74" r="31" fill="${color}"/>
        <circle cx="68" cy="42" r="29" fill="${color}"/>
        <circle cx="132" cy="42" r="29" fill="${color}"/>
        <circle cx="100" cy="30" r="31" fill="${color}"/>
        <circle cx="48" cy="100" r="23" fill="${color}"/>
        <circle cx="152" cy="100" r="23" fill="${color}"/>
        <!-- Destaques suaves de luz nos cachos para dar textura 3D -->
        <path d="M72 28 Q84 20 96 24" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <path d="M110 24 Q122 22 132 30" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
        <path d="M40 66 Q44 54 54 50" stroke="${rim}" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
        <path d="M150 52 Q160 58 162 70" stroke="${rim}" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
      `;

    case 'braids':
      return `
        <circle cx="100" cy="78" r="54" fill="${color}" stroke="${rim}" stroke-width="2"/>
        <rect x="46" y="60" width="14" height="118" rx="7" fill="${color}"/>
        <rect x="35" y="80" width="12" height="96" rx="6" fill="${color}"/>
        <rect x="140" y="60" width="14" height="118" rx="7" fill="${color}"/>
        <rect x="153" y="80" width="12" height="96" rx="6" fill="${color}"/>
        <!-- Detalhes/missangas douradas nas tranças -->
        <line x1="53" y1="70" x2="53" y2="160" stroke="${rim}" stroke-width="2.2" stroke-dasharray="6 4"/>
        <line x1="41" y1="90" x2="41" y2="162" stroke="${rim}" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="147" y1="70" x2="147" y2="160" stroke="${rim}" stroke-width="2.2" stroke-dasharray="6 4"/>
        <line x1="159" y1="90" x2="159" y2="162" stroke="${rim}" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="53" cy="158" r="4.5" fill="#fbd45c"/>
        <circle cx="147" cy="158" r="4.5" fill="#fbd45c"/>
      `;

    case 'curly':
      return `
        <circle cx="50" cy="85" r="28" fill="${color}"/>
        <circle cx="150" cy="85" r="28" fill="${color}"/>
        <circle cx="66" cy="45" r="28" fill="${color}"/>
        <circle cx="134" cy="45" r="28" fill="${color}"/>
        <circle cx="100" cy="36" r="30" fill="${color}"/>
        <circle cx="50" cy="114" r="22" fill="${color}"/>
        <circle cx="150" cy="114" r="22" fill="${color}"/>
        <path d="M78 28 Q94 18 112 24" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
        <path d="M40 82 Q38 96 46 106" stroke="${rim}" stroke-width="2.5" stroke-linecap="round" opacity="0.45"/>
      `;

    case 'buns':
      return `
        <circle cx="52" cy="38" r="28" fill="${color}" stroke="${rim}" stroke-width="2"/>
        <path d="M38 30 Q52 18 66 28" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <circle cx="148" cy="38" r="28" fill="${color}" stroke="${rim}" stroke-width="2"/>
        <path d="M134 28 Q148 18 162 30" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        <circle cx="100" cy="80" r="52" fill="${color}"/>
      `;

    case 'straight':
      return `
        <path d="M46 75 C44 115 50 168 56 182 L144 182 C150 168 156 115 154 75 Z" fill="${color}"/>
        <circle cx="100" cy="76" r="52" fill="${color}" stroke="${rim}" stroke-width="2"/>
        <path d="M74 34 Q100 24 126 34" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
      `;

    case 'short':
    default:
      return `
        <circle cx="100" cy="76" r="54" fill="${color}" stroke="${rim}" stroke-width="2"/>
        <circle cx="56" cy="85" r="18" fill="${color}"/>
        <circle cx="144" cy="85" r="18" fill="${color}"/>
        <path d="M74 34 Q100 24 126 34" stroke="${rim}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
      `;
  }
}

// --------------------------------------------------------------------------
// 5. CAMADA DO CABELO FRONTAL (EMOLDURA A TESTA SEM COBRIR OLHOS)
// --------------------------------------------------------------------------
function renderFrontHairSVG(style, color, rim) {
  switch (style) {
    case 'afro':
      return `
        <path d="M58 72 C70 55 84 61 100 57 C116 61 130 55 142 72 C134 55 118 47 100 47 C82 47 66 55 58 72 Z" fill="${color}"/>
        <path d="M72 54 Q100 46 128 54" stroke="${rim}" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
        <circle cx="60" cy="76" r="5.5" fill="${color}"/>
        <circle cx="140" cy="76" r="5.5" fill="${color}"/>
      `;

    case 'braids':
      return `
        <path d="M61 72 Q100 60 139 72 Q100 50 61 72 Z" fill="${color}"/>
        <line x1="100" y1="51" x2="100" y2="63" stroke="${rim}" stroke-width="2"/>
      `;

    case 'curly':
      return `
        <circle cx="76" cy="60" r="10" fill="${color}"/>
        <circle cx="94" cy="56" r="11.5" fill="${color}"/>
        <circle cx="112" cy="58" r="10.5" fill="${color}"/>
        <circle cx="128" cy="63" r="8.5" fill="${color}"/>
        <path d="M84 52 Q98 46 114 52" stroke="${rim}" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      `;

    case 'buns':
      return `
        <path d="M64 72 Q100 58 136 72 Q100 52 64 72 Z" fill="${color}"/>
        <path d="M59 84 Q55 102 61 115" stroke="${color}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M141 84 Q145 102 139 115" stroke="${color}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      `;

    case 'straight':
      return `
        <path d="M59 71 Q100 76 141 71 L140 56 Q100 44 60 56 Z" fill="${color}"/>
        <path d="M72 60 Q100 54 128 60" stroke="${rim}" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
      `;

    case 'short':
    default:
      return `
        <path d="M62 72 C74 58 88 62 102 58 C118 62 128 56 138 70 C126 54 114 48 98 48 C80 48 68 54 62 72 Z" fill="${color}"/>
        <path d="M76 54 Q100 48 122 54" stroke="${rim}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      `;
  }
}

// --------------------------------------------------------------------------
// 6. CAMADA DE ROUPAS
// --------------------------------------------------------------------------
function renderOutfitSVG(type, color) {
  const isLight = color.toLowerCase() === '#ffffff' || color.toLowerCase() === '#fbd45c';
  const strokeCol = isLight ? 'rgba(38,35,36,0.18)' : 'rgba(255,255,255,0.12)';

  switch (type) {
    case 'jacket':
      return `
        <path d="M38 190 C38 140 68 128 100 128 C132 128 162 140 162 190 Z" fill="${color}" stroke="${strokeCol}" stroke-width="2"/>
        <path d="M84 128 L100 166 L116 128 Z" fill="#ffffff"/>
        <line x1="100" y1="166" x2="100" y2="190" stroke="#fbd45c" stroke-width="3.5"/>
        <path d="M72 135 Q100 148 128 135" stroke="#fbd45c" stroke-width="3" fill="none"/>
      `;

    case 'tech_tee':
      return `
        <path d="M42 190 C42 144 70 134 100 134 C130 134 158 144 158 190 Z" fill="${color}" stroke="${strokeCol}" stroke-width="2"/>
        <path d="M86 134 Q100 146 114 134" stroke="#ffffff" stroke-width="3.5" fill="none" opacity="0.8"/>
        <circle cx="100" cy="164" r="8" fill="#fbd45c"/>
        <circle cx="100" cy="164" r="4" fill="#e1345e"/>
        <circle cx="100" cy="154" r="2.5" fill="#fbd45c"/>
        <circle cx="100" cy="174" r="2.5" fill="#fbd45c"/>
        <circle cx="90" cy="164" r="2.5" fill="#fbd45c"/>
        <circle cx="110" cy="164" r="2.5" fill="#fbd45c"/>
      `;

    case 'dungarees':
      return `
        <path d="M40 190 C40 142 68 132 100 132 C132 132 160 142 160 190 Z" fill="#ffffff"/>
        <path d="M60 156 L68 190 L132 190 L140 156 Z" fill="${color}"/>
        <rect x="70" y="136" width="10" height="30" rx="3" fill="${color}"/>
        <rect x="120" y="136" width="10" height="30" rx="3" fill="${color}"/>
        <circle cx="75" cy="160" r="3" fill="#fbd45c"/>
        <circle cx="125" cy="160" r="3" fill="#fbd45c"/>
      `;

    case 'hoodie':
    default:
      return `
        <path d="M38 190 C38 138 68 130 100 130 C132 130 162 138 162 190 Z" fill="${color}" stroke="${strokeCol}" stroke-width="2"/>
        <path d="M80 132 Q100 150 120 132" stroke="#ffffff" stroke-width="4.5" fill="none" opacity="0.6"/>
        <line x1="92" y1="144" x2="92" y2="164" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="108" y1="144" x2="108" y2="164" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="92" cy="166" r="2" fill="#fbd45c"/>
        <circle cx="108" cy="166" r="2" fill="#fbd45c"/>
      `;
  }
}

// --------------------------------------------------------------------------
// 7. CAMADA DE ACESSÓRIOS TECH
// --------------------------------------------------------------------------
function renderAccessorySVG(type) {
  switch (type) {
    case 'cat_headphones':
      return `
        <path d="M52 84 C46 36 80 20 100 20 C120 20 154 36 148 84" stroke="#fbd45c" stroke-width="6.5" stroke-linecap="round" fill="none"/>
        <polygon points="68,28 82,6 88,30" fill="#e1345e" stroke="#ffffff" stroke-width="1.5"/>
        <polygon points="73,26 82,12 85,27" fill="#fbd45c"/>
        <polygon points="132,28 118,6 112,30" fill="#e1345e" stroke="#ffffff" stroke-width="1.5"/>
        <polygon points="127,26 118,12 115,27" fill="#fbd45c"/>
        <rect x="42" y="72" width="15" height="32" rx="7" fill="#e1345e" stroke="#ffffff" stroke-width="1.5"/>
        <rect x="143" y="72" width="15" height="32" rx="7" fill="#e1345e" stroke="#ffffff" stroke-width="1.5"/>
      `;

    case 'glasses':
      return `
        <circle cx="83" cy="87" r="14.5" stroke="#fbd45c" stroke-width="3.5" fill="rgba(255,255,255,0.12)"/>
        <circle cx="117" cy="87" r="14.5" stroke="#fbd45c" stroke-width="3.5" fill="rgba(255,255,255,0.12)"/>
        <line x1="97.5" y1="87" x2="102.5" y2="87" stroke="#fbd45c" stroke-width="3"/>
        <line x1="75" y1="81" x2="84" y2="77" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
        <line x1="109" y1="81" x2="118" y2="77" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
      `;

    case 'sunglasses':
      return `
        <path d="M68 81 L96 81 L93 96 C90 102 74 102 71 96 Z" fill="#262324" stroke="#fbd45c" stroke-width="2.5"/>
        <path d="M104 81 L132 81 L129 96 C126 102 110 102 107 96 Z" fill="#262324" stroke="#fbd45c" stroke-width="2.5"/>
        <line x1="96" y1="84" x2="104" y2="84" stroke="#fbd45c" stroke-width="3"/>
        <line x1="72" y1="85" x2="80" y2="93" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
        <line x1="108" y1="85" x2="116" y2="93" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
      `;

    case 'hoops':
      return `
        <circle cx="56" cy="100" r="9" stroke="#fbd45c" stroke-width="3" fill="none"/>
        <circle cx="144" cy="100" r="9" stroke="#fbd45c" stroke-width="3" fill="none"/>
      `;

    case 'sunflower':
      return `
        <g transform="translate(134, 50) scale(1.12)">
          <circle cx="0" cy="0" r="7" fill="#e1345e"/>
          <circle cx="0" cy="-11.5" r="4.2" fill="#fbd45c"/>
          <circle cx="10.5" cy="-4.5" r="4.2" fill="#fbd45c"/>
          <circle cx="10.5" cy="6.5" r="4.2" fill="#fbd45c"/>
          <circle cx="0" cy="11.5" r="4.2" fill="#fbd45c"/>
          <circle cx="-10.5" cy="6.5" r="4.2" fill="#fbd45c"/>
          <circle cx="-10.5" cy="-4.5" r="4.2" fill="#fbd45c"/>
        </g>
      `;

    case 'none':
    default:
      return '';
  }
}