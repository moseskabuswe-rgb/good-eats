// Style frames for video 001: "Can a curse touch a believer?"
// Render: node tools/render-stills.mjs videos/001-curse-and-the-believer/storyboard/frames.mjs <outDir>

import { C, W, H, defs, paperBG, paperFinish, off, inked, swallow, swallowPerched, ruth, figure } from '../../../brand/kit.mjs';

// ---------- Frame 1: Ruth at home at night (script row 3), with caption style ----------
const stars = Array.from({ length: 14 }, (_, i) => {
  const x = 1280 + ((i * 97) % 340), y = 200 + ((i * 61) % 320), r = i % 3 ? 3 : 5;
  return `<path d="M${x - r},${y} L${x + r},${y} M${x},${y - r} L${x},${y + r}" stroke="${C.cream}" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/>`;
}).join('');

const frame1 = () => `
${defs(3)}
${paperBG(C.paperShade)}
<rect width="${W}" height="${H}" fill="${C.indigo}" opacity="0.42"/>
${off(`<rect x="0" y="560" width="${W}" height="262" fill="${C.terracotta}" opacity="0.45"/>`, 0, 0)}
${inked(`<path d="M0,560 Q960,552 1920,562"/>`, 3.5)}
<!-- wall calendar -->
${off(`<rect x="250" y="210" width="170" height="210" fill="${C.cream}"/><rect x="250" y="210" width="170" height="50" fill="${C.terracotta}"/>`, 5, 4)}
${inked(`<rect x="250" y="210" width="170" height="210"/><path d="M250,260 L420,260"/>${[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<path d="M${268+c*30},${285+r*35} l14,0" stroke-width="3"/>`).join('')).join('')}<path d="M335,190 L335,212"/>`, 3.5)}
<!-- window -->
${off(`<rect x="1250" y="170" width="400" height="390" fill="#141B30"/>`, 6, 5)}
${stars}
<ellipse cx="1450" cy="360" rx="150" ry="95" fill="none" stroke="${C.cream}" stroke-width="3" stroke-dasharray="4 16" stroke-linecap="round" opacity="0.55" filter="url(#ink)"/>
${swallow(1555, 300, 1.25, 60)}
${inked(`<rect x="1250" y="170" width="400" height="390"/><path d="M1450,170 L1450,560 M1250,365 L1650,365"/><path d="M1230,575 L1670,575"/>`, 7)}
<!-- floor -->
<rect x="0" y="820" width="${W}" height="260" fill="${C.clay}" opacity="0.55"/>
${inked(`<path d="M0,822 Q960,812 1920,826"/>`, 5)}
<!-- lamp glow -->
<circle cx="1150" cy="590" r="700" fill="url(#lampGlow)" opacity="0.95" style="mix-blend-mode:screen"/>
<!-- table -->
${off(`<rect x="840" y="640" width="380" height="26" fill="${C.clay}"/><rect x="870" y="666" width="22" height="156" fill="${C.clay}"/><rect x="1170" y="666" width="22" height="156" fill="${C.clay}"/>`)}
${inked(`<rect x="840" y="640" width="380" height="26"/><path d="M870,666 L870,822 M892,666 L892,822 M1170,666 L1170,822 M1192,666 L1192,822"/>`)}
<!-- open Bible -->
${off(`<path d="M905,636 Q950,612 1000,630 Q1050,612 1095,636 Z" fill="${C.cream}"/>`, 4, 3)}
${inked(`<path d="M905,636 Q950,612 1000,630 Q1050,612 1095,636"/><path d="M1000,630 L1000,640"/><path d="M925,628 Q950,618 985,626 M1015,626 Q1050,618 1075,628" stroke-width="2.5" stroke="${C.inkSoft}"/>`, 4)}
<!-- clay lamp -->
<circle cx="1150" cy="575" r="60" fill="${C.gold}" opacity="0.5" filter="url(#glow)"/>
${off(`<path d="M1110,640 Q1112,606 1150,604 Q1196,606 1198,628 L1214,620 L1206,640 Z" fill="${C.terracotta}"/>`, 4, 3)}
<path d="M1206,612 Q1194,592 1206,566 Q1220,592 1206,612 Z" fill="${C.gold}" stroke="${C.ochre}" stroke-width="3" filter="url(#ink)"/>
${inked(`<path d="M1110,640 Q1112,606 1150,604 Q1196,606 1198,628 L1214,620 L1206,640 Z"/>`, 4)}
<!-- Ruth -->
${ruth(560, 302, 1, 'worried')}
${paperFinish()}
<!-- caption sample -->
<rect x="400" y="935" width="1120" height="92" rx="22" fill="${C.cream}" opacity="0.94"/>
<rect id="hl" x="0" y="0" width="0" height="0" rx="10" fill="${C.gold}"/>
<text id="cap" x="960" y="997" text-anchor="middle" class="cap" font-size="50" fill="${C.ink}">And she's asking what many of us have <tspan id="w">asked</tspan>:</text>
`;
const frame1Script = `
const t=document.getElementById('cap'); const s=t.textContent; const i=s.indexOf('asked:');
const a=t.getExtentOfChar(i), b=t.getExtentOfChar(i+4);
const hl=document.getElementById('hl');
hl.setAttribute('x',a.x-8); hl.setAttribute('y',a.y+8); hl.setAttribute('width',b.x+b.width-a.x+16); hl.setAttribute('height',a.height-8);
`;

// ---------- Frame 2: Title card (script row 4) ----------
const frame2 = () => `
${defs(9)}
${paperBG()}
<g opacity="0.5">${[[260, 220], [1650, 260], [330, 860], [1590, 840], [1500, 170]].map(([x, y], i) =>
  `<circle cx="${x}" cy="${y}" r="${6 + i * 2}" fill="${C.ochre}" filter="url(#wash)"/>`).join('')}</g>
