// Style frames for video 002: "Does God promise to make you rich?"
// Render (from explainers/): node tools/render-stills.mjs videos/002-prosperity-gospel/storyboard/frames.mjs <outDir>

import { C, W, H, defs, paperBG, paperFinish, off, inked, figure } from '../../../brand/kit.mjs';
import { daniel, daughter, seedEnvelope, motorbike, mangoTree, KRAFT, MANGO } from '../art.mjs';

const glowDisc = (x, y, r, col = C.gold, o = 0.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${o}" filter="url(#glow)"/>`;

// A real mango seed (the stone): pale, fibrous oval.
const mangoSeed = (x, y, s = 1, rot = 0) => `
<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
  ${off(`<ellipse cx="0" cy="0" rx="46" ry="70" fill="#E9D7A8"/>`, 4, 3)}
  ${inked(`<ellipse cx="0" cy="0" rx="46" ry="70"/><path d="M0,-66 Q8,0 0,66 M-22,-52 Q-14,0 -22,52 M22,-52 Q30,0 22,52" stroke-width="2.5" stroke="${C.inkSoft}"/>`, 4)}
</g>`;

// ---------- Frame 1: Daniel at dawn on his motorbike (script row 1), with caption style ----------
const rider = () => `
<!-- passenger: a market trader with her tomatoes on the rack -->
${inked(`<path d="M-50,-182 L44,-182 M-40,-182 L-10,-150 M30,-182 L50,-160" stroke-width="6"/>`, 6)}
${off(`<rect x="-52" y="-262" width="90" height="80" rx="12" fill="${C.ochre}"/>`, 4, 3)}
${inked(`<rect x="-52" y="-262" width="90" height="80" rx="12"/><path d="M-52,-236 L38,-236 M-52,-210 L38,-210 M-22,-262 L-22,-182 M8,-262 L8,-182" stroke-width="2.5"/>`, 3.5)}
${[[-36, -274], [-10, -280], [16, -274], [-24, -296], [4, -298]].map(([x, y]) => `${off(`<circle cx="${x}" cy="${y}" r="14" fill="${C.terracotta}"/>`, 2, 2)}${inked(`<circle cx="${x}" cy="${y}" r="14"/>`, 3)}`).join('')}
${off(`
  <path d="M40,-222 L126,-226 L118,-384 L58,-390 Z" fill="${C.terracotta}"/>
  <path d="M110,-226 Q160,-222 176,-206 L168,-128 L146,-128 L150,-196 L100,-200 Z" fill="${C.terracotta}"/>
  <circle cx="92" cy="-432" r="36" fill="${C.skinA}"/>
  <path d="M54,-440 Q52,-496 100,-494 Q144,-490 132,-446 Q96,-468 54,-440 Z" fill="${C.ochre}"/>
`, 5, 4)}
${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${60 + (i * 29) % 60}" cy="${-370 + (i * 47) % 140}" r="6" fill="${C.gold}" filter="url(#wash)"/>`).join('')}
${inked(`
  <path d="M40,-222 L126,-226 L118,-384 L58,-390 Z"/>
  <path d="M110,-226 Q160,-222 176,-206 L168,-128 M146,-128 L150,-196"/>
  <circle cx="92" cy="-432" r="36"/>
  <path d="M54,-440 Q52,-496 100,-494 Q144,-490 132,-446"/>
  <circle cx="110" cy="-434" r="3.5" fill="${C.ink}" stroke="none"/>
  <path d="M110,-410 Q118,-406 124,-412" stroke-width="3"/>
  <path d="M116,-370 Q170,-330 200,-310"/>
`, 4)}
<!-- Daniel, side view, facing right -->
${off(`
  <path d="M190,-228 L300,-240 L272,-122" stroke="${C.indigo}" stroke-width="40" stroke-linejoin="round" stroke-linecap="round" fill="none"/>
  <path d="M150,-226 L232,-232 L262,-392 L196,-402 Z" fill="${C.leaf}"/>
  <path d="M176,-230 L226,-232 L250,-374 L206,-382 Z" fill="${C.ochre}"/>
  <rect x="176" y="-292" width="62" height="14" fill="${C.cream}" transform="rotate(-10 207 -285)"/>
  <rect x="226" y="-362" width="28" height="36" fill="${KRAFT}" transform="rotate(12 240 -344)"/>
  <path d="M236,-386 L282,-320" stroke="${C.leaf}" stroke-width="28" stroke-linecap="round"/>
  <path d="M282,-320 L308,-290" stroke="${C.skinB}" stroke-width="20" stroke-linecap="round"/>
  <rect x="226" y="-420" width="26" height="28" fill="${C.skinB}"/>
  <circle cx="240" cy="-450" r="40" fill="${C.skinB}"/>
  <path d="M200,-456 Q198,-498 242,-496 Q282,-494 280,-458 Q246,-478 200,-456 Z" fill="${C.ink}"/>
  <path d="M248,-126 L300,-122 L296,-108 L246,-110 Z" fill="${C.ink}"/>
`, 6, 5)}
${inked(`
  <path d="M190,-210 L296,-222 M200,-250 L300,-258 M300,-258 L276,-122 M296,-222 L262,-124"/>
  <path d="M150,-226 L232,-232 L262,-392 L196,-402 Z"/>
  <path d="M176,-230 L206,-382 M226,-232 L250,-374" stroke-width="3"/>
  <path d="M236,-386 L282,-320 L308,-290"/>
  <circle cx="240" cy="-450" r="40"/>
  <path d="M200,-456 Q198,-498 242,-496 Q282,-494 280,-458"/>
  <circle cx="258" cy="-452" r="4" fill="${C.ink}" stroke="none"/>
  <path d="M276,-446 Q290,-438 278,-430" stroke-width="3"/>
  <path d="M262,-418 L276,-420" stroke-width="3"/>
  <path d="M214,-446 Q206,-436 216,-430" stroke-width="3"/>
  <path d="M226,-362 l28,6 l-7,34 l-28,-6 Z" stroke-width="3"/>
`, 4.5)}`;

const frame1 = () => `
${defs(4)}
${paperBG()}
<!-- dawn sky -->
<rect width="${W}" height="640" fill="${C.gold}" opacity="0.28" filter="url(#wash)"/>
${glowDisc(360, 540, 230, C.gold, 0.75)}
${off(`<circle cx="360" cy="560" r="96" fill="${C.ochre}"/>`, 0, 0, 0.9)}
<!-- far hills and kiosks -->
${off(`<path d="M0,600 Q240,520 520,580 Q820,500 1120,570 Q1460,520 1920,580 L1920,640 L0,640 Z" fill="${C.leafLight}"/>`, 6, 4, 0.55)}
${inked(`<path d="M0,600 Q240,520 520,580 Q820,500 1120,570 Q1460,520 1920,580"/>`, 3)}
${[[1180, 70], [1270, 54], [1350, 80], [1450, 60]].map(([x, h]) => `${off(`<rect x="${x}" y="${640 - h}" width="76" height="${h}" fill="${C.terracotta}"/><path d="M${x - 8},${640 - h} L${x + 38},${640 - h - 26} L${x + 84},${640 - h} Z" fill="${C.inkSoft}"/>`, 3, 3, 0.75)}${inked(`<rect x="${x}" y="${640 - h}" width="76" height="${h}"/><path d="M${x - 8},${640 - h} L${x + 38},${640 - h - 26} L${x + 84},${640 - h}"/>`, 3)}`).join('')}
<!-- acacia -->
${off(`<path d="M1700,640 Q1706,520 1680,440 M1690,500 Q1640,450 1600,430 M1694,470 Q1760,430 1800,420" stroke="${C.clay}" stroke-width="16" fill="none"/><ellipse cx="1700" cy="410" rx="190" ry="46" fill="${C.leaf}"/>`, 5, 4)}
${inked(`<path d="M1700,640 Q1706,520 1680,440 M1690,500 Q1640,450 1600,430 M1694,470 Q1760,430 1800,420"/><path d="M1512,418 Q1600,350 1700,362 Q1820,352 1890,416 Q1800,456 1700,452 Q1580,458 1512,418 Z"/>`, 4)}
<!-- the dusty road -->
<rect x="0" y="640" width="${W}" height="440" fill="${C.ochre}" opacity="0.24" filter="url(#wash)"/>
${inked(`<path d="M0,642 Q960,632 1920,646"/>`, 4)}
${off(`<path d="M0,820 Q960,790 1920,830 L1920,960 Q960,930 0,950 Z" fill="${C.clay}"/>`, 0, 0, 0.22)}
${inked(`<path d="M0,820 Q960,790 1920,830 M0,950 Q960,930 1920,960" stroke-dasharray="40 30"/>`, 3)}
<!-- dust kicked up behind the wheel -->
${[[430, 840, 46], [360, 812, 34], [300, 848, 28], [250, 820, 20]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.paperShade}" opacity="0.9" filter="url(#wash)"/>${inked(`<path d="M${x - r},${y} Q${x - r},${y - r} ${x},${y - r} Q${x + r},${y - r} ${x + r},${y}"/>`, 3)}`).join('')}
<g transform="translate(560,880) scale(1.08)">
  ${motorbike(0, 0, 1)}
  ${rider()}
</g>
${paperFinish()}
<!-- caption sample -->
<rect x="420" y="935" width="1080" height="92" rx="22" fill="${C.cream}" opacity="0.94"/>
<rect id="hl" x="0" y="0" width="0" height="0" rx="10" fill="${C.gold}"/>
<text id="cap" x="960" y="997" text-anchor="middle" class="cap" font-size="50" fill="${C.ink}">Rent is due on Friday, and he has exactly enough.</text>
`;
const frame1Script = `
const t=document.getElementById('cap'); const s=t.textContent; const i=s.indexOf('Friday');
const a=t.getExtentOfChar(i), b=t.getExtentOfChar(i+5);
const hl=document.getElementById('hl');
hl.setAttribute('x',a.x-8); hl.setAttribute('y',a.y+8); hl.setAttribute('width',b.x+b.width-a.x+16); hl.setAttribute('height',a.height-8);
`;

// ---------- Frame 2: Title card (script row 4): two kinds of seed ----------
const frame2 = () => `
${defs(12)}
${paperBG()}
${glowDisc(960, 560, 520, C.gold, 0.28)}
<text x="960" y="250" text-anchor="middle" class="hand" font-size="46" fill="${C.inkSoft}">Video 02</text>
${inked(`<path d="M820,234 L870,234 M1050,234 L1100,234"/>`, 3)}
<g filter="url(#ink)">
  <text x="960" y="440" text-anchor="middle" class="serif" font-size="150" font-weight="800" fill="${C.ink}">Does God promise</text>
  <text id="l2" x="960" y="620" text-anchor="middle" class="serif" font-size="150" font-weight="800" fill="${C.ink}">to make you <tspan fill="${C.terracotta}">rich?</tspan></text>
</g>
<path id="ul" d="" fill="none" stroke="${C.ochre}" stroke-width="12" stroke-linecap="round" filter="url(#ink)" opacity="0.9"/>
<text x="960" y="770" text-anchor="middle" class="hand" font-size="42" fill="${C.inkSoft}">The prosperity message, heard out fairly and weighed by Scripture</text>
${mangoSeed(300, 880, 1.1, -18)}
<text x="300" y="1010" text-anchor="middle" class="hand" font-size="34" fill="${C.leaf}" font-weight="700">a seed</text>
${seedEnvelope(1620, 880, 0.95, 10)}
<text x="1620" y="1010" text-anchor="middle" class="hand" font-size="34" fill="${C.terracotta}" font-weight="700">a "seed"</text>
${paperFinish()}
`;
const frame2Script = `
const t=document.getElementById('l2'); const s=t.textContent;
const a=t.getExtentOfChar(s.indexOf('rich')), b=t.getExtentOfChar(s.indexOf('rich')+3);
const y=a.y+a.height-14;
document.getElementById('ul').setAttribute('d','M'+(a.x+4)+','+y+' Q'+((a.x+b.x+b.width)/2)+','+(y+12)+' '+(b.x+b.width-4)+','+(y-2));
`;

// ---------- Frame 3: Hebrews 11, same faith, different outcomes (script row 16) ----------
const crown = (x, y) => `${off(`<path d="M${x - 36},${y} L${x - 40},${y - 40} L${x - 18},${y - 18} L${x},${y - 48} L${x + 18},${y - 18} L${x + 40},${y - 40} L${x + 36},${y} Z" fill="${C.gold}"/>`, 3, 3)}${inked(`<path d="M${x - 36},${y} L${x - 40},${y - 40} L${x - 18},${y - 18} L${x},${y - 48} L${x + 18},${y - 18} L${x + 40},${y - 40} L${x + 36},${y} Z"/>`, 3.5)}`;
const frame3 = () => `
${defs(21)}
${paperBG()}
<rect x="0" y="0" width="960" height="${H}" fill="${C.gold}" opacity="0.34" filter="url(#wash)"/>
<rect x="960" y="0" width="960" height="${H}" fill="${C.indigo}" opacity="0.42" filter="url(#wash)"/>
${inked(`<path d="M960,40 Q952,400 964,700 Q958,900 960,1040"/>`, 5)}
<text x="480" y="150" text-anchor="middle" class="hand" font-size="52" font-weight="700" fill="${C.clay}">by faith…</text>
<text x="1440" y="150" text-anchor="middle" class="hand" font-size="52" font-weight="700" fill="${C.indigo}">by faith…</text>
<!-- left: a city won -->
${off(`<path d="M80,740 L80,420 L150,420 L150,380 L210,380 L210,420 L300,420 L300,740 Z M640,740 L640,450 L720,450 L720,410 L780,410 L780,450 L880,450 L880,740 Z" fill="${C.ochre}"/>`, 6, 5, 0.8)}
${inked(`<path d="M80,740 L80,420 L150,420 L150,380 L210,380 L210,420 L300,420 L300,740 M640,740 L640,450 L720,450 L720,410 L780,410 L780,450 L880,450 L880,740"/><path d="M0,740 L940,740"/>`, 4)}
${figure(390, 436, 1.6, { robe: C.terracotta, skin: C.skinB, arms: 'open', mood: 'happy' })}
${crown(470, 450)}
${inked(`<path d="M548,730 L620,712 M560,744 L540,712 M612,734 L706,740" stroke-width="6"/><path d="M612,734 L620,712" stroke-width="3"/>`, 6)}
<text x="480" y="820" text-anchor="middle" class="serif" font-style="italic" font-size="40" fill="${C.ink}">“conquered kingdoms”</text>
<!-- right: destitute in the wilderness -->
${off(`<path d="M1500,740 Q1480,420 1700,400 Q1900,410 1900,740 Z" fill="${C.inkSoft}"/>`, 6, 5, 0.85)}
${off(`<path d="M1560,740 Q1560,520 1690,510 Q1810,520 1810,740 Z" fill="#1B1411"/>`, 0, 0, 0.9)}
${inked(`<path d="M1500,740 Q1480,420 1700,400 Q1900,410 1900,740 M1560,740 Q1560,520 1690,510 Q1810,520 1810,740"/><path d="M980,740 L1920,740"/><path d="M1060,740 Q1080,700 1120,710 Q1140,690 1170,740" />`, 4)}
${figure(1260, 436, 1.6, { robe: '#8A6B4A', skin: C.skinC, arms: 'down', beard: true })}
${inked(`<path d="M1300,740 l10,-18 l10,18 l10,-18 l10,18 l10,-18 l10,18 l10,-18 l10,18 l10,-18 l10,18" stroke-width="3"/>`, 3)}
<text x="1440" y="820" text-anchor="middle" class="serif" font-style="italic" font-size="40" fill="${C.ink}">“destitute, oppressed, and mistreated”</text>
<!-- one gold line of faith joins them -->
<path d="M470,600 C640,460 1260,460 1340,600" fill="none" stroke="${C.gold}" stroke-width="26" opacity="0.6" filter="url(#glow)"/>
${inked(`<path d="M470,600 C640,460 1260,460 1340,600" stroke="${C.ochre}"/>`, 8)}
<rect x="560" y="848" width="800" height="76" rx="18" fill="${C.cream}" opacity="0.95"/>
${inked(`<rect x="560" y="848" width="800" height="76" rx="18"/>`, 3)}
<text x="960" y="900" text-anchor="middle" class="serif" font-weight="800" font-size="46" fill="${C.ink}">Same faith. Different outcomes.</text>
<text x="1860" y="1040" text-anchor="end" class="hand" font-weight="700" font-size="34" fill="${C.terracotta}">Hebrews 11:33, 37–38</text>
${paperFinish()}
`;

// ---------- Frame 4: the real seed, years later (script row 31) ----------
const basket = (x, y) => `${off(`<path d="M${x - 70},${y} L${x + 70},${y} L${x + 54},${y + 66} L${x - 54},${y + 66} Z" fill="${C.ochre}"/>`, 4, 3)}
${[[-40, -8], [-6, -16], [30, -8], [10, 4], [-24, 2]].map(([dx, dy]) => `${off(`<ellipse cx="${x + dx}" cy="${y + dy}" rx="18" ry="22" fill="${MANGO}"/>`, 2, 2)}${inked(`<ellipse cx="${x + dx}" cy="${y + dy}" rx="18" ry="22"/>`, 3)}`).join('')}
${inked(`<path d="M${x - 70},${y} L${x + 70},${y} L${x + 54},${y + 66} L${x - 54},${y + 66} Z M${x - 62},${y + 22} L${x + 62},${y + 22} M${x - 58},${y + 44} L${x + 58},${y + 44}" stroke-width="3.5"/>`, 3.5)}`;
const vignette = (x, y, inner, lbl) => `
<circle cx="${x}" cy="${y}" r="62" fill="${C.cream}" opacity="0.95"/>${inked(`<circle cx="${x}" cy="${y}" r="62"/>`, 3.5)}${inner}
<text x="${x}" y="${y + 100}" text-anchor="middle" class="hand" font-size="30" fill="${C.inkSoft}">${lbl}</text>`;
const frame4 = () => `
${defs(30)}
${paperBG()}
<rect width="${W}" height="900" fill="${C.gold}" opacity="0.18" filter="url(#wash)"/>
<!-- home -->
${off(`<rect x="60" y="520" width="380" height="380" fill="${C.terracotta}"/><path d="M30,530 L250,400 L470,530 Z" fill="${C.inkSoft}"/><rect x="200" y="690" width="96" height="210" fill="${C.indigo}"/>`, 6, 5)}
${inked(`<rect x="60" y="520" width="380" height="380"/><path d="M30,530 L250,400 L470,530 Z"/><path d="M60,450 L440,450" stroke-width="0"/><rect x="200" y="690" width="96" height="210"/><rect x="90" y="590" width="80" height="70"/><path d="M130,590 L130,660 M90,625 L170,625"/>`, 4.5)}
${mangoTree(1260, 900, 1.15)}
<!-- ground -->
<rect x="0" y="900" width="${W}" height="180" fill="${C.clay}" opacity="0.35" filter="url(#wash)"/>
${inked(`<path d="M0,902 Q960,892 1920,906"/>`, 5)}
${daughter(470, 588, 0.95, { arms: 'hold' })}
${basket(536, 744)}
${daniel(650, 340, 1, { arms: 'hold', mood: 'happy', envelope: false })}
${off(`<ellipse cx="868" cy="560" rx="22" ry="28" fill="${MANGO}"/>`, 2, 2)}${inked(`<ellipse cx="868" cy="560" rx="22" ry="28"/>`, 3.5)}
${figure(900, 568, 1.75, { robe: C.indigoLight, skin: C.skinC, arms: 'open', wrap: C.leaf, mood: 'happy' })}
${figure(1560, 640, 1.37, { robe: C.leaf, skin: C.skinA, arms: 'open', mood: 'happy' })}
${off(`<ellipse cx="1556" cy="722" rx="20" ry="25" fill="${MANGO}"/>`, 2, 2)}${inked(`<ellipse cx="1556" cy="722" rx="20" ry="25"/>`, 3)}
<!-- seed to tree, years later -->
${vignette(140, 150, `<g transform="translate(140,152) scale(0.6)">${off(`<ellipse cx="0" cy="0" rx="46" ry="70" fill="#E9D7A8"/>`, 3, 3)}${inked(`<ellipse cx="0" cy="0" rx="46" ry="70"/>`, 5)}</g>`, 'the seed')}
${vignette(320, 150, `${inked(`<path d="M320,196 L320,140 M320,150 Q296,124 282,136 Q300,150 320,150 M320,140 Q346,112 360,126 Q342,142 320,140"/><path d="M286,196 L354,196"/>`, 3.5)}`, 'planted')}
${vignette(500, 150, `${inked(`<path d="M500,204 L500,120 M500,160 Q470,140 462,112 M500,140 Q530,120 538,96"/>`, 4)}${off(`<circle cx="472" cy="112" r="22" fill="${C.leaf}"/><circle cx="530" cy="100" r="24" fill="${C.leaf}"/><circle cx="500" cy="112" r="18" fill="${C.leafLight}"/>`, 2, 2)}`, 'waited')}
${inked(`<path d="M206,150 L250,150 M386,150 L430,150" stroke-width="3"/>`, 3)}
${paperFinish()}
`;

export const frames = [
  { name: 'frame-1-daniel-at-dawn', svg: frame1, script: frame1Script },
  { name: 'frame-2-title-two-seeds', svg: frame2, script: frame2Script },
  { name: 'frame-3-same-faith', svg: frame3 },
  { name: 'frame-4-the-real-seed', svg: frame4 },
];
