// Video 001: "Can a curse touch a believer?". Every shot in shotlist.md, as a function of time.
// ctx: { t, d, frame, seed, row(r), rowEnd(r), word(r, text) }; times are seconds from shot start.

import {
  C, W, H, defs, paperBG, paperFinish, off, inked, swallow, swallowPerched, ruth, figure,
  card, label, clamp, ease, seg, lerp, lineP, washO,
} from '../../brand/kit.mjs';

// ---------- helpers ----------
const frame = (ctx, body, bg = C.paper) => `${defs(ctx.seed)}${paperBG(bg)}${body}${paperFinish()}`;
const cam = (ctx, body, z0 = 1, z1 = 1.06, cx = 960, cy = 480) => {
  const z = lerp(z0, z1, clamp(ctx.t / ctx.d));
  return `<g transform="translate(${cx},${cy}) scale(${z.toFixed(4)}) translate(${-cx},${-cy})">${body}</g>`;
};
const dp = (ctx, a, d = 1.2) => seg(ctx.t, a, a + d);
const fadeIn = (ctx, a, d = 0.5) => clamp((ctx.t - a) / d);
const flap = (ctx, x, y, s, rot) => {
  const k = 0.65 + 0.35 * Math.abs(Math.sin(ctx.frame * 0.8));
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${k.toFixed(3)},1)">${swallow(0, 0, s, 0)}</g>`;
};
// swallow circling on an ellipse
const circling = (ctx, cx, cy, rx, ry, speed = 1.6, s = 1, phase = 0) => {
  const a = ctx.t * speed + phase;
  const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
  const rot = Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180 / Math.PI + 90;
  return flap(ctx, x, y, s, rot);
};
// swallow flying from point to point
const flyTo = (ctx, x0, y0, x1, y1, a, b, s = 1) => {
  const p = seg(ctx.t, a, b);
  const rot = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI + 90;
  return flap(ctx, lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * 60, s, rot);
};
const ruthS = (x, y, s, o = {}) => figure(x, y, s, { robe: C.terracotta, skin: C.skinA, wrap: C.ochre, ...o });
const ground = (y = 860, fill = C.clay, o = 0.35) => `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="${fill}" opacity="${o}"/>${inked(`<path d="M0,${y + 2} Q960,${y - 8} 1920,${y + 4}"/>`, 4)}`;
const glow = (x, y, r, col = C.gold, o = 0.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${o}" filter="url(#glow)"/>`;
const topCard = (ctx, lines, ref, a, o = {}) => card({ x: o.x ?? 360, y: o.y ?? 50, w: o.w ?? 1200, lines, refText: ref, p: clamp((ctx.t - a) / (o.dur ?? 2.2)), size: o.size ?? 40, align: o.align ?? 'middle' });

// ---------- recurring drawings ----------
const stall = (p) => `
${off(`<rect x="520" y="560" width="820" height="40" fill="${C.clay}"/><rect x="540" y="600" width="26" height="260" fill="${C.clay}"/><rect x="1294" y="600" width="26" height="260" fill="${C.clay}"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${500 + i * 123},300 L${623 + i * 123},300 L${623 + i * 123},350 Q${561 + i * 123},380 ${500 + i * 123},350 Z" fill="${i % 2 ? C.cream : C.terracotta}"/>`).join('')}
  ${[[600, C.terracotta], [700, C.ochre], [800, C.leaf], [900, C.indigoLight], [1000, C.terracotta], [1100, C.ochre], [1200, C.leaf]].map(([x, c]) => `<rect x="${x}" y="490" width="80" height="70" rx="10" fill="${c}"/>`).join('')}`, 7, 6, washO(p))}
${inked(`<rect x="520" y="560" width="820" height="40"/><path d="M540,600 L540,860 M566,600 L566,860 M1294,600 L1294,860 M1320,600 L1320,860"/>
  <path d="M500,300 L1361,300"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${500 + i * 123},350 Q${561 + i * 123},380 ${623 + i * 123},350"/>`).join('')}
  <path d="M510,300 L510,560 M1350,300 L1350,560"/>
  ${[600, 700, 800, 900, 1000, 1100, 1200].map((x) => `<rect x="${x}" y="490" width="80" height="70" rx="10"/><path d="M${x + 14},500 L${x + 14},550" stroke-width="2.5"/>`).join('')}`, 5, lineP(p))}`;

const snapshot = (x, y, rot, inner, o = 1, w = 400, h = 320) => o <= 0 ? '' : `
<g transform="translate(${x},${y}) rotate(${rot})" opacity="${o.toFixed(3)}">
  <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${C.cream}"/>
  ${inked(`<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"/>`, 3.5)}
  <g transform="translate(${-w / 2 + 20},${-h / 2 + 20})">${inner}</g>
</g>`;
const panelShelf = () => `${off(`<rect x="0" y="0" width="360" height="230" fill="${C.paperShade}"/>`, 3, 3)}${inked(`<path d="M20,80 L340,80 M20,160 L340,160 M20,230 L340,230"/><path d="M60,160 l30,0" stroke-width="3"/><path d="M250,70 q8,-18 16,0" stroke-width="3"/>`, 4)}${label(180, 130, 'empty', { size: 30, fill: C.inkSoft })}`;
const panelBoy = () => `${off(`<rect x="0" y="0" width="360" height="230" fill="${C.indigoLight}" opacity="0.4"/><rect x="40" y="130" width="290" height="60" fill="${C.ochre}"/><circle cx="90" cy="120" r="30" fill="${C.skinB}"/>`, 3, 3)}
  ${inked(`<rect x="40" y="130" width="290" height="60"/><path d="M40,190 L40,220 M330,190 L330,220"/><circle cx="90" cy="120" r="30"/><path d="M78,118 l8,0 M96,118 l8,0" stroke-width="3"/><path d="M84,134 q6,-4 12,0" stroke-width="3"/><path d="M60,95 q-10,-30 20,-34" stroke="${C.terracotta}" stroke-width="3"/>`, 4)}`;
const panelMan = () => `${off(`<rect x="0" y="0" width="360" height="230" fill="${C.paperShade}"/>`, 3, 3)}${figure(90, 30, 1, { robe: C.indigoLight, skin: C.skinC, arms: 'down', mood: 'sad' })}
  ${off(`<rect x="200" y="70" width="90" height="110" fill="${C.cream}"/>`, 3, 3)}${inked(`<rect x="200" y="70" width="90" height="110"/><path d="M212,95 l60,0 M212,115 l66,0 M212,135 l50,0" stroke-width="2.5"/><path d="M160,110 Q185,120 200,120"/>`, 3.5)}`;

const room = (ctx, { night = true, push = true } = {}) => {
  const stars = Array.from({ length: 14 }, (_, i) => {
    const x = 1280 + ((i * 97) % 340), y = 200 + ((i * 61) % 320), r = i % 3 ? 3 : 5;
    return `<path d="M${x - r},${y} L${x + r},${y} M${x},${y - r} L${x},${y + r}" stroke="${C.cream}" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>`;
  }).join('');
  return `
${night ? `<rect width="${W}" height="${H}" fill="${C.indigo}" opacity="0.42"/>` : `<rect width="${W}" height="${H}" fill="${C.gold}" opacity="0.18"/>`}
${off(`<rect x="0" y="560" width="${W}" height="262" fill="${C.terracotta}" opacity="0.45"/>`, 0, 0)}
${inked(`<path d="M0,560 Q960,552 1920,562"/>`, 3.5)}
${off(`<rect x="250" y="210" width="170" height="210" fill="${C.cream}"/><rect x="250" y="210" width="170" height="50" fill="${C.terracotta}"/>`, 5, 4)}
${inked(`<rect x="250" y="210" width="170" height="210"/><path d="M250,260 L420,260"/>${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => `<path d="M${268 + c * 30},${285 + r * 35} l14,0" stroke-width="3"/>`).join('')).join('')}<path d="M335,190 L335,212"/>`, 3.5)}
${off(`<rect x="1250" y="170" width="400" height="390" fill="${night ? '#141B30' : '#9FC3D9'}"/>`, 6, 5)}
${night ? stars : `<circle cx="1560" cy="260" r="50" fill="${C.cream}"/>`}
${inked(`<rect x="1250" y="170" width="400" height="390"/><path d="M1450,170 L1450,560 M1250,365 L1650,365"/><path d="M1230,575 L1670,575"/>`, 7)}
<rect x="0" y="820" width="${W}" height="260" fill="${C.clay}" opacity="0.55"/>
${inked(`<path d="M0,822 Q960,812 1920,826"/>`, 5)}
${night ? `<circle cx="1150" cy="590" r="700" fill="url(#lampGlow)" opacity="0.95" style="mix-blend-mode:screen"/>` : ''}
${off(`<rect x="840" y="640" width="380" height="26" fill="${C.clay}"/><rect x="870" y="666" width="22" height="156" fill="${C.clay}"/><rect x="1170" y="666" width="22" height="156" fill="${C.clay}"/>`)}
${inked(`<rect x="840" y="640" width="380" height="26"/><path d="M870,666 L870,822 M892,666 L892,822 M1170,666 L1170,822 M1192,666 L1192,822"/>`)}
${off(`<path d="M905,636 Q950,612 1000,630 Q1050,612 1095,636 Z" fill="${C.cream}"/>`, 4, 3)}
${inked(`<path d="M905,636 Q950,612 1000,630 Q1050,612 1095,636"/><path d="M1000,630 L1000,640"/>`, 4)}
${night ? `<circle cx="1150" cy="575" r="60" fill="${C.gold}" opacity="${(0.45 + 0.08 * Math.sin(ctx.frame * 0.7)).toFixed(3)}" filter="url(#glow)"/>` : ''}
${off(`<path d="M1110,640 Q1112,606 1150,604 Q1196,606 1198,628 L1214,620 L1206,640 Z" fill="${C.terracotta}"/>`, 4, 3)}
${night ? `<path d="M1206,612 Q1194,592 1206,${566 + 3 * Math.sin(ctx.frame)} Q1220,592 1206,612 Z" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3" filter="url(#ink)"/>` : ''}
${inked(`<path d="M1110,640 Q1112,606 1150,604 Q1196,606 1198,628 L1214,620 L1206,640 Z"/>`, 4)}`;
};

const house = (x, y, s = 1, p = 1, { night = false, lit = true } = {}) => `
<g transform="translate(${x},${y}) scale(${s})">
${off(`<rect x="40" y="130" width="420" height="260" fill="#C98A5E"/><path d="M0,145 L250,0 L500,145 Z" fill="#9C978E"/><rect x="210" y="242" width="84" height="148" fill="${C.clay}"/><rect x="86" y="210" width="80" height="70" fill="${lit ? C.gold : C.indigoLight}"/>`, 7, 6, washO(p))}
${inked(`<rect x="40" y="130" width="420" height="260"/><path d="M0,145 L250,0 L500,145 Z"/>
  ${Array.from({ length: 11 }, (_, i) => { const xx = 40 + i * 40; return `<path d="M${xx},${145 - Math.max(0, 145 - Math.abs(xx - 250) * 0.58)} L${xx},142" stroke-width="2.5"/>`; }).join('')}
  <rect x="210" y="242" width="84" height="148"/><rect x="86" y="210" width="80" height="70"/><path d="M126,210 L126,280"/>`, 5, lineP(p))}
</g>`;

const ridge = (base, a1, f1, p1, a2, f2, p2) => (x) => base + a1 * Math.sin(x * f1 + p1) + a2 * Math.sin(x * f2 + p2);
const ridgeFill = (fn) => { let d = `M0,${H} L0,${fn(0).toFixed(1)}`; for (let x = 20; x <= W; x += 20) d += ` L${x},${fn(x).toFixed(1)}`; return d + ` L${W},${H} Z`; };
const ridgeLine = (fn) => { let d = `M0,${fn(0).toFixed(1)}`; for (let x = 20; x <= W; x += 20) d += ` L${x},${fn(x).toFixed(1)}`; return d; };
const FAR = ridge(560, 38, 0.004, 0.5, 18, 0.011, 2), MID = ridge(680, 30, 0.0055, 2.2, 14, 0.013, 0.3);
const flame = (x, y, h, col, fr = 0) => { const k = 1 + 0.08 * Math.sin(fr * 1.3 + x); return `<path d="M${x},${y} Q${x - h * 0.28},${y - h * 0.45} ${x},${y - h * k} Q${x + h * 0.32},${y - h * 0.5} ${x},${y} Z" fill="${col}"/>`; };
const chariot = (x, y, s, flip, fr) => `
<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">
  <ellipse cx="10" cy="-50" rx="95" ry="55" fill="${C.gold}" opacity="0.7" filter="url(#glow)"/>
  ${flame(-40, -46, 70, C.terracotta, fr)}${flame(-24, -48, 92, C.ochre, fr + 1)}${flame(-56, -40, 58, C.ochre, fr + 2)}${flame(66, -60, 50, C.terracotta, fr + 3)}${flame(-70, -30, 40, C.terracotta, fr)}${flame(-24, -48, 52, C.cream, fr + 2)}
  <g filter="url(#ink)">
    <ellipse cx="40" cy="-45" rx="34" ry="15" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M64,-52 Q74,-66 82,-82" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
    <path d="M64,-52 Q74,-66 82,-82" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="90" cy="-84" rx="14" ry="8" transform="rotate(20 90 -84)" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M18,-34 L12,0 M30,-32 L34,0 M52,-32 L48,0 M62,-34 L70,-2 M6,-48 L-6,-40" stroke="${C.ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M-52,-58 L-8,-58 L-4,-34 L-54,-34 Z" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="-30" cy="-22" r="22" fill="none" stroke="${C.ink}" stroke-width="4"/>
    <path d="M-30,-44 L-30,0 M-52,-22 L-8,-22 M-45,-37 L-15,-7 M-15,-37 L-45,-7" stroke="${C.ink}" stroke-width="2.5"/>
  </g>
</g>`;
const CHARIOTS = [];
for (let x = 180; x < 1880; x += 165) CHARIOTS.push({ x, y: FAR(x) + 6, s: 0.62, flip: x % 2 === 0, layer: 0 });
for (let x = 820; x < 1900; x += 210) CHARIOTS.push({ x, y: MID(x) + 6, s: 0.95, flip: x % 3 === 0, layer: 1 });

// gold: 0..1 strength of the "eyes opened" wash; chariotO(c): opacity per chariot
const dothan = (ctx, { gold = 0, chariotO = () => 0, servant = 'head', faint = 0 } = {}) => {
  const spears = [];
  for (let x = 40; x < 760; x += 26) spears.push(`<path d="M${x},${MID(x) - 4} L${x},${MID(x) - 46}"/><path d="M${x - 5},${MID(x) - 44} L${x},${MID(x) - 58} L${x + 5},${MID(x) - 44}" fill="${C.inkSoft}"/>`);
  const ch = (layer) => CHARIOTS.filter((c) => c.layer === layer).map((c) => {
    const o = Math.max(chariotO(c), faint);
    if (o <= 0) return '';
    const g = chariot(c.x, c.y, c.s, c.flip, ctx.frame * 0.3 + c.x);
    return faint > 0 && chariotO(c) <= faint
      ? `<g opacity="${faint}" style="filter:grayscale(1)">${g}</g>` : `<g opacity="${o.toFixed(3)}">${g}</g>`;
  }).join('');
  return `
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cream}"/><stop offset="1" stop-color="#E9D6AE"/></linearGradient>
<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cream}"/><stop offset="0.55" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.ochre}"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<rect width="${W}" height="${H}" fill="url(#dawn)" opacity="${gold.toFixed(3)}"/>
<circle cx="1460" cy="400" r="210" fill="${C.cream}" opacity="${(0.4 + 0.4 * gold).toFixed(3)}" filter="url(#glow)"/>
<circle cx="1460" cy="400" r="92" fill="${C.cream}"/>
${off(`<path d="${ridgeFill(FAR)}" fill="${gold > 0.5 ? '#C79A5A' : '#B9A27A'}"/>`, 0, 6)}
${inked(`<path d="${ridgeLine(FAR)}"/>`, 4)}
${ch(0)}
${off(`<path d="${ridgeFill(MID)}" fill="${C.leaf}"/>`, 0, 6)}
${inked(`<path d="${ridgeLine(MID)}"/>`, 5)}
<g filter="url(#ink)" stroke="${C.inkSoft}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85">${spears.join('')}</g>
${ch(1)}
${off(`<path d="M0,870 L780,870 L780,1080 L0,1080 Z" fill="${C.terracotta}"/>`)}
${inked(`<path d="M0,870 L780,870 L780,1080"/>${[0, 1, 2, 3].map((r) => `<path d="M0,${910 + r * 45} L780,${910 + r * 45}"/>` + Array.from({ length: 8 }, (_, c) => `<path d="M${c * 100 + (r % 2) * 50 + 40},${874 + r * 45} L${c * 100 + (r % 2) * 50 + 40},${906 + r * 45}"/>`).join('')).join('')}`, 3.5)}
${figure(300, 680, 1, { robe: C.cream, skin: C.skinB, arms: 'point', beard: true })}
${figure(470, 680, 1, { robe: C.indigoLight, skin: C.skinA, arms: servant, wrap: C.ochre, mood: servant === 'head' ? 'sad' : 'happy' })}`;
};

const seal = (x, y, r = 46, o = 1) => o <= 0 ? '' : `<g opacity="${o.toFixed(3)}">
<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="url(#sealGlow)"/>
<g filter="url(#ink)" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round">
  ${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${x + Math.cos(a) * r * 0.8},${y + Math.sin(a) * r * 0.8} L${x + Math.cos(a) * r * 1.15},${y + Math.sin(a) * r * 1.15}"/>`; }).join('')}
</g></g>`;

const crossPath = (x, y, s) => `M${x},${y + 260 * s} L${x},${y} M${x - 110 * s},${y + 80 * s} L${x + 110 * s},${y + 80 * s}`;
const heartD = (x, y, s) => `M${x},${y + 60 * s} C${x - 160 * s},${y - 60 * s} ${x - 80 * s},${y - 170 * s} ${x},${y - 90 * s} C${x + 80 * s},${y - 170 * s} ${x + 160 * s},${y - 60 * s} ${x},${y + 60 * s} Z`;
const stamp = (x, y, text, p) => {
  if (p <= 0) return '';
  const s = lerp(1.8, 1, ease(clamp(p * 1.5))), o = clamp(p * 3);
  return `<g transform="translate(${x},${y}) rotate(-8) scale(${s.toFixed(3)})" opacity="${o.toFixed(3)}" filter="url(#ink)">
  <rect x="-170" y="-50" width="340" height="100" rx="10" fill="none" stroke="${C.terracotta}" stroke-width="8"/>
  <text x="0" y="16" text-anchor="middle" class="serif" font-weight="800" font-size="46" fill="${C.terracotta}">${text}</text></g>`;
};
const boxChain = (ctx, a, { y = 470, drop = -1, scale = 1, cx = 960 } = {}) => {
  const items = ['Dream / Prophet', 'Revealed', 'Safe'];
  return `<g transform="translate(${cx},${y}) scale(${scale}) translate(-960,-470)">${items.map((t, i) => {
    const x = 330 + i * 560, p = dp(ctx, a + i * 0.9, 0.9);
    const fall = drop >= 0 && i < 2 ? seg(ctx.t, drop + i * 0.25, drop + i * 0.25 + 0.9) : 0;
    const tr = fall > 0 ? `translate(0,${(fall * 500).toFixed(1)}) rotate(${(fall * (i ? 25 : -25)).toFixed(1)} ${x + 140} 470)` : '';
    return `<g transform="${tr}" opacity="${(1 - fall).toFixed(3)}">
      ${off(`<rect x="${x}" y="400" width="280" height="140" rx="18" fill="${i === 2 ? C.gold : C.cream}"/>`, 6, 5, washO(p))}
      ${inked(`<rect x="${x}" y="400" width="280" height="140" rx="18"/>`, 5, lineP(p))}
      ${label(x + 140, 484, t, { size: 40, o: washO(p) })}
      ${i < 2 ? inked(`<path d="M${x + 300},470 L${x + 530},470 M${x + 505},450 L${x + 530},470 L${x + 505},490"/>`, 5, dp(ctx, a + i * 0.9 + 0.5, 0.6)) : ''}</g>`;
  }).join('')}</g>`;
};
const hand = (x, y, s, p) => `
<g transform="translate(${x},${y}) scale(${s})">
  ${glow(0, 40, 160, C.gold, 0.45 * washO(p))}
  ${off(`<ellipse cx="0" cy="40" rx="130" ry="70" fill="${C.skinB}"/>${[-105, -45, 15, 75].map((fx, i) => `<rect x="${fx}" y="${70 - (i === 1 || i === 2 ? 10 : 0)}" width="46" height="${150 - Math.abs(i - 1.5) * 25}" rx="23" fill="${C.skinB}"/>`).join('')}<rect x="110" y="-10" width="44" height="120" rx="22" transform="rotate(-50 132 50)" fill="${C.skinB}"/>`, 6, 5, washO(p))}
  ${inked(`<ellipse cx="0" cy="40" rx="130" ry="70"/>${[-105, -45, 15, 75].map((fx, i) => `<rect x="${fx}" y="${70 - (i === 1 || i === 2 ? 10 : 0)}" width="46" height="${150 - Math.abs(i - 1.5) * 25}" rx="23"/>`).join('')}<rect x="110" y="-10" width="44" height="120" rx="22" transform="rotate(-50 132 50)"/>`, 5, lineP(p))}
</g>`;

// ---------- shots ----------
export const shots = [
  // 1. Ruth's stall, then three hardships
  { from: 1, render: (ctx) => {
    const p = dp(ctx, 0, 2);
    const t1 = ctx.word(1, 'stolen') - 0.6, t2 = ctx.word(1, 'sick') - 0.6, t3 = ctx.word(1, 'job') - 0.9;
    const dim = clamp((ctx.t - t1) / 0.4) * 0.55;
    const drop = (a) => { const q = seg(ctx.t, a, a + 0.5); return [lerp(-260, 0, q), q]; };
    const [d1, o1] = drop(t1), [d2, o2] = drop(t2), [d3, o3] = drop(t3);
    return frame(ctx, cam(ctx, `${ground(860)}${stall(p)}${ruthS(1420, 430, 2.2, { arms: 'down', mood: 'happy', p: dp(ctx, 0.6, 1.8) })}`, 1, 1.05) +
      `<rect width="${W}" height="${H}" fill="${C.paper}" opacity="${dim.toFixed(3)}"/>` +
      snapshot(400, 420 + d1, -4, panelShelf(), o1) + snapshot(960, 450 + d2, 2, panelBoy(), o2) + snapshot(1520, 420 + d3, -2, panelMan(), o3));
  } },
  // 2. Crusade, the prophet's word, the swallow appears
  { from: 2, render: (ctx) => {
    const tw = ctx.word(2, 'cursed');
    const crowd = Array.from({ length: 22 }, (_, i) => { const x = 60 + i * 88 + (i % 2) * 20, y = 820 + (i % 3) * 30; return `<circle cx="${x}" cy="${y}" r="34"/><path d="M${x - 60},${y + 160} Q${x - 55},${y + 40} ${x},${y + 40} Q${x + 55},${y + 40} ${x + 60},${y + 160} Z"/>`; }).join('');
    const sp = dp(ctx, 1.2, 1.2);
    const rx = 1180, ry = 700;
    return frame(ctx, cam(ctx, `
      <rect width="${W}" height="${H}" fill="${C.indigo}" opacity="0.85"/>
      ${off(`<rect x="560" y="330" width="800" height="70" fill="${C.clay}"/>`, 6, 5)}
      ${inked(`<rect x="560" y="330" width="800" height="70"/><path d="M600,120 L640,330 M1320,120 L1280,330"/>`, 5)}
      ${glow(960, 180, 160, C.gold, 0.6)}
      ${figure(910, 140, 1, { robe: C.cream, skin: C.skinC, arms: 'point', p: dp(ctx, 0, 1) })}
      <path d="M1000,200 L${rx - 110},${ry + 120} L${rx + 110},${ry + 120} Z" fill="${C.gold}" opacity="${(0.28 * sp).toFixed(3)}"/>
      <g fill="#141A2C" filter="url(#ink)">${crowd}</g>
      <g opacity="${sp.toFixed(3)}"><circle cx="${rx}" cy="${ry + 46}" r="34" fill="${C.skinA}"/><path d="M${rx - 34},${ry + 38} Q${rx},${ry - 10} ${rx + 34},${ry + 38} Z" fill="${C.ochre}"/>
      <path d="M${rx - 60},${ry + 200} Q${rx - 55},${ry + 86} ${rx},${ry + 86} Q${rx + 55},${ry + 86} ${rx + 60},${ry + 200} Z" fill="${C.terracotta}"/>
      ${inked(`<circle cx="${rx}" cy="${ry + 46}" r="34"/><circle cx="${rx - 11}" cy="${ry + 44}" r="2" fill="${C.ink}"/><circle cx="${rx + 11}" cy="${ry + 44}" r="2" fill="${C.ink}"/>`, 3)}</g>
      ${ctx.t > tw ? (ctx.t < tw + 1.2 ? flyTo(ctx, rx - 200, 1000, rx + 120, ry - 40, tw, tw + 1.2, 1.1) : circling(ctx, rx, ry + 10, 150, 70, 2.2, 1.1)) : ''}
      ${topCard(ctx, ['“Someone in your family has cursed you.”'], 'a word at a crusade', ctx.word(2, 'someone') - 0.3, { y: 520, x: 120, w: 760, size: 38 })}`, 1, 1.08, 1180, 700));
  } },
  // 3. Ruth at home at night
  { from: 3, render: (ctx) => frame(ctx, cam(ctx, `${room(ctx)}${circling(ctx, 1450, 360, 150, 95, 1.5, 1.25)}${ruth(560, 302, 1, 'worried')}`, 1, 1.12, 720, 470), C.paperShade) },
  // 4. Title
  { from: 4, render: (ctx) => {
    const w1 = dp(ctx, 0, 0.6), w2 = dp(ctx, 0.5, 0.6), w3 = dp(ctx, 1.0, 0.8);
    const ul = dp(ctx, 1.8, 0.8);
    const land = ctx.word(4, 'believer') + 0.2, leave = ctx.word(4, 'scripture') + 0.3;
    let bird = '';
    if (ctx.t < land) bird = flyTo(ctx, 2000, 200, 1560, 560, land - 1.4, land, 1.3);
    else if (ctx.t < leave) bird = swallowPerched(1555, 572, 1.35, true);
    else bird = flyTo(ctx, 1560, 560, 2100, 100, leave, leave + 1.2, 1.3);
    return frame(ctx, `
      ${label(960, 330, 'Video 01', { size: 46, fill: C.inkSoft, weight: 400, o: w1 })}
      <g filter="url(#ink)">
        <text x="960" y="520" text-anchor="middle" class="serif" font-size="164" font-weight="800" fill="${C.ink}"><tspan opacity="${w1}">Can a </tspan><tspan fill="${C.terracotta}" opacity="${w2}">curse</tspan></text>
        <text x="960" y="700" text-anchor="middle" class="serif" font-size="164" font-weight="800" fill="${C.ink}" opacity="${w3}">touch a believer?</text>
      </g>
      ${inked(`<path d="M905,731 Q1212,717 1525,729 M945,747 Q1212,737 1495,745" stroke="${C.ochre}"/>`, 12, ul)}
      ${label(960, 860, 'What Scripture says, and why you don’t have to live afraid', { size: 40, fill: C.inkSoft, weight: 400, o: dp(ctx, 2.2, 0.8) })}
      ${bird}`);
  } },
  // 5. Pharaoh's court
  { from: 5, render: (ctx) => {
    const sn = dp(ctx, 3, 1.6), sn2 = dp(ctx, 4.2, 1.6);
    return frame(ctx, cam(ctx, `
      <rect width="${W}" height="${H}" fill="${C.ochre}" opacity="0.18"/>
      ${inked(`<path d="M0,90 L1920,90 M0,110 L1920,110 M0,950 L1920,950 M0,970 L1920,970"/>`, 3)}
      ${[220, 1700].map((x) => `${off(`<rect x="${x - 40}" y="120" width="80" height="700" fill="${C.cream}"/>`, 5, 4)}${inked(`<rect x="${x - 40}" y="120" width="80" height="700"/><path d="M${x - 60},120 L${x + 60},120 M${x - 60},820 L${x + 60},820"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${x - 40},${200 + i * 100} L${x + 40},${200 + i * 100}" stroke-width="2"/>`).join('')}`, 4)}`).join('')}
      ${ground(830, C.ochre, 0.25)}
      ${off(`<rect x="880" y="470" width="160" height="200" fill="${C.gold}"/>`)}${inked(`<rect x="880" y="470" width="160" height="200"/><path d="M860,470 L1060,470"/>`)}
      ${figure(910, 420, 1.1, { robe: C.cream, skin: C.skinB, wrap: C.gold })}
      ${off(`<path d="M927,435 L993,435 L1010,500 L910,500 Z" fill="${C.gold}"/>`, 3, 3)}${inked(`<path d="M927,435 L993,435 L1010,500 M910,500 L927,435"/><path d="M935,450 L985,450 M930,470 L990,470" stroke-width="2"/>`, 3)}
      ${figure(420, 630, 1.05, { robe: C.cream, skin: C.skinC, beard: true, arms: 'point' })}${figure(560, 630, 1.05, { robe: C.leafLight, skin: C.skinB, arms: 'down' })}
      ${figure(1280, 630, 1.05, { robe: C.indigoLight, skin: C.skinA, arms: 'point', wrap: C.indigo })}${figure(1420, 630, 1.05, { robe: C.indigoLight, skin: C.skinC, arms: 'down', wrap: C.indigo })}
      ${inked(`<path d="M520,830 C560,800 600,860 640,820 S720,800 740,830"/>`, 7, sn)}
      ${inked(`<path d="M1200,830 C1160,800 1120,860 1080,820 S1000,800 980,830"/>`, 7, sn2)}
      ${label(960, 900, 'Exodus 7:11, 22', { size: 34, fill: C.terracotta, o: dp(ctx, 4, 0.6) })}`, 1, 1.05));
  } },
  // 6. Gnats: the finger of God
  { from: 6, render: (ctx) => {
    const g = dp(ctx, 0, 2.5);
    const gn = Array.from({ length: 160 }, (_, i) => {
      const bx = (i * 137) % 1920, by = 820 - ((i * 53) % 520) * g;
      const x = bx + 18 * Math.sin(ctx.t * 3 + i), y = by + 12 * Math.cos(ctx.t * 4 + i * 1.7);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 4 ? 2.6 : 3.6}"/>`;
    }).join('');
    const fw = ctx.word(6, 'finger') - 0.8;
    return frame(ctx, `
      <rect width="${W}" height="${H}" fill="${C.ochre}" opacity="0.18"/>
      ${ground(830, C.ochre, 0.25)}
      ${figure(1180, 630, 1.05, { robe: C.indigoLight, skin: C.skinA, arms: 'head', wrap: C.indigo })}${figure(1340, 630, 1.05, { robe: C.indigoLight, skin: C.skinC, arms: 'point', wrap: C.indigo, mood: 'sad' })}
      <g fill="${C.ink}" opacity="0.85">${gn}</g>
      <g opacity="${fadeIn(ctx, fw, 0.8).toFixed(3)}" filter="url(#ink)">
        <text x="960" y="330" text-anchor="middle" class="serif" font-size="110" font-weight="800" fill="${C.ink}">“This is the</text>
        <text x="960" y="460" text-anchor="middle" class="serif" font-size="110" font-weight="800" fill="${C.terracotta}">finger of God”</text>
      </g>
      ${label(960, 540, 'Exodus 8:18–19', { size: 40, fill: C.inkSoft, o: fadeIn(ctx, fw + 0.8) })}`);
  } },
  // 7. Job: the line God draws
  { from: 7, render: (ctx) => {
    const line = dp(ctx, 0.5, 1.4);
    const push = seg(ctx.t, 1.5, 4.5);
    const sx = lerp(1900, 1130, push) + (push >= 1 ? 8 * Math.sin(ctx.t * 6) : 0);
    const blob = `M${sx},700 C${sx + 40},560 ${sx + 260},520 ${sx + 320},640 C${sx + 400},600 ${sx + 460},720 ${sx + 400},820 L${sx - 10},820 C${sx - 40},780 ${sx - 30},740 ${sx},700 Z`;
    return frame(ctx, `
      ${ground(820)}
      ${figure(560, 630, 1.05, { robe: C.leafLight, skin: C.skinB, beard: true, arms: 'down' })}
      ${off(`<path d="${blob}" fill="#1B1411" opacity="0.85"/>`, 0, 0)}
      <path d="M1100,${830} L1100,${830 - 380 * line}" stroke="${C.ink}" stroke-width="16" stroke-linecap="round" filter="url(#ink)"/><path d="M1100,${830} L1100,${830 - 380 * line}" stroke="${C.gold}" stroke-width="9" stroke-linecap="round" filter="url(#ink)"/>
      ${glow(1100, 640, 120, C.gold, 0.35 * line)}
      ${topCard(ctx, ['“…but you must not lay a hand on the man himself.”'], 'Job 1:12 · 2:6', ctx.word(7, 'permission') - 0.2)}`);
  } },
  // 8. Philippi
  { from: 8, render: (ctx) => {
    const coins = ctx.word(8, 'earned'), cmd = ctx.word(8, 'command') - 0.3, left = ctx.word(8, 'left');
    const free = clamp((ctx.t - left) / 1.2);
    const cs = Array.from({ length: 8 }, (_, i) => { const a = coins + i * 0.25, q = clamp((ctx.t - a) / 0.6); return q > 0 && q < 1 ? `<circle cx="${1530 + (i % 3) * 14}" cy="${lerp(560, 720, q)}" r="11" fill="${C.gold}" stroke="${C.ink}" stroke-width="2"/>` : ''; }).join('');
    const turn = clamp((ctx.t - cmd + 1) / 0.6);
    return frame(ctx, `
      ${[[100, 260], [460, 300], [1240, 240], [1600, 290]].map(([x, h]) => `${off(`<rect x="${x}" y="${820 - h}" width="300" height="${h}" fill="${C.cream}"/>`, 6, 5)}${inked(`<rect x="${x}" y="${820 - h}" width="300" height="${h}"/><path d="M${x + 110},820 L${x + 110},${760 - h / 4} Q${x + 150},${700 - h / 4} ${x + 190},${760 - h / 4} L${x + 190},820"/>`, 4)}`).join('')}
      ${ground(820)}
      ${figure(1520, 630, 1.05, { robe: C.clay, skin: C.skinC })}${figure(1640, 630, 1.05, { robe: C.clay, skin: C.skinB })}
      ${off(`<path d="M1500,700 Q1530,660 1570,700 L1580,760 L1490,760 Z" fill="${C.ochre}"/>`, 3, 3)}${inked(`<path d="M1500,700 Q1530,660 1570,700 L1580,760 L1490,760 Z"/>`, 4)}${cs}
      <g transform="translate(${lerp(0, -10, free)},${lerp(0, -260, free)})" opacity="${(1 - free).toFixed(3)}">${off(`<ellipse cx="1050" cy="700" rx="${110 + 6 * Math.sin(ctx.t * 3)}" ry="150" fill="#1B1411" opacity="0.55"/>`, 0, 0)}</g>
      ${figure(1000, 630, 1.05, { robe: C.leafLight, skin: C.skinA, wrap: C.terracotta, mood: free > 0.5 ? 'happy' : 'sad', arms: free > 0.5 ? 'open' : 'down' })}
      ${figure(560, 630, 1.05, { robe: C.cream, skin: C.skinB, beard: true, arms: turn > 0.5 ? 'point' : 'down' })}
      ${topCard(ctx, ['“In the name of Jesus Christ', 'I command you to come out of her!”'], 'Acts 16:16–18', cmd, { y: 60, w: 1100, x: 410 })}`);
  } },
  // 9. Creator and creature
  { from: 9, render: (ctx) => {
    const p = dp(ctx, 0, 1.5);
    const tilt = 14;
    const sun = (x, y) => `${glow(x, y, 140, C.gold, 0.7)}<circle cx="${x}" cy="${y}" r="90" fill="${C.gold}" filter="url(#wash)"/>${inked(`<circle cx="${x}" cy="${y}" r="90"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${x + Math.cos(a) * 110},${y + Math.sin(a) * 110} L${x + Math.cos(a) * 150},${y + Math.sin(a) * 150}"/>`; }).join('')}`, 5, lineP(p))}`;
    const candle = (x, y) => `${off(`<rect x="${x - 10}" y="${y - 40}" width="20" height="40" fill="${C.cream}"/>`, 2, 2)}${inked(`<rect x="${x - 10}" y="${y - 40}" width="20" height="40"/>`, 3)}<path d="M${x},${y - 44} q-6,-10 0,-20 q6,10 0,20 Z" fill="${C.ochre}"/>`;
    const lx = 960 - 420 * Math.cos(tilt * Math.PI / 180), ly = 380 + 420 * Math.sin(tilt * Math.PI / 180);
    const rx = 960 + 420 * Math.cos(tilt * Math.PI / 180), ry = 380 - 420 * Math.sin(tilt * Math.PI / 180);
    return frame(ctx, `
      ${inked(`<path d="M960,380 L960,820 M860,820 L1060,820"/><path d="M${lx},${ly} L${rx},${ry}"/><path d="M${lx},${ly} L${lx - 80},${ly + 160} M${lx},${ly} L${lx + 80},${ly + 160} M${lx - 110},${ly + 160} Q${lx},${ly + 200} ${lx + 110},${ly + 160}"/><path d="M${rx},${ry} L${rx - 80},${ry + 160} M${rx},${ry} L${rx + 80},${ry + 160} M${rx - 110},${ry + 160} Q${rx},${ry + 200} ${rx + 110},${ry + 160}"/>`, 5, lineP(p))}
      <g opacity="${washO(p)}">${sun(lx, ly + 40)}${candle(rx, ry + 168)}</g>
      ${label(lx, ly + 300, 'Creator', { size: 52, o: dp(ctx, 1.2, 0.6) })}${label(rx, ry + 240, 'creature', { size: 40, fill: C.inkSoft, o: dp(ctx, 1.6, 0.6) })}
      ${topCard(ctx, ['“…thrones or dominions or rulers or authorities.', 'All things were created through Him and for Him.”'], 'Colossians 1:16', ctx.word(9, 'created') - 0.4, { y: 40, size: 36 })}`);
  } },
  // 10. Two views (rows 10–11)
  { from: 10, render: (ctx) => {
    const land = ctx.word(11, 'land') - 0.2;
    const arrows = Array.from({ length: 4 }, (_, i) => {
      const a = ctx.row(11) + i * 1.3, q = clamp((ctx.t - a) / 1.3);
      if (q <= 0 || q >= 1) return '';
      const x = q < 0.5 ? lerp(1900, 1560, q * 2) : lerp(1560, 1820, (q - 0.5) * 2), y = 380 + i * 90 + (q < 0.5 ? 0 : -(q - 0.5) * 200);
      return inked(`<path d="M${x},${y} l60,0 M${x},${y} l18,-12 M${x},${y} l18,12"/>`, 4);
    }).join('');
    const lp = dp(ctx, ctx.row(11) - 0.2, 1);
    return frame(ctx, `
      ${inked(`<path d="M960,60 L960,900"/>`, 4, dp(ctx, 0, 1))}
      ${label(480, 140, 'Some say: a believer can carry', { size: 40, o: dp(ctx, 0.5) })}${label(480, 190, 'a curse that must be broken', { size: 40, o: dp(ctx, 0.5) })}
      ${figure(430, 430, 1.6, { robe: C.indigoLight, skin: C.skinB, mood: 'sad' })}
      <g filter="url(#ink)"><path d="M${465 + 6 * Math.sin(ctx.t * 2)},490 m-30,0 a30,26 0 1,0 60,0 a30,26 0 1,0 -60,0 M450,480 l30,20 M450,500 l30,-20" fill="#1B1411" stroke="#1B1411" stroke-width="5"/></g>
      ${figure(230, 520, 1.2, { robe: C.cream, skin: C.skinC, arms: 'point' })}${figure(640, 520, 1.2, { robe: C.cream, skin: C.skinA, arms: 'down' })}
      ${label(1440, 140, 'Others say: attacked from outside,', { size: 40, o: lp })}${label(1440, 190, 'but not owned', { size: 40, o: lp })}
      <g opacity="${lp}">${glow(1440, 580, 260, C.gold, 0.4)}<circle cx="1440" cy="580" r="230" fill="none" stroke="${C.ochre}" stroke-width="6" filter="url(#ink)"/>
      ${figure(1390, 430, 1.6, { robe: C.indigoLight, skin: C.skinB, mood: 'happy' })}${arrows}</g>
      <g opacity="${fadeIn(ctx, land, 0.6)}">${inked(`<path d="M1300,300 l30,30 l60,-70" stroke="${C.leaf}"/>`, 10, dp(ctx, land, 0.6))}${label(1500, 310, 'where we land', { size: 46, fill: C.leaf })}</g>`);
  } },
  // 11. Bought at a price
  { from: 12, render: (ctx) => {
    const p = dp(ctx, 0, 1.6), fill = seg(ctx.t, 1.2, 3.5), price = ctx.word(12, 'price') - 0.2;
    const morph = clamp((ctx.t - price) / 0.8);
    return frame(ctx, `
      ${ground(860)}
      <clipPath id="hc"><path d="M560,860 L560,480 L960,250 L1360,480 L1360,860 Z"/></clipPath>
      <rect x="0" y="${lerp(860, 240, fill)}" width="${W}" height="700" fill="${C.gold}" opacity="0.55" clip-path="url(#hc)" filter="url(#wash)"/>
      ${inked(`<path d="M560,860 L560,480 L960,250 L1360,480 L1360,860 M880,860 L880,700 L1040,700 L1040,860"/>`, 6, lineP(p))}
      <g transform="translate(1440,560) rotate(${(6 * Math.sin(ctx.t)).toFixed(2)})">
        ${inked(`<path d="M0,-140 L0,-60"/>`, 3)}
        <g opacity="${(1 - morph).toFixed(3)}">${off(`<path d="M-60,-60 L60,-60 L60,40 L0,80 L-60,40 Z" fill="${C.cream}"/>`, 4, 3)}${inked(`<path d="M-60,-60 L60,-60 L60,40 L0,80 L-60,40 Z"/>`, 4)}${label(0, 10, 'PAID', { size: 40, fill: C.terracotta, cls: 'serif', weight: 800 })}</g>
        <g opacity="${morph.toFixed(3)}">${inked(`<path d="M0,-60 L0,120 M-55,-10 L55,-10" stroke="${C.ochre}"/>`, 16)}</g>
      </g>
      ${topCard(ctx, ['“You are not your own; you were bought at a price.”'], 'Romans 8:9 · 1 Corinthians 6:19–20', ctx.word(12, 'temple') - 0.4, { y: 40 })}`);
  } },
  // 12. The evil one cannot touch him
  { from: 13, render: (ctx) => {
    const hit = ctx.row(13) + 3.2;
    let bird;
    if (ctx.t < hit) bird = flyTo(ctx, 1900, 250, 1060, 520, hit - 2.2, hit, 1.3);
    else bird = flyTo(ctx, 1060, 520, 1950, 120, hit, hit + 1.4, 1.3);
    const flash = clamp(1 - Math.abs(ctx.t - hit) / 0.5);
    return frame(ctx, `
      ${ground(860)}
      ${glow(960, 640, 300, C.gold, 0.25 + 0.5 * flash)}
      <path d="M700,860 A260,330 0 0,1 1220,860" fill="none" stroke="${C.gold}" stroke-width="${3 + 10 * flash}" opacity="${(0.25 + 0.75 * flash).toFixed(3)}" filter="url(#ink)"/>
      ${ruthS(855, 470, 2.05, { mood: ctx.t > hit ? 'happy' : 'neutral' })}
      ${bird}
      ${topCard(ctx, ['“…the One who was born of God protects him,', 'and the evil one cannot touch him.”'], '1 John 5:18', 0.3, { y: 40, w: 1100, x: 410 })}`);
  } },
  // 13. Believers still suffer; resist
  { from: 14, render: (ctx) => {
    const pe = ctx.word(14, 'peter') - 0.3, sw = clamp((ctx.t - pe) / 0.8);
    const lion = Array.from({ length: 3 }, (_, k) => { const a = ctx.t * 1.4 + k * 0.4; return `<path d="M${1440 + 260 * Math.cos(a)},${640 + 90 * Math.sin(a)} m-60,0 a60,50 0 1,0 120,0 a60,50 0 1,0 -120,0" stroke-dasharray="6 10"/>`; }).join('');
    return frame(ctx, `
      <g opacity="${(1 - 0.6 * sw).toFixed(3)}">
        ${glow(330, 520, 130, C.gold, 0.5)}
        ${off(`<rect x="160" y="620" width="520" height="24" fill="${C.clay}"/>`)}${inked(`<rect x="160" y="620" width="520" height="24"/><path d="M190,644 L190,860 M650,644 L650,860"/>`)}
        ${figure(420, 440, 1.15, { robe: C.cream, skin: C.skinB, beard: true, arms: 'down', mood: 'sad' })}
        ${off(`<rect x="440" y="596" width="120" height="24" fill="${C.cream}"/>`, 3, 2)}${inked(`<rect x="440" y="596" width="120" height="24"/>`, 3)}
        ${label(420, 920, '2 Corinthians 12:7', { size: 34, fill: C.terracotta })}
      </g>
      <g opacity="${sw.toFixed(3)}">
        ${figure(1390, 500, 1.4, { robe: C.leafLight, skin: C.skinA, arms: 'down', mood: 'neutral' })}
        <g filter="url(#ink)" fill="none" stroke="${C.ink}" stroke-width="4" opacity="${(1 - seg(ctx.t, ctx.d - 2, ctx.d - 0.3)).toFixed(3)}">${lion}</g>
        ${label(1440, 920, '1 Peter 5:8–9', { size: 34, fill: C.terracotta })}
      </g>
      ${ground(860, C.clay, 0.2)}`);
  } },
  // 14. Not every hardship is a curse; three stamps (rows 15–16)
  { from: 15, render: (ctx) => {
    const lab = (i) => fadeIn(ctx, ctx.row(16) + i * 0.5, 0.4);
    return frame(ctx, `
      ${snapshot(400, 380, -4, panelShelf())}${snapshot(960, 400, 2, panelBoy())}${snapshot(1520, 380, -2, panelMan())}
      ${label(400, 600, 'a thief', { size: 46, o: lab(0) })}${label(960, 620, 'an illness', { size: 46, o: lab(1) })}${label(1520, 600, 'lay-offs', { size: 46, o: lab(2) })}
      ${stamp(400, 740, 'CAN’T OWN', seg(ctx.t, ctx.word(16, 'own') - 0.1, ctx.word(16, 'own') + 0.3))}
      ${stamp(960, 760, 'CAN’T CONDEMN', seg(ctx.t, ctx.word(16, 'condemn') - 0.1, ctx.word(16, 'condemn') + 0.3))}
      ${stamp(1520, 740, 'CAN’T CANCEL', seg(ctx.t, ctx.word(16, 'cancel') - 0.1, ctx.word(16, 'cancel') + 0.3))}
      ${topCard(ctx, ['“Neither this man nor his parents sinned…”'], 'John 9:2–3', 0.6, { y: 40, w: 1000, x: 460, size: 36 })}
      ${ctx.t > ctx.row(16) + 3 ? `<rect x="0" y="0" width="${W}" height="200" fill="${C.paper}"/>` + topCard(ctx, ['“There is now no condemnation for those who are in Christ Jesus.”'], 'Romans 8:1', ctx.row(16) + 3, { y: 40, w: 1300, x: 310, size: 36 }) : ''}`);
  } },
  // 15. The box chain we were taught
  { from: 17, render: (ctx) => frame(ctx, `${label(960, 260, 'What many of us were taught', { size: 50, fill: C.inkSoft, o: dp(ctx, 0, 0.6) })}${boxChain(ctx, 0.4)}`) },
  // 16. Dothan: surrounded
  { from: 18, render: (ctx) => frame(ctx, cam(ctx, dothan(ctx, { servant: 'head' }), 1, 1.06, 400, 700) +
      topCard(ctx, ['“Oh, my master, what are we to do?”'], '2 Kings 6:15', ctx.word(18, 'master') - 0.6, { y: 40, w: 900, x: 960, size: 40 })) },
  // 17. Eyes opened: chariots of fire
  { from: 19, render: (ctx) => {
    const a = ctx.word(19, 'opened') - 0.2, front = lerp(-200, 2200, seg(ctx.t, a, a + 3.5));
    const gold = seg(ctx.t, a, a + 3.5);
    return frame(ctx, cam(ctx, dothan(ctx, { gold, servant: gold > 0.5 ? 'down' : 'head', chariotO: (c) => clamp((front - c.x) / 300) }), 1.04, 1, 960, 600) +
      topCard(ctx, ['“Do not be afraid, for those who are with us', 'are more than those who are with them.”'], '2 Kings 6:16–17', 0.3, { y: 40, w: 1120, x: 760, size: 38 }));
  } },
  // 18. Already there
  { from: 20, render: (ctx) => {
    const g = 1 - seg(ctx.t, 0, 1.5);
    const chainT = ctx.word(20, 'seeing') - 0.8;
    return frame(ctx, dothan(ctx, { gold: g, servant: 'down', chariotO: () => g, faint: 0.28 }) +
      `<g opacity="${fadeIn(ctx, 0.8, 0.6)}" filter="url(#ink)"><text x="1340" y="200" text-anchor="middle" class="serif" font-size="96" font-weight="800" fill="${C.ink}">Already there.</text></g>` +
      (ctx.t > chainT ? `<rect x="0" y="260" width="${W}" height="260" fill="${C.paper}" opacity="${(0.9 * fadeIn(ctx, chainT, 0.4)).toFixed(3)}"/>${boxChain({ ...ctx, t: ctx.t - chainT + 0.01 }, -2, { y: 390, scale: 0.55, drop: ctx.word(20, 'reason') - chainT - 0.6 })}` : ''));
  } },
  // 19. Your Protector will not slumber
  { from: 21, render: (ctx) => frame(ctx, `
      <rect width="${W}" height="${H}" fill="${C.indigo}" opacity="0.5"/>
      ${Array.from({ length: 18 }, (_, i) => `<circle cx="${(i * 233) % 1900}" cy="${60 + (i * 71) % 300}" r="${i % 3 ? 2.5 : 4}" fill="${C.cream}" opacity="0.8"/>`).join('')}
      ${ground(860, C.clay, 0.5)}
      ${house(710, 470, 1, 1)}
      ${hand(960, 260, 1.15, dp(ctx, 0.3, 2))}
      ${topCard(ctx, ['“Your Protector will not slumber…', 'The LORD will guard you from all evil.”'], 'Psalm 121:3, 7', 0.2, { y: 40, w: 760, x: 1120, size: 34, align: 'middle' })}`) },
  // 20. Balaam: curses turned to blessing
  { from: 22, render: (ctx) => {
    const birds = Array.from({ length: 6 }, (_, i) => {
      const a = 2 + i * 1.6, q = clamp((ctx.t - a) / 2.2);
      if (q <= 0 || q >= 1) return '';
      const x = lerp(700, 1800, q), y = lerp(420, 160 + i * 30, q);
      return q < 0.35
        ? `<text x="${x}" y="${y}" class="hand" font-size="40" font-weight="700" fill="#1B1411" opacity="${(1 - q).toFixed(2)}">curse</text>`
        : `<g transform="translate(${x},${y}) rotate(80)">${glow(0, 0, 40, C.gold, 0.7)}<path d="M0,-18 C5,-16 6,-9 6,-5 Q22,-15 46,-12 Q25,-3 7,4 L16,27 L4,11 L0,14 L-4,11 L-16,27 L-7,4 Q-25,-3 -46,-12 Q-22,-15 -6,-5 C-6,-9 -5,-16 0,-18 Z" fill="${C.gold}" stroke="${C.ochre}" stroke-width="2"/></g>`;
    }).join('');
    const sp = ctx.word(22, 'spell') - 0.5;
    return frame(ctx, `
      ${off(`<path d="M0,1080 L0,700 Q400,520 860,640 Q1300,760 1920,700 L1920,1080 Z" fill="${C.leafLight}"/>`, 0, 6)}${inked(`<path d="M0,700 Q400,520 860,640 Q1300,760 1920,700"/>`)}
      ${figure(560, 430, 1.1, { robe: C.indigoLight, skin: C.skinB, beard: true, arms: 'open' })}
      ${figure(330, 470, 1.0, { robe: C.terracotta, skin: C.skinC, wrap: C.gold })}
      ${birds}
      ${ctx.t < sp ? topCard(ctx, ['“How can I curse those whom God has not cursed?”'], 'Numbers 23:8', ctx.word(22, 'how') - 0.4, { y: 40, w: 1100, x: 760, size: 36 })
        : topCard(ctx, ['“For there is no spell against Jacob', 'and no divination against Israel.”'], 'Numbers 23:23', sp, { y: 40, w: 1100, x: 760, size: 36 })}`);
  } },
  // 21. Proverbs 26:2
  { from: 23, render: (ctx) => {
    const lines = ['“Like a fluttering sparrow', 'or darting swallow,', 'an <tspan fill="' + C.terracotta + '">undeserved curse</tspan>', 'does not come to rest.”'];
    const pts = [[1800, 280, 0], [1400, 440, 1.3], [1276, 690, 2.6], [1402, 690, 3.9], [1960, 200, 5.4]];
    let bird = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0, t0] = pts[i], [x1, y1, t1] = pts[i + 1];
      if (ctx.t >= t0 && ctx.t < t1) bird = flyTo(ctx, x0, y0, x1, y1, t0, t1, 1.25);
    }
    return frame(ctx, `
      <g filter="url(#ink)">${lines.map((l, i) => `<text x="140" y="${330 + i * 100}" class="serif" font-size="76" font-weight="600" fill="${C.ink}" opacity="${fadeIn(ctx, ctx.word(23, ['like', 'darting', 'undeserved', 'rest'][i]) - 0.3, 0.4).toFixed(3)}">${l}</text>`).join('')}</g>
      ${inked(`<path d="M140,712 L230,712"/>`, 4, dp(ctx, ctx.word(23, 'rest'), 0.4))}${label(250, 724, 'Proverbs 26:2', { size: 46, fill: C.ochre, anchor: 'start', o: fadeIn(ctx, ctx.word(23, 'rest')) })}
      ${off(`<path d="M1060,860 Q1400,846 1840,862 L1840,900 L1060,900 Z" fill="${C.clay}" opacity="0.6"/>`)}${inked(`<path d="M1040,862 Q1400,846 1860,864"/>`, 4)}
      ${house(1150, 470, 1, 1)}
      ${seal(1400, 470, 46, fadeIn(ctx, 1.2, 0.3))}${seal(1276, 715, 40, fadeIn(ctx, 2.5, 0.3))}${seal(1402, 708, 40, fadeIn(ctx, 3.8, 0.3))}
      ${bird}`);
  } },
  // 22. The curse we did deserve
  { from: 24, render: (ctx) => {
    const cp = dp(ctx, 0.2, 1.6), drain = seg(ctx.t, ctx.word(24, 'redeemed'), ctx.word(24, 'redeemed') + 3);
    const blobs = Array.from({ length: 7 }, (_, i) => {
      const a = i / 7 * Math.PI * 2, r = lerp(620, 0, drain);
      return `<circle cx="${960 + r * Math.cos(a)}" cy="${560 + r * 0.6 * Math.sin(a)}" r="${lerp(46, 4, drain)}" fill="#1B1411" opacity="${(1 - drain * 0.9).toFixed(3)}" filter="url(#wash)"/>`;
    }).join('');
    return frame(ctx, `
      ${glow(960, 520, 220, C.gold, 0.25 + 0.4 * drain)}
      ${blobs}
      ${inked(`<path d="${crossPath(960, 330, 1.6)}"/>`, 14, cp)}
      ${topCard(ctx, ['“Christ redeemed us from the curse of the law', 'by becoming a curse for us.”'], 'Galatians 3:13', ctx.word(24, 'christ') - 0.4, { y: 40, w: 1120, x: 400, size: 38 })}`);
  } },
  // 23. Safety never depended on finding out
  { from: 25, render: (ctx) => frame(ctx, cam(ctx, `${glow(960, 560, 380, C.gold, 0.35)}${ground(860)}${ruthS(860, 400, 2.4, { arms: 'open', mood: 'happy', p: dp(ctx, 0, 1.4) })}`, 1, 1.06, 960, 560)) },
  // 24. One mediator; direct access (rows 26–27)
  { from: 26, render: (ctx) => {
    const one = ctx.word(26, 'one') - 0.2, col = seg(ctx.t, one, one + 1.2);
    const walk = seg(ctx.t, ctx.row(27), ctx.row(27) + 6);
    const rx = lerp(240, 1240, walk), ry = lerp(700, 340, walk);
    return frame(ctx, `
      ${glow(1600, 260, 240, C.gold, 0.8)}
      ${inked(`<path d="M1520,330 L1520,170 L1680,170 L1680,330 M1490,330 L1710,330 M1520,250 L1680,250" stroke="${C.ochre}"/>`, 6)}
      ${label(1600, 420, 'Christ Jesus', { size: 40, fill: C.terracotta, o: col })}
      <g opacity="${(1 - col).toFixed(3)}">
        ${inked(`<path d="M400,860 L700,640 M760,640 L1060,420"/>`, 4, dp(ctx, 0.4, 1))}
        ${figure(720, 450, 1.05, { robe: C.cream, skin: C.skinC, arms: 'point' })}${label(770, 690, 'prophet', { size: 32, fill: C.inkSoft })}
        ${figure(1050, 160, 1.45, { robe: C.gold, skin: C.skinB, arms: 'point' })}${label(1120, 470, '“bigger prophet”', { size: 32, fill: C.inkSoft })}
      </g>
      <path d="M260,880 L1500,300" stroke="${C.gold}" stroke-width="${22 * col}" stroke-linecap="round" opacity="0.8" filter="url(#wash)"/>
      ${walk > 0 ? `${ruthS(rx - 60, ry - 190, 1.1, { mood: 'happy' })}${figure(rx + 40, ry - 170, 1.1, { robe: C.indigoLight, skin: C.skinC, beard: true, mood: 'happy' })}` : ruthS(180, 690, 1.1, { mood: 'neutral' })}
      ${ctx.t < ctx.row(27) ? topCard(ctx, ['“There is one God, and there is one mediator', 'between God and men, the man Christ Jesus.”'], '1 Timothy 2:5', one + 0.4, { y: 40, w: 1100, x: 200, size: 36 })
        : topCard(ctx, ['“Let us then approach the throne of grace with confidence…”'], 'Hebrews 4:16', ctx.row(27), { y: 40, w: 1100, x: 200, size: 36 })}`);
  } },
  // 25. Giving vs paying for safety
  { from: 28, render: (ctx) => {
    const strike = ctx.word(28, 'fee') - 0.1;
    return frame(ctx, `
      ${glow(520, 430, 120, C.terracotta, 0.3)}
      <path d="${heartD(520, 430, 0.75)}" fill="${C.terracotta}" filter="url(#wash)" opacity="0.85" transform="translate(0,${(8 * Math.sin(ctx.t * 2)).toFixed(1)})"/>
      ${off(`<path d="M380,600 Q520,760 660,600 Z" fill="${C.clay}"/>`)}${inked(`<path d="M380,600 Q520,760 660,600 Z"/><path d="M360,600 L680,600"/>`)}
      ${label(520, 790, 'giving: cheerful worship', { size: 40, o: dp(ctx, 0.4, 0.6) })}${label(520, 840, '2 Corinthians 9:7', { size: 32, fill: C.terracotta, o: dp(ctx, 0.8, 0.6) })}
      ${off(`<rect x="1110" y="300" width="560" height="380" fill="${C.cream}"/>`, 6, 5)}${inked(`<rect x="1110" y="300" width="560" height="380"/><path d="M1390,300 L1390,250"/>`, 4)}
      ${label(1390, 370, 'PRICE LIST', { size: 40, cls: 'serif', weight: 800 })}
      ${label(1140, 460, 'Deliverance prayer', { size: 36, anchor: 'start', weight: 400 })}${label(1640, 460, '₦50,000', { size: 36, anchor: 'end' })}
      ${label(1140, 540, 'Breaking of curses', { size: 36, anchor: 'start', weight: 400 })}${label(1640, 540, 'KSh 20,000', { size: 36, anchor: 'end' })}
      ${label(1140, 620, 'Special anointing', { size: 36, anchor: 'start', weight: 400 })}${label(1640, 620, '$100', { size: 36, anchor: 'end' })}
      ${inked(`<path d="M1090,700 L1700,280" stroke="${C.terracotta}"/>`, 14, dp(ctx, strike, 0.5))}
      ${topCard(ctx, ['“…you thought you could buy the gift of God with money!”'], 'Acts 8:20', ctx.word(28, 'peter') - 0.3, { y: 40, w: 1200, x: 360, size: 36 })}`);
  } },
  // 26. Gifts without love
  { from: 29, render: (ctx) => {
    const nothing = ctx.word(29, 'nothing') - 0.2, sh = seg(ctx.t, nothing, nothing + 1.4);
    const s = lerp(2.4, 0.08, sh);
    return frame(ctx, `
      <g transform="translate(960,660) scale(${s.toFixed(3)}) translate(-50,-190)">
        ${glow(50, 80, 140, C.gold, 0.8)}
        ${figure(0, 0, 1, { robe: C.gold, skin: C.skinB, arms: 'open' })}
        <path d="${heartD(50, 100, 0.12)}" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="4 4"/>
      </g>
      ${label(960, 900, sh < 0.5 ? 'gifts' : '', { size: 50, fill: C.ochre, o: 1 - sh * 2 })}
      ${topCard(ctx, ['“If I have the gift of prophecy and can fathom all mysteries…', 'but have not love, I am nothing.”'], '1 Corinthians 13:2', 0.5, { y: 40, w: 1300, x: 310, size: 36 })}`);
  } },
  // 27. Test the word by its fruit
  { from: 30, render: (ctx) => {
    const red = ctx.word(30, 'terrified') - 0.2, wash = ctx.word(30, 'testing'), fr = ctx.word(30, 'fruit') - 0.5;
    const ro = clamp((ctx.t - red) / 0.5) * (1 - clamp((ctx.t - wash) / 0.8));
    const faces = [[340, C.skinA, C.ochre], [500, C.skinB, null], [660, C.skinC, C.leaf], [820, C.skinB, null]];
    return frame(ctx, `
      ${off(`<rect x="240" y="260" width="680" height="460" fill="${C.cream}"/>`, 8, 6)}${inked(`<rect x="240" y="260" width="680" height="460"/><rect x="270" y="290" width="620" height="400"/>`, 6)}
      ${faces.map(([x, s, wr]) => figure(x - 50, 380, 1.1, { robe: C.terracotta, skin: s, wrap: wr, mood: 'happy' })).join('')}
      <g opacity="${ro.toFixed(3)}" filter="url(#ink)" stroke="${C.terracotta}" stroke-width="5" stroke-dasharray="10 8">${[[340, 500], [500, 660], [660, 820], [340, 820]].map(([a, b], i) => `<path d="M${a},440 Q${(a + b) / 2},${380 - i * 20} ${b},440" fill="none"/>`).join('')}</g>
      <g opacity="${fadeIn(ctx, fr, 0.8)}">
        ${off(`<rect x="1450" y="520" width="50" height="320" fill="${C.clay}"/><circle cx="1475" cy="440" r="200" fill="${C.leaf}"/>`)}${inked(`<path d="M1450,840 L1450,560 M1500,840 L1500,560"/><circle cx="1475" cy="440" r="200"/>`)}
        ${[[1400, 380], [1540, 360], [1470, 480], [1380, 500], [1570, 470]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3"/>`).join('')}
        ${label(1475, 920, 'Matthew 7:16 · 1 John 4:1', { size: 34, fill: C.terracotta })}
      </g>
      ${topCard(ctx, ['“Love is kind… it keeps no account of wrongs.”'], '1 Corinthians 13:4–5', 0.2, { y: 40, w: 1100, x: 410, size: 36 })}`);
  } },
  // 28. Fear's chain breaks; love floods in (rows 31–32)
  { from: 31, render: (ctx) => {
    const snap = ctx.word(31, 'free') - 0.1, br = seg(ctx.t, snap, snap + 1.2);
    const day = seg(ctx.t, ctx.row(32), ctx.row(32) + 2);
    const links = ['F', 'E', 'A', 'R'].map((ch, i) => {
      const x = 600 + i * 240, dx = br * (i < 2 ? -1 : 1) * (80 + i * 30), dy = br * 300 * (i % 2 ? 1 : 0.7), r = br * (i < 2 ? -30 : 30);
      return `<g transform="translate(${dx},${dy}) rotate(${r} ${x} 540)" opacity="${(1 - br * 0.8).toFixed(3)}">${inked(`<ellipse cx="${x}" cy="540" rx="130" ry="80"/>`, 12)}${label(x, 572, ch, { size: 90, cls: 'serif', weight: 800 })}</g>`;
    }).join('');
    if (ctx.t < ctx.row(32)) {
      return frame(ctx, `<rect width="${W}" height="${H}" fill="${C.indigo}" opacity="0.25"/>${links}
        ${topCard(ctx, ['“…and free those who all their lives were held in slavery by their fear of death.”'], 'Hebrews 2:14–15', 0.3, { y: 40, w: 1500, x: 210, size: 34 })}`);
    }
    return frame(ctx, `${room(ctx, { night: false })}<rect width="${W}" height="${H}" fill="${C.gold}" opacity="${(0.25 * day).toFixed(3)}"/>${ruth(560, 302, 1, 'calm')}
      ${topCard(ctx, ['“There is no fear in love, but perfect love drives out fear.”'], '1 John 4:18', ctx.row(32), { y: 40, w: 1300, x: 310, size: 36 })}`, C.paperShade);
  } },
  // 29. Bless those who curse you (rows 33–34)
  { from: 33, render: (ctx) => {
    if (ctx.t < ctx.row(34) - 0.2) {
      const bub = dp(ctx, ctx.word(33, 'bless') - 0.6, 1);
      return frame(ctx, `${ground(860)}${glow(500, 560, 200, C.gold, 0.3)}${ruthS(420, 470, 2.0, { arms: 'pray', mood: 'neutral' })}
        <g opacity="${bub.toFixed(3)}">${off(`<ellipse cx="1300" cy="480" rx="380" ry="260" fill="${C.cream}"/>`, 6, 5)}${inked(`<ellipse cx="1300" cy="480" rx="380" ry="260"/><circle cx="860" cy="700" r="26"/><circle cx="800" cy="770" r="16"/>`, 5)}
        ${figure(1250, 300, 1.45, { robe: C.leaf, skin: C.skinC, wrap: C.indigoLight, mood: 'happy' })}${label(1300, 700, 'Auntie', { size: 36, fill: C.inkSoft })}</g>
        ${topCard(ctx, ['“Bless those who curse you,', 'pray for those who mistreat you.”'], 'Luke 6:28 · Matthew 5:44', ctx.word(33, 'bless') - 0.2, { y: 40, w: 1000, x: 460, size: 38 })}`);
    }
    const t0 = ctx.row(34), walk = seg(ctx.t, t0, t0 + 5);
    const rx = lerp(200, 980, walk);
    return frame(ctx, `${ground(860)}${house(1150, 470, 1, 1)}
      ${ruthS(rx, 470, 2.0, { mood: 'happy' })}
      <g transform="translate(${rx + 100},560)">${off(`<path d="M-80,0 Q0,60 80,0 Z" fill="${C.clay}"/><path d="M-70,-4 Q0,-50 70,-4 Z" fill="${C.cream}"/>`, 3, 3)}${inked(`<path d="M-80,0 Q0,60 80,0 Z M-70,-4 Q0,-50 70,-4"/>`, 4)}</g>
      ${topCard(ctx, ['“Do not be overcome by evil, but overcome evil with good.”'], 'Romans 12:14, 21', t0 + 1, { y: 40, w: 1200, x: 360, size: 36 })}`);
  } },
  // 30. The cross disarms the powers
  { from: 35, render: (ctx) => {
    const dis = ctx.word(35, 'disarmed') - 0.2, spec = ctx.word(35, 'spectacle') - 0.2;
    const fall = seg(ctx.t, dis, dis + 1.2), ban = seg(ctx.t, spec, spec + 1.4);
    const foes = [260, 470, 1450, 1660].map((x, i) => `
      ${off(`<path d="M${x - 50},860 Q${x - 50},640 ${x},620 Q${x + 50},640 ${x + 50},860 Z" fill="#1B1411" opacity="0.7"/><circle cx="${x}" cy="590" r="40" fill="#1B1411" opacity="0.7"/>`, 0, 0)}
      <g transform="rotate(${(fall * (i < 2 ? -80 : 80)).toFixed(1)} ${x + 40} 860)">${inked(`<path d="M${x + 60},860 L${x + 60},520 M${x + 48},535 L${x + 60},505 L${x + 72},535"/>`, 5)}</g>
      <g transform="translate(0,${(ban * 300).toFixed(1)}) rotate(${(ban * (i < 2 ? -40 : 40)).toFixed(1)} ${x} 470)" opacity="${(1 - ban).toFixed(3)}">${off(`<path d="M${x - 20},440 L${x + 60},450 L${x + 40},490 L${x - 20},500 Z" fill="${C.indigo}"/>`, 2, 2)}${inked(`<path d="M${x - 20},420 L${x - 20},600"/>`, 4)}</g>`).join('');
    return frame(ctx, `
      ${glow(960, 380, 300, C.gold, 0.5)}
      ${off(`<path d="M0,1080 L0,900 Q960,600 1920,900 L1920,1080 Z" fill="${C.leafLight}"/>`, 0, 6)}${inked(`<path d="M0,900 Q960,600 1920,900"/>`)}
      ${inked(`<path d="${crossPath(960, 330, 1.3)}"/>`, 14, dp(ctx, 0, 1.4))}
      ${foes}
      ${topCard(ctx, ['“And having disarmed the powers and authorities, He made a public', 'spectacle of them, triumphing over them by the cross.”'], 'Colossians 2:15', 0.4, { y: 40, w: 1400, x: 260, size: 34 })}`);
  } },
  // 31. Nothing can separate us
  { from: 36, render: (ctx) => {
    const hp = dp(ctx, 1.2, 2.4), gather = seg(ctx.t, 0.2, 3.4);
    const icons = [
      (x, y) => `<circle cx="${x}" cy="${y}" r="28" fill="${C.gold}" stroke="${C.ink}" stroke-width="3"/>`,
      (x, y) => `<path d="M${x - 30},${y + 10} Q${x - 28},${y - 18} ${x},${y - 18} Q${x + 30},${y - 18} ${x + 30},${y + 10} Z" fill="${C.terracotta}" stroke="${C.ink}" stroke-width="3"/>`,
      (x, y) => `<path d="M${x},${y + 30} L${x},${y - 30} M${x - 20},${y - 10} L${x + 20},${y - 10}" stroke="${C.ink}" stroke-width="6"/>`,
      (x, y) => `<path d="M${x - 30},${y + 24} L${x - 30},${y - 6} L${x},${y - 28} L${x + 30},${y - 6} L${x + 30},${y + 24} Z" fill="#C98A5E" stroke="${C.ink}" stroke-width="3"/>`,
      (x, y) => `<path d="M${x},${y + 20} Q${x - 14},${y} ${x},${y - 30} Q${x + 16},${y} ${x},${y + 20} Z" fill="${C.ochre}"/>`,
      (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="${C.ink}" stroke-width="4"/><path d="M${x},${y - 20} L${x},${y + 20} M${x - 20},${y} L${x + 20},${y}" stroke="${C.ink}" stroke-width="2"/>`,
    ];
    const N = 18;
    const items = Array.from({ length: N }, (_, i) => {
      const u = i / N * Math.PI * 2;
      const hx = 960 + 16 * Math.pow(Math.sin(u), 3) * 22, hy = 470 - (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * 22;
      const sx = (i * 397) % 1800 + 60, sy = (i * 211) % 800 + 140;
      return icons[i % icons.length](lerp(sx, hx, gather), lerp(sy, hy, gather));
    }).join('');
    return frame(ctx, `
      ${glow(960, 480, 300, C.gold, 0.4 * hp)}
      <g filter="url(#ink)">${items}</g>
      ${ruth(810, 290, 0.62, 'calm')}
      ${topCard(ctx, ['“…will be able to separate us from the love of God', 'that is in Christ Jesus our Lord.”'], 'Romans 8:38–39', ctx.word(36, 'separate') - 0.4, { y: 40, w: 1200, x: 360, size: 36 })}`);
  } },
  // 32. Not the last word: the swallow leaves, dawn at the stall
  { from: 37, render: (ctx) => {
    const away = seg(ctx.t, 0.2, 4.5);
    const he = ctx.word(37, 'he') - 0.1;
    return frame(ctx, `
      <rect width="${W}" height="${H}" fill="${C.gold}" opacity="0.3"/>
      ${glow(1500, 300, 200, C.cream, 0.9)}<circle cx="1500" cy="300" r="80" fill="${C.cream}"/>
      ${ground(860)}${stall(1)}${ruthS(1420, 430, 2.2, { arms: 'open', mood: 'happy' })}
      ${away < 1 ? flap(ctx, lerp(900, 1560, away), lerp(260, 290, away), lerp(1.3, 0.12, away), 70) : ''}
      <g opacity="${fadeIn(ctx, he, 0.6)}" filter="url(#ink)"><text x="960" y="190" text-anchor="middle" class="serif" font-size="110" font-weight="800" fill="${C.terracotta}">He is.</text></g>`);
  } },
  // 33. End card
  { from: 38, render: (ctx) => frame(ctx, `
      ${label(560, 380, 'What do you think?', { size: 80, cls: 'serif', weight: 800, o: dp(ctx, 0, 0.8) })}
      ${label(560, 470, 'Have you lived through something like Ruth?', { size: 42, fill: C.inkSoft, weight: 400, o: dp(ctx, 0.6, 0.8) })}
      ${label(560, 530, 'Tell us in the comments. Disagreement welcome.', { size: 42, fill: C.inkSoft, weight: 400, o: dp(ctx, 1.0, 0.8) })}
      ${inked(`<path d="M300,580 Q560,566 820,582" stroke="${C.ochre}"/>`, 10, dp(ctx, 1.4, 0.8))}
      ${inked(`<path d="M1280,782 Q1500,770 1700,790 M1640,786 l40,-30"/>`, 6)}${swallowPerched(1500, 780, 1.1, true)}`) },
];

