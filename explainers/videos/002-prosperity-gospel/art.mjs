// Video 002's own characters and props. Shared pen and paper come from brand/kit.mjs.
import { C, off, inked, lineP, washO } from '../../brand/kit.mjs';

export const KRAFT = '#D9B77E';
export const NOTE = '#9DB07A';
export const MANGO = '#E8A23A';

// Daniel, the motorbike-taxi rider. Standing, front view. Feet at y=560, box ~200 wide.
// mood: neutral | worried | happy. arms: down | hold (right hand forward) | open
export const daniel = (x, y, s = 1, { mood = 'neutral', arms = 'down', p = 1, envelope = true, skin = C.skinB } = {}) => {
  const lp = lineP(p), wo = washO(p);
  const brows = mood === 'worried' ? '<path d="M70,66 L92,60 M108,60 L130,66" stroke-width="3.5"/>' : '<path d="M70,62 Q80,56 92,60 M108,60 Q120,56 130,62" stroke-width="3.5"/>';
  const mouth = { neutral: '<path d="M88,112 L112,112" stroke-width="3.5"/>', worried: '<path d="M88,116 Q100,106 112,116" stroke-width="3.5"/>', happy: '<path d="M84,106 Q100,122 116,106" stroke-width="3.5"/>' }[mood];
  const armL = arms === 'open' ? 'M52,160 Q20,210 -6,196' : 'M50,160 Q24,230 28,300';
  const armR = arms === 'hold' ? 'M148,160 Q178,220 212,236' : arms === 'open' ? 'M148,160 Q180,210 206,196' : 'M150,160 Q176,230 172,300';
  const handL = arms === 'open' ? [-8, 194] : [28, 304];
  const handR = arms === 'hold' ? [216, 236] : arms === 'open' ? [208, 194] : [172, 304];
  return `
<g transform="translate(${x},${y}) scale(${s})">
  ${off(`
    <path d="M42,320 L158,320 L152,540 L110,540 L100,380 L90,540 L48,540 Z" fill="${C.indigo}"/>
    <path d="M50,150 Q100,138 150,150 L160,320 L40,320 Z" fill="${C.leaf}"/>
    <path d="M56,152 L84,146 L92,320 L46,320 Z M144,152 L116,146 L108,320 L154,320 Z" fill="${C.ochre}"/>
    <rect x="44" y="262" width="48" height="16" fill="${C.cream}"/><rect x="108" y="262" width="48" height="16" fill="${C.cream}"/>
    <path d="${armL}" stroke="${C.leaf}" stroke-width="28" stroke-linecap="round" fill="none"/>
    <path d="${armR}" stroke="${C.leaf}" stroke-width="28" stroke-linecap="round" fill="none"/>
    ${envelope ? `<rect x="118" y="168" width="26" height="36" fill="${KRAFT}" transform="rotate(8 131 186)"/>` : ''}
    <rect x="86" y="124" width="28" height="30" fill="${skin}"/>
    <ellipse cx="100" cy="82" rx="44" ry="50" fill="${skin}"/>
    <path d="M56,72 Q58,26 100,26 Q142,26 144,72 Q124,50 100,52 Q76,50 56,72 Z" fill="${C.ink}"/>
    <circle cx="${handL[0]}" cy="${handL[1]}" r="13" fill="${skin}"/><circle cx="${handR[0]}" cy="${handR[1]}" r="13" fill="${skin}"/>
    <ellipse cx="68" cy="548" rx="28" ry="11" fill="${C.ink}"/><ellipse cx="132" cy="548" rx="28" ry="11" fill="${C.ink}"/>
  `, 6, 5, wo)}
  ${inked(`
    <ellipse cx="100" cy="82" rx="44" ry="50"/>
    <path d="M56,72 Q58,26 100,26 Q142,26 144,72"/>
    ${brows}
    <circle cx="83" cy="84" r="4.5" fill="${C.ink}" stroke="none"/><circle cx="117" cy="84" r="4.5" fill="${C.ink}" stroke="none"/>
    <path d="M100,88 Q95,100 103,101" stroke-width="3"/>
    ${mouth}
    <path d="M86,128 L86,148 M114,128 L114,148"/>
    <path d="M50,150 Q100,138 150,150 L160,320 L40,320 Z"/>
    <path d="M84,146 L92,320 M116,146 L108,320" stroke-width="3.5"/>
    ${envelope ? `<path d="M118,168 l26,4 l-5,36 l-26,-4 Z M118,168 l13,14 l13,-10" stroke-width="3" transform="rotate(0)"/>` : ''}
    <path d="M112,196 L148,196 L146,228 L112,228 Z" stroke-width="3.5"/>
    <path d="${armL} M${armR.slice(1)}"/>
    <circle cx="${handL[0]}" cy="${handL[1]}" r="13"/><circle cx="${handR[0]}" cy="${handR[1]}" r="13"/>
    <path d="M42,320 L48,540 M158,320 L152,540 M90,540 L100,384 L110,540"/>
    <path d="M42,548 Q68,532 96,548 M104,548 Q132,532 160,548"/>
  `, 5, lp)}
</g>`;
};

