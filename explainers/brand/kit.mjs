// Channel visual kit: palette, ink/paper filters, fonts, and reusable drawn parts.
// Style: wobbly hand-inked lines, fills printed slightly off-register, warm paper.
// Every video draws its own scenes; this file only holds the shared "pen and paper".

import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const font = (f) => 'file://' + path.join(here, 'fonts', f);

export const C = {
  paper: '#F1E6D0',
  paperShade: '#E4D3B4',
  cream: '#FBF5E8',
  ink: '#2A211C',
  inkSoft: '#5B4D43',
  ochre: '#D99A2B',
  gold: '#F2C76B',
  terracotta: '#B9532F',
  clay: '#8C4A2F',
  indigo: '#283454',
  indigoLight: '#3E4E78',
  leaf: '#5B7A4A',
  leafLight: '#8FA66F',
  skinA: '#5A3825',
  skinB: '#7A4E33',
  skinC: '#3F271A',
};

export const W = 1920, H = 1080;

export const fontCSS = `
@font-face { font-family: 'Fraunces'; src: url('${font('Fraunces.ttf')}'); font-weight: 100 900; }
@font-face { font-family: 'Fraunces'; src: url('${font('Fraunces-Italic.ttf')}'); font-style: italic; font-weight: 100 900; }
@font-face { font-family: 'Kalam'; src: url('${font('Kalam-Regular.ttf')}'); font-weight: 400; }
@font-face { font-family: 'Kalam'; src: url('${font('Kalam-Bold.ttf')}'); font-weight: 700; }
@font-face { font-family: 'Atkinson'; src: url('${font('Atkinson-Bold.ttf')}'); font-weight: 700; }
html, body { margin: 0; padding: 0; background: ${C.paper}; }
svg { display: block; }
.serif { font-family: 'Fraunces'; font-variation-settings: 'SOFT' 100, 'WONK' 1, 'opsz' 72; }
.hand { font-family: 'Kalam'; }
.cap { font-family: 'Atkinson'; font-weight: 700; }
`;

// seed lets each scene wobble differently so nothing looks stamped out.
export const defs = (seed = 3) => `
<defs>
  <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${seed}"/>
    <feDisplacementMap in="SourceGraphic" scale="4.5"/>
  </filter>
  <filter id="wash" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="${seed + 7}" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="12" result="d"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.25" numOctaves="2" seed="${seed + 2}" result="speck"/>
    <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.15" result="mask"/>
    <feComposite in="d" in2="mask" operator="in"/>
  </filter>
  <filter id="grain">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="11"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.16  0 0 0 0 0.12  0 0 0 0 0.09  0 0 0 0.11 0"/>
  </filter>
  <filter id="fibres">
    <feTurbulence type="fractalNoise" baseFrequency="0.004 0.06" numOctaves="2" seed="5"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.2  0 0 0 0.10 0"/>
  </filter>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
    <feGaussianBlur stdDeviation="18"/>
  </filter>
  <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
    <stop offset="60%" stop-color="${C.ink}" stop-opacity="0"/>
    <stop offset="100%" stop-color="${C.ink}" stop-opacity="0.22"/>
  </radialGradient>
  <radialGradient id="lampGlow">
    <stop offset="0%" stop-color="${C.gold}" stop-opacity="0.95"/>
    <stop offset="45%" stop-color="${C.ochre}" stop-opacity="0.35"/>
    <stop offset="100%" stop-color="${C.ochre}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="sealGlow">
    <stop offset="0%" stop-color="${C.cream}" stop-opacity="1"/>
    <stop offset="40%" stop-color="${C.gold}" stop-opacity="0.8"/>
    <stop offset="100%" stop-color="${C.gold}" stop-opacity="0"/>
  </radialGradient>
</defs>`;

// The animation engine pre-renders the paper textures once and sets them here (big speed-up).
const TEX = { fibres: null, grain: null };
export const setTextures = (t) => Object.assign(TEX, t);

