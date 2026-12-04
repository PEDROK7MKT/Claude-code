#!/usr/bin/env node
// Exporta a logo da FH Vistorias em PNG de alta resolução para uso fora do site
// (portfólio, apresentações, redes). Saída em ./brand/.
//   node tools/render-logo.mjs
// Requer: Playwright (Chromium) e ImageMagick (`convert`).
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'brand');
mkdirSync(OUT, { recursive: true });
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }

const font = (f) => `data:font/woff2;base64,${readFileSync(join(ROOT, 'public/assets/fonts', f)).toString('base64')}`;
const css = `@font-face{font-family:"BI";font-style:italic;font-weight:800;src:url(${font('barlow-latin-800-italic.woff2')})}
@font-face{font-family:"BC";font-weight:800;src:url(${font('barlow-condensed-latin-800-normal.woff2')})}
*{margin:0;box-sizing:border-box}html,body{background:transparent}
.wrap{display:inline-block;padding:40px}
.logo{display:inline-flex;align-items:baseline;gap:.06em;line-height:1;white-space:nowrap;font-size:200px}
.fh{font:italic 800 1.62em/1 "BI";letter-spacing:-.04em}
.v{font:700 1.5em/1 Arial,Helvetica,sans-serif;letter-spacing:-.02em;display:inline-flex;align-items:baseline}
.l{display:inline-block;width:.72em;height:.72em;margin:0 .02em;transform:translateY(.08em)}.l svg{width:100%;height:100%;overflow:visible}
.sub{font:800 64px/1 "BC";letter-spacing:.16em;text-transform:uppercase;margin-top:36px;text-align:center}`;

const lupa = (ring, lens, dot) => `<svg viewBox="0 0 40 40"><path d="M13 27L4.5 35.5" stroke="${ring}" stroke-width="6" stroke-linecap="round"/><circle cx="22" cy="18" r="12.5" fill="${lens}" stroke="${ring}" stroke-width="4"/><circle cx="27" cy="13" r="3.2" fill="${dot}"/></svg>`;
const logo = ({ fh, v, ring, lens, dot, sub }) => `<div class="wrap"><div class="logo"><span class="fh" style="color:${fh}">FH</span><span class="v" style="color:${v}">vist<i class="l">${lupa(ring, lens, dot)}</i>rias</span></div>${sub ? `<div class="sub" style="color:${sub}">Vistoria veicular · LEM-BA</div>` : ''}</div>`;

const variants = [
  // fundo transparente, para fundos claros
  ['logo-fh-vistorias-fundo-claro.png', logo({ fh: '#111111', v: '#F26A1B', ring: '#111111', lens: '#F26A1B', dot: '#FFFFFF' })],
  // fundo transparente, para fundos escuros
  ['logo-fh-vistorias-fundo-escuro.png', logo({ fh: '#FFFFFF', v: '#F26A1B', ring: '#EDEDED', lens: '#F26A1B', dot: '#FFFFFF' })],
];

const browser = await pw.chromium.launch();
const page = await browser.newPage({ viewport: { width: 2400, height: 800 }, deviceScaleFactor: 1 });
for (const [file, html] of variants) {
  await page.setContent(`<style>${css}</style>${html}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const tmp = join(OUT, `.${file}`);
  await page.locator('.wrap').screenshot({ path: tmp, omitBackground: true });
  // recorta o espaço vazio e deixa uma margem uniforme
  execFileSync('convert', [tmp, '-trim', '+repage', '-bordercolor', 'none', '-border', '60', join(OUT, file)]);
  execFileSync('rm', [tmp]);
  console.log('✓', file);
}

// versão quadrada laranja (avatar), 1080×1080
await page.setViewportSize({ width: 1080, height: 1080 });
await page.setContent(`<style>${css}body{width:1080px;height:1080px;background:#F26A1B;display:grid;place-items:center}.logo{font-size:124px}.sub{font-size:64px;margin-top:44px}</style>${logo({ fh: '#111111', v: '#FFFFFF', ring: '#111111', lens: '#FFFFFF', dot: '#F26A1B', sub: '#111111' })}`, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(OUT, 'logo-fh-vistorias-quadrada-laranja.png') });
console.log('✓ logo-fh-vistorias-quadrada-laranja.png');
await browser.close();
