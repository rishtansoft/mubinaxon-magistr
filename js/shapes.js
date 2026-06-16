/* =========================================================
   shapes.js — SVG shakllar kutubxonasi
   Barcha shakllar inline SVG sifatida qaytariladi.
   Tashqi rasm fayllari ishlatilmaydi (offline ishlash uchun).
   ========================================================= */

/* Asosiy rang palitrasi — CSS o'zgaruvchilari bilan mos */
const C = {
  feruza:    '#159FB0',
  feruzaDeep:'#0E7585',
  feruzaLite:'#7FD0DB',
  cobalt:    '#1E4E8C',
  gold:      '#E3A52B',
  goldDeep:  '#A96F12',
  goldLite:  '#FFD27A',
  anor:      '#C8462F',
  anorDeep:  '#9C331F',
  leaf:      '#4C9A53',
  leafDeep:  '#3B7C41',
  brown:     '#8A5A2B',
  brownLite: '#B98855',
  cream:     '#FBF5E9',
  paper:     '#FFFFFF',
};

/* SVG o'rovchi: viewBox bilan tashkil etadi */
function wrap(inner, vb='0 0 120 120'){
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;
}

/* 8 burchakli yulduz (shamsa) — koordinata generatsiyasi */
function star8Points(cx, cy, R, r){
  let pts = [];
  for(let i = 0; i < 16; i++){
    const ang = Math.PI/8 * i - Math.PI/2;
    const rad = (i % 2 === 0) ? R : r;
    pts.push(
      (cx + rad * Math.cos(ang)).toFixed(2) + ',' +
      (cy + rad * Math.sin(ang)).toFixed(2)
    );
  }
  return pts.join(' ');
}