// ---------- part transition: the swallow darts across and its wake covers the screen ----------
const PART_TITLES = { 2: 'The spiritual realm is real, but limited', 3: 'So can it touch you?', 4: 'Protection doesn’t wait for a revelation', 5: 'One Mediator, and the test of love', 6: 'Fear, and the way of love', 7: 'Assurance' };
export const transition = (p, { frame: fr, part }) => {
  const cover = clamp(p / 0.35), uncover = clamp((p - 0.65) / 0.35);
  const x0 = lerp(-100, 2020, ease(cover)), x1 = lerp(-100, 2020, ease(uncover));
  const ctx = { frame: fr, t: 0 };
  const bx = p < 0.5 ? x0 : x1;
  const edge = (x) => `M${x},0 Q${x + 40},270 ${x - 20},540 Q${x + 30},810 ${x},1080`;
  return `
<path d="M${x1 - 2000},0 L${x0},0 Q${x0 + 40},270 ${x0 - 20},540 Q${x0 + 30},810 ${x0},1080 L${x1 - 2000},1080 Z" fill="${C.paper}"/>
<path d="${edge(x0)}" fill="none" stroke="${C.ink}" stroke-width="6" filter="url(#ink)" opacity="${(1 - uncover).toFixed(3)}"/>
${p > 0.3 && p < 0.72 ? `<g opacity="${clamp(Math.min((p - 0.3) / 0.08, (0.72 - p) / 0.08)).toFixed(3)}">
  ${label(960, 500, `Part ${part}`, { size: 44, fill: C.inkSoft, weight: 400 })}
  <text x="960" y="600" text-anchor="middle" class="serif" font-size="72" font-weight="800" fill="${C.ink}">${PART_TITLES[part]}</text></g>` : ''}
${flap(ctx, bx + 60, 540 + 40 * Math.sin(p * 9), 1.5, 90)}`;
};

