/* ============================================================
   STAMPA Personalizados — Catálogo de productos
   Diseños generados con SVG inline + imágenes existentes
   ============================================================ */

const WHATSAPP_NUMBER = '573229383619';

const COLORS = {
  black:  { name: 'Negro',   hex: '#0e0e0e' },
  white:  { name: 'Blanco',  hex: '#f5f5f5' },
  pink:   { name: 'Rosa',    hex: '#ff2d95' },
  purple: { name: 'Morado',  hex: '#6a1b9a' },
  navy:   { name: 'Azul',    hex: '#0d1b3d' },
  red:    { name: 'Rojo',    hex: '#b00020' },
};

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

/* ------------------------------------------------------------
   Diseños SVG (estampado sobre camiseta)
   ------------------------------------------------------------ */

function tshirtSVG(designId, shirtColor = '#0e0e0e') {
  const designs = {
    skull: `
      <g transform="translate(150,180)">
        <!-- triángulo neón -->
        <polygon points="0,-80 80,60 -80,60" fill="none" stroke="#ff2d95" stroke-width="4" opacity="0.7"/>
        <polygon points="0,-70 50,40 -50,40" fill="none" stroke="#00e5ff" stroke-width="3" opacity="0.6"/>
        <!-- calavera -->
        <ellipse cx="0" cy="-15" rx="55" ry="60" fill="#e8e8e8" stroke="#000" stroke-width="2"/>
        <ellipse cx="-22" cy="-15" rx="14" ry="16" fill="#000"/>
        <ellipse cx="22" cy="-15" rx="14" ry="16" fill="#000"/>
        <circle cx="-22" cy="-13" r="5" fill="#ff2d95"/>
        <circle cx="22" cy="-13" r="5" fill="#00e5ff"/>
        <polygon points="0,5 -8,18 8,18" fill="#000"/>
        <!-- dientes -->
        <rect x="-30" y="25" width="60" height="22" fill="#e8e8e8" stroke="#000" stroke-width="2"/>
        <line x1="-18" y1="25" x2="-18" y2="47" stroke="#000" stroke-width="2"/>
        <line x1="-6" y1="25" x2="-6" y2="47" stroke="#000" stroke-width="2"/>
        <line x1="6" y1="25" x2="6" y2="47" stroke="#000" stroke-width="2"/>
        <line x1="18" y1="25" x2="18" y2="47" stroke="#000" stroke-width="2"/>
        <!-- gorra/banda -->
        <path d="M-58,-30 Q0,-78 58,-30 L48,-15 Q0,-50 -48,-15 Z" fill="#b026ff"/>
        <rect x="-58" y="-20" width="116" height="10" fill="#ffea00"/>
      </g>`,
    hand: `
      <g transform="translate(150,160)">
        <polygon points="0,-90 90,80 -90,80" fill="none" stroke="#ff6b00" stroke-width="4" opacity="0.6"/>
        <!-- palm -->
        <path d="M-30,40 L-30,-10 Q-30,-20 -20,-20 L-20,-50 Q-20,-60 -10,-60 L-10,-15 L-2,-15 L-2,-75 Q-2,-85 8,-85 L8,-15 L16,-15 L16,-65 Q16,-75 26,-75 L26,-10 L34,-10 L34,-40 Q34,-50 44,-50 L44,30 Q44,80 0,90 Q-30,80 -30,40 Z"
              fill="#e8e8e8" stroke="#000" stroke-width="2.5"/>
        <!-- folded fingers -->
        <ellipse cx="-15" cy="-5" rx="14" ry="10" fill="#e8e8e8" stroke="#000" stroke-width="2"/>
        <ellipse cx="27" cy="-5" rx="14" ry="10" fill="#e8e8e8" stroke="#000" stroke-width="2"/>
        <!-- rayos -->
        <polygon points="-60,-40 -85,-10 -65,-15 -78,15" fill="#ffea00" stroke="#000" stroke-width="1.5"/>
        <polygon points="68,-40 90,-10 70,-15 83,15" fill="#ff2d95" stroke="#000" stroke-width="1.5"/>
      </g>`,
    guitarist: `
      <g transform="translate(150,180)">
        <circle cx="0" cy="-10" r="75" fill="#b026ff" opacity="0.5"/>
        <circle cx="0" cy="-10" r="55" fill="#ff2d95" opacity="0.7"/>
        <!-- silueta del guitarrista -->
        <path d="M-30,-50 Q-30,-70 -10,-70 Q10,-70 10,-50 L10,-20 L40,30 L30,60 L-20,60 L-30,30 L-20,-20 Z"
              fill="#0a0010"/>
        <!-- pelo -->
        <path d="M-35,-55 Q-40,-80 -10,-85 Q20,-85 25,-65 Q30,-50 20,-45 L-30,-45 Z" fill="#0a0010"/>
        <path d="M-25,-50 Q-45,-30 -50,-10 L-35,-15 Z" fill="#0a0010"/>
        <!-- guitarra -->
        <ellipse cx="35" cy="40" rx="22" ry="14" fill="#ff6b00" transform="rotate(-25 35 40)"/>
        <rect x="-10" y="-5" width="55" height="6" fill="#0a0010" transform="rotate(-25 18 -2)"/>
        <line x1="-15" y1="-7" x2="40" y2="35" stroke="#ffea00" stroke-width="1"/>
        <line x1="-15" y1="-4" x2="40" y2="38" stroke="#ffea00" stroke-width="1"/>
      </g>`,
    mic: `
      <g transform="translate(150,170)">
        <polygon points="0,-90 75,60 -75,60" fill="none" stroke="#00e5ff" stroke-width="4" opacity="0.6"/>
        <!-- alas izq -->
        <path d="M-30,-10 Q-85,-30 -95,5 Q-85,-5 -70,0 Q-85,5 -90,25 Q-80,15 -65,18 Q-80,25 -82,42 Q-72,32 -55,32 Z"
              fill="#ffea00" stroke="#000" stroke-width="2"/>
        <!-- alas der -->
        <path d="M30,-10 Q85,-30 95,5 Q85,-5 70,0 Q85,5 90,25 Q80,15 65,18 Q80,25 82,42 Q72,32 55,32 Z"
              fill="#ffea00" stroke="#000" stroke-width="2"/>
        <!-- micrófono cabeza -->
        <rect x="-22" y="-55" width="44" height="55" rx="22" fill="#666" stroke="#000" stroke-width="2.5"/>
        <line x1="-18" y1="-45" x2="18" y2="-45" stroke="#000" stroke-width="1.5"/>
        <line x1="-18" y1="-35" x2="18" y2="-35" stroke="#000" stroke-width="1.5"/>
        <line x1="-18" y1="-25" x2="18" y2="-25" stroke="#000" stroke-width="1.5"/>
        <line x1="-18" y1="-15" x2="18" y2="-15" stroke="#000" stroke-width="1.5"/>
        <rect x="-8" y="0" width="16" height="50" fill="#333" stroke="#000" stroke-width="2"/>
        <ellipse cx="0" cy="55" rx="22" ry="6" fill="#222" stroke="#000" stroke-width="2"/>
        <!-- estrellas -->
        <text x="-60" y="-50" font-size="20" fill="#ffea00" font-weight="900">★</text>
        <text x="42" y="-50" font-size="20" fill="#ffea00" font-weight="900">★</text>
        <text x="-80" y="-15" font-size="14" fill="#ff2d95" font-weight="900">★</text>
        <text x="65" y="-15" font-size="14" fill="#ff2d95" font-weight="900">★</text>
      </g>`,
    cassette: `
      <g transform="translate(150,180)">
        <rect x="-90" y="-50" width="180" height="110" rx="8" fill="#ff2d95" stroke="#000" stroke-width="3"/>
        <rect x="-78" y="-38" width="156" height="50" fill="#fff" stroke="#000" stroke-width="2"/>
        <circle cx="-38" cy="-12" r="14" fill="#0a0010" stroke="#000" stroke-width="2"/>
        <circle cx="-38" cy="-12" r="4" fill="#fff"/>
        <circle cx="38" cy="-12" r="14" fill="#0a0010" stroke="#000" stroke-width="2"/>
        <circle cx="38" cy="-12" r="4" fill="#fff"/>
        <!-- gear teeth on reels -->
        <g fill="#ff2d95">
          <rect x="-40" y="-26" width="4" height="6"/><rect x="-40" y="-4" width="4" height="6"/>
          <rect x="-26" y="-14" width="6" height="4"/><rect x="-50" y="-14" width="6" height="4"/>
          <rect x="36" y="-26" width="4" height="6"/><rect x="36" y="-4" width="4" height="6"/>
          <rect x="50" y="-14" width="6" height="4"/><rect x="22" y="-14" width="6" height="4"/>
        </g>
        <text x="0" y="2" text-anchor="middle" font-family="Impact" font-size="14" fill="#000">MIX TAPE</text>
        <rect x="-30" y="25" width="60" height="30" rx="4" fill="#fff" stroke="#000" stroke-width="2"/>
        <line x1="-20" y1="40" x2="20" y2="40" stroke="#00e5ff" stroke-width="2"/>
        <line x1="-20" y1="48" x2="20" y2="48" stroke="#ffea00" stroke-width="2"/>
      </g>`,
    drums: `
      <g transform="translate(150,180)">
        <circle cx="0" cy="0" r="90" fill="#ff6b00" opacity="0.35"/>
        <!-- bombo -->
        <ellipse cx="0" cy="35" rx="55" ry="42" fill="#ffea00" stroke="#000" stroke-width="3"/>
        <ellipse cx="0" cy="35" rx="40" ry="30" fill="#fff" stroke="#000" stroke-width="2"/>
        <text x="0" y="40" text-anchor="middle" font-family="Impact" font-size="16" fill="#ff2d95">ROCK</text>
        <!-- toms -->
        <ellipse cx="-50" cy="-15" rx="22" ry="14" fill="#b026ff" stroke="#000" stroke-width="2.5"/>
        <ellipse cx="50" cy="-15" rx="22" ry="14" fill="#b026ff" stroke="#000" stroke-width="2.5"/>
        <!-- platillo -->
        <ellipse cx="-60" cy="-50" rx="38" ry="6" fill="#ffea00" stroke="#000" stroke-width="2"/>
        <line x1="-60" y1="-50" x2="-60" y2="-12" stroke="#000" stroke-width="2"/>
        <ellipse cx="65" cy="-55" rx="32" ry="5" fill="#ffea00" stroke="#000" stroke-width="2"/>
        <line x1="65" y1="-55" x2="65" y2="-15" stroke="#000" stroke-width="2"/>
        <!-- baquetas cruzadas -->
        <line x1="-30" y1="-80" x2="30" y2="-30" stroke="#c69356" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="-80" x2="-30" y2="-30" stroke="#c69356" stroke-width="4" stroke-linecap="round"/>
      </g>`,
    eguitar: `
      <g transform="translate(150,170)" transform-origin="150 170">
        <circle cx="0" cy="20" r="80" fill="#ff6b00" opacity="0.35"/>
        <!-- guitarra eléctrica -->
        <g transform="rotate(-25)">
          <path d="M-50,30 Q-65,30 -65,15 Q-65,0 -50,0 L-30,0 L-30,-50 L-15,-50 L-15,-90 L15,-90 L15,-50 L30,-50 L30,0 L50,0 Q65,0 65,15 Q65,30 50,30 Q40,45 25,45 Q15,40 0,40 Q-15,40 -25,45 Q-40,45 -50,30 Z"
                fill="#ff2d95" stroke="#000" stroke-width="3"/>
          <circle cx="0" cy="15" r="10" fill="#0a0010"/>
          <rect x="-12" y="-50" width="24" height="6" fill="#0a0010"/>
          <line x1="-3" y1="-85" x2="-3" y2="45" stroke="#ffea00" stroke-width="0.8"/>
          <line x1="0" y1="-85" x2="0" y2="45" stroke="#ffea00" stroke-width="0.8"/>
          <line x1="3" y1="-85" x2="3" y2="45" stroke="#ffea00" stroke-width="0.8"/>
        </g>
        <!-- rayo -->
        <polygon points="-95,-50 -75,-50 -85,-25 -65,-25 -90,30 -78,-5 -98,-5" fill="#ffea00" stroke="#000" stroke-width="1.5"/>
      </g>`,
    vinyl: `
      <g transform="translate(150,170)">
        <circle cx="0" cy="0" r="80" fill="#0a0010" stroke="#ff2d95" stroke-width="3"/>
        <circle cx="0" cy="0" r="70" fill="none" stroke="#333" stroke-width="1"/>
        <circle cx="0" cy="0" r="58" fill="none" stroke="#333" stroke-width="1"/>
        <circle cx="0" cy="0" r="46" fill="none" stroke="#333" stroke-width="1"/>
        <circle cx="0" cy="0" r="30" fill="#ff2d95"/>
        <circle cx="0" cy="0" r="22" fill="#00e5ff"/>
        <circle cx="0" cy="0" r="4" fill="#0a0010"/>
        <text x="0" y="-2" text-anchor="middle" font-family="Impact" font-size="9" fill="#0a0010">STAMPA</text>
        <text x="0" y="9" text-anchor="middle" font-family="Impact" font-size="6" fill="#0a0010">VINYL CLUB</text>
        <!-- reflejo -->
        <path d="M-50,-50 Q-30,-70 0,-72" stroke="#fff" stroke-width="2" fill="none" opacity="0.4"/>
      </g>`,
    fox: `
      <g transform="translate(150,170)">
        <!-- llamas detrás -->
        <path d="M-100,80 Q-110,40 -90,20 Q-80,-10 -100,-40 Q-50,-20 -60,30 Q-40,10 -20,40 Z" fill="#ff6b00" opacity="0.7"/>
        <path d="M100,80 Q110,40 90,20 Q80,-10 100,-40 Q50,-20 60,30 Q40,10 20,40 Z" fill="#ff6b00" opacity="0.7"/>
        <path d="M-70,90 Q-90,50 -60,30 Q-50,0 -75,-30 Q-30,-15 -35,30 Q-20,15 0,40 Z" fill="#b026ff" opacity="0.8"/>
        <path d="M70,90 Q90,50 60,30 Q50,0 75,-30 Q30,-15 35,30 Q20,15 0,40 Z" fill="#b026ff" opacity="0.8"/>
        <!-- zorro -->
        <ellipse cx="0" cy="10" rx="50" ry="55" fill="#ff6b00" stroke="#0a0010" stroke-width="2.5"/>
        <!-- orejas -->
        <polygon points="-40,-30 -25,-65 -15,-25" fill="#ff6b00" stroke="#0a0010" stroke-width="2.5"/>
        <polygon points="40,-30 25,-65 15,-25" fill="#ff6b00" stroke="#0a0010" stroke-width="2.5"/>
        <polygon points="-35,-28 -25,-55 -20,-28" fill="#0a0010"/>
        <polygon points="35,-28 25,-55 20,-28" fill="#0a0010"/>
        <!-- cara blanca -->
        <path d="M0,55 Q-25,40 -25,20 Q0,15 25,20 Q25,40 0,55 Z" fill="#fff"/>
        <!-- ojos -->
        <ellipse cx="-18" cy="0" rx="6" ry="8" fill="#ffea00"/>
        <ellipse cx="18" cy="0" rx="6" ry="8" fill="#ffea00"/>
        <ellipse cx="-18" cy="2" rx="2" ry="6" fill="#0a0010"/>
        <ellipse cx="18" cy="2" rx="2" ry="6" fill="#0a0010"/>
        <!-- nariz -->
        <ellipse cx="0" cy="25" rx="6" ry="4" fill="#0a0010"/>
        <!-- luna -->
        <path d="M22,-8 Q30,-12 30,0 Q22,-4 22,-8 Z" fill="#00e5ff"/>
      </g>`,
    bolt: `
      <g transform="translate(150,170)">
        <circle cx="0" cy="0" r="85" fill="none" stroke="#ffea00" stroke-width="4" opacity="0.6"/>
        <polygon points="-30,-90 40,-15 5,-15 30,80 -40,5 -5,5 -30,-90"
                 fill="#ffea00" stroke="#0a0010" stroke-width="3"/>
        <polygon points="-30,-90 40,-15 5,-15 30,80 -40,5 -5,5 -30,-90"
                 fill="none" stroke="#ff2d95" stroke-width="1" transform="translate(-3,-3)"/>
      </g>`,
    crown: `
      <g transform="translate(150,180)">
        <circle cx="0" cy="20" r="75" fill="#b026ff" opacity="0.4"/>
        <!-- corona base -->
        <path d="M-65,30 L-65,-5 L-40,15 L-20,-30 L0,15 L20,-30 L40,15 L65,-5 L65,30 Z"
              fill="#ffea00" stroke="#0a0010" stroke-width="3"/>
        <rect x="-70" y="30" width="140" height="18" fill="#ffea00" stroke="#0a0010" stroke-width="3"/>
        <!-- gemas -->
        <circle cx="-40" cy="15" r="6" fill="#ff2d95" stroke="#0a0010" stroke-width="1.5"/>
        <circle cx="0" cy="15" r="8" fill="#00e5ff" stroke="#0a0010" stroke-width="1.5"/>
        <circle cx="40" cy="15" r="6" fill="#ff2d95" stroke="#0a0010" stroke-width="1.5"/>
        <rect x="-30" y="36" width="10" height="6" fill="#ff6b00"/>
        <rect x="-5" y="36" width="10" height="6" fill="#ff6b00"/>
        <rect x="20" y="36" width="10" height="6" fill="#ff6b00"/>
        <text x="0" y="68" text-anchor="middle" font-family="Impact" font-size="22" fill="#ff2d95" letter-spacing="2">KING</text>
      </g>`,
    flame: `
      <g transform="translate(150,180)">
        <!-- llamas externas -->
        <path d="M-60,80 Q-80,30 -50,0 Q-65,-50 -20,-30 Q-30,-80 10,-50 Q40,-90 35,-30 Q70,-50 50,10 Q80,40 50,80 Z"
              fill="#ff2d95" stroke="#0a0010" stroke-width="2.5"/>
        <path d="M-40,75 Q-55,30 -35,5 Q-45,-35 -10,-20 Q-15,-65 15,-40 Q35,-70 30,-25 Q55,-35 40,15 Q60,40 35,70 Z"
              fill="#ff6b00"/>
        <path d="M-20,70 Q-30,35 -15,15 Q-20,-15 5,-5 Q5,-40 20,-20 Q30,-40 25,-10 Q40,-15 30,20 Q40,40 20,60 Z"
              fill="#ffea00"/>
        <path d="M-5,55 Q-10,35 0,20 Q0,0 10,5 Q15,-15 18,5 Q25,0 18,25 Q25,35 10,50 Z"
              fill="#fff" opacity="0.8"/>
      </g>`,
  };
  const design = designs[designId] || designs.skull;
  const stitch = shirtColor === '#f5f5f5' ? '#9aa0a6' : 'rgba(255,255,255,0.18)';
  const collar = shirtColor === '#f5f5f5' ? '#d9d9d9' : '#000';

  return `
    <svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g-${designId}-${shirtColor.slice(1)}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${shirtColor}" stop-opacity="1"/>
          <stop offset="100%" stop-color="${shirtColor}" stop-opacity="0.85"/>
        </linearGradient>
      </defs>
      <!-- forma camiseta -->
      <path d="M60,80 L100,40 L130,55 Q150,75 170,55 L200,40 L240,80 L260,130 L220,150 L220,330 L80,330 L80,150 L40,130 Z"
            fill="url(#g-${designId}-${shirtColor.slice(1)})" stroke="${stitch}" stroke-width="2"/>
      <!-- cuello -->
      <path d="M130,55 Q150,85 170,55" fill="none" stroke="${collar}" stroke-width="3"/>
      <!-- costuras -->
      <line x1="100" y1="40" x2="80" y2="148" stroke="${stitch}" stroke-width="1" stroke-dasharray="3 3"/>
      <line x1="200" y1="40" x2="220" y2="148" stroke="${stitch}" stroke-width="1" stroke-dasharray="3 3"/>
      ${design}
    </svg>`;
}

