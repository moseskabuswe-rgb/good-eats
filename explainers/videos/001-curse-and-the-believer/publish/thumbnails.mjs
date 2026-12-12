// Thumbnail mock-ups for video 001. Rendered at 1920x1080, exported at 1280x720.
// node tools/render-stills.mjs videos/001-curse-and-the-believer/publish/thumbnails.mjs <outDir>

import { C, W, H, defs, paperBG, paperFinish, inked, swallow, swallowPerched, ruth, figure } from '../../../brand/kit.mjs';

const glow = (x, y, r, col = C.gold, o = 0.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${o}" filter="url(#glow)"/>`;

// A: the question itself, huge, with the swallow sitting on the "?"
const thumbA = () => `
${defs(9)}${paperBG()}
${glow(960, 560, 520, C.gold, 0.35)}
<g filter="url(#ink)">
  <text x="960" y="470" text-anchor="middle" class="serif" font-size="220" font-weight="900" fill="${C.ink}">Can a <tspan fill="${C.terracotta}">curse</tspan></text>
  <text id="l2" x="960" y="720" text-anchor="middle" class="serif" font-size="220" font-weight="900" fill="${C.ink}">touch a believer?</text>
</g>
<path id="ul" d="" fill="none" stroke="${C.ochre}" stroke-width="18" stroke-linecap="round" filter="url(#ink)"/>
<g id="perch">${swallowPerched(0, 0, 2.1, true)}</g>
${paperFinish()}`;
const scriptA = `
const t=document.getElementById('l2'), s=t.textContent, q=t.getExtentOfChar(s.length-1);
document.getElementById('perch').setAttribute('transform','translate('+(q.x+q.width*0.55)+','+(q.y+40)+')');
const a=t.getExtentOfChar(s.indexOf('believer')), b=t.getExtentOfChar(s.indexOf('believer')+7), y=a.y+a.height-6;
document.getElementById('ul').setAttribute('d','M'+a.x+','+(y+8)+' Q'+((a.x+b.x+b.width)/2)+','+(y-10)+' '+(b.x+b.width)+','+(y+6));`;

// B: night, Ruth's worried face, the swallow circling: "Can a curse touch YOU?"
const thumbB = () => `
${defs(5)}<rect width="${W}" height="${H}" fill="${C.indigo}"/>
${glow(1480, 520, 460, C.gold, 0.55)}
<ellipse cx="1480" cy="380" rx="330" ry="170" fill="none" stroke="${C.cream}" stroke-width="5" stroke-dasharray="6 22" stroke-linecap="round" opacity="0.6" filter="url(#ink)"/>
${ruth(1090, 120, 2.6, 'worried')}
${swallow(1180, 270, 2.6, -60)}
<g filter="url(#ink)">
  <text x="90" y="330" class="serif" font-size="190" font-weight="900" fill="${C.cream}">Can a</text>
  <text x="90" y="560" class="serif" font-size="230" font-weight="900" fill="${C.gold}">curse</text>
  <text x="90" y="790" class="serif" font-size="190" font-weight="900" fill="${C.cream}">touch</text>
  <text x="90" y="1000" class="serif" font-size="190" font-weight="900" fill="${C.cream}">YOU?</text>
</g>
${paperFinish()}`;

// C: the answer as a picture: Ruth in a circle of light, the swallow bouncing off
const thumbC = () => `
${defs(13)}${paperBG()}
${glow(1400, 560, 420, C.gold, 0.6)}
<circle cx="1400" cy="560" r="380" fill="none" stroke="${C.ochre}" stroke-width="14" filter="url(#ink)"/>
${figure(1270, 230, 2.6, { robe: C.terracotta, skin: C.skinA, wrap: C.ochre, mood: 'happy' })}
${inked(`<path d="M1060,300 l-40,-30 M1050,340 l-60,-5 M1075,260 l-20,-50" stroke="${C.ochre}"/>`, 10)}
${swallow(940, 250, 2.6, -40)}
<g filter="url(#ink)">
  <text x="80" y="420" class="serif" font-size="200" font-weight="900" fill="${C.ink}">Can a</text>
  <text x="80" y="640" class="serif" font-size="200" font-weight="900" fill="${C.terracotta}">curse</text>
  <text x="80" y="860" class="serif" font-size="200" font-weight="900" fill="${C.ink}">touch me?</text>
</g>
${paperFinish()}`;

export const frames = [
  { name: 'thumb-A-the-question', svg: thumbA, script: scriptA },
  { name: 'thumb-B-touch-you', svg: thumbB },
  { name: 'thumb-C-the-answer', svg: thumbC },
];
