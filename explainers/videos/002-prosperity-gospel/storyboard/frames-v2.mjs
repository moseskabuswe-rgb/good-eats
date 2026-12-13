// Style v2 frames for video 002. Render (from explainers/):
// node tools/render-stills.mjs videos/002-prosperity-gospel/storyboard/frames-v2.mjs <outDir>

import { K, S, head, body, limb, hand, sceneDefs, linear, radial, finish, caption, captionScript } from '../../../brand/v2.mjs';

const g = (x, y, s, inner) => `<g transform="translate(${x},${y}) scale(${s})">${inner}</g>`;

// ---------- props ----------
const bike = () => {
  const wheel = (cx) => `
    <circle cx="${cx}" cy="825" r="118" fill="${K.ink}"/>
    <circle cx="${cx}" cy="825" r="86" fill="#B9B0A2" ${S(6)}/>
    <circle cx="${cx}" cy="825" r="70" fill="#5E574F"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + 0.3; return `<path d="M${cx},825 L${cx + 70 * Math.cos(a)},${825 + 70 * Math.sin(a)}" ${S(4, '#B9B0A2')}/>`; }).join('')}
    <circle cx="${cx}" cy="825" r="18" fill="#B9B0A2" ${S(5)}/>`;
  return `
  <path d="M520,740 Q600,650 720,690 L700,720 Q620,700 560,760 Z" fill="${K.terra}" ${S(6)}/>
  ${wheel(640)}${wheel(1250)}
  <path d="M1250,825 L1160,560" fill="none" ${S(26)}/><path d="M1250,825 L1160,560" fill="none" stroke="#B9B0A2" stroke-width="12"/>
  <path d="M1140,700 Q1250,640 1330,720 L1310,740 Q1250,690 1160,730 Z" fill="${K.terra}" ${S(6)}/>
  <path d="M640,825 L780,700 L1000,720 L1060,700" fill="none" ${S(22)}/><path d="M640,825 L780,700 L1000,720 L1060,700" fill="none" stroke="#B9B0A2" stroke-width="10"/>
  <path d="M820,720 L1040,720 L1060,830 L840,840 Z" fill="#5E574F" ${S(7)}/>
  <path d="M850,760 L1030,760 M855,795 L1035,795" ${S(4, '#3A352F')}/>
  <path d="M860,850 Q760,870 560,850" fill="none" ${S(26)}/><path d="M860,850 Q760,870 560,850" fill="none" stroke="#B9B0A2" stroke-width="12"/>
  <path d="M1000,700 Q1080,610 1180,630 L1170,700 L1010,720 Z" fill="${K.terra}" ${S(7)}/>
  <path d="M1040,640 Q1110,620 1160,640" fill="none" stroke="#E98A5E" stroke-width="10" stroke-linecap="round"/>
  <path d="M640,690 Q760,640 1010,672 L1010,705 Q780,690 650,720 Z" fill="${K.ink}" ${S(6)}/>
  <path d="M1120,540 L1210,560 L1240,548" fill="none" ${S(16)}/>
  <circle cx="1210" cy="620" r="34" fill="${K.gold}" ${S(6)}/>
  <circle cx="1210" cy="620" r="120" fill="${K.gold}" opacity="0.35" filter="url(#soft)"/>`;
};
const envelope = (label = 'SEED') => `
  <rect x="-170" y="-100" width="340" height="200" rx="8" fill="${K.kraft}" ${S(7)}/>
  <path d="M-170,-100 L0,-10 L170,-100" fill="${K.kraftSh}" ${S(6)}/>
  <text x="0" y="74" text-anchor="middle" class="hand" font-weight="700" font-size="86" fill="${K.ink}">${label}</text>`;