export const paperBG = (fill = C.paper) => `
<rect width="${W}" height="${H}" fill="${fill}"/>
${TEX.fibres ? `<image href="${TEX.fibres}" width="${W}" height="${H}"/>` : `<rect width="${W}" height="${H}" filter="url(#fibres)"/>`}`;

export const paperFinish = () => `
${TEX.grain ? `<image href="${TEX.grain}" width="${W}" height="${H}" style="mix-blend-mode:multiply"/>` : `<rect width="${W}" height="${H}" filter="url(#grain)" style="mix-blend-mode:multiply"/>`}
<rect width="${W}" height="${H}" fill="url(#vignette)"/>`;

// ---------- timing helpers ----------
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
// eased 0..1 progress of time t across [a, b]
export const seg = (t, a, b) => ease((t - a) / Math.max(1e-6, b - a));
export const lerp = (a, b, p) => a + (b - a) * p;

// Fill layer (off-register) + ink layer helper.
// o: opacity of the colour wash (0..1), for fading fills in after the lines.
export const off = (inner, dx = 7, dy = 6, o = 1) => o <= 0 ? '' :
  `<g transform="translate(${dx},${dy})" filter="url(#wash)" opacity="${o.toFixed(3)}">${inner}</g>`;
// p: draw-on progress (0..1). Every stroke is drawn along its own length.
export const inked = (inner, w = 5, p = 1) => {
  if (p <= 0) return '';
  const body = p >= 1 ? inner : inner.replace(/<(path|circle|rect|ellipse|line|polyline|polygon)\b/g, '<$1 pathLength="1"');
  const dash = p >= 1 ? '' : ` stroke-dasharray="1 1" stroke-dashoffset="${(1 - p).toFixed(4)}"`;
  return `<g filter="url(#ink)" fill="none" stroke="${C.ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash}>${body}</g>`;
};
// For a drawing with progress p: lines take the first 60%, the wash fades in over the rest.
export const lineP = (p) => clamp(p / 0.6);
export const washO = (p) => clamp((p - 0.45) / 0.55);

// The curse, drawn as a small ink-black swallow (Proverbs 26:2). Top-down, head up.
export const SWALLOW_D =
  'M0,-18 C5,-16 6,-9 6,-5 Q22,-15 46,-12 Q25,-3 7,4 L16,27 L4,11 L0,14 L-4,11 L-16,27 L-7,4 Q-25,-3 -46,-12 Q-22,-15 -6,-5 C-6,-9 -5,-16 0,-18 Z';
export const swallow = (x, y, s = 1, rot = 0) => `
<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})" filter="url(#ink)">
  <path d="${SWALLOW_D}" fill="#1B1411" stroke="#1B1411" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="2.5" cy="-11" r="1.6" fill="${C.cream}"/>
</g>`;

// The same swallow, perched, side view. Feet at (0,0), facing right; flip=true faces left.
export const swallowPerched = (x, y, s = 1, flip = false) => `
<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})" filter="url(#ink)">
  <path d="M-18,-30 L-88,-10 L-32,-22 L-84,4 L-14,-20 Z" fill="#1B1411"/>
  <ellipse cx="8" cy="-32" rx="36" ry="17" transform="rotate(-12 8 -32)" fill="#1B1411"/>
  <circle cx="36" cy="-46" r="15" fill="#1B1411"/>
  <path d="M48,-51 L64,-46 L48,-41 Z" fill="#1B1411"/>
  <path d="M30,-44 Q0,-46 -66,-18 Q-10,-26 22,-26 Z" fill="#3A2D26" stroke="#1B1411" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M4,-17 L2,0 M14,-17 L15,0 M-4,0 L8,0 M10,0 L22,0" stroke="#1B1411" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="40" cy="-49" r="3" fill="${C.cream}"/>
</g>`;

