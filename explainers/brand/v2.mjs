// Style v2 kit: full-bleed colour and light, close framing, expressive character rig.
// See research/animation-benchmark.md for why. The v1 kit (kit.mjs) still holds fonts and helpers.

export const K = {
  ink: '#1E1612', cream: '#FBF5E8', paper: '#F1E6D0',
  skinA: '#5A3825', skinAsh: '#432817', skinB: '#7A4E33', skinBsh: '#5C3823', skinC: '#3F271A', skinCsh: '#2C1A10', skinD: '#9A6A45', skinDsh: '#7A5033',
  leaf: '#5B7A4A', leafSh: '#43603A', leafHi: '#8FA66F',
  ochre: '#E3A72F', ochreSh: '#B9822A', gold: '#F2C76B',
  terra: '#C0582F', terraSh: '#97431F', clay: '#8C4A2F', clayHi: '#A9603D',
  indigo: '#2D3B63', indigoSh: '#1F2946', sky: '#7FB4C9',
  kraft: '#D9B77E', kraftSh: '#B8945C', note: '#9DB07A', noteSh: '#7E9461', mango: '#F0A532', mangoSh: '#D9782A',
  grey: '#8C8378', greySh: '#6B635A',
};
export const shade = { [K.skinA]: K.skinAsh, [K.skinB]: K.skinBsh, [K.skinC]: K.skinCsh, [K.skinD]: K.skinDsh };

export const S = (w = 6, c = K.ink) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const lerp = (a, b, p) => a + (b - a) * p;

// ---------- head rig ----------
// Head centred at (0,0): about 310 wide, 400 tall with hair. Chin at y=146.
// gx, gy: pupil offset; open: 0..1 eyelids; lift: brow raise; worry: inner brow raise (0..1);
// smile: -1 (frown) .. 1 (smile); talk: 0..1 mouth open; hair: short | puffs | wrap | grey; beard: bool
export const head = ({ skin = K.skinB, gx = 0, gy = 0, open = 1, lift = 0, worry = 0, smile = 0, talk = 0, hair = 'short', hairC = K.ink, wrapC = K.ochre, beard = false, earrings = null, lashes = false } = {}) => {
  const sh = shade[skin] || skin;
  const eye = (x, side) => `
    <ellipse cx="${x}" cy="-58" rx="34" ry="${Math.max(2, 27 * open)}" fill="${K.cream}" ${S(5)}/>
    ${open > 0.3 ? `<circle cx="${x + gx}" cy="${-58 + gy * open}" r="15" fill="${K.ink}"/><circle cx="${x + gx + 5}" cy="${-64 + gy * open}" r="4.5" fill="${K.cream}"/>` : ''}
    <path d="M${x - 38},${-56 - 27 * open} Q${x},${-66 - 27 * open} ${x + 38},${-56 - 27 * open}" fill="none" ${S(6)}/>
    ${lashes && open > 0.3 ? `<path d="M${x + side * 34},${-62 - 22 * open} l${side * 14},-10" fill="none" ${S(5)}/>` : ''}`;
  const brow = (x, side) => {
    const inner = x - side * 40, outer = x + side * 40;
    const yIn = -104 - lift - worry * 16, yOut = -104 - lift + worry * 6;
    return `<path d="M${inner},${yIn} Q${x},${-120 - lift - worry * 4} ${outer},${yOut}" fill="none" ${S(13)}/>`;
  };
  const mw = 30 + 10 * Math.max(0, smile), mc = 22 * smile, my = 74;
  const mouth = talk > 0.05
    ? `<path d="M${-mw},${my} Q0,${my + mc - 4} ${mw},${my} Q${mw * 0.6},${my + 16 + 34 * talk + mc * 0.5} 0,${my + 18 + 36 * talk + mc * 0.5} Q${-mw * 0.6},${my + 16 + 34 * talk + mc * 0.5} ${-mw},${my} Z" fill="#5A1F1A" ${S(6)}/>
       <path d="M${-mw * 0.5},${my + 10 + 30 * talk} Q0,${my + 2 + 20 * talk} ${mw * 0.5},${my + 10 + 30 * talk}" fill="#C0584A" stroke="none"/>`
    : `<path d="M${-mw},${my} Q0,${my + mc} ${mw},${my}" fill="none" ${S(7)}/>`;
  const FACE = 'M-152,-80 Q-152,80 -62,124 Q0,146 62,124 Q152,80 152,-80 Q152,-246 0,-248 Q-152,-246 -152,-80 Z';
  const hairBack = {
    short: '',
    grey: '',
    puffs: `<circle cx="-150" cy="-200" r="88" fill="${hairC}" ${S(6)}/><circle cx="150" cy="-200" r="88" fill="${hairC}" ${S(6)}/>`,
    wrap: `<path d="M-170,-110 Q-200,-330 0,-350 Q200,-330 170,-110 Q100,-170 0,-172 Q-100,-170 -170,-110 Z" fill="${wrapC}" ${S(7)}/>
           <path d="M120,-300 Q230,-330 220,-220 Q190,-250 140,-240 Z" fill="${wrapC}" ${S(6)}/>`,
  }[hair] || '';
  const hairFront = {
    short: `<path d="M-160,-84 Q-176,-262 0,-272 Q176,-262 160,-84 Q146,-178 64,-192 Q0,-204 -64,-192 Q-146,-178 -160,-84 Z" fill="${hairC}"/>
            ${[[-90, -222], [-30, -238], [36, -236], [96, -216], [-120, -170], [124, -168]].map(([x, y]) => `<path d="M${x - 10},${y} q10,-8 20,0" fill="none" stroke="#3A2D26" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
    grey: `<path d="M-160,-84 Q-176,-262 0,-272 Q176,-262 160,-84 Q146,-178 64,-192 Q0,-204 -64,-192 Q-146,-178 -160,-84 Z" fill="#D8D2C6" ${S(5)}/>`,
    puffs: `<path d="M-158,-90 Q-170,-258 0,-266 Q170,-258 158,-90 Q140,-176 60,-190 Q0,-200 -60,-190 Q-140,-176 -158,-90 Z" fill="${hairC}"/>`,
    wrap: `<path d="M-162,-96 Q-150,-196 0,-200 Q150,-196 162,-96 Q110,-150 0,-152 Q-110,-150 -162,-96 Z" fill="${wrapC}" ${S(6)}/>
           <path d="M-120,-150 Q0,-178 120,-150 M-90,-250 Q0,-276 90,-250" fill="none" stroke="${K.ink}" stroke-width="4" opacity="0.5"/>`,
  }[hair] || '';
  return `
  ${hairBack}
  <ellipse cx="-152" cy="-40" rx="28" ry="42" fill="${skin}" ${S()}/>
  <ellipse cx="152" cy="-40" rx="28" ry="42" fill="${sh}" ${S()}/>
  ${earrings ? `<circle cx="-156" cy="6" r="12" fill="none" stroke="${earrings}" stroke-width="7"/><circle cx="156" cy="6" r="12" fill="none" stroke="${earrings}" stroke-width="7"/>` : ''}
  <path d="${FACE}" fill="${skin}"/>
  <path d="M70,-230 Q152,-200 152,-80 Q152,80 62,124 Q120,40 118,-60 Q114,-170 70,-230 Z" fill="${sh}" opacity="0.7"/>
  <ellipse cx="-92" cy="10" rx="30" ry="18" fill="#C9705A" opacity="0.35"/>
  ${beard ? `<path d="M-150,-20 Q-150,150 0,178 Q150,150 150,-20 Q120,90 60,96 Q0,60 -60,96 Q-120,90 -150,-20 Z" fill="${hair === 'grey' ? '#D8D2C6' : K.ink}" ${S(5)}/>` : ''}
  <path d="${FACE}" fill="none" ${S(7)}/>
  ${hairFront}
  ${brow(-62, -1)}${brow(62, 1)}
  ${eye(-62, -1)}${eye(62, 1)}
  <path d="M-6,-24 Q-30,24 -10,34 Q8,40 24,30 Q30,18 20,8" fill="none" ${S(6)}/>
  ${mouth}`;
};

