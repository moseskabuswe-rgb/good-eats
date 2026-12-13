// Style v2 motion test: video 002, shot 3 (Daniel writes SEED on the envelope).
// Run from explainers/: node videos/002-prosperity-gospel/storyboard/v2/shot03-test.mjs <out.mp4>
// v2 = benchmark findings: full-bleed colour and light, camera close on the character,
// expressive face (eyes, brows, mouth), constant small motion, bold clean outlines.

import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { fontCSS, C, clamp, ease, lerp } from '../../../../brand/kit.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const OUT = process.argv[2] || 'shot03-test.mp4';
const FPS = 24, DUR = 8.5, W = 1920, H = 1080;

const K = {
  ink: '#1E1612', skin: '#7A4E33', skinSh: '#5C3823', skinHi: '#94603F',
  shirt: '#5B7A4A', shirtSh: '#43603A', vest: '#E3A72F', vestSh: '#B9822A', strip: '#F4EBD6',
  kraft: '#D9B77E', kraftSh: '#B8945C', note: '#9DB07A', noteSh: '#7E9461',
  wall: '#4A2E35', wallLo: '#2E1D25', table: '#8C4A2F', tableHi: '#A9603D',
};
const S = (w = 6) => `stroke="${K.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const seg = (t, a, b) => ease((t - a) / (b - a));

function face(t) {
  // gaze, brows, mouth and blink over time
  const look = seg(t, 3.0, 3.35) - seg(t, 5.0, 5.35);           // 0 = down at envelope, 1 = up at photo
  const gx = lerp(-4, 16, look), gy = lerp(12, -8, look);
  const blinkAt = [1.3, 4.1, 6.9];
  const blink = Math.max(...blinkAt.map(b => 1 - clamp(Math.abs(t - b) / 0.08)));
  const open = 1 - blink;
  const lift = lerp(0, 10, look);
  const smile = seg(t, 3.4, 3.9) - seg(t, 5.2, 5.6);             // 0 = set/determined, 1 = soft smile
  const eye = (x) => `
    <ellipse cx="${x}" cy="-58" rx="34" ry="${Math.max(2, 27 * open)}" fill="#FBF5E8" ${S(5)}/>
    ${open > 0.3 ? `<circle cx="${x + gx}" cy="${-58 + gy * open}" r="15" fill="${K.ink}"/><circle cx="${x + gx + 5}" cy="${-64 + gy * open}" r="4.5" fill="#FBF5E8"/>` : ''}
    <path d="M${x - 38},${-58 - 27 * open + 2} Q${x},${-58 - 27 * open - 8} ${x + 38},${-58 - 27 * open + 2}" fill="none" ${S(6)}/>`;
  const brow = (x, dir) => `<path d="M${x - 40},${-104 - lift + (dir < 0 ? 6 : 0) * (1 - look)} Q${x},${-120 - lift} ${x + 40},${-104 - lift + (dir > 0 ? 6 : 0) * (1 - look)}" fill="none" ${S(13)}/>`;
  const mY = 72, mw = lerp(26, 40, smile), mc = lerp(-2, 18, smile);
  const mouth = `<path d="M${-mw},${mY} Q0,${mY + mc} ${mw},${mY}" fill="none" ${S(7)}/>`;
  return { eyes: eye(-62) + eye(62), brows: brow(-62, -1) + brow(62, 1), mouth, look };
}

function daniel(t) {
  const f = face(t);
  const breathe = 1 + 0.008 * Math.sin(t * 2.4);
  const tilt = lerp(3, -2, f.look);                              // head tilts down while writing, up to the photo
  return `
  <g transform="translate(960,500) scale(1.08)">
    <!-- torso -->
    <g transform="scale(1,${breathe.toFixed(4)})">
      <path d="M-300,480 Q-292,200 -140,150 L140,150 Q292,200 300,480 Z" fill="${K.shirt}"/>
      <path d="M60,150 L140,150 Q292,200 300,480 L120,480 Z" fill="${K.shirtSh}"/>
      <path d="M-230,480 Q-220,230 -120,160 L-62,170 L-52,480 Z" fill="${K.vest}"/>
      <path d="M230,480 Q220,230 120,160 L62,170 L52,480 Z" fill="${K.vestSh}"/>
      <path d="M-226,330 L-56,330 L-55,366 L-229,366 Z M226,330 L56,330 L55,366 L229,366 Z" fill="${K.strip}"/>
      <path d="M-300,480 Q-292,200 -140,150 L140,150 Q292,200 300,480" fill="none" ${S()}/>
      <path d="M-230,480 Q-220,230 -120,160 L-62,170 L-52,480 M230,480 Q220,230 120,160 L62,170 L52,480" fill="none" ${S(5)}/>
      <path d="M-62,170 Q0,214 62,170" fill="none" ${S(5)}/>
    </g>
    <!-- neck -->
    <path d="M-50,60 L-50,170 Q0,196 50,170 L50,60 Z" fill="${K.skin}"/>
    <path d="M-50,110 Q0,150 50,110 L50,60 L-50,60 Z" fill="${K.skinSh}"/>
    <path d="M-50,60 L-50,170 M50,60 L50,170" fill="none" ${S()}/>
    <!-- head -->
    <g transform="rotate(${tilt.toFixed(2)} 0 60) translate(0,${lerp(8, -4, f.look).toFixed(1)})">
      <ellipse cx="-152" cy="-40" rx="28" ry="42" fill="${K.skin}" ${S()}/>
      <ellipse cx="152" cy="-40" rx="28" ry="42" fill="${K.skinSh}" ${S()}/>
      <path d="M-152,-80 Q-152,80 -62,124 Q0,146 62,124 Q152,80 152,-80 Q152,-246 0,-248 Q-152,-246 -152,-80 Z" fill="${K.skin}"/>
      <path d="M70,-230 Q152,-200 152,-80 Q152,80 62,124 Q120,40 118,-60 Q114,-170 70,-230 Z" fill="${K.skinSh}" opacity="0.7"/>
      <ellipse cx="-92" cy="10" rx="30" ry="18" fill="${K.skinHi}" opacity="0.55"/>
      <path d="M-152,-80 Q-152,80 -62,124 Q0,146 62,124 Q152,80 152,-80 Q152,-246 0,-248 Q-152,-246 -152,-80 Z" fill="none" ${S(7)}/>
      <path d="M-160,-84 Q-176,-262 0,-272 Q176,-262 160,-84 Q146,-178 64,-192 Q0,-204 -64,-192 Q-146,-178 -160,-84 Z" fill="${K.ink}"/>
      ${[[-90, -222], [-30, -238], [36, -236], [96, -216], [-120, -170], [124, -168]].map(([x, y]) => `<path d="M${x - 10},${y} q10,-8 20,0" fill="none" stroke="#3A2D26" stroke-width="4" stroke-linecap="round"/>`).join('')}
      ${f.brows}
      ${f.eyes}
      <path d="M-6,-24 Q-30,24 -10,34 Q8,40 24,30 Q30,18 20,8" fill="none" ${S(6)}/>
      <path d="M-22,34 Q-2,44 24,32" fill="${K.skinSh}" opacity="0.5"/>
      ${f.mouth}
    </g>
  </g>`;
}

function arm(x1, y1, x2, y2, bend = 0) {
  const mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2 + Math.abs(bend) * 0.4;
  const d = `M${x1},${y1} Q${mx},${my} ${x2},${y2}`;
  return `<path d="${d}" fill="none" stroke="${K.ink}" stroke-width="86" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${K.shirt}" stroke-width="72" stroke-linecap="round"/>`;
}
const TABLE = 760, EY = 776;               // table top, envelope top
function envelopeAndHands(t) {
  const write = clamp((t - 0.6) / 2.2);
  const lx = [-108, -38, 32, 104];
  const shown = Math.floor(write * 4 + 0.001);
  const part = write * 4 - shown;
  const penX = shown < 4 ? lerp(lx[shown] - 20, lx[shown] + 22, part) : lx[3] + 40;
  const penY = shown < 4 ? EY + 90 + 14 * Math.sin(part * Math.PI * 3) : EY + 80;
  const penLift = t > 2.8 ? -40 * seg(t, 2.8, 3.1) : 0;
  const slide = seg(t, 5.6, 7.0);
  const nx = lerp(560, 960, slide), ny = lerp(EY + 70, EY + 14, slide);
  const txt = 'SEED'.split('').map((c, i) => {
    const o = i < shown ? 1 : i === shown ? part : 0;
    return `<text x="${960 + lx[i]}" y="${EY + 132}" text-anchor="middle" class="hand" font-weight="700" font-size="84" fill="${K.ink}" opacity="${o.toFixed(2)}">${c}</text>`;
  }).join('');
  const hx = 960 + penX + 34, hy = penY + 34 + penLift;
  const note = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${r})">
    <rect x="-110" y="-56" width="220" height="112" rx="8" fill="${K.note}" ${S(5)}/>
    <rect x="-96" y="-44" width="192" height="88" rx="6" fill="none" stroke="${K.noteSh}" stroke-width="4"/>
    <circle cx="0" cy="0" r="28" fill="none" stroke="${K.noteSh}" stroke-width="5"/></g>`;
  // notes go behind the envelope front once they slide in
  const notesBehind = slide > 0.55;
  const notes = note(nx, ny, lerp(-8, -3, slide)) + note(nx + 16, ny - 10, lerp(4, 2, slide));
  return `
  <path d="M0,${TABLE} L1920,${TABLE} L1920,1080 L0,1080 Z" fill="${K.table}"/>
  <path d="M0,${TABLE} L1920,${TABLE} L1920,${TABLE + 22} L0,${TABLE + 22} Z" fill="${K.tableHi}"/>
  <path d="M0,${TABLE} L1920,${TABLE}" fill="none" ${S(6)}/>
  ${[780, 860, 930].map((y, i) => `<path d="M${120 + i * 210},${y} q300,-10 600,0 t600,0" fill="none" stroke="#6E3A24" stroke-width="4" opacity="0.6"/>`).join('')}
  ${notesBehind ? notes : ''}
  <rect x="770" y="${EY}" width="380" height="168" rx="6" fill="${K.kraft}" ${S(6)}/>
  <path d="M770,${EY} L960,${EY + 66} L1150,${EY}" fill="${K.kraftSh}" ${S(5)}/>
  ${txt}
  ${notesBehind ? '' : notes}
  <!-- left arm and hand guiding the notes -->
  ${arm(712, 712, nx - 150, ny + 30, -30)}
  <path transform="translate(${nx - 150},${ny + 30})" d="M-40,30 Q-56,-14 -10,-30 L66,-32 Q88,-24 80,-6 L44,0 Q72,10 62,32 Q20,56 -40,30 Z" fill="${K.skin}" ${S(6)}/>
  <!-- right arm, hand and pen -->
  ${arm(1208, 712, hx + 40, hy + 20, 40)}
  <g transform="translate(${hx},${hy})">
    <path d="M-40,-70 L-10,-14" fill="none" stroke="${K.ink}" stroke-width="12" stroke-linecap="round"/>
    <path d="M-30,-40 Q-60,-20 -40,20 Q0,46 50,28 Q80,10 64,-22 Q40,-50 -30,-40 Z" fill="${K.skin}" ${S(6)}/>
    <path d="M-36,-32 Q-14,-14 4,-10" fill="none" ${S(4)}/>
  </g>`;
}

function scene(t, frame) {
  const look = seg(t, 3.0, 3.35) - seg(t, 5.0, 5.35);
  const zoom = 1 + 0.05 * (t / DUR);                              // slow push-in
  const photoGlow = 0.25 + 0.55 * look;
  const lampFlicker = 0.85 + 0.06 * Math.sin(t * 13) + 0.04 * Math.sin(t * 29);
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${Math.floor(frame / 4) % 6}"/>
    <feDisplacementMap in="SourceGraphic" scale="3"/>
  </filter>
  <radialGradient id="lamp" cx="18%" cy="40%" r="70%">
    <stop offset="0%" stop-color="#F7C66A" stop-opacity="${(0.75 * lampFlicker).toFixed(3)}"/>
    <stop offset="45%" stop-color="#D98A3A" stop-opacity="0.25"/>
    <stop offset="100%" stop-color="#2E1D25" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.wallLo}"/><stop offset="1" stop-color="${K.wall}"/></linearGradient>
  <radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="0.45"/></radialGradient>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${frame % 3}"/><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0.10 0"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="22"/></filter>
</defs>
<g transform="translate(960,560) scale(${zoom.toFixed(4)}) translate(-960,-560)">
  <rect width="${W}" height="${H}" fill="url(#wall)"/>
  <!-- night window -->
  <rect x="150" y="120" width="330" height="380" fill="#1B2440" ${S(7)}/>
  <path d="M315,120 L315,500 M150,310 L480,310" fill="none" ${S(6)}/>
  <circle cx="400" cy="200" r="34" fill="#F4EBD6" opacity="0.9"/>
  ${[[200, 170], [260, 240], [420, 400], [210, 420], [360, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#F4EBD6"/>`).join('')}
  <!-- family photo on the wall -->
  <circle cx="1560" cy="300" r="150" fill="#F2C76B" opacity="${photoGlow.toFixed(3)}" filter="url(#soft)"/>
  <g transform="rotate(4 1560 300)">
    <rect x="1440" y="190" width="240" height="210" fill="#F4EBD6" ${S(7)}/>
    <rect x="1462" y="212" width="196" height="150" fill="#D9C49A"/>
    <circle cx="1520" cy="270" r="30" fill="${K.skin}" ${S(4)}/><path d="M1478,362 Q1520,300 1562,362" fill="${C.terracotta}" ${S(4)}/>
    <circle cx="1600" cy="292" r="22" fill="${C.skinA}" ${S(4)}/><circle cx="1582" cy="270" r="11" fill="${K.ink}"/><circle cx="1618" cy="270" r="11" fill="${K.ink}"/><path d="M1572,362 Q1600,320 1628,362" fill="${C.ochre}" ${S(4)}/>
  </g>
  <rect width="${W}" height="${H}" fill="url(#lamp)" style="mix-blend-mode:screen"/>
  <g filter="url(#ink)">
    ${daniel(t)}
    ${envelopeAndHands(t)}
  </g>
  <!-- warm rim light from the lamp side -->
  <rect width="${W}" height="${H}" fill="url(#lamp)" opacity="0.35" style="mix-blend-mode:soft-light"/>