// Ruth: composite narrator character. Seated, front 3/4. Local box ~300x540.
// mood: 'worried' | 'calm'
export const ruth = (x, y, s = 1, mood = 'worried', skin = C.skinA, p = 1) => {
  const lp = lineP(p), wo = washO(p);
  const brows = mood === 'worried'
    ? '<path d="M113,96 L139,87"/><path d="M161,87 L187,96"/>'
    : '<path d="M114,90 Q126,84 139,89"/><path d="M161,89 Q174,84 186,90"/>';
  const mouth = mood === 'worried'
    ? '<path d="M138,150 Q150,142 162,150"/>'
    : '<path d="M136,144 Q150,156 164,144"/>';
  const eyes = mood === 'worried'
    ? `<ellipse cx="128" cy="113" rx="5" ry="7" fill="${C.ink}" stroke="none"/><ellipse cx="172" cy="113" rx="5" ry="7" fill="${C.ink}" stroke="none"/>`
    : '<path d="M120,114 Q128,108 136,114"/><path d="M164,114 Q172,108 180,114"/>';
  const dots = [];
  for (let i = 0; i < 26; i++) {
    const px = 70 + ((i * 47) % 160), py = 215 + ((i * 83) % 230);
    dots.push(`<circle cx="${px}" cy="${py}" r="${i % 3 ? 6 : 9}" fill="${C.ochre}"/>`);
  }
  return `
<g transform="translate(${x},${y}) scale(${s})">
  ${off(`<rect x="22" y="432" width="256" height="20" fill="${C.clay}"/><rect x="34" y="452" width="16" height="70" fill="${C.clay}"/><rect x="250" y="452" width="16" height="70" fill="${C.clay}"/>`, 7, 6, wo)}
  ${inked(`<rect x="22" y="432" width="256" height="20"/><path d="M34,452 L34,522 M50,452 L50,522 M250,452 L250,522 M266,452 L266,522"/>`, 4, lp)}
  ${off(`
    <path d="M86,205 Q150,185 214,205 L222,330 Q260,360 252,440 L48,440 Q40,360 78,330 Z" fill="${C.terracotta}"/>
    ${dots.join('')}
    <path d="M86,95 Q80,30 150,22 Q222,26 216,95 Q190,70 150,72 Q110,70 86,95 Z" fill="${C.ochre}"/>
    <path d="M196,40 Q236,20 240,52 Q226,62 206,58 Z" fill="${C.ochre}"/>
    <ellipse cx="150" cy="118" rx="54" ry="62" fill="${skin}"/>
    <rect x="133" y="170" width="34" height="32" fill="${skin}"/>
    <ellipse cx="150" cy="318" rx="34" ry="22" fill="${skin}"/>
    <path d="M95,440 L92,520 L128,520 L130,440 Z M170,440 L172,520 L208,520 L205,440 Z" fill="${skin}"/>
  `, 7, 6, wo)}
  ${inked(`
    <path d="M86,95 Q80,30 150,22 Q222,26 216,95"/>
    <path d="M90,80 Q150,52 212,80" stroke-width="3.5"/>
    <path d="M196,40 Q236,20 240,52 Q226,62 206,58"/>
    <path d="M98,104 Q94,170 150,182 Q206,170 202,104"/>
    <circle cx="96" cy="132" r="6" stroke="${C.ochre}" stroke-width="4"/>
    <circle cx="204" cy="132" r="6" stroke="${C.ochre}" stroke-width="4"/>
    ${brows}${eyes}
    <path d="M148,118 Q144,134 152,136" stroke-width="3.5"/>
    ${mouth}
    <path d="M133,178 L133,200 M167,178 L167,200"/>
    <path d="M86,205 Q150,185 214,205 L222,330 Q260,360 252,440 L48,440 Q40,360 78,330 Z"/>
    <path d="M96,215 Q110,290 130,312 M204,215 Q190,290 170,312"/>
    <path d="M118,318 Q150,296 182,318 Q182,340 150,340 Q118,340 118,318 Z"/>
    <path d="M128,312 L128,326 M140,306 L140,322 M160,306 L160,322 M172,312 L172,326" stroke-width="3"/>
    <path d="M95,440 L92,520 M130,440 L128,520 M170,440 L172,520 M205,440 L208,520"/>
    <path d="M80,522 Q110,512 134,522 M166,522 Q190,512 220,522"/>
  `, 5, lp)}
</g>`;
};