// ---------- limbs ----------
export const limb = (pts, color, w = 72) => {
  const path = pts.length === 3 ? `M${pts[0]} Q${pts[1]} ${pts[2]}` : 'M' + pts.map(p => p.join(',')).join(' L');
  return `<path d="${path}" fill="none" stroke="${K.ink}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${path}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
export const hand = (x, y, skin, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${skin}" ${S(6)}/>`;

// ---------- full body (chibi proportions) ----------
// Local origin: centre of head. Feet at about y=880. Scale 0.5 gives a ~560 px figure.
// outfit: { kind: 'shirt' | 'dress' | 'robe', color, shade, vest, dots }
// hands: [[lx,ly],[rx,ry]] hand positions; legs: 'stand' | 'sitR' (seated, facing right)
export const body = ({ skin = K.skinB, outfit = {}, hands = [[-190, 500], [190, 500]], legs = 'stand', headOpts = {}, headTilt = 0, headY = 0, holdR = '', holdL = '', pants = K.indigo } = {}) => {
  const o = { kind: 'shirt', color: K.leaf, shade: K.leafSh, vest: false, dots: null, ...outfit };
  const torso = o.kind === 'shirt'
    ? `<path d="M-150,560 Q-160,260 -110,196 L110,196 Q160,260 150,560 Z" fill="${o.color}" ${S(7)}/>
       <path d="M40,196 L110,196 Q160,260 150,560 L60,560 Z" fill="${o.shade}"/>
       ${o.vest ? `<path d="M-146,560 Q-150,280 -96,204 L-46,214 L-40,560 Z" fill="${K.ochre}" ${S(5)}/><path d="M146,560 Q150,280 96,204 L46,214 L40,560 Z" fill="${K.ochreSh}" ${S(5)}/><path d="M-148,420 L-42,420 L-42,448 L-149,448 Z M148,420 L42,420 L42,448 L149,448 Z" fill="${K.cream}"/>` : ''}
       <path d="M-150,560 Q-160,260 -110,196 L110,196 Q160,260 150,560" fill="none" ${S(7)}/>`
    : `<path d="M-110,196 Q-180,260 -190,600 L-230,${o.kind === 'robe' ? 880 : 840} L230,${o.kind === 'robe' ? 880 : 840} L190,600 Q180,260 110,196 Z" fill="${o.color}" ${S(7)}/>
       <path d="M60,196 L110,196 Q180,260 190,600 L230,${o.kind === 'robe' ? 880 : 840} L110,${o.kind === 'robe' ? 880 : 840} Z" fill="${o.shade}" opacity="0.8"/>
       ${o.dots ? Array.from({ length: 22 }, (_, i) => `<circle cx="${-150 + (i * 67) % 300}" cy="${260 + (i * 113) % 560}" r="${i % 3 ? 9 : 13}" fill="${o.dots}"/>`).join('') : ''}
       <path d="M-110,196 Q-180,260 -190,600 L-230,${o.kind === 'robe' ? 880 : 840} L230,${o.kind === 'robe' ? 880 : 840} L190,600 Q180,260 110,196 Z" fill="none" ${S(7)}/>`;
  const legsSvg = legs === 'sitR'
    ? `${limb([[-40, 560], [180, 590], [150, 820]], pants, 84)}<ellipse cx="180" cy="840" rx="64" ry="26" fill="${K.ink}"/>`
    : o.kind === 'shirt'
      ? `<path d="M-148,556 L-136,860 L-24,860 L-8,640 L8,640 L24,860 L136,860 L148,556 Z" fill="${pants}" ${S(7)}/>
         <path d="M8,640 L24,860 L136,860 L148,556 L60,556 Z" fill="#000" opacity="0.15"/>
         <ellipse cx="-86" cy="874" rx="72" ry="26" fill="${K.ink}"/><ellipse cx="86" cy="874" rx="72" ry="26" fill="${K.ink}"/>`
      : o.kind === 'dress'
        ? `${limb([[-70, 840], [-70, 870]], skin, 40)}${limb([[70, 840], [70, 870]], skin, 40)}<ellipse cx="-74" cy="884" rx="50" ry="20" fill="${K.ink}"/><ellipse cx="74" cy="884" rx="50" ry="20" fill="${K.ink}"/>`
        : `<ellipse cx="-80" cy="890" rx="56" ry="20" fill="${K.clay}" ${S(5)}/><ellipse cx="80" cy="890" rx="56" ry="20" fill="${K.clay}" ${S(5)}/>`;
  const sleeve = o.kind === 'shirt' ? o.color : o.color;
  const [hl, hr] = hands;
  const arm = (sx, h, side) => {
    const mx = (sx + h[0]) / 2 + side * 40, my = (230 + h[1]) / 2 + 20;
    return limb([[sx, 230], [mx, my], h], sleeve, 62) + hand(h[0], h[1], skin, 30);
  };
  return `
  ${legsSvg}
  ${torso}
  <path d="M-44,120 L-44,206 Q0,226 44,206 L44,120 Z" fill="${skin}" ${S(6)}/>
  ${holdL}${arm(-118, hl, -1)}
  <g transform="translate(0,${headY}) rotate(${headTilt} 0 130)">${head({ skin, ...headOpts })}</g>
  ${arm(118, hr, 1)}${holdR}`;
};

// ---------- scene helpers ----------
export const sceneDefs = (frame = 0) => `
<defs>
  <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${Math.floor(frame / 4) % 6}"/>
    <feDisplacementMap in="SourceGraphic" scale="3"/>
  </filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${frame % 3}"/><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0.10 0"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="24"/></filter>
  <filter id="softer"><feGaussianBlur stdDeviation="60"/></filter>
  <radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.4"/></radialGradient>
</defs>`;
export const linear = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
export const radial = (id, stops, cx = '50%', cy = '50%', r = '50%') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
export const finish = () => `<rect width="1920" height="1080" filter="url(#grain)" style="mix-blend-mode:multiply"/><rect width="1920" height="1080" fill="url(#vig)"/>`;
export const caption = (text, hiWord) => `
<rect id="capbox" x="0" y="962" width="0" height="84" rx="22" fill="${K.cream}" opacity="0.94"/>
<rect id="hl" x="0" y="0" width="0" height="0" rx="10" fill="${K.gold}"/>
<text id="cap" x="960" y="1018" text-anchor="middle" class="cap" font-size="46" fill="${K.ink}">${text}</text>`;
// layout script: size the caption box and the highlight around one word
export const captionScript = (hiWord) => `
const t=document.getElementById('cap'); const bb=t.getBBox(); const box=document.getElementById('capbox');
box.setAttribute('x',bb.x-40); box.setAttribute('width',bb.width+80);
const s=t.textContent; const i=s.indexOf(${JSON.stringify(hiWord || '')});
if(i>=0){const a=t.getExtentOfChar(i), b=t.getExtentOfChar(i+${(hiWord || '').length - 1}); const hl=document.getElementById('hl');
hl.setAttribute('x',a.x-8); hl.setAttribute('y',a.y+6); hl.setAttribute('width',b.x+b.width-a.x+16); hl.setAttribute('height',a.height-6);}`;
