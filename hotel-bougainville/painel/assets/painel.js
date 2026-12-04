/* Painel do Hotel Bougainville — versão de demonstração.
   Dados fictícios guardados só neste navegador (localStorage). Nenhum dado é enviado. */
(() => {
'use strict';

const KEY = 'bgv-painel-demo-v1';
const REVIEW_URL = 'hotelbougainvillebarreiras.com.br/avaliar';
const TIPOS = ['Individual', 'Duplo', 'Triplo', 'Quádruplo'];
const MOTIVOS = ['Trabalho', 'Turismo', 'Família', 'Evento', 'De passagem'];
const FLOWER = '<svg viewBox="13 17 269 265" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M91.1 275.4C86.1 271.9 73.6 250.6 67.6 235.3C60.1 216.3 57.2 192.7 60.4 175.9C63.8 158.1 63.6 157.5 54.5 148.4C42.0 136.1 39.1 128.9 35.0 100.3C31.3 74.1 25.7 49.2 21.3 39.1C16.0 26.8 17.2 25.9 39.7 25.4C49.5 25.2 59.3 24.6 61.5 24.0C74.2 20.9 97.0 24.1 111.5 31.0C122.2 36.1 131.0 47.4 135.9 62.2C137.9 68.3 140.5 67.3 152.5 55.9C157.2 51.5 161.5 48.5 171.5 42.8C178.3 38.9 193.4 39.4 202.3 43.8C210.8 48.0 220.6 55.5 233.7 67.6C251.3 84.1 256.8 87.8 269.2 91.9C279.1 95.2 279.0 96.3 268.0 104.6C260.4 110.4 246.6 124.1 236.7 136.0C219.1 156.9 209.7 165.8 198.6 171.7C191.5 175.5 191.5 175.5 177.7 175.6C169.1 175.6 163.6 176.0 162.9 176.7C162.3 177.3 161.5 182.9 161.0 189.2C160.2 202.4 159.3 204.9 154.5 208.7C152.5 210.2 149.9 213.1 148.8 215.0C144.5 222.1 136.3 231.9 122.3 246.5C114.5 254.8 105.6 264.6 102.5 268.5C96.3 276.3 94.2 277.6 91.1 275.4ZM128.8 152.3C145.6 144.3 149.0 116.8 134.4 106.7C126.2 101.0 116.2 102.4 109.5 110.2C103.2 117.7 103.1 119.5 108.2 139.7C111.1 151.5 119.6 156.6 128.8 152.3Z"/></svg>';

const NAV = [
  ['hoje', 'Hoje'],
  ['hospedagens', 'Hospedagens'],
  ['novo', 'Novo check-in'],
  ['hospedes', 'Hóspedes'],
  ['avaliacoes', 'Avaliações no Google'],
  ['empresas', 'Empresas e grupos'],
  ['relatorios', 'Relatórios'],
];

/* ---------- helpers ---------- */
const $app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => iso(new Date());
const addDays = (s, n) => { const d = parseD(s); d.setDate(d.getDate() + n); return iso(d); };
function parseD(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
const nights = (a, b) => Math.max(1, Math.round((parseD(b) - parseD(a)) / 86400000));
const fmtD = (s) => { const d = parseD(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const fmtDT = (t) => { const d = new Date(t); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const fmtT = (t) => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const longDate = () => { const d = new Date(); return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; };
const uid = () => Math.random().toString(36).slice(2, 10);
const first = (n) => String(n).trim().split(/\s+/)[0];
const digits = (s) => String(s || '').replace(/\D/g, '');
const fmtPhone = (s) => { const d = digits(s); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : s; };
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };

/* ---------- data ---------- */
let db;
function load() {
  try { db = JSON.parse(localStorage.getItem(KEY)); } catch { db = null; }
  if (!db || !db.stays) db = seed();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* modo privado: segue só na memória */ } }
const guest = (id) => db.guests.find((g) => g.id === id);
const stay = (id) => db.stays.find((s) => s.id === id);
function log(icon, text) { db.log.unshift({ t: Date.now(), icon, text }); db.log = db.log.slice(0, 60); }

function reviewMsg(g) {
  return `Olá, ${first(g.nome)}! Obrigado por se hospedar no Hotel Bougainville 💜\nSe puder, conte como foi a sua estadia no Google. Leva 1 minuto e ajuda muito:\n${REVIEW_URL}\nBoa viagem e até a próxima!`;
}

function seed() {
  const t = today();
  const now = Date.now();
  const G = [
    ['Carlos Mendes', '77991230001', 'Luís Eduardo Magalhães-BA', 'Agro Sul Sementes'],
    ['Ana Paula Ribeiro', '61991230002', 'Brasília-DF', ''],
    ['Roberto Lima', '71991230003', 'Salvador-BA', ''],
    ['Juliana Souza', '77991230004', 'Barreiras-BA', ''],
    ['Marcos Oliveira', '62991230005', 'Goiânia-GO', 'Agro Sul Sementes'],
    ['Fernanda Castro', '11991230006', 'São Paulo-SP', 'Banco do Cerrado'],
    ['Paulo Henrique Alves', '77991230007', 'São Desidério-BA', 'Irriga Oeste'],
    ['Luciana Prado', '31991230008', 'Belo Horizonte-MG', ''],
    ['Diego Martins', '63991230009', 'Palmas-TO', 'Irriga Oeste'],
    ['Patrícia Gomes', '75991230010', 'Feira de Santana-BA', ''],
    ['Ricardo Barros', '61991230011', 'Brasília-DF', 'Banco do Cerrado'],
    ['Tatiane Rocha', '77991230012', 'Luís Eduardo Magalhães-BA', ''],
  ].map(([nome, whatsapp, cidade, empresa], i) => ({ id: 'g' + i, nome, whatsapp, cidade, empresa, consent: true, criado: now - (40 - i) * 86400000 }));
  const S = [];
  const add = (gi, apto, tipo, ent, sai, pessoas, motivo, status, extra = {}) =>
    S.push({ id: uid(), guestId: 'g' + gi, apto, tipo, entrada: ent, saida: sai, pessoas, motivo, empresa: G[gi].empresa, status, obs: '', review: null, ...extra });
  // hospedados agora (alguns saem hoje)
  add(0, '204', 'Duplo', addDays(t, -3), t, 2, 'Trabalho', 'hospedado');
  add(3, '310', 'Quádruplo', addDays(t, -2), t, 4, 'Família', 'hospedado');
  add(1, '105', 'Individual', addDays(t, -1), t, 1, 'Trabalho', 'hospedado');
  add(4, '208', 'Triplo', addDays(t, -5), t, 3, 'Trabalho', 'hospedado');
  add(6, '212', 'Duplo', addDays(t, -1), addDays(t, 2), 2, 'Trabalho', 'hospedado');
  add(7, '107', 'Individual', addDays(t, -2), addDays(t, 1), 1, 'Turismo', 'hospedado');
  add(9, '301', 'Triplo', addDays(t, -1), addDays(t, 3), 3, 'Família', 'hospedado');
  // chegadas de hoje
  add(5, '109', 'Individual', t, addDays(t, 2), 1, 'Trabalho', 'reservado');
  add(10, '110', 'Individual', t, addDays(t, 2), 1, 'Trabalho', 'reservado');
  add(8, '206', 'Duplo', t, addDays(t, 4), 2, 'Trabalho', 'reservado');
  add(11, '102', 'Individual', addDays(t, 1), addDays(t, 2), 1, 'De passagem', 'reservado');
  // finalizadas (histórico do mês)
  const done = [
    [2, '112', 'Individual', -6, -5, 1, 'De passagem', true],
    [0, '204', 'Duplo', -15, -12, 2, 'Trabalho', true],
    [7, '105', 'Individual', -20, -18, 1, 'Turismo', true],
    [3, '310', 'Quádruplo', -9, -7, 4, 'Família', true],
    [10, '109', 'Individual', -11, -9, 1, 'Trabalho', true],
    [5, '110', 'Individual', -4, -2, 1, 'Trabalho', false],
    [9, '301', 'Triplo', -8, -6, 3, 'Família', true],
    [1, '107', 'Individual', -3, -1, 1, 'Trabalho', false],
    [6, '212', 'Duplo', -14, -10, 2, 'Trabalho', true],
  ];
  for (const [gi, apto, tipo, a, b, p, m, sent] of done) {
    const out = parseD(addDays(t, b)).getTime() + 10.5 * 3600000;
    add(gi, apto, tipo, addDays(t, a), addDays(t, b), p, m, 'finalizado', { checkoutAt: out, review: sent ? { sentAt: out + 15 * 60000 } : null });
  }
  const data = {
    demo: true, guests: G, stays: S, log: [],
    settings: { googleTotal: 133, googleNota: 4.2, meta: 160, atualizado: today() },
  };
  db = data;
  log('★', 'Pedido de avaliação enviado · Roberto Lima');
  log('✓', 'Check-in · Paulo Henrique Alves · apto. 212');
  log('✓', 'Check-in · Patrícia Gomes · apto. 301');
  data.log.forEach((l, i) => { l.t = now - (i + 1) * 47 * 60000; });
  return data;
}

/* ---------- derived ---------- */
const hospedados = () => db.stays.filter((s) => s.status === 'hospedado');
const chegadasHoje = () => db.stays.filter((s) => s.status === 'reservado' && s.entrada <= today());
const saidasHoje = () => db.stays.filter((s) => (s.status === 'hospedado' && s.saida <= today()) || (s.status === 'finalizado' && s.checkoutAt && iso(new Date(s.checkoutAt)) === today()));
const monthKey = (d) => d.slice(0, 7);
const inMonth = (s, mk) => s.status === 'finalizado' && s.checkoutAt && iso(new Date(s.checkoutAt)).slice(0, 7) === mk;
const staysOf = (gid) => db.stays.filter((s) => s.guestId === gid).sort((a, b) => b.entrada.localeCompare(a.entrada));
const pendentesAvaliacao = () => db.stays.filter((s) => s.status === 'finalizado' && !s.review).sort((a, b) => b.checkoutAt - a.checkoutAt);

/* ---------- render shell ---------- */
let route = 'hoje';
let uiState = { tab: 'hospedados', q: '', mes: today().slice(0, 7), prefill: null };

function shell(content) {
  const counts = { hoje: saidasHoje().filter((s) => s.status === 'hospedado' || !s.review).length || '' };
  const nav = NAV.map(([k, l]) => `<a href="#/${k}" class="${route === k ? 'on' : ''}"><span class="dot"></span>${l}${counts[k] ? `<span class="count">${counts[k]}</span>` : ''}</a>`).join('');
  const opts = NAV.map(([k, l]) => `<option value="${k}" ${route === k ? 'selected' : ''}>${l}</option>`).join('');
  return `<div class="app">
  <aside class="side">
    <a class="brand" href="#/hoje">${FLOWER}<span><b>Bougainville</b><small>PAINEL DO HOTEL</small></span></a>
    <nav class="nav">${nav}</nav>
    <div class="side-foot">Recepção · ${esc(db.user || 'equipe')}<br><button data-a="logout">Sair</button></div>
  </aside>
  <div>
    <div class="mbar"><a class="brand" href="#/hoje">${FLOWER}<span><b>Bougainville</b><small>PAINEL</small></span></a>
      <select data-a="nav" aria-label="Ir para">${opts}</select></div>
    <main>
      <div class="demo-bar"><span>● <b>Modo demonstração</b> · dados fictícios, guardados só neste navegador. Nenhuma mensagem é enviada de verdade.</span>
        <button class="btn btn-g btn-s" data-a="reset">Restaurar exemplo</button></div>
      ${content}
    </main>
  </div></div>`;
}

function render() {
  if (!db.user) { $app.className = ''; $app.innerHTML = loginView(); return; }
  const views = { hoje: hojeView, hospedagens: hospedagensView, novo: novoView, hospedes: hospedesView, avaliacoes: avaliacoesView, empresas: empresasView, relatorios: relatoriosView };
  $app.className = '';
  $app.innerHTML = shell((views[route] || hojeView)());
  window.scrollTo(0, 0);
}

/* ---------- views ---------- */
function loginView() {
  return `<div class="login"><form class="login-card" data-f="login">
    <span class="brand-c">${FLOWER.replace('<svg', '<svg class="flower-c"')}</span>
    <h1>Painel do Hotel</h1><div class="sub">Hotel Bougainville · Barreiras-BA</div>
    <div class="form">
      <div class="field"><label for="u">Seu nome</label><input id="u" name="user" required placeholder="Ex.: Santana" autocomplete="name"></div>
      <div class="field"><label for="p">Senha</label><input id="p" name="pass" type="password" placeholder="Na demonstração, qualquer senha" autocomplete="current-password"></div>
      <button class="btn btn-p" type="submit">Entrar</button>
      <p class="muted">Demonstração com dados fictícios. Na versão final, cada pessoa da equipe terá login e senha próprios.</p>
    </div></form></div>`;
}

function kpis() {
  const since = Date.now() - 30 * 86400000;
  const fin = db.stays.filter((s) => s.status === 'finalizado' && s.checkoutAt >= since);
  const sent = fin.filter((s) => s.review).length;
  const pct = fin.length ? Math.round((sent / fin.length) * 100) : 0;
  return `<div class="kpis">
    <div class="kpi"><span>Hospedados agora</span><b>${hospedados().length}</b><i>${hospedados().reduce((a, s) => a + s.pessoas, 0)} pessoas</i></div>
    <div class="kpi"><span>Chegadas hoje</span><b>${chegadasHoje().length}</b><i>${chegadasHoje().filter((s) => s.empresa).length} de empresas</i></div>
    <div class="kpi"><span>Saídas hoje</span><b>${saidasHoje().length}</b><i>check-out até as 11h</i></div>
    <div class="kpi"><span>Pedidos de avaliação · 30 dias</span><b>${sent}</b><i class="good">${pct}% dos check-outs</i></div>
  </div>`;
}

function rowSaida(s) {
  const g = guest(s.guestId);
  let act;
  if (s.status === 'hospedado') act = `<button class="btn btn-p btn-s" data-a="checkout" data-id="${s.id}">Fazer check-out</button>`;
  else if (!s.review) act = `<button class="btn btn-wa btn-s" data-a="review" data-id="${s.id}">WhatsApp · Pedir avaliação</button>`;
  else act = `<span class="tag ok">✓ Pedido enviado ${fmtT(s.review.sentAt)}</span>`;
  return `<tr><td>${esc(g.nome)}<small>${esc(s.motivo)}${s.empresa ? ' · ' + esc(s.empresa) : ''}</small></td>
    <td data-l="Apto."><span class="tag">${esc(s.apto)} · ${esc(s.tipo)}</span></td>
    <td data-l="Estadia">${nights(s.entrada, s.saida)} noite${nights(s.entrada, s.saida) > 1 ? 's' : ''}</td>
    <td class="r" data-l=""><div class="actions">${act}</div></td></tr>`;
}

function rowChegada(s) {
  const g = guest(s.guestId);
  return `<tr><td>${esc(g.nome)}<small>${esc(g.cidade)}${s.empresa ? ' · ' + esc(s.empresa) : ''}</small></td>
    <td data-l="Apto."><span class="tag">${esc(s.apto)} · ${esc(s.tipo)}</span></td>
    <td data-l="Saída">${fmtD(s.saida)} · ${nights(s.entrada, s.saida)} noite${nights(s.entrada, s.saida) > 1 ? 's' : ''}</td>
    <td class="r" data-l=""><div class="actions"><button class="btn btn-p btn-s" data-a="checkin" data-id="${s.id}">Fazer check-in</button></div></td></tr>`;
}

function reviewsCard() {
  const st = db.settings;
  return `<div class="card"><div class="card-head"><h2>Avaliações no Google</h2><small>meta: ${st.meta}</small></div>
    <div class="muted">Total no perfil (atualizado em ${fmtD(st.atualizado)})</div>
    <div class="big">${st.googleTotal} <span class="stars">★★★★☆</span> ${String(st.googleNota).replace('.', ',')}</div>
    <progress max="${st.meta}" value="${Math.min(st.googleTotal, st.meta)}"></progress>
    <div class="muted">Faltam ${Math.max(0, st.meta - st.googleTotal)} avaliações para a meta. <button class="link" data-go="avaliacoes">Atualizar</button></div></div>`;
}

function feedCard() {
  const items = db.log.slice(0, 7).map((l) => `<li><span class="ic">${esc(l.icon)}</span><span>${esc(l.text)}<time>${fmtDT(l.t)}</time></span></li>`).join('');
  return `<div class="card"><div class="card-head"><h2>Últimas atividades</h2></div><ul class="feed">${items || '<li class="empty">Nada por aqui ainda.</li>'}</ul></div>`;
}

function hojeView() {
  const sai = saidasHoje().sort((a, b) => (a.status === 'hospedado' ? -1 : 1) - (b.status === 'hospedado' ? -1 : 1));
  const che = chegadasHoje();
  return `<div class="top"><div><h1>${greet()}, ${esc(first(db.user))}</h1><div class="sub">${longDate()} · painel.hotelbougainvillebarreiras.com.br</div></div>
    <a class="btn btn-p" href="#/novo">+ Novo check-in</a></div>
  ${kpis()}
  <div class="cols"><div class="stack">
    <div class="card"><div class="card-head"><h2>Saídas de hoje</h2><small>no check-out, peça a avaliação no Google a todos</small></div>
      ${sai.length ? `<table class="tbl resp"><thead><tr><th>Hóspede</th><th>Apto.</th><th>Estadia</th><th class="r">Ação</th></tr></thead><tbody>${sai.map(rowSaida).join('')}</tbody></table>` : '<p class="empty">Nenhuma saída prevista para hoje.</p>'}
      <p class="rule">O botão abre o WhatsApp da recepção com a mensagem pronta e o link direto para avaliar no Google. Vale para todos os hóspedes, sem filtro e sem brinde (regra do Google).</p></div>
    <div class="card"><div class="card-head"><h2>Chegadas de hoje</h2><small>reservas para hoje</small></div>
      ${che.length ? `<table class="tbl resp"><thead><tr><th>Hóspede</th><th>Apto.</th><th>Saída</th><th class="r">Ação</th></tr></thead><tbody>${che.map(rowChegada).join('')}</tbody></table>` : '<p class="empty">Nenhuma chegada pendente hoje.</p>'}</div>
  </div><div class="stack">${reviewsCard()}${feedCard()}</div></div>`;
}

function hospedagensView() {
  const t = uiState.tab, q = uiState.q.toLowerCase();
  let list = db.stays.filter((s) => (t === 'hospedados' ? s.status === 'hospedado' : t === 'reservas' ? s.status === 'reservado' : s.status === 'finalizado'));
  if (q) list = list.filter((s) => { const g = guest(s.guestId); return (g.nome + ' ' + s.apto + ' ' + (s.empresa || '') + ' ' + g.cidade).toLowerCase().includes(q); });
  list.sort((a, b) => (t === 'finalizadas' ? b.saida.localeCompare(a.saida) : a.saida.localeCompare(b.saida)));
  const rows = list.map((s) => {
    const g = guest(s.guestId);
    let act = '';
    if (s.status === 'reservado') act = `<button class="btn btn-p btn-s" data-a="checkin" data-id="${s.id}">Check-in</button><button class="btn btn-g btn-s" data-a="cancel" data-id="${s.id}">Cancelar</button>`;
    else if (s.status === 'hospedado') act = `<button class="btn btn-p btn-s" data-a="checkout" data-id="${s.id}">Check-out</button>`;
    else act = s.review ? `<span class="tag ok">✓ Avaliação pedida</span>` : `<button class="btn btn-wa btn-s" data-a="review" data-id="${s.id}">Pedir avaliação</button>`;
    return `<tr><td>${esc(g.nome)}<small>${esc(fmtPhone(g.whatsapp))} · ${esc(g.cidade)}</small></td>
      <td data-l="Apto."><span class="tag">${esc(s.apto)} · ${esc(s.tipo)}</span></td>
      <td data-l="Período">${fmtD(s.entrada)} → ${fmtD(s.saida)}<small>${s.pessoas} pessoa${s.pessoas > 1 ? 's' : ''} · ${esc(s.motivo)}</small></td>
      <td data-l="Empresa">${s.empresa ? esc(s.empresa) : '<span class="muted">—</span>'}</td>
      <td class="r" data-l=""><div class="actions">${act}</div></td></tr>`;
  }).join('');
  const tab = (k, l, n) => `<button data-a="tab" data-tab="${k}" class="${t === k ? 'on' : ''}">${l} (${n})</button>`;
  return `<div class="top"><div><h1>Hospedagens</h1><div class="sub">Quem está no hotel, quem vai chegar e quem já saiu.</div></div><a class="btn btn-p" href="#/novo">+ Novo check-in</a></div>
  <div class="card"><div class="tabs">${tab('hospedados', 'Hospedados', hospedados().length)}${tab('reservas', 'Reservas', db.stays.filter((s) => s.status === 'reservado').length)}${tab('finalizadas', 'Finalizadas', db.stays.filter((s) => s.status === 'finalizado').length)}</div>
    <input class="search" data-a="search" placeholder="Buscar por nome, apto., empresa ou cidade" value="${esc(uiState.q)}">
    ${rows ? `<table class="tbl resp"><thead><tr><th>Hóspede</th><th>Apto.</th><th>Período</th><th>Empresa</th><th class="r">Ação</th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="empty">Nada encontrado.</p>'}
  </div>`;
}

function novoView() {
  const p = uiState.prefill || {};
  const t = today();
  const opt = (arr, v) => arr.map((x) => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('');
  return `<div class="top"><div><h1>Novo check-in</h1><div class="sub">Leva menos de 1 minuto. Se o hóspede já esteve aqui, o WhatsApp puxa os dados.</div></div></div>
  <div class="card"><form class="form" data-f="novo">
    <div class="field"><label for="f-wa">WhatsApp do hóspede</label><input id="f-wa" name="whatsapp" inputmode="tel" required placeholder="(77) 9 9999-9999" value="${esc(p.whatsapp || '')}"><small>Usado para o pedido de avaliação no check-out.</small></div>
    <div class="field"><label for="f-nome">Nome completo</label><input id="f-nome" name="nome" required value="${esc(p.nome || '')}"></div>
    <div class="full" id="returning">${p.hint ? `<div class="hint">${esc(p.hint)}</div>` : ''}</div>
    <div class="field"><label for="f-cid">Cidade de origem</label><input id="f-cid" name="cidade" placeholder="Ex.: Brasília-DF" value="${esc(p.cidade || '')}"></div>
    <div class="field"><label for="f-emp">Empresa (opcional)</label><input id="f-emp" name="empresa" list="empresas" value="${esc(p.empresa || '')}"><datalist id="empresas">${[...new Set(db.stays.map((s) => s.empresa).filter(Boolean))].map((e) => `<option value="${esc(e)}">`).join('')}</datalist></div>
    <div class="field"><label for="f-apto">Apartamento</label><input id="f-apto" name="apto" required placeholder="Ex.: 204"></div>
    <div class="field"><label for="f-tipo">Tipo</label><select id="f-tipo" name="tipo">${opt(TIPOS, 'Duplo')}</select></div>
    <div class="field"><label for="f-ent">Entrada</label><input id="f-ent" name="entrada" type="date" required value="${t}"></div>
    <div class="field"><label for="f-sai">Saída</label><input id="f-sai" name="saida" type="date" required value="${addDays(t, 1)}"></div>
    <div class="field"><label for="f-pes">Pessoas</label><input id="f-pes" name="pessoas" type="number" min="1" max="6" value="1"></div>
    <div class="field"><label for="f-mot">Motivo da viagem</label><select id="f-mot" name="motivo">${opt(MOTIVOS, 'Trabalho')}</select></div>
    <div class="field full"><label for="f-obs">Observações</label><textarea id="f-obs" name="obs" rows="2" placeholder="Ex.: chega tarde, precisa de nota fiscal…"></textarea></div>
    <label class="check full"><input type="checkbox" name="consent" required><span>O hóspede foi informado de que os dados são usados só para a hospedagem e para um pedido de avaliação no WhatsApp ao final da estadia (LGPD).</span></label>
    <div class="form-actions full"><a class="btn btn-g" href="#/hoje">Cancelar</a><button class="btn btn-g" name="modo" value="reserva" type="submit">Salvar como reserva</button><button class="btn btn-p" name="modo" value="checkin" type="submit">Fazer check-in agora</button></div>
  </form></div>`;
}

function hospedesView() {
  const q = uiState.q.toLowerCase();
  let list = db.guests.map((g) => ({ g, st: staysOf(g.id) })).filter(({ st }) => st.length);
  if (q) list = list.filter(({ g }) => (g.nome + g.cidade + g.whatsapp + (g.empresa || '')).toLowerCase().includes(q));
  list.sort((a, b) => b.st[0].entrada.localeCompare(a.st[0].entrada));
  const rows = list.map(({ g, st }) => `<tr class="click" data-a="guest" data-id="${g.id}"><td>${esc(g.nome)}<small>${esc(fmtPhone(g.whatsapp))}</small></td>
    <td data-l="Cidade">${esc(g.cidade)}</td><td data-l="Estadias">${st.length}${st.length > 1 ? ' <span class="tag ok">volta sempre</span>' : ''}</td>
    <td data-l="Última">${fmtD(st[0].entrada)}</td></tr>`).join('');
  return `<div class="top"><div><h1>Hóspedes</h1><div class="sub">Histórico de cada hóspede, para receber bem quem volta.</div></div></div>
  <div class="card"><input class="search" data-a="search" placeholder="Buscar hóspede" value="${esc(uiState.q)}">
  ${rows ? `<table class="tbl resp"><thead><tr><th>Hóspede</th><th>Cidade</th><th>Estadias</th><th>Última</th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="empty">Nenhum hóspede encontrado.</p>'}</div>`;
}

function avaliacoesView() {
  const st = db.settings;
  const sent = db.stays.filter((s) => s.review).sort((a, b) => b.review.sentAt - a.review.sentAt);
  const pend = pendentesAvaliacao();
  const pendRows = pend.map((s) => { const g = guest(s.guestId); return `<tr><td>${esc(g.nome)}<small>saiu em ${fmtD(s.saida)}</small></td><td data-l="Apto.">${esc(s.apto)}</td><td class="r" data-l=""><div class="actions"><button class="btn btn-wa btn-s" data-a="review" data-id="${s.id}">Pedir avaliação</button></div></td></tr>`; }).join('');
  const sentRows = sent.slice(0, 30).map((s) => { const g = guest(s.guestId); return `<tr><td>${esc(g.nome)}<small>${esc(fmtPhone(g.whatsapp))}</small></td><td data-l="Enviado">${fmtDT(s.review.sentAt)}</td><td data-l="Apto.">${esc(s.apto)}</td></tr>`; }).join('');
  return `<div class="top"><div><h1>Avaliações no Google</h1><div class="sub">Acompanhe os pedidos e a evolução do perfil do hotel.</div></div></div>
  <div class="cols"><div class="stack">
    <div class="card"><div class="card-head"><h2>Check-outs sem pedido de avaliação</h2><small>${pend.length}</small></div>
      ${pendRows ? `<table class="tbl resp"><tbody>${pendRows}</tbody></table>` : '<p class="empty">Tudo em dia: todos os hóspedes receberam o pedido. 👏</p>'}</div>
    <div class="card"><div class="card-head"><h2>Pedidos enviados</h2><small>${sent.length} no total</small></div>
      ${sentRows ? `<table class="tbl resp"><thead><tr><th>Hóspede</th><th>Enviado</th><th>Apto.</th></tr></thead><tbody>${sentRows}</tbody></table>` : '<p class="empty">Nenhum pedido enviado ainda.</p>'}</div>
  </div><div class="stack">${reviewsCard()}
    <div class="card"><h2>Atualizar números do Google</h2><p class="muted">Copie do perfil do Google uma vez por semana. Na versão final isso será automático.</p>
      <form class="form" data-f="google">
        <div class="field"><label for="g-t">Total de avaliações</label><input id="g-t" name="total" type="number" min="0" value="${st.googleTotal}"></div>
        <div class="field"><label for="g-n">Nota média</label><input id="g-n" name="nota" type="number" min="1" max="5" step="0.1" value="${st.googleNota}"></div>
        <div class="field full"><label for="g-m">Meta</label><input id="g-m" name="meta" type="number" min="1" value="${st.meta}"></div>
        <div class="form-actions full"><button class="btn btn-p" type="submit">Salvar</button></div></form>
      <p class="rule">Regras do Google: pedir a todos os hóspedes; nunca oferecer desconto ou brinde em troca; nunca escrever a avaliação pelo hóspede.</p></div>
  </div></div>`;
}

function empresasView() {
  const map = {};
  for (const s of db.stays) {
    if (!s.empresa || s.status === 'cancelado') continue;
    const e = (map[s.empresa] ||= { nome: s.empresa, estadias: 0, noites: 0, hosp: new Set(), ativos: 0, ultima: '' });
    e.estadias++; e.noites += nights(s.entrada, s.saida) * 1; e.hosp.add(s.guestId);
    if (s.status === 'hospedado' || s.status === 'reservado') e.ativos++;
    if (s.entrada > e.ultima) e.ultima = s.entrada;
  }
  const list = Object.values(map).sort((a, b) => b.noites - a.noites);
  const rows = list.map((e) => `<tr><td>${esc(e.nome)}<small>${e.hosp.size} hóspede${e.hosp.size > 1 ? 's' : ''} diferentes</small></td><td data-l="Estadias">${e.estadias}</td><td data-l="Diárias">${e.noites}</td>
    <td data-l="Agora">${e.ativos ? `<span class="tag ok">${e.ativos} ativa${e.ativos > 1 ? 's' : ''}</span>` : '<span class="tag gray">—</span>'}</td><td data-l="Última">${fmtD(e.ultima)}</td></tr>`).join('');
  return `<div class="top"><div><h1>Empresas e grupos</h1><div class="sub">Quem mais traz hóspedes. Bom para oferecer tarifa corporativa e para a Bahia Farm Show.</div></div></div>
  <div class="card">${rows ? `<table class="tbl resp"><thead><tr><th>Empresa</th><th>Estadias</th><th>Diárias</th><th>Agora</th><th>Última</th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="empty">Nenhuma empresa ainda. Preencha o campo Empresa no check-in.</p>'}
  <p class="rule">Bahia Farm Show 2027 (7 a 12 de junho): use esta lista para oferecer bloqueios de apartamentos com antecedência.</p></div>`;
}

function relatoriosView() {
  const mk = uiState.mes;
  const fin = db.stays.filter((s) => inMonth(s, mk));
  const all = db.stays.filter((s) => s.status !== 'cancelado' && (monthKey(s.entrada) === mk || monthKey(s.saida) === mk));
  const noites = all.reduce((a, s) => a + nights(s.entrada, s.saida), 0);
  const sent = fin.filter((s) => s.review).length;
  const pct = fin.length ? Math.round((sent / fin.length) * 100) : 0;
  const count = (fn) => { const m = {}; all.forEach((s) => { const k = fn(s); if (k) m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 6); };
  const bars = (arr) => { const max = Math.max(1, ...arr.map((x) => x[1])); return `<ul class="bars">${arr.map(([k, v]) => `<li><span>${esc(k)}</span><progress max="${max}" value="${v}"></progress><b>${v}</b></li>`).join('') || '<li class="empty">Sem dados no mês.</li>'}</ul>`; };
  const months = []; const d = new Date(); for (let i = 0; i < 6; i++) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); months.push(`${x.getFullYear()}-${pad(x.getMonth() + 1)}`); }
  return `<div class="top"><div><h1>Relatórios</h1><div class="sub">Resumo do mês para a gerência e para o relatório da agência.</div></div>
    <div class="actions"><select class="search" data-a="mes">${months.map((m) => `<option value="${m}" ${m === mk ? 'selected' : ''}>${MESES[Number(m.slice(5)) - 1]} de ${m.slice(0, 4)}</option>`).join('')}</select>
    <button class="btn btn-g" data-a="csv">Baixar planilha (CSV)</button></div></div>
  <div class="kpis">
    <div class="kpi"><span>Hospedagens no mês</span><b>${all.length}</b><i>${noites} diárias</i></div>
    <div class="kpi"><span>Check-outs</span><b>${fin.length}</b><i>finalizados no mês</i></div>
    <div class="kpi"><span>Pedidos de avaliação</span><b>${sent}</b><i class="good">${pct}% dos check-outs</i></div>
    <div class="kpi"><span>Hóspedes que voltaram</span><b>${new Set(all.filter((s) => staysOf(s.guestId).length > 1).map((s) => s.guestId)).size}</b><i>com mais de uma estadia</i></div>
  </div>
  <div class="cols"><div class="card"><div class="card-head"><h2>De onde vêm os hóspedes</h2></div>${bars(count((s) => guest(s.guestId).cidade))}</div>
    <div class="stack"><div class="card"><div class="card-head"><h2>Motivo da viagem</h2></div>${bars(count((s) => s.motivo))}</div>
    <div class="card"><div class="card-head"><h2>Tipo de apartamento</h2></div>${bars(count((s) => s.tipo))}</div></div></div>`;
}

/* ---------- modals ---------- */
function modal(html) {
  closeModal();
  const bg = document.createElement('div');
  bg.className = 'modal-bg'; bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  bg.addEventListener('click', (e) => { if (e.target === bg) closeModal(); });
  document.body.appendChild(bg);
  const f = bg.querySelector('button, input'); if (f) f.focus();
}
function closeModal() { document.querySelectorAll('.modal-bg').forEach((m) => m.remove()); }
function toast(msg) {
  document.querySelectorAll('.toast').forEach((t) => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
}

function reviewModal(id) {
  const s = stay(id), g = guest(s.guestId);
  modal(`<h2>Pedir avaliação no Google</h2>
    <div class="wa-to">Para: <b>${esc(g.nome)}</b> · WhatsApp ${esc(fmtPhone(g.whatsapp))}</div>
    <div class="wa-preview">${esc(reviewMsg(g))}</div>
    <p class="muted">Na versão final, o botão abre o WhatsApp da recepção já na conversa do hóspede, com esta mensagem pronta. É só tocar em enviar.</p>
    <p class="muted">Na demonstração não enviamos nada a ninguém. Para ver a mensagem no seu próprio WhatsApp, use "Testar no meu WhatsApp" e escolha um contato seu.</p>
    <div class="form-actions"><button class="btn btn-g" data-a="close">Fechar</button>
      <button class="btn btn-g" data-a="wa-test" data-id="${s.id}">Testar no meu WhatsApp</button>
      <button class="btn btn-wa" data-a="review-ok" data-id="${s.id}">Marcar como enviado</button></div>`);
}

function checkoutModal(id) {
  const s = stay(id), g = guest(s.guestId);
  modal(`<h2>Check-out de ${esc(first(g.nome))}</h2>
    <p>Apto. <b>${esc(s.apto)}</b> · ${esc(s.tipo)} · ${fmtD(s.entrada)} → ${fmtD(s.saida)} (${nights(s.entrada, s.saida)} noite${nights(s.entrada, s.saida) > 1 ? 's' : ''})</p>
    <p class="muted">Depois de confirmar, o Painel já abre o pedido de avaliação no Google para este hóspede.</p>
    <div class="form-actions"><button class="btn btn-g" data-a="close">Voltar</button><button class="btn btn-p" data-a="checkout-ok" data-id="${s.id}">Confirmar check-out</button></div>`);
}

function guestModal(id) {
  const g = guest(id), st = staysOf(id);
  const rows = st.map((s) => `<tr><td>${fmtD(s.entrada)} → ${fmtD(s.saida)}<small>${esc(s.motivo)}${s.empresa ? ' · ' + esc(s.empresa) : ''}</small></td><td data-l="Apto.">${esc(s.apto)}</td>
    <td data-l="Status">${s.status === 'finalizado' ? (s.review ? '<span class="tag ok">avaliação pedida</span>' : '<span class="tag gray">finalizada</span>') : s.status === 'hospedado' ? '<span class="tag">hospedado</span>' : '<span class="tag warn">reserva</span>'}</td></tr>`).join('');
  modal(`<h2>${esc(g.nome)}</h2><div class="muted">${esc(fmtPhone(g.whatsapp))} · ${esc(g.cidade)}${g.empresa ? ' · ' + esc(g.empresa) : ''}</div>
    <h3 class="mt">Estadias (${st.length})</h3><table class="tbl resp"><tbody>${rows}</tbody></table>
    <div class="form-actions"><button class="btn btn-d btn-s" data-a="lgpd" data-id="${g.id}">Apagar dados (LGPD)</button><button class="btn btn-g" data-a="newstay" data-id="${g.id}">Nova estadia</button><button class="btn btn-p" data-a="close">Fechar</button></div>`);
}

/* ---------- actions ---------- */
function doCheckin(id) {
  const s = stay(id); s.status = 'hospedado'; s.checkinAt = Date.now();
  log('✓', `Check-in · ${guest(s.guestId).nome} · apto. ${s.apto}`); save(); render(); toast('Check-in feito.');
}
function doCheckout(id) {
  const s = stay(id); s.status = 'finalizado'; s.checkoutAt = Date.now();
  log('→', `Check-out · ${guest(s.guestId).nome} · apto. ${s.apto}`); save(); render(); reviewModal(id);
}
function doReview(id) {
  const s = stay(id); s.review = { sentAt: Date.now() };
  log('★', `Pedido de avaliação enviado · ${guest(s.guestId).nome}`); save(); closeModal(); render(); toast('Pedido de avaliação registrado. ✓');
}
function csv() {
  const mk = uiState.mes;
  const head = ['Hóspede', 'WhatsApp', 'Cidade', 'Empresa', 'Apto', 'Tipo', 'Entrada', 'Saída', 'Diárias', 'Pessoas', 'Motivo', 'Status', 'Avaliação pedida em'];
  const rows = db.stays.filter((s) => monthKey(s.entrada) === mk || monthKey(s.saida) === mk).map((s) => {
    const g = guest(s.guestId);
    return [g.nome, fmtPhone(g.whatsapp), g.cidade, s.empresa, s.apto, s.tipo, fmtD(s.entrada), fmtD(s.saida), nights(s.entrada, s.saida), s.pessoas, s.motivo, s.status, s.review ? fmtDT(s.review.sentAt) : ''];
  });
  const text = [head, ...rows].map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' }));
  a.download = `hospedagens-${mk}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a],[data-go]');
  if (!el) return;
  if (el.dataset.go) { location.hash = '#/' + el.dataset.go; return; }
  const a = el.dataset.a, id = el.dataset.id;
  if (['nav', 'search', 'mes'].includes(a)) return;
  if (a === 'close') closeModal();
  else if (a === 'checkin') doCheckin(id);
  else if (a === 'checkout') checkoutModal(id);
  else if (a === 'checkout-ok') { closeModal(); doCheckout(id); }
  else if (a === 'review') reviewModal(id);
  else if (a === 'review-ok') doReview(id);
  else if (a === 'wa-test') { const s = stay(id); window.open('https://wa.me/?text=' + encodeURIComponent(reviewMsg(guest(s.guestId))), '_blank', 'noopener'); }
  else if (a === 'cancel') { const s = stay(id); s.status = 'cancelado'; log('×', `Reserva cancelada · ${guest(s.guestId).nome}`); save(); render(); toast('Reserva cancelada.'); }
  else if (a === 'tab') { uiState.tab = el.dataset.tab; render(); }
  else if (a === 'guest') guestModal(id);
  else if (a === 'newstay') { const g = guest(id); uiState.prefill = { whatsapp: fmtPhone(g.whatsapp), nome: g.nome, cidade: g.cidade, empresa: g.empresa, hint: `${first(g.nome)} já se hospedou ${staysOf(g.id).length} vez(es). Dados preenchidos.` }; closeModal(); location.hash = '#/novo'; render(); }
  else if (a === 'lgpd') {
    if (!confirm('Apagar todos os dados deste hóspede? Esta ação não pode ser desfeita.')) return;
    db.stays = db.stays.filter((s) => s.guestId !== id || s.status === 'hospedado' || s.status === 'reservado');
    if (!db.stays.some((s) => s.guestId === id)) db.guests = db.guests.filter((g) => g.id !== id);
    log('×', 'Dados de hóspede apagados a pedido (LGPD)'); save(); closeModal(); render(); toast('Dados apagados.');
  }
  else if (a === 'reset') { if (confirm('Voltar aos dados de exemplo? O que você testou será apagado.')) { const u = db.user; db = seed(); db.user = u; save(); render(); toast('Exemplo restaurado.'); } }
  else if (a === 'logout') { db.user = ''; save(); render(); }
  else if (a === 'csv') csv();
});

document.addEventListener('change', (e) => {
  const el = e.target.closest('[data-a]');
  if (!el) return;
  if (el.dataset.a === 'nav') location.hash = '#/' + el.value;
  if (el.dataset.a === 'mes') { uiState.mes = el.value; render(); }
});

let searchTimer;
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset.a === 'search') {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { uiState.q = el.value; const pos = el.selectionStart; render(); const n = document.querySelector('[data-a="search"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }, 200);
  }
  if (el.name === 'whatsapp' && el.form && el.form.dataset.f === 'novo') {
    const d = digits(el.value);
    const g = d.length >= 10 && db.guests.find((x) => digits(x.whatsapp) === d);
    const box = document.getElementById('returning');
    if (g) {
      const f = el.form;
      if (!f.nome.value) f.nome.value = g.nome;
      if (!f.cidade.value) f.cidade.value = g.cidade;
      if (!f.empresa.value) f.empresa.value = g.empresa || '';
      box.innerHTML = `<div class="hint">${esc(first(g.nome))} já se hospedou ${staysOf(g.id).length} vez(es). Dados preenchidos — confira e siga.</div>`;
    } else box.innerHTML = '';
  }
});

document.addEventListener('submit', (e) => {
  const f = e.target; const kind = f.dataset.f;
  if (!kind) return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f));
  if (kind === 'login') { db.user = String(v.user).trim() || 'Recepção'; save(); location.hash = '#/hoje'; route = 'hoje'; render(); return; }
  if (kind === 'google') {
    db.settings.googleTotal = Number(v.total) || 0; db.settings.googleNota = Number(v.nota) || 0; db.settings.meta = Number(v.meta) || 160; db.settings.atualizado = today();
    log('★', `Perfil do Google atualizado · ${db.settings.googleTotal} avaliações`); save(); render(); toast('Números do Google atualizados.'); return;
  }
  if (kind === 'novo') {
    const modo = e.submitter ? e.submitter.value : 'checkin';
    if (v.saida <= v.entrada) { toast('A saída precisa ser depois da entrada.'); return; }
    const d = digits(v.whatsapp);
    if (d.length < 10) { toast('Confira o WhatsApp com DDD.'); return; }
    let g = db.guests.find((x) => digits(x.whatsapp) === d);
    if (!g) { g = { id: uid(), nome: v.nome.trim(), whatsapp: d, cidade: v.cidade.trim(), empresa: v.empresa.trim(), consent: true, criado: Date.now() }; db.guests.push(g); }
    else Object.assign(g, { nome: v.nome.trim() || g.nome, cidade: v.cidade.trim() || g.cidade, empresa: v.empresa.trim() || g.empresa });
    const s = { id: uid(), guestId: g.id, apto: v.apto.trim(), tipo: v.tipo, entrada: v.entrada, saida: v.saida, pessoas: Number(v.pessoas) || 1, motivo: v.motivo, empresa: v.empresa.trim(), obs: v.obs, review: null,
      status: modo === 'checkin' && v.entrada <= today() ? 'hospedado' : 'reservado', checkinAt: modo === 'checkin' ? Date.now() : null };
    db.stays.push(s);
    log(s.status === 'hospedado' ? '✓' : '+', `${s.status === 'hospedado' ? 'Check-in' : 'Reserva'} · ${g.nome} · apto. ${s.apto}`);
    uiState.prefill = null; save();
    location.hash = '#/hoje';
    toast(s.status === 'hospedado' ? 'Check-in feito.' : 'Reserva salva.');
  }
});

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

function onRoute() {
  const r = (location.hash.replace(/^#\/?/, '') || 'hoje').split('?')[0];
  route = NAV.some(([k]) => k === r) ? r : 'hoje';
  if (route !== 'novo') uiState.prefill = route === 'novo' ? uiState.prefill : null;
  if (!['hospedagens', 'hospedes'].includes(route)) uiState.q = '';
  closeModal(); render();
}
window.addEventListener('hashchange', onRoute);

load();
onRoute();
})();