// Daniel's daughter (about 7). Feet at y=330.
export const daughter = (x, y, s = 1, { arms = 'down', p = 1, skin = C.skinA, dress = C.terracotta, mood = 'happy' } = {}) => {
  const lp = lineP(p), wo = washO(p);
  const arm = arms === 'up' ? 'M44,110 Q20,80 14,52 M96,110 Q120,80 126,52' : arms === 'hold' ? 'M44,110 Q40,160 70,170 M96,110 Q100,160 70,170' : 'M44,110 Q30,160 34,196 M96,110 Q110,160 106,196';
  return `
<g transform="translate(${x},${y}) scale(${s})">
  ${off(`
    <path d="M44,104 Q70,94 96,104 L120,250 L20,250 Z" fill="${dress}"/>
    ${[0,1,2,3,4,5,6].map(i => `<circle cx="${36 + (i * 23) % 70}" cy="${140 + (i * 37) % 100}" r="6" fill="${C.gold}"/>`).join('')}
    <circle cx="70" cy="58" r="34" fill="${skin}"/>
    <circle cx="36" cy="30" r="17" fill="${C.ink}"/><circle cx="104" cy="30" r="17" fill="${C.ink}"/>
    <path d="M44,250 L44,322 M96,250 L96,322" stroke="${skin}" stroke-width="16"/>
  `, 5, 4, wo)}
  ${inked(`
    <circle cx="70" cy="58" r="34"/><circle cx="36" cy="30" r="17"/><circle cx="104" cy="30" r="17"/>
    <circle cx="58" cy="58" r="3.5" fill="${C.ink}" stroke="none"/><circle cx="82" cy="58" r="3.5" fill="${C.ink}" stroke="none"/>
    ${mood === 'happy' ? '<path d="M58,72 Q70,84 82,72" stroke-width="3"/>' : '<path d="M62,76 L78,76" stroke-width="3"/>'}
    <path d="M44,104 Q70,94 96,104 L120,250 L20,250 Z"/>
    <path d="${arm}"/>
    <path d="M44,250 L44,322 M96,250 L96,322"/>
    <path d="M30,326 L52,326 M88,326 L110,326"/>
  `, 4, lp)}
</g>`;
};

// The SEED envelope. Centre at (x,y), ~180x120 at s=1.
export const seedEnvelope = (x, y, s = 1, rot = 0, { notes = true, label = 'SEED' } = {}) => `
<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
  ${notes ? off(`<rect x="-70" y="-92" width="130" height="70" fill="${NOTE}" transform="rotate(-8)"/><rect x="-50" y="-96" width="130" height="70" fill="${NOTE}" transform="rotate(6)"/>`, 3, 3) : ''}
  ${notes ? inked(`<rect x="-70" y="-92" width="130" height="70" transform="rotate(-8)"/><rect x="-50" y="-96" width="130" height="70" transform="rotate(6)"/><circle cx="0" cy="-62" r="14" transform="rotate(6)"/>`, 3) : ''}
  ${off(`<rect x="-90" y="-60" width="180" height="120" fill="${KRAFT}"/>`, 5, 4)}
  ${inked(`<rect x="-90" y="-60" width="180" height="120"/><path d="M-90,-60 L0,6 L90,-60" stroke-width="3.5"/>`, 4)}
  <text x="0" y="46" text-anchor="middle" class="hand" font-weight="700" font-size="40" fill="${C.ink}" filter="url(#ink)">${label}</text>
</g>`;