const mangoTree = () => {
  const blobs = [[0, -470, 230], [-200, -380, 170], [200, -380, 175], [-100, -580, 170], [110, -590, 170], [0, -330, 180], [-300, -480, 120], [300, -490, 120]];
  const fruit = [[-170, -330], [-60, -290], [80, -310], [200, -340], [-230, -430], [30, -400], [160, -460], [-110, -480], [60, -520], [-20, -600], [260, -430], [-300, -480]];
  return `
  <path d="M-50,0 Q-30,-170 -44,-300 L44,-300 Q30,-170 56,0 Z" fill="${K.clay}" ${S(8)}/>
  <path d="M20,-300 Q30,-170 56,0 L10,0 Q20,-150 10,-300 Z" fill="#6E3A24"/>
  <path d="M-20,-250 Q-100,-300 -160,-350 M20,-260 Q100,-310 170,-350" fill="none" ${S(14)}/>
  ${blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.leafSh}" ${S(8)}/>`).join('')}
  ${blobs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 4}" fill="${K.leafSh}"/>`).join('')}
  ${blobs.map(([x, y, r]) => `<circle cx="${x - r * 0.18}" cy="${y - r * 0.2}" r="${r * 0.72}" fill="${K.leaf}"/>`).join('')}
  ${blobs.map(([x, y, r]) => `<circle cx="${x - r * 0.35}" cy="${y - r * 0.38}" r="${r * 0.32}" fill="${K.leafHi}" opacity="0.8"/>`).join('')}
  ${fruit.map(([x, y]) => `<path d="M${x},${y - 28} l6,-16" ${S(5)}/><ellipse cx="${x}" cy="${y}" rx="24" ry="31" fill="${K.mango}" ${S(5)}/><ellipse cx="${x + 8}" cy="${y + 6}" rx="12" ry="18" fill="${K.mangoSh}" opacity="0.6"/><ellipse cx="${x - 8}" cy="${y - 10}" rx="6" ry="9" fill="${K.cream}" opacity="0.7"/>`).join('')}`;
};

// ---------- Frame 1: dawn ride (row 1) ----------
const frame1 = () => `
${sceneDefs(1)}
<defs>
  ${linear('sky1', [[0, '#3E6E8E'], [0.45, '#E9A15A'], [0.7, '#F6C97A']])}
  ${radial('sun1', [[0, '#FFF1C9'], [0.25, '#F6C97A', 0.9], [1, '#E9A15A', 0]], '28%', '58%', '40%')}