/* ------------------------------------------------------------
   Productos
   ------------------------------------------------------------ */

const PRODUCTOS = [
  {
    id: 'skull-01',
    name: 'Calavera Neón 02',
    cat: 'Diseños Rock',
    price: 65000,
    oldPrice: 85000,
    design: 'skull',
    tag: 'BESTSELLER',
    desc: 'Calavera con gorra y triángulo neón. El clásico que nunca falla. Estampado de alta calidad con tintas reactivas que resisten más de 50 lavadas.',
    colors: ['black', 'white', 'navy'],
  },
  {
    id: 'hand-02',
    name: 'Rock Hand',
    cat: 'Diseños Rock',
    price: 60000,
    design: 'hand',
    tag: 'NUEVO',
    desc: 'El gesto universal del rock. Tu mano arriba, tu actitud al frente. Para los que entienden que hay vidas sin música, pero no son la nuestra.',
    colors: ['black', 'red', 'navy'],
  },
  {
    id: 'guitarist-03',
    name: 'Solo de Guitarra',
    cat: 'Música',
    price: 65000,
    design: 'guitarist',
    desc: 'Silueta de guitarrista en pleno solo, sobre fondo radial neón. Estampado que cuenta una historia: la del que toca como si fuera la última vez.',
    colors: ['black', 'purple'],
  },
  {
    id: 'mic-04',
    name: 'Mic con Alas',
    cat: 'Música',
    price: 65000,
    design: 'mic',
    tag: 'EDICIÓN LIMITADA',
    desc: 'Micrófono alado, símbolo de que la voz vuela cuando hay verdad. Para vocalistas, MCs, presentadores… o para soñadores.',
    colors: ['black', 'white', 'pink'],
  },
  {
    id: 'cassette-05',
    name: 'Mix Tape',
    cat: 'Retro 80s',
    price: 60000,
    design: 'cassette',
    desc: 'Cassette rosa estilo años 80. Para los que crecieron grabando radio y los que se enteraron tarde pero igual aman lo análogo.',
    colors: ['black', 'white'],
  },
  {
    id: 'drums-06',
    name: 'Batería Rock',
    cat: 'Música',
    price: 65000,
    design: 'drums',
    desc: 'Bombo, toms y baquetas cruzadas. El motor de toda banda. Diseño explosivo para bateristas o fans del ritmo crudo.',
    colors: ['black', 'navy'],
  },
  {
    id: 'eguitar-07',
    name: 'Guitarra Eléctrica',
    cat: 'Música',
    price: 70000,
    design: 'eguitar',
    tag: 'PREMIUM',
    desc: 'Guitarra eléctrica rosa con rayo amarillo. La estampa más detallada del catálogo, hecha para los que viven enchufados al rock.',
    colors: ['black', 'white', 'navy'],
  },
  {
    id: 'vinyl-08',
    name: 'Vinyl Club',
    cat: 'Retro 80s',
    price: 60000,
    design: 'vinyl',
    desc: 'Vinilo con etiqueta STAMPA. Para los puristas del sonido, los coleccionistas y los que aún visitan tiendas de discos.',
    colors: ['black', 'white', 'red'],
  },
  {
    id: 'fox-09',
    name: 'Kitsune Fox',
    cat: 'Edición Stampa',
    price: 75000,
    design: 'fox',
    tag: 'OFICIAL',
    desc: 'El zorro de nueve colas de la marca. Misterio, magia y mucha actitud. Tu camiseta de identidad Stampa.',
    colors: ['black', 'purple', 'navy'],
  },
  {
    id: 'bolt-10',
    name: 'High Voltage',
    cat: 'Minimal',
    price: 55000,
    design: 'bolt',
    desc: 'Rayo amarillo gigante. Minimalista, potente, directo. Para los que prefieren un símbolo que un discurso.',
    colors: ['black', 'white', 'pink', 'red'],
  },
  {
    id: 'crown-11',
    name: 'King Crown',
    cat: 'Edición Stampa',
    price: 65000,
    design: 'crown',
    desc: 'Corona neón con gemas. Porque a veces hay que recordar quién manda. Diseño para los que llevan el reinado por dentro y por fuera.',
    colors: ['black', 'purple'],
  },
  {
    id: 'flame-12',
    name: 'Fire Soul',
    cat: 'Minimal',
    price: 55000,
    design: 'flame',
    tag: 'TRENDING',
    desc: 'Llama tricolor en gradiente caliente. Si tu actitud quema, esta es la estampa que te describe.',
    colors: ['black', 'red', 'pink'],
  },
];