</g>
<rect width="${W}" height="${H}" filter="url(#grain)" style="mix-blend-mode:multiply"/>
<rect width="${W}" height="${H}" fill="url(#vig)"/>
<!-- caption -->
<rect x="170" y="962" width="1580" height="84" rx="22" fill="#FBF5E8" opacity="0.94"/>
<text x="960" y="1016" text-anchor="middle" class="cap" font-size="46" fill="${K.ink}">So Daniel wrote "seed" on an envelope and put the rent money inside.</text>
</svg>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const fs = await import('node:fs'); const os = await import('node:os'); const path = await import('node:path');
const shell = path.join(os.tmpdir(), 'v2-shell.html');
fs.writeFileSync(shell, `<!doctype html><html><head><meta charset="utf-8"><style>${fontCSS} body{margin:0;background:#000}</style></head><body><div id="s"></div><span class="cap">x</span><span class="hand" style="font-weight:700">x</span></body></html>`);
await page.goto('file://' + shell);
await page.evaluate(async () => { await document.fonts.load('700 40px Atkinson'); await document.fonts.load('700 40px Kalam'); await document.fonts.ready; });
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', OUT], { stdio: ['pipe', 'inherit', 'inherit'] });
const N = Math.round(DUR * FPS);
for (let i = 0; i < N; i++) {
  const t = i / FPS;
  await page.evaluate((svg) => { document.getElementById('s').innerHTML = svg; }, scene(t, i));
  if (i === 0) await page.evaluate(() => document.fonts.ready);
  ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 92 }));
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('wrote', OUT, N, 'frames');
