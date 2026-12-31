// Gera as artes dos posts do Perfil da Empresa (1200x900, formato do Google) a partir das fotos do hotel.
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
  { file: '07-bem-vindo', img: 'areas-comuns/sala-de-estar.jpg', pos: 'center 50%',
    tag: 'Hotel em Barreiras-BA', title: 'Bem-vindo ao Hotel Bougainville', sub: 'Renovado, confortável e perto de tudo' },
  { file: '08-cafe-completo', img: 'cafe-da-manha/buffet-completo.jpg', pos: 'center 55%',
    tag: 'Incluso na diária', title: 'Café da manhã completo', sub: 'Pães, bolos, frutas, sucos naturais e pratos quentes' },
  { file: '09-enxoval-bordado', img: 'quartos/enxoval-bordado.jpg', pos: 'center 50%',
    tag: 'Detalhes que fazem diferença', title: 'Enxoval bordado com a nossa flor', sub: 'Cuidado em cada apartamento' },
  { file: '10-ferias-em-familia', img: 'quartos/quadruplo.jpg', pos: 'center 55%',
    tag: 'Férias em família', title: 'Apartamentos triplo e quádruplo', sub: 'Todo mundo junto, com café incluso e estacionamento grátis' },
  { file: '11-natal', img: 'recepcao/hall-decoracao.jpg', pos: 'center 45%',
    tag: 'Feliz Natal', title: 'Um Natal de paz e boas viagens', sub: 'Com carinho, equipe Hotel Bougainville' },
  { file: '12-avalie-no-google', img: 'recepcao/parede-logo.jpg', pos: 'center 45%',
    tag: 'Sua opinião importa', title: 'Já se hospedou com a gente? Avalie no Google', sub: 'hotelbougainvillebarreiras.com.br/avaliar' },
  { file: '13-feliz-2027', img: 'recepcao/lobby-entrada.jpg', pos: 'center 50%',
    tag: 'Feliz 2027', title: 'Que 2027 traga ótimas viagens', sub: 'Obrigado por escolher o Hotel Bougainville' },
  { file: '14-sucos-naturais', img: 'cafe-da-manha/sucos-caju-laranja.jpg', pos: 'center 55%',
    tag: 'Café da manhã', title: 'Suco de caju ou de laranja?', sub: 'No nosso café tem os dois, todos os dias' },
  { file: '15-o-que-fazer-em-barreiras', img: 'areas-comuns/lounge.jpg', pos: 'center 50%',
    tag: 'Guia de Barreiras', title: 'O que fazer em Barreiras', sub: 'Onde comer, passear com a família e aproveitar a cidade' },
  { file: '16-banheiro-privativo', img: 'banheiros/banheiro-granito-box.jpg', pos: 'center 55%',
    tag: 'Em todos os apartamentos', title: 'Banheiro privativo e limpinho', sub: 'Box, toalhas e enxoval preparados com cuidado' },
  { file: '17-facil-de-chegar', img: 'fachada/entrada-totem.jpg', pos: 'center 50%',
    tag: 'Av. Clériston Andrade, 1521', title: 'Fácil de chegar, fácil de estacionar', sub: 'Perto do centro, com estacionamento grátis' },
  { file: '18-carnaval-2027', img: 'quartos/casal-02.jpg', pos: 'center 55%',
    tag: 'Carnaval 2027 em Barreiras', title: 'Feriado em Barreiras com conforto', sub: 'Reserve com antecedência: café incluso e estacionamento grátis' },
  { file: '19-duplo-solteiros', img: 'quartos/duplo-solteiros.jpg', pos: 'center 55%',
    tag: 'Apartamento duplo', title: 'Duas camas para colegas de viagem', sub: 'Ideal para equipes de trabalho e amigos' },
  { file: '20-bolos-caseiros', img: 'cafe-da-manha/bolos.jpg', pos: 'center 55%',
    tag: 'Café da manhã', title: 'Bolos caseiros todas as manhãs', sub: 'Tudo incluso na diária' },
  { file: '21-eventos-2027', img: 'areas-comuns/estar-poltronas.jpg', pos: 'center 50%',
    tag: 'Agenda de Barreiras', title: 'Eventos de 2027 na região', sub: 'Feiras, festas e datas para planejar a sua viagem' },
  { file: '22-apartamento-triplo', img: 'quartos/triplo-02.jpg', pos: 'center 55%',
    tag: 'Apartamento triplo', title: 'Viajando em três? Tem lugar para todos', sub: 'Conforto para família, amigos ou equipe' },
  { file: '23-ar-condicionado', img: 'quartos/ar-condicionado-tv.jpg', pos: 'center 45%',
    tag: 'Calor do oeste baiano?', title: 'Ar-condicionado em todos os quartos', sub: 'Noite fresca e descanso garantido' },
  // março–abril/2027
  { file: '24-pao-quentinho', img: 'cafe-da-manha/paes.jpg', pos: 'center 55%',
    tag: 'Café da manhã incluso', title: 'Pão quentinho todas as manhãs', sub: 'O começo de um bom dia em Barreiras' },
  { file: '25-pao-de-alho', img: 'cafe-da-manha/pao-de-alho.jpg', pos: 'center 55%',
    tag: 'Café da manhã', title: 'Tem pão de alho no café', sub: 'Um clássico do nosso buffet, incluso na diária' },
  { file: '26-pratos-quentes', img: 'cafe-da-manha/pratos-quentes.jpg', pos: 'center 55%',
    tag: 'Café da manhã', title: 'Pratos quentes logo cedo', sub: 'Para quem tem um dia longo de trabalho pela frente' },
  { file: '27-frutas-frescas', img: 'cafe-da-manha/frutas-buffet.jpg', pos: 'center 55%',
    tag: 'Café da manhã', title: 'Frutas frescas todos os dias', sub: 'Salada de frutas, sucos e muito mais' },
  { file: '28-salao-do-cafe', img: 'cafe-da-manha/salao-cafe.jpg', pos: 'center 50%',
    tag: 'Café da manhã incluso', title: 'Um salão para começar o dia com calma', sub: 'Buffet completo, incluso na diária' },
  { file: '29-viagem-a-dois', img: 'quartos/casal-03.jpg', pos: 'center 55%',
    tag: 'Viagem a dois', title: 'Cama de casal para descansar bem', sub: 'Ar-condicionado, TV, frigobar e Wi-Fi grátis' },
  { file: '30-familia-junta', img: 'quartos/quadruplo-02.jpg', pos: 'center 55%',
    tag: 'Apartamento quádruplo', title: 'A família inteira no mesmo quarto', sub: 'Cama de casal e três de solteiro' },
  { file: '31-frigobar-tv-mesa', img: 'quartos/mesa-tv-frigobar-02.jpg', pos: 'center 55%',
    tag: 'Em todos os apartamentos', title: 'Frigobar, TV e mesa de trabalho', sub: 'Tudo à mão para descansar ou trabalhar' },
  { file: '32-elevador', img: 'recepcao/hall-elevador.jpg', pos: 'center 50%',
    tag: 'Comodidade', title: 'Elevador para todos os andares', sub: 'Chegar com a bagagem fica fácil' },
  { file: '33-feliz-pascoa', img: 'areas-comuns/estar-escada.jpg', pos: 'center 50%',
    tag: 'Feliz Páscoa', title: 'Uma Páscoa de paz e renovação', sub: 'Com carinho, equipe Hotel Bougainville' },
  { file: '34-farm-show-2-meses', img: 'quartos/duplo-solteiros-02.jpg', pos: 'center 55%',
    tag: 'Bahia Farm Show 2027 · faltam 2 meses', title: 'A hospedagem da sua equipe já está garantida?', sub: '7 a 12 de junho · apartamentos para equipes e empresas' },
  { file: '35-feriado-tiradentes', img: 'quartos/casal-04.jpg', pos: 'center 55%',
    tag: 'Feriado de Tiradentes · 21 de abril', title: 'Vai passar o feriado em Barreiras?', sub: 'Café incluso, estacionamento grátis e recepção 24h' },
  { file: '36-enxoval-toalhas', img: 'quartos/enxoval-toalhas.jpg', pos: 'center 50%',
    tag: 'Detalhes que fazem diferença', title: 'Enxoval sempre limpinho e cheiroso', sub: 'Cuidado em cada apartamento' },
  { file: '37-barreiras-136-anos', img: 'areas-comuns/sala-de-estar-03.jpg', pos: 'center 50%',
    tag: 'Maio em Barreiras', title: 'Barreiras faz 136 anos em 26 de maio', sub: 'Venha comemorar com a cidade' },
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