</defs>
<rect width="1920" height="1080" fill="url(#sky1)"/>
<rect width="1920" height="1080" fill="url(#sun1)"/>
<circle cx="540" cy="620" r="120" fill="#FFE7B0"/>
<path d="M0,640 Q300,560 640,610 Q980,540 1340,600 Q1660,560 1920,610 L1920,720 L0,720 Z" fill="#B7735A"/>
<path d="M0,680 Q420,620 900,668 Q1400,620 1920,672 L1920,760 L0,760 Z" fill="#8F5546"/>
${[[1380, 90], [1470, 70], [1550, 104], [1660, 80]].map(([x, h]) => `<rect x="${x}" y="${690 - h}" width="80" height="${h}" fill="#6E3E36"/><path d="M${x - 10},${690 - h} L${x + 40},${690 - h - 30} L${x + 90},${690 - h} Z" fill="#5A312C"/>`).join('')}
<path d="M300,690 Q306,560 280,500 M290,560 Q240,520 200,505 M294,530 Q360,495 400,490" fill="none" stroke="#5A312C" stroke-width="16" stroke-linecap="round"/>
<path d="M110,492 Q200,430 300,440 Q420,430 490,488 Q400,520 300,516 Q180,522 110,492 Z" fill="#5A312C"/>
<rect x="0" y="740" width="1920" height="340" fill="#C98C5A"/>
<path d="M0,740 L1920,740" ${S(6)}/>
<rect x="0" y="905" width="1920" height="70" fill="#B07444"/>
${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${i * 300 - 40}" y="932" width="150" height="14" rx="7" fill="#E7C48F"/>`).join('')}
${[[430, 900, 70], [330, 870, 52], [250, 910, 40], [180, 880, 28]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#E7C48F" opacity="0.85"/>`).join('')}
<g filter="url(#ink)">
  <!-- tomatoes on the rack -->
  <path d="M540,640 L700,640" ${S(14)}/>
  <rect x="540" y="560" width="150" height="84" rx="10" fill="${K.ochre}" ${S(6)}/>
  <path d="M540,590 L690,590 M540,616 L690,616 M590,560 L590,644 M640,560 L640,644" ${S(3)}/>
  ${[[565, 548], [600, 540], [635, 546], [670, 550], [585, 520], [625, 518], [655, 524]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#D5452F" ${S(5)}/><path d="M${x - 6},${y - 20} l6,6 l6,-6" ${S(3, K.leafSh)}/>`).join('')}
  <!-- passenger, chatting -->
  ${g(800, 400, 0.42, body({ skin: K.skinA, outfit: { kind: 'dress', color: K.terra, shade: K.terraSh, dots: K.gold }, hands: [[230, 420], [260, 470]], headOpts: { hair: 'wrap', wrapC: K.ochre, gx: 14, gy: 0, smile: 0.7, talk: 0.45, lift: 6, lashes: true, earrings: K.gold } }))}
  ${bike()}
  <!-- Daniel -->
  ${g(960, 392, 0.45, body({ skin: K.skinB, legs: 'sitR', outfit: { kind: 'shirt', color: K.leaf, shade: K.leafSh, vest: true }, hands: [[380, 380], [410, 360]], headOpts: { gx: 16, gy: -2, smile: 0.55, lift: 4 } }))}
  <rect x="1022" y="510" width="26" height="34" rx="3" fill="${K.kraft}" ${S(4)} transform="rotate(10 1035 527)"/>
</g>
<!-- the calendar pops in -->
<g transform="translate(1560,90) rotate(4)">
  <rect x="0" y="0" width="290" height="250" rx="14" fill="${K.cream}" ${S(7)}/>
  <rect x="0" y="0" width="290" height="70" rx="14" fill="${K.terra}" ${S(7)}/>
  <text x="145" y="50" text-anchor="middle" class="hand" font-weight="700" font-size="42" fill="${K.cream}">RENT DUE</text>
  <text x="145" y="185" text-anchor="middle" class="serif" font-weight="800" font-size="74" fill="${K.ink}">Friday</text>
  <ellipse cx="145" cy="160" rx="128" ry="64" fill="none" stroke="#D5452F" stroke-width="8" transform="rotate(-4 145 160)"/>
</g>
${finish()}
${caption('Rent is due on Friday, and he has exactly enough.')}
`;

// ---------- Frame 2: title (row 4) ----------
const frame2 = () => `
${sceneDefs(2)}
<defs>
  ${linear('bg2', [[0, '#22304F'], [1, '#5A2B32']], 1, 1)}
  ${radial('lamp2', [[0, '#F6C97A', 0.8], [0.5, '#E9A15A', 0.25], [1, '#E9A15A', 0]], '24%', '70%', '55%')}
</defs>
<rect width="1920" height="1080" fill="url(#bg2)"/>
<rect width="1920" height="1080" fill="url(#lamp2)"/>
${[[1180, 120], [1500, 80], [1780, 210], [1320, 300], [1700, 420], [1050, 230]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="${K.cream}" opacity="0.8"/>`).join('')}
<g filter="url(#ink)">
  ${g(430, 470, 0.92, `
    <path d="M-300,700 Q-292,250 -140,190 L140,190 Q292,250 300,700 Z" fill="${K.leaf}" ${S(7)}/>
    <path d="M60,190 L140,190 Q292,250 300,700 L120,700 Z" fill="${K.leafSh}"/>
    <path d="M-230,700 Q-220,280 -120,200 L-62,210 L-52,700 Z" fill="${K.ochre}" ${S(5)}/><path d="M230,700 Q220,280 120,200 L62,210 L52,700 Z" fill="${K.ochreSh}" ${S(5)}/>
    <path d="M-50,100 L-50,214 Q0,240 50,214 L50,100 Z" fill="${K.skinB}" ${S(6)}/>
    <g transform="rotate(-4 0 130)">${head({ skin: K.skinB, gx: 10, gy: 14, worry: 0.9, smile: -0.35 })}</g>
    ${limb([[-250, 300], [-300, 600], [-70, 540]], K.leaf, 70)}
    ${limb([[250, 300], [310, 600], [180, 540]], K.leaf, 70)}
    <g transform="translate(60,520) rotate(-8)">${envelope()}</g>
    ${hand(-60, 520, K.skinB, 34)}${hand(190, 520, K.skinB, 34)}
  `)}
</g>
<text x="1270" y="370" text-anchor="middle" class="serif" font-size="128" font-weight="800" fill="${K.cream}">Does God</text>
<text x="1270" y="520" text-anchor="middle" class="serif" font-size="128" font-weight="800" fill="${K.cream}">promise to</text>
<text id="l3" x="1270" y="670" text-anchor="middle" class="serif" font-size="128" font-weight="800" fill="${K.cream}">make you <tspan fill="${K.gold}">rich?</tspan></text>
<path id="ul" d="" fill="none" stroke="${K.ochre}" stroke-width="12" stroke-linecap="round"/>
<text x="1270" y="790" text-anchor="middle" class="hand" font-size="44" fill="${K.gold}" opacity="0.9">The prosperity message, heard out fairly</text>
${finish()}
`;
const frame2Script = `
const t=document.getElementById('l3'); const s=t.textContent;
const a=t.getExtentOfChar(s.indexOf('rich')), b=t.getExtentOfChar(s.indexOf('rich')+3);
const y=a.y+a.height-12;
document.getElementById('ul').setAttribute('d','M'+(a.x+4)+','+y+' Q'+((a.x+b.x+b.width)/2)+','+(y+12)+' '+(b.x+b.width-4)+','+(y-2));`;

// ---------- Frame 3: Hebrews 11 (row 16) ----------
const crown = `<path d="M-120,-250 L-130,-360 L-62,-300 L0,-390 L62,-300 L130,-360 L120,-250 Z" fill="${K.gold}" ${S(7)}/><circle cx="0" cy="-330" r="14" fill="#D5452F" ${S(4)}/>`;
const frame3 = () => `
${sceneDefs(3)}
<defs>
  ${linear('l3', [[0, '#F4C56A'], [1, '#E58A4A']])}
  ${linear('r3', [[0, '#14203A'], [1, '#33456E']])}
  ${radial('moon3', [[0, '#DDE7F2', 0.7], [1, '#DDE7F2', 0]], '85%', '18%', '30%')}
</defs>
<rect x="0" y="0" width="960" height="1080" fill="url(#l3)"/>
<rect x="960" y="0" width="960" height="1080" fill="url(#r3)"/>
<rect x="960" y="0" width="960" height="1080" fill="url(#moon3)"/>
${[[1080, 120], [1240, 200], [1400, 90], [1560, 260], [1760, 140], [1820, 330], [1120, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${K.cream}"/>`).join('')}
<circle cx="1760" cy="170" r="54" fill="#EEF2F6"/>
<g filter="url(#ink)">
  <!-- left: the city won -->
  <path d="M0,760 L0,440 L70,440 L70,400 L120,400 L120,440 L190,440 L190,400 L240,400 L240,440 L300,440 L300,760 Z" fill="#C98C5A" ${S(7)}/>
  <path d="M660,760 L660,470 L720,470 L720,430 L770,430 L770,470 L840,470 L840,430 L890,430 L890,470 L960,470 L960,760 Z" fill="#B8784A" ${S(7)}/>
  <path d="M150,400 L150,300 L230,320 L150,340" fill="${K.terra}" ${S(5)}/><path d="M800,430 L800,330 L880,350 L800,370" fill="${K.terra}" ${S(5)}/>
  <rect x="0" y="760" width="960" height="320" fill="#D9A36A"/><path d="M0,760 L960,760" ${S(6)}/>
  ${g(480, 470, 0.5, body({ skin: K.skinB, outfit: { kind: 'robe', color: K.terra, shade: K.terraSh }, hands: [[-260, 0], [260, 0]], headOpts: { gx: 0, gy: -6, smile: 0.95, talk: 0.55, lift: 12, beard: true } }) + crown)}
  <!-- right: destitute, at peace -->
  <path d="M1460,760 Q1450,430 1700,410 Q1920,420 1920,760 Z" fill="#4C5878" ${S(7)}/>
  <path d="M1540,760 Q1540,540 1690,530 Q1830,540 1830,760 Z" fill="#0E1426" ${S(6)}/>
  <rect x="960" y="760" width="960" height="320" fill="#3B4A6E"/><path d="M960,760 L1920,760" ${S(6)}/>
  <path d="M1040,760 Q1070,700 1120,712 Q1150,690 1190,760 Z" fill="#59668A" ${S(5)}/>
  ${g(1300, 470, 0.5, body({ skin: K.skinC, outfit: { kind: 'robe', color: '#8A6B4A', shade: '#6A5036' }, hands: [[-40, 400], [40, 400]], headOpts: { hair: 'grey', beard: true, gx: 0, gy: -14, open: 0.55, smile: 0.5, lift: 4 } }))}
  <path d="M1185,840 l14,-24 l14,24 l14,-24 l14,24 l14,-24 l14,24 l14,-24 l14,24 l14,-24 l14,24 l14,-24 l14,24 l14,-24 l14,24 l14,-24 l14,24" fill="none" ${S(5)}/>
  <path d="M960,0 L960,1080" ${S(8)}/>
</g>
<!-- the one gold line of faith -->
<path d="M480,630 C640,450 1140,450 1300,630" fill="none" stroke="${K.gold}" stroke-width="40" opacity="0.55" filter="url(#soft)"/>
<path d="M480,630 C640,450 1140,450 1300,630" fill="none" stroke="#FFE7A8" stroke-width="10" stroke-linecap="round"/>
<circle cx="480" cy="630" r="16" fill="#FFE7A8"/><circle cx="1300" cy="630" r="16" fill="#FFE7A8"/>
<text x="480" y="140" text-anchor="middle" class="hand" font-size="64" font-weight="700" fill="#6B2E14">by faith…</text>
<text x="1440" y="140" text-anchor="middle" class="hand" font-size="64" font-weight="700" fill="${K.gold}">by faith…</text>
<text x="480" y="215" text-anchor="middle" class="serif" font-style="italic" font-size="46" fill="#4A230F">“conquered kingdoms”</text>
<text x="1440" y="215" text-anchor="middle" class="serif" font-style="italic" font-size="46" fill="${K.cream}">“destitute, oppressed…”</text>
${finish()}
<g transform="translate(960,1000) rotate(-1.5)">
  <rect x="-470" y="-56" width="940" height="100" rx="16" fill="${K.cream}" ${S(7)}/>
  <text x="0" y="16" text-anchor="middle" class="serif" font-weight="800" font-size="58" fill="${K.ink}">Same faith. Different outcomes.</text>
</g>
`;

// ---------- Frame 4: the real harvest (row 31) ----------
const frame4 = () => `
${sceneDefs(4)}
<defs>
  ${linear('sky4', [[0, '#8EC3D6'], [0.65, '#F3E2B8'], [1, '#F6D59A']])}
  ${radial('sun4', [[0, '#FFF4D2', 0.9], [1, '#FFF4D2', 0]], '12%', '10%', '45%')}
</defs>
<rect width="1920" height="1080" fill="url(#sky4)"/>
<rect width="1920" height="1080" fill="url(#sun4)"/>
<path d="M0,690 Q400,620 900,660 Q1400,610 1920,650 L1920,800 L0,800 Z" fill="#A9BF84"/>
<g filter="url(#ink)">
  <!-- home -->
  <rect x="40" y="430" width="400" height="400" fill="${K.terra}" ${S(8)}/>
  <rect x="300" y="430" width="140" height="400" fill="${K.terraSh}" opacity="0.6"/>
  <path d="M0,450 L240,300 L480,450 Z" fill="#7E8A93" ${S(8)}/>
  <path d="M240,300 L480,450 L360,450 Z" fill="#5F6A72"/>
  <rect x="180" y="620" width="110" height="210" fill="${K.indigo}" ${S(7)}/>
  <rect x="70" y="510" width="90" height="80" fill="#F4E3B5" ${S(6)}/><path d="M115,510 L115,590 M70,550 L160,550" ${S(5)}/>
  <rect x="0" y="830" width="1920" height="250" fill="#C9935F"/><path d="M0,830 L1920,830" ${S(7)}/>
  <ellipse cx="1360" cy="840" rx="380" ry="36" fill="#000" opacity="0.15"/>
  ${g(1360, 830, 1, mangoTree())}
  <!-- daughter with the basket, laughing -->
  ${g(560, 600, 0.29, body({ skin: K.skinA, outfit: { kind: 'dress', color: K.ochre, shade: K.ochreSh, dots: K.terra }, hands: [[-60, 500], [60, 500]], headOpts: { hair: 'puffs', open: 0.12, smile: 1, talk: 0.7, lift: 10 } }))}
  <g transform="translate(560,748)">
    <path d="M-70,0 L70,0 L54,62 L-54,62 Z" fill="${K.ochreSh}" ${S(6)}/>
    ${[[-40, -6], [-6, -14], [28, -6], [10, 4]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="25" fill="${K.mango}" ${S(4)}/>`).join('')}
  </g>
  <!-- Daniel hands a mango to his neighbour -->
  ${g(800, 425, 0.46, body({ skin: K.skinB, outfit: { kind: 'shirt', color: K.leaf, shade: K.leafSh, vest: true }, hands: [[-200, 520], [330, 330]], headOpts: { gx: 16, gy: 2, smile: 0.9, talk: 0.35, lift: 8 }, headTilt: 4 }))}
  <ellipse cx="960" cy="566" rx="26" ry="33" fill="${K.mango}" ${S(5)}/>
  ${g(1090, 445, 0.44, body({ skin: K.skinD, outfit: { kind: 'dress', color: K.indigo, shade: K.indigoSh, dots: K.sky }, hands: [[-260, 300], [-180, 330]], headOpts: { hair: 'wrap', wrapC: K.leaf, gx: -16, gy: 4, smile: 0.85, lift: 14, talk: 0.3, lashes: true } }))}
  <!-- another neighbour under the tree -->
  ${g(1720, 560, 0.34, body({ skin: K.skinC, outfit: { kind: 'shirt', color: K.terra, shade: K.terraSh }, hands: [[-220, 260], [200, 500]], headOpts: { gx: -12, smile: 0.8, talk: 0.25, lift: 6 } }))}
  <ellipse cx="1645" cy="650" rx="20" ry="26" fill="${K.mango}" ${S(4)}/>
</g>
${finish()}
${caption('…and to make you rich in the ways that last.')}
`;

export const frames = [
  { name: 'v2-frame-1-dawn-ride', svg: frame1, script: captionScript('Friday') },
  { name: 'v2-frame-2-title', svg: frame2, script: frame2Script },
  { name: 'v2-frame-3-same-faith', svg: frame3 },
  { name: 'v2-frame-4-the-harvest', svg: frame4, script: captionScript('rich') },
];
