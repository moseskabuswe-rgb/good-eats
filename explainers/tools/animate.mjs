// Animation engine: renders a video's scenes frame by frame in headless Chromium and
// encodes with ffmpeg. Scenes are plain functions of time that return SVG.
//
//   node tools/animate.mjs videos/<id> [--format wide|vertical] [--workers 4] [--fps 24]
//        [--from s] [--to s] [--stills 12.5,40] [--out path.mp4]
//
// The video folder needs scenes.mjs and build/timeline.json + build/mix.wav (see README).

import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { fontCSS, setTextures, defs, C, W, H, clamp } from '../brand/kit.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');

// ---------- args ----------
const argv = process.argv.slice(2);
const videoDir = path.resolve(argv[0]);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i > 0 ? argv[i + 1] : d; };
const format = opt('format', 'wide');
const FPS = Number(opt('fps', 24));
const WORKERS = Number(opt('workers', 4));
const stills = opt('stills', null);
const build = path.join(videoDir, 'build');
const VW = format === 'vertical' ? 1080 : W, VH = format === 'vertical' ? 1920 : H;

const timeline = JSON.parse(fs.readFileSync(path.join(build, 'timeline.json'), 'utf8'));
const scenes = await import(pathToFileURL(path.join(videoDir, 'scenes.mjs')).href);

// ---------- paper textures, rendered once ----------
async function makeTextures(browser) {
  const out = {};
  for (const [name, filter] of [['fibres', 'fibres'], ['grain', 'grain']]) {
    const file = path.join(build, `tex-${name}.png`);
    if (!fs.existsSync(file)) {
      const page = await browser.newPage({ viewport: { width: W, height: H } });
      await page.setContent(`<style>html,body{margin:0;background:transparent}</style><svg width="${W}" height="${H}">${defs(3)}<rect width="${W}" height="${H}" filter="url(#${filter})"/></svg>`);
      await page.screenshot({ path: file, omitBackground: true });
      await page.close();
    }
    out[name] = pathToFileURL(file).href;
  }
  setTextures(out);
}

// ---------- wide timeline: which shot is on screen at time T ----------
const rowStart = (r) => timeline.rows.find((x) => x.row === r).start;
const rowEnd = (r) => timeline.rows.find((x) => x.row === r).end;
const partStarts = timeline.parts.slice(1).map((p) => p.start);
// a shot that opens a part cuts while the transition fully covers the screen
const isPartStart = (T) => partStarts.some((p) => Math.abs(p - T) < 0.01);
const shots = scenes.shots.map((s, i) => ({ ...s, start: i === 0 ? 0 : rowStart(s.from) - (s.lead ?? (isPartStart(rowStart(s.from)) ? 0.6 : 0.25)) }));
shots.forEach((s, i) => { s.end = i + 1 < shots.length ? shots[i + 1].start : timeline.duration; });
const XFADE = 0.35;