<text x="960" y="330" text-anchor="middle" class="hand" font-size="46" fill="${C.inkSoft}">Video 01</text>
${inked(`<path d="M820,314 L870,314 M1050,314 L1100,314"/>`, 3)}
<g filter="url(#ink)">
  <text x="960" y="520" text-anchor="middle" class="serif" font-size="164" font-weight="800" fill="${C.ink}">Can a <tspan fill="${C.terracotta}">curse</tspan></text>
  <text id="l2" x="960" y="700" text-anchor="middle" class="serif" font-size="164" font-weight="800" fill="${C.ink}">touch a believer?</text>
</g>
<path id="ul" d="" fill="none" stroke="${C.ochre}" stroke-width="12" stroke-linecap="round" filter="url(#ink)" opacity="0.9"/>
<g id="perch">${swallowPerched(0, 0, 1.35, true)}</g>
<text x="960" y="860" text-anchor="middle" class="hand" font-size="40" fill="${C.inkSoft}">What Scripture says, and why you don't have to live afraid</text>
${paperFinish()}
`;
const frame2Script = `
const t=document.getElementById('l2'); const s=t.textContent;
const q=t.getExtentOfChar(s.length-1);
document.getElementById('perch').setAttribute('transform','translate('+(q.x+q.width*0.55)+','+(q.y+30)+')');
const a=t.getExtentOfChar(s.indexOf('believer')), b=t.getExtentOfChar(s.indexOf('believer')+7);
const y=a.y+a.height-10, x1=a.x, x2=b.x+b.width;
document.getElementById('ul').setAttribute('d','M'+x1+','+(y+6)+' Q'+((x1+x2)/2)+','+(y-8)+' '+x2+','+(y+4)+' M'+(x1+40)+','+(y+22)+' Q'+((x1+x2)/2)+','+(y+12)+' '+(x2-30)+','+(y+20));
`;

// ---------- Frame 3: Chariots of fire, 2 Kings 6 (script rows 19-20) ----------
const ridge = (base, a1, f1, p1, a2, f2, p2) => (x) => base + a1 * Math.sin(x * f1 + p1) + a2 * Math.sin(x * f2 + p2);
const ridgePath = (fn, bottom = H) => {
  let d = `M0,${bottom} L0,${fn(0).toFixed(1)}`;
  for (let x = 20; x <= W; x += 20) d += ` L${x},${fn(x).toFixed(1)}`;
  return d + ` L${W},${bottom} Z`;
};
const flame = (x, y, h, col) => `<path d="M${x},${y} Q${x - h * 0.28},${y - h * 0.45} ${x},${y - h} Q${x + h * 0.32},${y - h * 0.5} ${x},${y} Z" fill="${col}"/>`;
const chariot = (x, y, s, flip = false) => `
<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">
  <ellipse cx="10" cy="-50" rx="95" ry="55" fill="${C.gold}" opacity="0.7" filter="url(#glow)"/>
  ${flame(-40, -46, 70, C.terracotta)}${flame(-24, -48, 92, C.ochre)}${flame(-56, -40, 58, C.ochre)}${flame(66, -60, 50, C.terracotta)}${flame(-70, -30, 40, C.terracotta)}
  ${flame(-24, -48, 52, C.cream)}
  <g filter="url(#ink)">
    <ellipse cx="40" cy="-45" rx="34" ry="15" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M64,-52 Q74,-66 82,-82" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
    <path d="M64,-52 Q74,-66 82,-82" fill="none" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="90" cy="-84" rx="14" ry="8" transform="rotate(20 90 -84)" fill="${C.gold}" stroke="${C.ink}" stroke-width="3.5"/>
    <path d="M18,-34 L12,0 M30,-32 L34,0 M52,-32 L48,0 M62,-34 L70,-2 M6,-48 L-6,-40" stroke="${C.ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M-52,-58 L-8,-58 L-4,-34 L-54,-34 Z" fill="${C.ochre}" stroke="${C.ink}" stroke-width="3.5"/>
    <circle cx="-30" cy="-22" r="22" fill="none" stroke="${C.ink}" stroke-width="4"/>
    <path d="M-30,-44 L-30,0 M-52,-22 L-8,-22 M-45,-37 L-15,-7 M-15,-37 L-45,-7" stroke="${C.ink}" stroke-width="2.5"/>
    <path d="M-6,-44 L8,-46" stroke="${C.ink}" stroke-width="4"/>
  </g>
