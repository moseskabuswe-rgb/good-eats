// Render still frames (SVG compositions) to PNG with headless Chromium.
// Usage: node tools/render-stills.mjs <path/to/frames.mjs> <outDir> [scale]
// A frames module exports `frames`: [{ name, width?, height?, svg: () => string, script?: string }]

import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { fontCSS, W, H } from '../brand/kit.mjs';

// Playwright: a local install if present, otherwise a global one (NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright');

const [, , modPath, outDir, scaleArg] = process.argv;
if (!modPath || !outDir) {
  console.error('usage: node tools/render-stills.mjs <frames.mjs> <outDir> [scale]');
  process.exit(1);
}
const scale = Number(scaleArg || 1);
const { frames } = await import(pathToFileURL(path.resolve(modPath)).href);
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
for (const f of frames) {
  const w = f.width || W, h = f.height || H;
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fontCSS}</style></head>
<body><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${f.svg()}</svg>
<script>window.__layout = () => { ${f.script || ''} };</script></body></html>`;
  const htmlPath = path.join(outDir, `${f.name}.html`);
  fs.writeFileSync(htmlPath, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.goto(pathToFileURL(path.resolve(htmlPath)).href);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.__layout()); // layout scripts measure text, so run after fonts load
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(outDir, `${f.name}.png`) });
  await page.close();
  console.log('rendered', f.name);
}
await browser.close();