// Generic simple figure (robe), used for crowds, Elisha, servant, etc.
// arms: 'down' | 'head' (hands on head) | 'point'
export const figure = (x, y, s = 1, { robe = C.indigoLight, skin = C.skinB, arms = 'down', beard = false, wrap = null, p = 1, mood = 'neutral' } = {}) => {
  const lp = lineP(p), wo = washO(p);
  const armPath = {
    down: 'M38,62 Q26,100 30,130 M62,62 Q74,100 70,130',
    head: 'M36,64 Q-2,44 28,12 M64,64 Q102,44 72,12',
    point: 'M38,62 Q26,100 30,130 M62,62 Q100,48 128,30',
    open: 'M38,62 Q8,80 -6,58 M62,62 Q92,80 106,58',
    pray: 'M38,62 Q34,96 50,92 M62,62 Q66,96 50,92',
  }[arms];
  return `
<g transform="translate(${x},${y}) scale(${s})">
  ${off(`
    <path d="M32,56 Q50,48 68,56 L82,190 L18,190 Z" fill="${robe}"/>
    <circle cx="50" cy="30" r="22" fill="${skin}"/>
    ${beard ? `<path d="M30,34 Q50,88 70,34 Q50,46 30,34 Z" fill="#CFC8BA"/>` : ''}
    ${wrap ? `<path d="M28,24 Q50,-6 72,24 Q50,14 28,24 Z" fill="${wrap}"/>` : ''}
  `, 5, 4, wo)}
  ${inked(`
    <circle cx="50" cy="30" r="22"/>
    <circle cx="43" cy="28" r="2.6" fill="${C.ink}" stroke="none"/><circle cx="57" cy="28" r="2.6" fill="${C.ink}" stroke="none"/>
    ${arms === 'head' || mood === 'sad' ? '<path d="M44,40 Q50,36 56,40" stroke-width="3"/>' : mood === 'happy' ? '<path d="M43,37 Q50,43 57,37" stroke-width="3"/>' : ''}
    ${beard ? '<path d="M30,34 Q50,88 70,34"/>' : ''}
    ${wrap ? '<path d="M28,24 Q50,-6 72,24"/>' : ''}
    <path d="M32,56 Q50,48 68,56 L82,190 L18,190 Z"/>
    <path d="${armPath}"/>
  `, 4, lp)}
</g>`;
};

// Scripture card: cream panel, quote lines revealed by p (0..1), reference stamped last.
export const card = ({ x, y, w, lines, refText, p = 1, size = 40, align = 'start' }) => {
  if (p <= 0) return '';
  const lh = size * 1.28, h = lines.length * lh + size * 1.9;
  const tx = align === 'middle' ? x + w / 2 : x + 40;
  const rows = lines.map((l, i) => {
    const o = clamp((p * (lines.length + 1.2)) - i);
    return `<text x="${tx}" y="${y + size * 1.25 + i * lh}" text-anchor="${align}" class="serif" font-style="italic" font-size="${size}" fill="${C.ink}" opacity="${o.toFixed(3)}">${l}</text>`;
  }).join('');
  const ro = clamp((p * (lines.length + 1.2)) - lines.length);
  return `<g opacity="${clamp(p * 4).toFixed(3)}">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="${C.cream}" opacity="0.96"/>
  ${inked(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/>`, 3)}
  ${rows}
  <text x="${align === 'middle' ? x + w / 2 : x + w - 36}" y="${y + h - size * 0.55}" text-anchor="${align === 'middle' ? 'middle' : 'end'}" class="hand" font-weight="700" font-size="${size * 0.85}" fill="${C.terracotta}" opacity="${ro.toFixed(3)}">${refText}</text>
</g>`;
};

// Hand-lettered label.
export const label = (x, y, text, { size = 44, fill = C.ink, anchor = 'middle', o = 1, cls = 'hand', weight = 700 } = {}) =>
  o <= 0 ? '' : `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}" font-weight="${weight}" font-size="${size}" fill="${fill}" opacity="${clamp(o).toFixed(3)}">${text}</text>`;