</g>`;
const frame3 = () => {
  const far = ridge(560, 38, 0.004, 0.5, 18, 0.011, 2);
  const mid = ridge(680, 30, 0.0055, 2.2, 14, 0.013, 0.3);
  const chariots = [];
  for (let x = 180; x < 1880; x += 165) chariots.push(chariot(x, far(x) + 6, 0.62, x % 2 === 0));
  for (let x = 820; x < 1900; x += 210) chariots.push(chariot(x, mid(x) + 6, 0.95, x % 3 === 0));
  const spears = [];
  for (let x = 40; x < 760; x += 26) spears.push(`<path d="M${x},${mid(x) - 4} L${x},${mid(x) - 46}" /><path d="M${x - 5},${mid(x) - 44} L${x},${mid(x) - 58} L${x + 5},${mid(x) - 44}" fill="${C.inkSoft}"/>`);
  return `
${defs(5)}
<linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="${C.cream}"/><stop offset="0.55" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.ochre}"/>
</linearGradient>
<rect width="${W}" height="${H}" fill="url(#dawn)"/>
<rect width="${W}" height="${H}" filter="url(#fibres)"/>
<circle cx="1460" cy="400" r="210" fill="${C.cream}" opacity="0.8" filter="url(#glow)"/>
<circle cx="1460" cy="400" r="92" fill="${C.cream}"/>
${off(`<path d="${ridgePath(far)}" fill="#C79A5A"/>`, 0, 6)}
${inked(`<path d="${ridgePath(far).replace(/ L1920,1080 Z$/, '').replace(/^M0,1080 L/, 'M')}"/>`, 4)}
${chariots.slice(0, 11).join('')}
${off(`<path d="${ridgePath(mid)}" fill="${C.leaf}"/>`, 0, 6)}
${inked(`<path d="${ridgePath(mid).replace(/ L1920,1080 Z$/, '').replace(/^M0,1080 L/, 'M')}"/>`, 5)}
<g filter="url(#ink)" stroke="${C.inkSoft}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.85">${spears.join('')}</g>
${chariots.slice(11).join('')}
<!-- town wall -->
${off(`<path d="M0,870 L780,870 L780,1080 L0,1080 Z" fill="${C.terracotta}"/>`)}
${inked(`<path d="M0,870 L780,870 L780,1080"/>${Array.from({ length: 4 }, (_, r) => `<path d="M0,${910 + r * 45} L780,${910 + r * 45}"/>` + Array.from({ length: 8 }, (_, c) => `<path d="M${(c * 100 + (r % 2) * 50 + 40)},${870 + r * 45 + 4} L${(c * 100 + (r % 2) * 50 + 40)},${910 + r * 45 - 4}"/>`).join('')).join('')}`, 3.5)}
${figure(300, 680, 1, { robe: C.cream, skin: C.skinB, arms: 'point', beard: true })}
${figure(470, 680, 1, { robe: C.indigoLight, skin: C.skinA, arms: 'head', wrap: C.ochre })}
${paperFinish()}
<!-- scripture lower third -->
<rect x="880" y="862" width="960" height="172" rx="22" fill="${C.cream}" opacity="0.95"/>
${inked(`<rect x="880" y="862" width="960" height="172" rx="22"/>`, 3)}
<text x="920" y="926" class="serif" font-style="italic" font-size="40" fill="${C.ink}">“Those who are with us are more than</text>
<text x="920" y="976" class="serif" font-style="italic" font-size="40" fill="${C.ink}">those who are with them.”</text>
<text x="1800" y="1008" text-anchor="end" class="hand" font-weight="700" font-size="34" fill="${C.terracotta}">2 Kings 6:16</text>
`;
};

// ---------- Frame 4: Proverbs 26:2, the curse that cannot land (script row 23) ----------
const seal = (x, y, r = 46) => `
<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="url(#sealGlow)"/>
<g filter="url(#ink)" stroke="${C.ochre}" stroke-width="4" stroke-linecap="round">
  ${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${x + Math.cos(a) * r * 0.8},${y + Math.sin(a) * r * 0.8} L${x + Math.cos(a) * r * 1.15},${y + Math.sin(a) * r * 1.15}"/>`; }).join('')}
</g>`;
const frame4 = () => `
${defs(13)}
${paperBG()}
<!-- quote -->
<g filter="url(#ink)">
<text class="serif" font-size="76" font-weight="600" fill="${C.ink}">
  <tspan x="140" y="330">“Like a fluttering sparrow</tspan>
  <tspan x="140" y="430">or darting swallow,</tspan>
  <tspan x="140" y="530">an <tspan fill="${C.terracotta}">undeserved curse</tspan></tspan>
  <tspan x="140" y="630">does not come to rest.”</tspan>
</text>
</g>
${inked(`<path d="M140,712 L230,712"/>`, 4)}
<text x="250" y="724" class="hand" font-weight="700" font-size="46" fill="${C.ochre}">Proverbs 26:2</text>
<!-- ground -->
${off(`<path d="M1060,860 Q1400,846 1840,862 L1840,900 L1060,900 Z" fill="${C.clay}" opacity="0.6"/>`)}
${inked(`<path d="M1040,862 Q1400,846 1860,864"/><path d="M1100,860 l6,-18 l5,18 M1120,860 l-4,-14 M1720,860 l6,-20 l4,20 M1745,862 l5,-12"/>`, 4)}
<!-- house -->
${off(`<rect x="1190" y="600" width="420" height="260" fill="#C98A5E"/><path d="M1150,615 L1400,470 L1650,615 Z" fill="#9C978E"/><rect x="1360" y="712" width="84" height="148" fill="${C.clay}"/><rect x="1236" y="680" width="80" height="70" fill="${C.gold}"/>`)}
${inked(`<rect x="1190" y="600" width="420" height="260"/><path d="M1150,615 L1400,470 L1650,615 Z"/>
  ${Array.from({ length: 11 }, (_, i) => { const x = 1190 + i * 40; return `<path d="M${x},${615 - Math.max(0, 145 - Math.abs(x - 1400) * 0.58)} L${x},612" stroke-width="2.5"/>`; }).join('')}
  <rect x="1360" y="712" width="84" height="148"/><rect x="1236" y="680" width="80" height="70"/><path d="M1276,680 L1276,750"/>
  <circle cx="1430" cy="790" r="4" fill="${C.ink}"/>`, 5)}
${seal(1400, 470)}${seal(1402, 708, 40)}${seal(1276, 715, 40)}
<!-- the swallow searching, unable to land -->
<path d="M1680,400 C1560,300 1300,330 1260,440 C1220,560 1080,560 1080,470 C1080,380 1200,330 1330,350" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-dasharray="3 15" stroke-linecap="round" opacity="0.7" filter="url(#ink)"/>
${swallow(1720, 430, 1.3, 60)}
${paperFinish()}
`;

export const frames = [
  { name: 'frame-1-ruth-at-night', svg: frame1, script: frame1Script },
  { name: 'frame-2-title', svg: frame2, script: frame2Script },
  { name: 'frame-3-chariots-of-fire', svg: frame3 },
  { name: 'frame-4-the-curse-cannot-land', svg: frame4 },
];