// Side-view motorbike, facing right. Rear wheel touches the ground at (x,y).
export const motorbike = (x, y, s = 1, p = 1) => {
  const lp = lineP(p), wo = washO(p);
  const wheel = (cx) => `<circle cx="${cx}" cy="-85" r="85"/><circle cx="${cx}" cy="-85" r="62" stroke-width="3"/><circle cx="${cx}" cy="-85" r="12"/>` +
    [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return `<path d="M${cx + 12 * Math.cos(a)},${-85 + 12 * Math.sin(a)} L${cx + 62 * Math.cos(a)},${-85 + 62 * Math.sin(a)}" stroke-width="2.5"/>`; }).join('');
  return `
<g transform="translate(${x},${y}) scale(${s})">
  ${off(`
    <circle cx="0" cy="-85" r="85" fill="${C.ink}" opacity="0.85"/><circle cx="400" cy="-85" r="85" fill="${C.ink}" opacity="0.85"/>
    <circle cx="0" cy="-85" r="62" fill="${C.paperShade}"/><circle cx="400" cy="-85" r="62" fill="${C.paperShade}"/>
    <path d="M150,-180 L290,-180 L300,-110 L170,-100 Z" fill="${C.inkSoft}"/>
    <path d="M40,-205 Q140,-222 220,-214 L230,-196 L50,-190 Z" fill="${C.ink}"/>
    <path d="M220,-214 Q270,-250 330,-232 L320,-190 L226,-192 Z" fill="${C.terracotta}"/>
    <path d="M-60,-150 Q0,-196 70,-170 L60,-150 Z" fill="${C.terracotta}"/>
    <circle cx="368" cy="-238" r="22" fill="${C.gold}"/>
  `, 6, 5, wo)}
  ${inked(`
    ${wheel(0)}${wheel(400)}
    <path d="M-60,-150 Q0,-196 70,-170"/>
    <path d="M40,-205 Q140,-222 220,-214 L230,-196 L50,-190 Z"/>
    <path d="M220,-214 Q270,-250 330,-232 L320,-190 L226,-192"/>
    <path d="M150,-180 L290,-180 L300,-110 L170,-100 Z"/>
    <path d="M0,-85 L80,-150 L170,-140 M80,-150 L60,-190"/>
    <path d="M340,-262 L400,-85 M354,-262 L412,-100"/>
    <path d="M300,-290 L350,-266 L372,-272"/>
    <circle cx="368" cy="-238" r="22"/>
    <path d="M190,-96 Q120,-82 30,-104" stroke-width="7"/>
    <path d="M250,-104 L262,-60 L240,-60" stroke-width="4"/>
  `, 5, lp)}
</g>`;
};

// A mango tree. Trunk base at (x,y). grow: 0..1 (sapling to full tree).
export const mangoTree = (x, y, s = 1, { fruit = true, p = 1 } = {}) => {
  const lp = lineP(p), wo = washO(p);
  const blobs = [[0, -430, 210], [-170, -360, 150], [170, -360, 155], [-90, -520, 150], [100, -520, 150], [0, -300, 160]];
  const mangoes = [[-150, -310], [-40, -280], [90, -300], [180, -330], [-200, -400], [30, -380], [140, -430], [-100, -450], [60, -470], [-20, -540]];
  return `
<g transform="translate(${x},${y}) scale(${s})">
  ${off(`<path d="M-34,0 Q-20,-150 -30,-280 L30,-280 Q20,-150 40,0 Z" fill="${C.clay}"/>`, 6, 5, wo)}
  ${inked(`<path d="M-34,0 Q-20,-150 -30,-280 M40,0 Q20,-150 30,-280 M-10,-220 Q-80,-280 -130,-320 M14,-230 Q80,-290 140,-320 M0,-260 L0,-420"/>`, 6, lp)}
  ${inked(blobs.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r}"/>`).join(''), 9, lp)}
  ${wo > 0 ? `<g filter="url(#ink)" opacity="${wo.toFixed(3)}">${blobs.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r - 1}" fill="#7E9466"/>`).join('')}</g>` : ''}
  ${off(blobs.map(([bx, by, r]) => `<circle cx="${bx}" cy="${by}" r="${r * 0.9}" fill="${C.leaf}"/>`).join(''), 8, 6, wo)}
  ${off(blobs.map(([bx, by, r]) => `<circle cx="${bx - r * 0.25}" cy="${by - r * 0.3}" r="${r * 0.55}" fill="${C.leafLight}"/>`).join(''), 4, 3, wo * 0.8)}
  ${fruit ? mangoes.map(([mx, my]) => `${off(`<ellipse cx="${mx}" cy="${my}" rx="19" ry="25" fill="${MANGO}"/>`, 3, 3, wo)}${inked(`<ellipse cx="${mx}" cy="${my}" rx="19" ry="25"/><path d="M${mx},${my - 25} l4,-12" stroke-width="3"/>`, 3, lp)}`).join('') : ''}
</g>`;
};