/* ------------------------------------------------------------
   Utilidades
   ------------------------------------------------------------ */

function formatPrice(value) {
  return '$' + value.toLocaleString('es-CO');
}

function getProduct(id) {
  return PRODUCTOS.find((p) => p.id === id);
}

function productCardHTML(p) {
  const shirtColor = COLORS[p.colors[0]].hex;
  const tag = p.tag ? `<span class="product-tag">${p.tag}</span>` : '';
  const dots = p.colors
    .map((c) => `<span class="color-dot" style="background:${COLORS[c].hex}"></span>`)
    .join('');
  const oldPrice = p.oldPrice
    ? `<span style="color:var(--ink-dim);text-decoration:line-through;font-size:13px;margin-right:6px">${formatPrice(p.oldPrice)}</span>`
    : '';
  return `
    <article class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        ${tag}
        ${tshirtSVG(p.design, shirtColor)}
        <div class="quick-view"><i data-lucide="eye"></i> Ver producto</div>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.cat}</span>
        <h3 class="product-name">${p.name}</h3>
        <div class="color-dots">${dots}</div>
        <div class="product-meta">
          <div class="product-price">${oldPrice}${formatPrice(p.price)}</div>
          <button class="product-add" data-add="${p.id}" aria-label="Agregar ${p.name} al carrito">
            <i data-lucide="plus" style="width:14px;height:14px"></i>
            <span>Agregar</span>
          </button>
        </div>
      </div>
    </article>`;
}

/* ------------------------------------------------------------
   Catálogo: render con filtros opcionales
   ------------------------------------------------------------ */

function renderProducts(containerId, filterCat) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const list = filterCat && filterCat !== 'all'
    ? PRODUCTOS.filter((p) => p.cat === filterCat)
    : PRODUCTOS;
  el.innerHTML = list.map(productCardHTML).join('');
  if (typeof initIcons === 'function') initIcons();

  el.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.add;
      const p = getProduct(id);
      Cart.add({
        id: p.id,
        name: p.name,
        price: p.price,
        design: p.design,
        color: p.colors[0],
        size: 'M',
        qty: 1,
      });
      showToast(`¡${p.name} agregada al carrito!`, 'success');
    });
  });

  el.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.matches('[data-add]')) return;
      window.location.href = `producto.html?id=${card.dataset.id}`;
    });
  });
}
