// Gera a logo empilhada do Hotel Bougainville (flor em cima, BOUGAINVILLE, HOTEL · BARREIRAS-BA),
// igual à do cartão de avaliação. Uso: node gerar-logo-empilhada.mjs
import { fileURLToPath } from 'url';
import path from 'path';

const pw = (await import('/opt/node-tools/node_modules/playwright/index.js')).default;
const here = path.dirname(fileURLToPath(import.meta.url));
const font = (f) => 'file://' + path.resolve(here, '../site/assets/fonts', f);
const FLOWER_PATH = 'M91.1 275.4C86.1 271.9 73.6 250.6 67.6 235.3C60.1 216.3 57.2 192.7 60.4 175.9C63.8 158.1 63.6 157.5 54.5 148.4C42.0 136.1 39.1 128.9 35.0 100.3C31.3 74.1 25.7 49.2 21.3 39.1C16.0 26.8 17.2 25.9 39.7 25.4C49.5 25.2 59.3 24.6 61.5 24.0C74.2 20.9 97.0 24.1 111.5 31.0C122.2 36.1 131.0 47.4 135.9 62.2C137.9 68.3 140.5 67.3 152.5 55.9C157.2 51.5 161.5 48.5 171.5 42.8C178.3 38.9 193.4 39.4 202.3 43.8C210.8 48.0 220.6 55.5 233.7 67.6C251.3 84.1 256.8 87.8 269.2 91.9C279.1 95.2 279.0 96.3 268.0 104.6C260.4 110.4 246.6 124.1 236.7 136.0C219.1 156.9 209.7 165.8 198.6 171.7C191.5 175.5 191.5 175.5 177.7 175.6C169.1 175.6 163.6 176.0 162.9 176.7C162.3 177.3 161.5 182.9 161.0 189.2C160.2 202.4 159.3 204.9 154.5 208.7C152.5 210.2 149.9 213.1 148.8 215.0C144.5 222.1 136.3 231.9 122.3 246.5C114.5 254.8 105.6 264.6 102.5 268.5C96.3 276.3 94.2 277.6 91.1 275.4ZM128.8 152.3C145.6 144.3 149.0 116.8 134.4 106.7C126.2 101.0 116.2 102.4 109.5 110.2C103.2 117.7 103.1 119.5 108.2 139.7C111.1 151.5 119.6 156.6 128.8 152.3Z';

const VARIANTS = [
  // [arquivo, cor da flor, cor do nome, cor da linha de baixo, fundo, transparente]
  ['logo-bougainville-empilhada-roxa.png', '#6a3d9a', '#34204f', '#5f5866', 'transparent', true],
  ['logo-bougainville-empilhada-roxa-fundo-branco.png', '#6a3d9a', '#34204f', '#5f5866', '#ffffff', false],
  ['logo-bougainville-empilhada-branca.png', '#ffffff', '#ffffff', 'rgba(255,255,255,.85)', 'transparent', true],
];

const logoHtml = (flower, name, sub, bg) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(${font('fraunces-latin.woff2')});font-weight:400 700}
@font-face{font-family:I;src:url(${font('inter-latin.woff2')});font-weight:400 700}
html,body{margin:0;background:${bg}}
.logo{display:inline-flex;flex-direction:column;align-items:center;padding:60px 80px}
svg{width:300px;height:300px}
b{font-family:F;font-weight:600;color:${name};font-size:150px;letter-spacing:.14em;line-height:1;margin-top:34px;margin-right:-.14em}
small{font-family:I;font-weight:500;color:${sub};font-size:44px;letter-spacing:.3em;margin-top:26px;margin-right:-.3em}
</style></head><body><div class="logo"><svg viewBox="13 17 269 265"><path fill="${flower}" fill-rule="evenodd" d="${FLOWER_PATH}"/></svg>
<b>BOUGAINVILLE</b><small>HOTEL · BARREIRAS-BA</small></div></body></html>`;

const capaHtml = () => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(${font('fraunces-latin.woff2')});font-weight:400 700}
@font-face{font-family:I;src:url(${font('inter-latin.woff2')});font-weight:400 700}
html,body{margin:0}
.c{width:1600px;height:1000px;background:#f4eef9;display:flex;align-items:center;justify-content:center;flex-direction:column}
svg{width:190px;height:190px}
b{font-family:F;font-weight:600;color:#34204f;font-size:96px;letter-spacing:.14em;line-height:1;margin-top:26px;margin-right:-.14em}
small{font-family:I;font-weight:500;color:#5f5866;font-size:28px;letter-spacing:.3em;margin-top:20px;margin-right:-.3em}
</style></head><body><div class="c"><svg viewBox="13 17 269 265"><path fill="#6a3d9a" fill-rule="evenodd" d="${FLOWER_PATH}"/></svg>
<b>BOUGAINVILLE</b><small>HOTEL · BARREIRAS-BA</small></div></body></html>`;

const b = await pw.chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await b.newPage({ viewport: { width: 2200, height: 1200 } });
for (const [file, flower, name, sub, bg, transparent] of VARIANTS) {
  await page.goto('file:///dev/null');
  await page.setContent(logoHtml(flower, name, sub, bg), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  await page.locator('.logo').screenshot({ path: path.join(here, file), omitBackground: transparent });
  console.log('ok', file);
}
await page.setViewportSize({ width: 1600, height: 1000 });
await page.setContent(capaHtml(), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(here, 'portfolio-capa-hotel-bougainville.png') });
console.log('ok capa');
await b.close();