// ---------- 60-second vertical cut ----------
export const vertical = {
  clips: [
    { rows: [4], focusX: 960, scale: 0.78, noHeader: true },
    { rows: [13], focusX: 960, scale: 0.9 },
    { rows: [19, 20], focusX: 1150, scale: 0.95 },
    { rows: [21], focusX: 1400, scale: 0.95 },
    { rows: [23], focusX: 640, scale: 0.98 },
    { rows: [24], focusX: 960, scale: 0.88 },
    { rows: [37], focusX: 1180, scale: 0.9 },
  ],
  header: () => `
<rect x="0" y="0" width="1080" height="330" fill="${C.paper}"/>
<text x="540" y="150" text-anchor="middle" class="serif" font-size="80" font-weight="800" fill="${C.ink}">Can a <tspan fill="${C.terracotta}">curse</tspan></text>
<text x="540" y="245" text-anchor="middle" class="serif" font-size="80" font-weight="800" fill="${C.ink}">touch a believer?</text>
<rect x="0" y="1390" width="1080" height="530" fill="${C.paper}"/>`,
  outro: () => `
<text x="540" y="820" text-anchor="middle" class="serif" font-size="76" font-weight="800" fill="${C.ink}">Full video</text>
<text x="540" y="910" text-anchor="middle" class="serif" font-size="76" font-weight="800" fill="${C.ink}">on the channel</text>
<text x="540" y="1010" text-anchor="middle" class="hand" font-size="44" fill="${C.inkSoft}">What Scripture says, and why</text>
<text x="540" y="1064" text-anchor="middle" class="hand" font-size="44" fill="${C.inkSoft}">you don’t have to live afraid</text>`,
};