function star8(cx, cy, R, r, stroke, fill, sw=3){
  return `<polygon points="${star8Points(cx, cy, R, r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

/* 5 burchakli yulduz (oddiy) */
function star5(cx, cy, R, r, stroke, fill, sw=3){
  let pts = [];
  for(let i = 0; i < 10; i++){
    const ang = Math.PI/5 * i - Math.PI/2;
    const rad = (i % 2 === 0) ? R : r;
    pts.push(
      (cx + rad * Math.cos(ang)).toFixed(2) + ',' +
      (cy + rad * Math.sin(ang)).toFixed(2)
    );
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}

/* =========================================================
   SHAPE — barcha shakllar lug'ati
   ========================================================= */
const SHAPE = {

  /* --- Yassi shakllar --- */
  uchburchak: (f = C.feruza) => wrap(`
    <defs>
      <linearGradient id="tg1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${C.feruzaLite}"/>
        <stop offset="100%" stop-color="${f}"/>
      </linearGradient>
    </defs>
    <polygon points="60,14 108,102 12,102"
      fill="url(#tg1)"
      stroke="${C.cobalt}"
      stroke-width="5"
      stroke-linejoin="round"/>
    <circle cx="60" cy="14" r="3.5" fill="${C.cobalt}"/>
    <circle cx="108" cy="102" r="3.5" fill="${C.cobalt}"/>
    <circle cx="12" cy="102" r="3.5" fill="${C.cobalt}"/>
  `),

  kvadrat: (f = C.feruza) => wrap(`
    <defs>
      <linearGradient id="sq1" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${C.feruzaLite}"/>
        <stop offset="100%" stop-color="${f}"/>
      </linearGradient>
    </defs>
    <rect x="24" y="24" width="72" height="72" rx="6"
      fill="url(#sq1)"
      stroke="${C.cobalt}"
      stroke-width="5"/>
    <line x1="24" y1="24" x2="96" y2="24" stroke="${C.cobalt}" stroke-width="5" stroke-linecap="round" opacity=".0"/>
  `),

  tortburchak: (f = C.gold) => wrap(`
    <defs>
      <linearGradient id="rc1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${C.goldLite}"/>
        <stop offset="100%" stop-color="${f}"/>
      </linearGradient>
    </defs>
    <rect x="12" y="36" width="96" height="48" rx="6"
      fill="url(#rc1)"
      stroke="${C.cobalt}"
      stroke-width="5"/>
  `),

  doira: (f = C.anor) => wrap(`
    <defs>
      <radialGradient id="cr1" cx="38%" cy="34%" r="70%">
        <stop offset="0%" stop-color="#ffb098"/>
        <stop offset="100%" stop-color="${f}"/>
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="42"
      fill="url(#cr1)"
      stroke="${C.cobalt}"
      stroke-width="5"/>
  `),

  /* --- 8 burchakli yulduz (shamsa) --- */
  yulduz: (f = C.gold) => wrap(`
    ${star8(60, 60, 44, 21, C.cobalt, f, 4)}
    ${star8(60, 60, 22, 10, C.cobalt, C.goldLite, 2)}
  `),

  /* --- Hajmli jismlar --- */
  kub: () => wrap(`
    <defs>
      <linearGradient id="kt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${C.feruzaLite}"/>
        <stop offset="100%" stop-color="${C.feruza}"/>
      </linearGradient>
      <linearGradient id="kr" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${C.feruzaDeep}"/>
        <stop offset="100%" stop-color="#0a5862"/>
      </linearGradient>
      <linearGradient id="kf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${C.feruza}"/>
        <stop offset="100%" stop-color="${C.feruzaDeep}"/>
      </linearGradient>
    </defs>
    <polygon points="28,40 68,40 90,22 50,22"
      fill="url(#kt)" stroke="${C.cobalt}" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="68,40 90,22 90,80 68,98"
      fill="url(#kr)" stroke="${C.cobalt}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="28" y="40" width="40" height="58"
      fill="url(#kf)" stroke="${C.cobalt}" stroke-width="4"/>
  `),

  shar: () => wrap(`
    <defs>
      <radialGradient id="shg" cx="38%" cy="32%" r="72%">
        <stop offset="0%" stop-color="${C.goldLite}"/>
        <stop offset="55%" stop-color="${C.gold}"/>
        <stop offset="100%" stop-color="${C.goldDeep}"/>
      </radialGradient>
      <radialGradient id="shgl" cx="36%" cy="28%" r="22%">
        <stop offset="0%" stop-color="#fff" stop-opacity=".85"/>
        <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="44"
      fill="url(#shg)" stroke="${C.cobalt}" stroke-width="4"/>
    <ellipse cx="48" cy="48" rx="14" ry="10"
      fill="url(#shgl)"/>
  `),

  silindr: () => wrap(`
    <defs>
      <linearGradient id="sl1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${C.feruzaLite}"/>
        <stop offset="50%" stop-color="${C.feruza}"/>
        <stop offset="100%" stop-color="${C.feruzaDeep}"/>
      </linearGradient>
    </defs>
    <rect x="26" y="28" width="68" height="64"
      fill="url(#sl1)" stroke="${C.cobalt}" stroke-width="4"/>
    <ellipse cx="60" cy="92" rx="34" ry="11"
      fill="${C.feruzaDeep}" stroke="${C.cobalt}" stroke-width="4"/>
    <ellipse cx="60" cy="28" rx="34" ry="11"
      fill="${C.feruzaLite}" stroke="${C.cobalt}" stroke-width="4"/>
  `),

  konus: () => wrap(`
    <defs>
      <linearGradient id="cn1" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${C.goldLite}"/>
        <stop offset="50%" stop-color="${C.gold}"/>
        <stop offset="100%" stop-color="${C.goldDeep}"/>
      </linearGradient>
    </defs>
    <path d="M60 14 L94 92 L26 92 Z"
      fill="url(#cn1)" stroke="${C.cobalt}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="60" cy="92" rx="34" ry="11"
      fill="${C.goldDeep}" stroke="${C.cobalt}" stroke-width="4"/>
  `),

  /* --- Sahnalar (fazoviy munosabat) --- */

  // To'p qutining ichida
  topQutiIchida: () => wrap(`
    <defs>
      <linearGradient id="qf" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d2a86b"/>
        <stop offset="100%" stop-color="${C.brown}"/>
      </linearGradient>
      <radialGradient id="bf" cx="38%" cy="34%" r="70%">
        <stop offset="0%" stop-color="#ffb098"/>
        <stop offset="100%" stop-color="${C.anor}"/>
      </radialGradient>
    </defs>
    <!-- quti orqasi -->
    <path d="M22 50 L34 36 H110 L98 50 Z"
      fill="url(#qf)" stroke="${C.brown}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M98 50 L110 36 V82 L98 96 Z"
      fill="#9a6f3a" stroke="${C.brown}" stroke-width="3" stroke-linejoin="round"/>
    <!-- to'p qutining ichida -->
    <ellipse cx="60" cy="80" rx="22" ry="6" fill="rgba(0,0,0,.18)"/>
    <circle cx="60" cy="68" r="18"
      fill="url(#bf)" stroke="${C.cobalt}" stroke-width="3"/>
    <!-- quti old qismi (ochiq) -->
    <path d="M22 50 H98 V96 H22 Z"
      fill="none" stroke="${C.brown}" stroke-width="4"/>
    <!-- old chizig'i (oldi pastroq, ichi ko'rinadi) -->
    <line x1="22" y1="50" x2="98" y2="50" stroke="${C.brown}" stroke-width="4"/>
  `, '0 0 120 120'),

  // Qush daraxtning yuqorisida
  qushDaraxt: () => wrap(`
    <defs>
      <radialGradient id="lf1" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#7BC383"/>
        <stop offset="100%" stop-color="${C.leafDeep}"/>
      </radialGradient>
    </defs>
    <!-- daraxt poyasi -->
    <rect x="55" y="78" width="10" height="34" fill="${C.brown}" rx="2"/>
    <!-- daraxt tojini chizamiz (3 ta to'plamga bo'lib) -->
    <circle cx="44" cy="68" r="14" fill="${C.leafDeep}"/>
    <circle cx="76" cy="68" r="14" fill="${C.leafDeep}"/>
    <circle cx="60" cy="56" r="20" fill="url(#lf1)" stroke="${C.leafDeep}" stroke-width="2"/>
    <!-- qush daraxt YUQORISIDA -->
    <g transform="translate(60,22)">
      <ellipse cx="0" cy="0" rx="14" ry="9" fill="${C.cobalt}"/>
      <circle cx="9" cy="-4" r="5" fill="${C.cobalt}"/>
      <polygon points="14,-4 22,-3 14,-1" fill="${C.gold}"/>
      <circle cx="10" cy="-5" r="1.5" fill="#fff"/>
      <!-- qanot -->
      <path d="M-2 -2 Q-8 -10 -10 -2 Q-6 2 -2 -2 Z" fill="#15376a"/>
    </g>
    <!-- yer chizig'i -->
    <line x1="10" y1="112" x2="110" y2="112" stroke="${C.leafDeep}" stroke-width="2" opacity=".5"/>
  `, '0 0 120 120'),

  // Uy va o'ngida quyon
  uyQuyon: () => wrap(`
    <defs>
      <linearGradient id="hw" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFE6A6"/>
        <stop offset="100%" stop-color="#F0D27D"/>
      </linearGradient>
    </defs>
    <!-- uy devori -->
    <rect x="14" y="56" width="52" height="44" fill="url(#hw)" stroke="${C.cobalt}" stroke-width="4"/>
    <!-- tom -->
    <polygon points="8,56 40,28 72,56"
      fill="${C.anor}" stroke="${C.cobalt}" stroke-width="4" stroke-linejoin="round"/>
    <!-- eshik -->
    <rect x="33" y="74" width="14" height="26" fill="${C.brown}" stroke="${C.cobalt}" stroke-width="2"/>
    <circle cx="44" cy="88" r="1.5" fill="${C.gold}"/>
    <!-- deraza -->
    <rect x="50" y="64" width="10" height="10" fill="${C.feruzaLite}" stroke="${C.cobalt}" stroke-width="2"/>
    <!-- quyon uyning O'NGIDA -->
    <g transform="translate(95,76)">
      <ellipse cx="0" cy="6" rx="14" ry="17" fill="#fff" stroke="${C.cobalt}" stroke-width="3"/>
      <circle cx="0" cy="-12" r="10" fill="#fff" stroke="${C.cobalt}" stroke-width="3"/>
      <!-- quloqlar -->
      <ellipse cx="-5" cy="-24" rx="3.5" ry="10" fill="#fff" stroke="${C.cobalt}" stroke-width="3"/>
      <ellipse cx="5" cy="-24" rx="3.5" ry="10" fill="#fff" stroke="${C.cobalt}" stroke-width="3"/>
      <!-- ko'z, burun -->
      <circle cx="-3" cy="-14" r="1.4" fill="${C.cobalt}"/>
      <circle cx="3" cy="-14" r="1.4" fill="${C.cobalt}"/>
      <circle cx="0" cy="-9" r="1.5" fill="${C.anor}"/>
      <!-- dum -->
      <circle cx="-12" cy="14" r="4" fill="#fff" stroke="${C.cobalt}" stroke-width="2"/>
    </g>
    <!-- yer -->
    <line x1="4" y1="100" x2="116" y2="100" stroke="${C.leafDeep}" stroke-width="2" opacity=".5"/>
  `, '0 0 120 110'),

  // Doira–yulduz–kvadrat qatori (orasida — yulduz)
  uchRow: () => wrap(`
    <!-- bog'lovchi chiziq -->
    <line x1="22" y1="55" x2="98" y2="55" stroke="${C.cobalt}" stroke-width="2" stroke-dasharray="3 3" opacity=".4"/>
    <!-- doira -->
    <circle cx="22" cy="55" r="16" fill="${C.feruza}" stroke="${C.cobalt}" stroke-width="4"/>
    <!-- yulduz (markaz) -->
    ${star8(60, 55, 18, 8, C.cobalt, C.gold, 3)}
    <!-- kvadrat -->
    <rect x="82" y="40" width="32" height="32" rx="5" fill="${C.anor}" stroke="${C.cobalt}" stroke-width="4"/>
    <!-- "o'rta" so'zi pastda kichik -->
    <text x="60" y="92" text-anchor="middle"
      font-family="Fredoka,sans-serif" font-size="10" fill="${C.cobalt}"
      font-weight="600" opacity=".6">orasida</text>
  `, '0 0 120 100'),

  /* --- Ortiqcha shaklni topish (3 kvadrat + 1 doira) — qator --- */
  // Buni alohida har bir variant uchun kichik svg sifatida ham ishlatamiz.

  /* --- Shamsa medalyon (bosh sahifa, natija nishon) --- */
  medallion: () => wrap(`
    ${star8(60, 60, 55, 26, C.feruza, 'none', 3)}
    ${star8(60, 60, 40, 18, C.gold, 'none', 3)}
    <circle cx="60" cy="60" r="14" fill="none" stroke="${C.cobalt}" stroke-width="3"/>
    <circle cx="60" cy="60" r="3" fill="${C.cobalt}"/>
  `),

  /* --- Natija nishoni (ichida raqam) --- */
  resultBadge: (score) => wrap(`
    <defs>
      <radialGradient id="bg1" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stop-color="#fff5dd"/>
        <stop offset="100%" stop-color="${C.goldLite}"/>
      </radialGradient>
    </defs>
    ${star8(60, 60, 54, 25, C.gold, 'url(#bg1)', 3)}
    ${star8(60, 60, 36, 16, C.feruza, 'rgba(255,255,255,0.55)', 2)}
    <text x="60" y="73" font-size="36" text-anchor="middle"
      font-family="Fredoka,sans-serif" fill="${C.cobalt}" font-weight="700">${score}</text>
  `),
};

/* =========================================================
   Yordamchi funksiyalar
   ========================================================= */

/* Variant tugmasi uchun mos o'lchamdagi SVG render */
function svgFor(type){
  return SHAPE[type] ? SHAPE[type]() : '';
}

/* Foydalanish uchun global ko'rinishda */
window.C = C;
window.SHAPE = SHAPE;
window.star8 = star8;
window.star5 = star5;
window.svgFor = svgFor;