function renderShot(s, T, frame) {
  const ctx = {
    t: T - s.start, d: s.end - s.start, T, frame,
    seed: 3 + (Math.floor(frame / 4) % 3) + (s.seed || 0),
    row: (r) => rowStart(r) - s.start, rowEnd: (r) => rowEnd(r) - s.start,
    // time (relative to shot start) of the first word in row r that contains `text`
    word: (r, text) => {
      const row = timeline.rows.find((x) => x.row === r);
      const w = row.words.find((x) => x.w.toLowerCase().replace(/[^a-z0-9']/g, '').includes(text.toLowerCase()));
      return (w ? w.s : row.start) - s.start;
    },
  };
  return s.render(ctx);
}

function wideFrame(T, frame) {
  const i = shots.findIndex((s) => T >= s.start && T < s.end);
  const s = shots[Math.max(0, i)];
  let svg = renderShot(s, T, frame);
  // quick dissolve from the previous shot, unless a part transition covers the cut
  const prev = shots[i - 1];
  const nearPart = partStarts.some((p) => Math.abs(p - s.start) < 2.5);
  if (prev && !nearPart && T - s.start < XFADE) {
    svg = `<g>${renderShot(prev, T, frame)}</g><g opacity="${((T - s.start) / XFADE).toFixed(3)}">${svg}</g>`;
  }
  // part transition drawn by the video's own transition() over the gap
  partStarts.forEach((p, k) => {
    const a = p - 1.7, b = p + 0.5;
    if (T >= a && T <= b && scenes.transition) svg += scenes.transition((T - a) / (b - a), { frame, T, part: k + 2 });
  });
  return svg;
}

function captionAt(T) {
  const c = timeline.captions.find((x) => T >= x.start - 0.05 && T < x.end);
  if (!c) return null;
  let active = -1;
  c.words.forEach((w, i) => { if (T >= w.s - 0.03) active = i; });
  return { words: c.words.map((w) => w.w), active };
}

// ---------- vertical cut: spans of the wide timeline, re-framed ----------
let vSpans = null, vDuration = 0;
if (format === 'vertical') {
  const OUTRO = 3.0;
  let v = 0.4;
  vSpans = scenes.vertical.clips.map((c) => {
    const a = rowStart(c.rows[0]) - 0.35, b = rowEnd(c.rows[c.rows.length - 1]) + 0.5;
    const span = { ...c, a, b, v0: v, v1: v + (b - a) };
    v = span.v1 + 0.15;
    return span;
  });
  vDuration = v + OUTRO;
}
function verticalFrame(V, frame) {
  const sp = vSpans.find((s) => V >= s.v0 && V < s.v1);
  const header = scenes.vertical.header;
  const bg = `<rect width="1080" height="1920" fill="${C.paper}"/><image href="${'TEX_FIBRES'}" width="1920" height="1080" transform="rotate(90) translate(0,-1080)"/>`;
  let mid = '';
  if (sp) {
    const T = sp.a + (V - sp.v0);
    const sc = sp.scale || 0.9, fx = sp.focusX ?? 960;
    const tx = 540 - fx * sc, ty = 380 + (1000 - H * sc) / 2;
    const fadeIn = clamp((V - sp.v0) / 0.3), fadeOut = clamp((sp.v1 - V) / 0.3);
    mid = `<svg x="0" y="0" width="1080" height="1920"><g opacity="${Math.min(fadeIn, fadeOut).toFixed(3)}" transform="translate(${tx},${ty}) scale(${sc})">
      <clipPath id="vclip"><rect x="${fx - 540 / sc}" y="0" width="${1080 / sc}" height="${H}"/></clipPath>
      <g clip-path="url(#vclip)">${wideFrame(T, frame)}</g></g></svg>`;
  } else if (V >= vSpans[vSpans.length - 1].v1) {
    const o = clamp((V - vSpans[vSpans.length - 1].v1) / 0.5);
    mid = `<g opacity="${o}">${scenes.vertical.outro()}</g>`;
  }
  return `${defs(3 + (Math.floor(frame / 4) % 3))}${bg}${mid}${sp && sp.noHeader ? '' : header()}`;
}
function vCaptionAt(V) {
  const sp = vSpans.find((s) => V >= s.v0 && V < s.v1);
  return sp ? captionAt(sp.a + (V - sp.v0)) : null;
}

// ---------- page ----------
const CAP = format === 'vertical'
  ? { y: 1560, size: 64, maxW: 940, box: true }
  : { y: 997, size: 50, maxW: 1700, box: true };
const pageHTML = `<!doctype html><html><head><meta charset="utf-8"><style>${fontCSS}</style></head><body>
<svg id="root" xmlns="http://www.w3.org/2000/svg" width="${VW}" height="${VH}" viewBox="0 0 ${VW} ${VH}"></svg>
<script>
const NS='http://www.w3.org/2000/svg', CAP=${JSON.stringify(CAP)};
window.draw = (svg, cap) => {
  const root = document.getElementById('root');
  root.innerHTML = svg;
  if (!cap) return;
  const g = document.createElementNS(NS, 'g');
  const box = document.createElementNS(NS, 'rect'), hl = document.createElementNS(NS, 'rect');
  const tx = document.createElementNS(NS, 'text');
  tx.setAttribute('class', 'cap'); tx.setAttribute('font-size', CAP.size); tx.setAttribute('fill', '${C.ink}');
  tx.setAttribute('text-anchor', 'middle');
  g.append(box, hl, tx); root.append(g);
  // break into lines that fit
  const lines = [[]]; let idx = 0;
  const probe = document.createElementNS(NS, 'text'); probe.setAttribute('class','cap'); probe.setAttribute('font-size', CAP.size); root.append(probe);
  cap.words.forEach((w, i) => {
    const cur = lines[lines.length - 1];
    probe.textContent = cur.map(x => x.w).concat(w).join(' ');
    if (cur.length && probe.getComputedTextLength() > CAP.maxW) lines.push([]);
    lines[lines.length - 1].push({ w, i });
  });
  probe.remove();
  const lh = CAP.size * 1.25, y0 = CAP.y - (lines.length - 1) * lh;
  let maxw = 0;
  lines.forEach((ln, li) => {
    const ts = document.createElementNS(NS, 'tspan');
    ts.setAttribute('x', ${VW} / 2); ts.setAttribute('y', y0 + li * lh);
    ts.textContent = ln.map(x => x.w).join(' ');
    tx.append(ts);
  });
  const bb = tx.getBBox();
  box.setAttribute('x', bb.x - 30); box.setAttribute('y', bb.y - 14); box.setAttribute('width', bb.width + 60); box.setAttribute('height', bb.height + 28);
  box.setAttribute('rx', 22); box.setAttribute('fill', '${C.cream}'); box.setAttribute('opacity', 0.94);
  // highlight the active word
  if (cap.active >= 0) {
    let charIdx = 0, found = null;
    const all = tx.textContent; // tspans concatenate without separators
    let pos = 0;
    lines.forEach(ln => ln.forEach((x, k) => {
      if (x.i === cap.active) found = pos;
      pos += x.w.length + (k < ln.length - 1 ? 1 : 0);
    }));
    if (found !== null) {
      const w = cap.words[cap.active].replace(/[^\\w']+$/, '');
      const a = tx.getExtentOfChar(found), b = tx.getExtentOfChar(found + Math.max(0, w.length - 1));
      hl.setAttribute('x', a.x - 7); hl.setAttribute('y', a.y + CAP.size * 0.14);
      hl.setAttribute('width', b.x + b.width - a.x + 14); hl.setAttribute('height', a.height - CAP.size * 0.12);
      hl.setAttribute('rx', 10); hl.setAttribute('fill', '${C.gold}');
    }
  }
};
</script></body></html>`;

// ---------- render ----------
const browser = await chromium.launch();
await makeTextures(browser);
const htmlPath = path.join(build, `page-${format}.html`);
fs.writeFileSync(htmlPath, pageHTML);
const fibresURL = pathToFileURL(path.join(build, 'tex-fibres.png')).href;

const total = format === 'vertical' ? vDuration : timeline.duration;
const frameSVG = (f) => {
  const T = f / FPS;
  if (format === 'vertical') return [verticalFrame(T, f).replace('TEX_FIBRES', fibresURL), vCaptionAt(T)];
  return [wideFrame(T, f), captionAt(T)];
};

async function openPage() {
  const page = await browser.newPage({ viewport: { width: VW, height: VH } });
  await page.goto(pathToFileURL(htmlPath).href);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

if (stills) {
  const page = await openPage();
  fs.mkdirSync(path.join(build, 'stills'), { recursive: true });
  for (const s of stills.split(',').map(Number)) {
    const f = Math.round(s * FPS);
    const [svg, cap] = frameSVG(f);
    await page.evaluate(([a, b]) => window.draw(a, b), [svg, cap]);
    await page.evaluate(() => document.fonts.ready);
    const file = path.join(build, 'stills', `${format}-${s.toFixed(1)}.png`);
    await page.screenshot({ path: file });
    console.log(file);
  }
  await browser.close();
  process.exit(0);
}

const f0 = Math.round(Number(opt('from', 0)) * FPS);
const f1 = Math.round(Math.min(Number(opt('to', total)), total) * FPS);
const per = Math.ceil((f1 - f0) / WORKERS);
const tmp = path.join(build, `chunks-${format}`);
fs.mkdirSync(tmp, { recursive: true });
const started = Date.now();
let done = 0;

async function worker(w) {
  const a = f0 + w * per, b = Math.min(f1, a + per);
  if (a >= b) return null;
  const out = path.join(tmp, `chunk-${String(w).padStart(2, '0')}.mp4`);
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const page = await openPage();
  for (let f = a; f < b; f++) {
    const [svg, cap] = frameSVG(f);
    await page.evaluate(([s, c]) => window.draw(s, c), [svg, cap]);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (++done % 240 === 0) {
      const el = (Date.now() - started) / 1000;
      console.log(`${done}/${f1 - f0} frames, ${el.toFixed(0)}s elapsed, ~${((f1 - f0 - done) * el / done / 60).toFixed(1)} min left`);
    }
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await page.close();
  return out;
}

const chunks = (await Promise.all(Array.from({ length: WORKERS }, (_, w) => worker(w)))).filter(Boolean);
await browser.close();
const list = path.join(tmp, 'list.txt');
fs.writeFileSync(list, chunks.map((c) => `file '${c}'`).join('\n'));
const silent = path.join(build, `video-${format}-silent.mp4`);
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', silent]);
console.log(`rendered ${silent} in ${((Date.now() - started) / 60000).toFixed(1)} min`);

// vertical: write the span list so the audio can be cut to match
if (format === 'vertical') {
  fs.writeFileSync(path.join(build, 'vertical-spans.json'), JSON.stringify({ duration: vDuration, spans: vSpans.map(({ a, b, v0, v1 }) => ({ a, b, v0, v1 })) }, null, 1));
}
