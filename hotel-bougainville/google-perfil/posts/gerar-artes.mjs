// Gera as artes dos posts do Perfil da Empresa (1200x900) a partir das fotos do hotel.
// Uso: node gerar-artes.mjs  (precisa do Playwright com Chromium)
import { fileURLToPath } from 'url';
import path from 'path';

const pw = (await import('/opt/node-tools/node_modules/playwright/index.js')).default;
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const foto = (p) => 'file://' + path.join(root, 'fotos/2026', p);
const font = (f) => 'file://' + path.join(root, 'site/assets/fonts', f);

const POSTS = [
  { file: '01-cafe-da-manha', img: 'cafe-da-manha/carne-acebolada-mandioca.jpg', pos: 'center 60%',
    tag: 'Incluso na diária', title: 'Café da manhã com gosto da Bahia', sub: 'Pão de alho, bolos, frutas, sucos e pratos quentes regionais' },
  { file: '02-apartamentos', img: 'quartos/individual-cama-casal.jpg', pos: 'center 55%',
    tag: 'Apartamentos renovados', title: 'Conforto do individual ao quádruplo', sub: 'Ar-condicionado, TV, frigobar, mesa de trabalho e Wi-Fi grátis' },
  { file: '03-viagem-a-trabalho', img: 'quartos/mesa-tv-frigobar.jpg', pos: 'center 55%',
    tag: 'Viagem a trabalho', title: 'Seu escritório em Barreiras', sub: 'Recepção 24h, Wi-Fi, estacionamento grátis e café cedo' },
  { file: '04-bahia-farm-show-2027', img: 'quartos/triplo.jpg', pos: 'center 60%',
    tag: 'Bahia Farm Show 2027 · 7 a 12 de junho', title: 'Garanta sua hospedagem antes que lote', sub: 'Apartamentos para equipes e empresas expositoras' },
  { file: '05-recepcao-24h', img: 'recepcao/balcao-recepcao.jpg', pos: 'center 50%',
    tag: 'Recepção 24 horas', title: 'Chegou tarde? A gente te espera', sub: 'Check-in a partir das 13h · check-out até as 11h' },
  { file: '06-onde-ficar-em-barreiras', img: 'areas-comuns/estar-corredor-vista.jpg', pos: 'center 45%',
    tag: 'Guia de Barreiras', title: 'Onde ficar em Barreiras', sub: 'Perto do centro, com saída fácil para o Rio de Ondas e as cachoeiras' },
];

const FLOWER = '<svg viewBox="13 17 269 265" width="54" height="54"><path fill="#fff" fill-rule="evenodd" d="M91.1 275.4C86.1 271.9 73.6 250.6 67.6 235.3C60.1 216.3 57.2 192.7 60.4 175.9C63.8 158.1 63.6 157.5 54.5 148.4C42.0 136.1 39.1 128.9 35.0 100.3C31.3 74.1 25.7 49.2 21.3 39.1C16.0 26.8 17.2 25.9 39.7 25.4C49.5 25.2 59.3 24.6 61.5 24.0C74.2 20.9 97.0 24.1 111.5 31.0C122.2 36.1 131.0 47.4 135.9 62.2C137.9 68.3 140.5 67.3 152.5 55.9C157.2 51.5 161.5 48.5 171.5 42.8C178.3 38.9 193.4 39.4 202.3 43.8C210.8 48.0 220.6 55.5 233.7 67.6C251.3 84.1 256.8 87.8 269.2 91.9C279.1 95.2 279.0 96.3 268.0 104.6C260.4 110.4 246.6 124.1 236.7 136.0C219.1 156.9 209.7 165.8 198.6 171.7C191.5 175.5 191.5 175.5 177.7 175.6C169.1 175.6 163.6 176.0 162.9 176.7C162.3 177.3 161.5 182.9 161.0 189.2C160.2 202.4 159.3 204.9 154.5 208.7C152.5 210.2 149.9 213.1 148.8 215.0C144.5 222.1 136.3 231.9 122.3 246.5C114.5 254.8 105.6 264.6 102.5 268.5C96.3 276.3 94.2 277.6 91.1 275.4ZM128.8 152.3C145.6 144.3 149.0 116.8 134.4 106.7C126.2 101.0 116.2 102.4 109.5 110.2C103.2 117.7 103.1 119.5 108.2 139.7C111.1 151.5 119.6 156.6 128.8 152.3Z"/></svg>';

const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(${font('fraunces-latin.woff2')})}
@font-face{font-family:I;src:url(${font('inter-latin.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:900px;overflow:hidden;font-family:I,sans-serif}
.bg{position:absolute;inset:0;background:url(${foto(p.img)}) ${p.pos}/cover no-repeat}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(24,16,36,0) 35%,rgba(24,16,36,.55) 60%,rgba(28,16,44,.95) 100%)}
.brand{position:absolute;top:44px;left:56px;display:flex;align-items:center;gap:14px;color:#fff;
  background:rgba(52,32,79,.78);padding:14px 22px 14px 16px;border-radius:999px}
.brand b{font-family:F;font-weight:600;font-size:30px;letter-spacing:.06em;line-height:1}
.brand small{display:block;font-size:13px;letter-spacing:.28em;opacity:.85;margin-top:4px}
.txt{position:absolute;left:64px;right:64px;bottom:62px;color:#fff}
.tag{display:inline-block;background:#6a3d9a;font-weight:600;font-size:22px;padding:9px 20px;border-radius:999px;margin-bottom:22px}
h1{font-family:F;font-weight:600;font-size:66px;line-height:1.05;max-width:960px;text-shadow:0 2px 18px rgba(0,0,0,.35)}
p{font-size:28px;margin-top:16px;opacity:.95;max-width:980px}
</style></head><body><div class="bg"></div><div class="shade"></div>
<div class="brand">${FLOWER}<div><b>Bougainville</b><small>HOTEL · BARREIRAS-BA</small></div></div>
<div class="txt"><span class="tag">${p.tag}</span><h1>${p.title}</h1><p>${p.sub}</p></div></body></html>`;

const b = await pw.chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await b.newPage({ viewport: { width: 1200, height: 900 } });
for (const p of POSTS) {
  await page.goto('file:///dev/null');
  await page.setContent(html(p), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(here, p.file + '.jpg'), type: 'jpeg', quality: 88 });
  console.log('ok', p.file);
}
await b.close();
