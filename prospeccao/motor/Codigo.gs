/**
 * Motor de prospecção PK7: roda no Google Apps Script, dentro da planilha "PK7 · Prospecção e-mail".
 * Não depende do plano do Claude: usa a API da Anthropic (créditos do Console) e o Gmail de contato@pk7.com.br.
 *
 * O que faz, sozinho, em dias úteis:
 *  - envia 1 e-mail a cada 10 min (08:30–17:30), respeitando um limite diário que sobe aos poucos;
 *  - escreve cada e-mail com o Claude, a partir dos dados reais da empresa na planilha;
 *  - manda 1 acompanhamento 4 dias úteis depois, para quem não respondeu;
 *  - lê as respostas, classifica (interesse / não / dúvida) e marca na planilha; quem diz "não" nunca mais recebe;
 *  - pausa sozinho se aparecerem muitos e-mails devolvidos;
 *  - (opcional) acha empresas SEM site no Google Maps via Places API e deixa a mensagem de WhatsApp pronta para você enviar;
 *  - manda para você um resumo diário.
 *
 * Configuração: veja o README.md ao lado deste arquivo.
 */

// ===================== CONFIGURAÇÃO =====================
const MODELO = 'claude-opus-5-5';           // preço: US$ 4 / 1M tokens de entrada, US$ 20 / 1M de saída
const TZ = 'America/Sao_Paulo';
const INICIO_PADRAO = '2026-12-10';          // começa depois dos e-mails programados pelo Chrome (04 a 09/12)
const LIMITE_POR_SEMANA = [20, 30, 40];      // e-mails por dia: 1ª semana, 2ª semana, 3ª em diante
const JANELA = { inicio: '08:30', fim: '17:30' };
const DIAS_FOLLOWUP = 4;                     // dias úteis até o acompanhamento
const MAX_BOUNCES_DIA = 5;
const NOVOS_SEM_SITE_POR_DIA = 20;           // descoberta via Places (opcional)
const NOME_REMETENTE = 'Pedro R Gomes | PK7';
const HTML_A_PARTIR_DE = '2099-01-01';       // HTML DESLIGADO: prospecção sai só em texto simples (decisão do Pedro, 03/12). Para testar HTML, troque a data.
const WA_LINK = 'https://wa.me/5562993684568?text=' + encodeURIComponent('Olá, Pedro! Vim pelo seu e-mail e quero o diagnóstico.');
const ASSINATURA = '\n\nAbraço,\nPedro R Gomes\nPK7 · sites e captação de clientes pelo Google\n(62) 99368-4568 · www.pk7.com.br\nGoiânia (GO)';
const DESCADASTRO = '\n\nSe não fizer sentido para vocês, é só responder "não" que eu não envio mais nada.';
const BUSCAS_SEM_SITE = [                    // usadas só pela descoberta via Places API
  'móveis planejados', 'marcenaria', 'vidraçaria', 'serralheria', 'oficina mecânica', 'auto center',
  'clínica de estética', 'estúdio de beleza', 'dedetizadora', 'empresa de limpeza', 'pet shop', 'clínica veterinária'];
const CIDADES = ['Goiânia', 'Aparecida de Goiânia'];
const ABA_LOG = 'Motor log';
// Público que a PK7 NÃO atende (decisão do Pedro, 03/12): setor imobiliário e consórcio.
const FORA_DO_PERFIL = /imobili|imove|imovei|corretor|corretora de imo|aluguel de imo|administradora de imo|loteament|incorporador|lancamento imobili|consorcio/;
const ABA_SEM_SITE = 'Sem site';

// ===================== MENU E INSTALAÇÃO =====================
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Motor PK7')
    .addItem('1. Testar conexão com o Claude', 'testarClaude')
    .addItem('2. Ligar o motor', 'ligarMotor')
    .addItem('Enviar 1 agora (teste, fora do horário também)', 'enviarUmAgora')
    .addItem('Pausar / retomar', 'alternarPausa')
    .addItem('Ver status', 'mostrarStatus')
    .addItem('Desligar o motor', 'desligarMotor')
    .addToUi();
}

function ligarMotor() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('ANTHROPIC_API_KEY')) return alerta_('Falta a propriedade ANTHROPIC_API_KEY (Configurações do projeto > Propriedades do script).');
  if (!p.getProperty('INICIO')) p.setProperty('INICIO', INICIO_PADRAO);
  desligarMotor(true);
  ScriptApp.newTrigger('tick').timeBased().everyMinutes(10).create();
  ScriptApp.newTrigger('verificarRespostas').timeBased().everyHours(1).create();
  ScriptApp.newTrigger('rotinaDiaria').timeBased().atHour(7).everyDays(1).inTimezone(TZ).create();
  log_('motor', '', 'ligado; início dos envios em ' + p.getProperty('INICIO'));
  alerta_('Motor ligado. Os envios começam em ' + p.getProperty('INICIO') + ', em dias úteis, das ' + JANELA.inicio + ' às ' + JANELA.fim + '.');
}

function desligarMotor(silencioso) {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  if (silencioso !== true) { log_('motor', '', 'desligado'); alerta_('Motor desligado.'); }
}

function alternarPausa() {
  const p = PropertiesService.getScriptProperties();
  const pausado = p.getProperty('PAUSADO') === '1';
  p.setProperty('PAUSADO', pausado ? '0' : '1');
  log_('motor', '', pausado ? 'retomado' : 'pausado manualmente');
  alerta_(pausado ? 'Motor retomado.' : 'Motor pausado.');
}

function testarClaude() {
  const r = claude_('Responda em JSON.', 'Diga "ok" no campo resposta.',
    { type: 'object', properties: { resposta: { type: 'string' } }, required: ['resposta'], additionalProperties: false }, 2000);
  alerta_('Claude respondeu: ' + r.resposta + '. A chave está funcionando.');
}

// ===================== CICLO PRINCIPAL (a cada 10 min) =====================
function tick() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    if (!podeEnviarAgora_()) return;
    enviarProximo_();
  } catch (e) {
    log_('erro', '', String(e && e.message || e));
  } finally { lock.releaseLock(); }
}

function enviarUmAgora() {
  const r = enviarProximo_(true);
  alerta_(r || 'Nada para enviar agora (sem leads elegíveis, limite do dia cheio ou motor pausado).');
}

function podeEnviarAgora_() {
  const p = PropertiesService.getScriptProperties();
  if (p.getProperty('PAUSADO') === '1') return false;
  const agora = new Date();
  const dia = Number(Utilities.formatDate(agora, TZ, 'u'));       // 1 = segunda ... 7 = domingo
  const hm = Utilities.formatDate(agora, TZ, 'HH:mm');
  return dia <= 5 && hm >= JANELA.inicio && hm <= JANELA.fim;
}

function limiteHoje_() {
  const inicio = PropertiesService.getScriptProperties().getProperty('INICIO') || INICIO_PADRAO;
  const hoje = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  if (hoje < inicio) return 0;
  const dias = Math.floor((new Date(hoje) - new Date(inicio)) / 86400000);
  return LIMITE_POR_SEMANA[Math.min(Math.floor(dias / 7), LIMITE_POR_SEMANA.length - 1)];
}

function enviarProximo_(manual) {
  const p = PropertiesService.getScriptProperties();
  if (p.getProperty('PAUSADO') === '1') return null;
  const enviadosHoje = contarLogHoje_(['enviado', 'follow-up']);
  const limite = manual ? Math.max(limiteHoje_(), 1) : limiteHoje_();
  if (enviadosHoje >= limite) return null;

  const leads = lerLeads_();
  leads.forEach(l => {   // tira do fluxo quem é do setor imobiliário/consórcio
    if (FORA_DO_PERFIL.test(norm_(l.segmento + ' ' + l.empresa)) && !/nao contatar/.test(norm_(l.status))) l.set('status', 'não contatar (fora do perfil)');
  });
  const bloqueados = new Set(leads.filter(l => /nao contatar|respondeu-nao|bounce/.test(norm_(l.status))).map(l => l.email).filter(Boolean));

  // 1) acompanhamentos vencidos têm prioridade
  const hoje = new Date();
  for (const l of leads) {
    if (!l.email || bloqueados.has(l.email) || l.followupEm) continue;
    if (!/^(enviado|programado|enviado \(motor\))$/.test(norm_(l.status))) continue;
    const env = l.enviadoEm || parseData_(l.enviadoChrome);
    if (!env || diasUteisEntre_(env, hoje) < DIAS_FOLLOWUP) continue;
    if (temResposta_(l.email, env)) continue;          // a rotina de respostas vai classificar
    const assunto = l.assunto || ('sobre a ' + l.empresa);
    const corpo = 'Oi, pessoal da ' + l.empresa + '! Só trazendo de volta a mensagem abaixo. O diagnóstico de 1 página ' +
      'continua de pé, sem custo: é só responder "pode mandar". Se não for o momento, sem problema.' + ASSINATURA + DESCADASTRO +
      (l.corpo ? '\n\n----- mensagem anterior -----\n' + l.corpo : '');
    GmailApp.sendEmail(l.email, 'Re: ' + assunto, corpo, { name: NOME_REMETENTE });
    l.set('motor_followup_em', agora_());
    l.set('status', 'follow-up enviado');
    log_('follow-up', l.empresa, l.email);
    return 'Acompanhamento enviado para ' + l.empresa + ' (' + l.email + ').';
  }

  // 2) primeiro contato
  for (const l of leads) {
    if (!l.email || bloqueados.has(l.email)) continue;
    if (!/^(|pendente|pronto para enviar)$/.test(norm_(l.status))) continue;
    if (l.enviadoEm) continue;
    let assunto = l.assunto, corpo = l.corpo;
    if (!corpo) {
      const m = escreverEmail_(l);
      assunto = m.assunto; corpo = m.corpo;
      l.set('motor_assunto', assunto); l.set('motor_corpo', corpo);
    }
    const hojeStr = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
    const formato = hojeStr >= HTML_A_PARTIR_DE && (contarLogTotal_('enviado') % 2 === 1) ? 'html' : 'texto';
    const opcoes = { name: NOME_REMETENTE };
    if (formato === 'html') opcoes.htmlBody = htmlEmail_(corpo);
    GmailApp.sendEmail(l.email, assunto, corpo + ASSINATURA + DESCADASTRO, opcoes);
    l.set('motor_formato', formato);
    l.set('motor_enviado_em', agora_());
    l.set('status', 'enviado (motor)');
    log_('enviado', l.empresa, l.email);
    return 'E-mail enviado para ' + l.empresa + ' (' + l.email + ').';
  }
  return null;
}

// ===================== CLAUDE ESCREVE =====================
const PROVA_TIME = 'Por trás da PK7 tem um time que já liderou tecnologia em grandes franquias do Brasil e projetos de captação de alunos na área de educação.';
const SISTEMA_EMAIL = [
  'Você escreve e-mails de prospecção B2B em português do Brasil para Pedro R Gomes, da PK7, de Goiânia.',
  'Objetivo único: conseguir uma RESPOSTA. A oferta é CAPTAÇÃO DE CLIENTES PELO GOOGLE: site profissional, Perfil da Empresa no Google',
  'otimizado e aparecer nas buscas da região (Google e ChatGPT), para receber mais pedidos de orçamento sem depender de anúncio.',
  'NÃO fale de tráfego pago nem de anúncios. Estrutura obrigatória, no máximo 90 palavras, sem emojis, tom humano e direto:',
  '1) "Olá, pessoal da <empresa>, tudo bem?"; 2) uma frase com o FATO verificado mais forte sobre a empresa no Google',
  '(posição na busca, sem site, nota e avaliações) mostrando que você olhou de verdade; 3) uma frase sobre o que isso custa',
  '(quem procura <segmento> na região acha outra empresa primeiro e pede orçamento para ela); 4) a frase de prova do time,',
  'exatamente: "' + PROVA_TIME + '"; 5) CTA de baixo atrito, uma pergunta de sim/não oferecendo enviar um diagnóstico de 1 página,',
  'sem custo, com onde a <empresa> aparece hoje e 3 ajustes para receber mais contatos pelo Google.',
  'Use SOMENTE os fatos fornecidos; nunca invente números, nomes, elogios ou intimidade; nunca prometa resultado, posição ou preço;',
  'não cite concorrentes pelo nome. NÃO escreva assinatura, despedida nem linha de descadastro (o sistema adiciona).',
  'Assunto: curto e específico, minúsculo quando natural, sem promessa e sem exclamação. Ex.: "<empresa> no google maps" ou "busca por <segmento> em <cidade>".'
].join(' ');

function escreverEmail_(l) {
  const fatos = {
    empresa: l.empresa, segmento: l.segmento, cidade: l.cidade || 'Goiânia', tem_site: l.temSite ? 'sim' : 'não',
    nota_google: l.nota || null, avaliacoes_google: l.avaliacoes || null, posicao_na_busca_do_google: l.posicao || null,
    busca_usada: l.busca || null, observacao_verificada: l.obs || null
  };
  return claude_(SISTEMA_EMAIL, 'Dados verificados da empresa (JSON):\n' + JSON.stringify(fatos),
    { type: 'object', properties: { assunto: { type: 'string' }, corpo: { type: 'string' } }, required: ['assunto', 'corpo'], additionalProperties: false }, 8000);
}

function escreverWhatsApp_(l) {
  const fatos = { empresa: l.empresa, segmento: l.segmento, cidade: l.cidade || 'Goiânia', nota_google: l.nota || null,
    avaliacoes_google: l.avaliacoes || null, observacao_verificada: l.obs || null };
  return claude_('Escreva uma mensagem curta de WhatsApp (no máximo 5 linhas, português do Brasil, tom humano, sem emojis) do Pedro, da PK7 de Goiânia, ' +
    'para uma empresa SEM site que ele achou no Google Maps. Use só os fatos fornecidos, cite a observação, ofereça um diagnóstico rápido e sem compromisso ' +
    'de como a empresa aparece no Google (site + perfil do Google). Não prometa resultado nem preço.',
    JSON.stringify(fatos), { type: 'object', properties: { mensagem: { type: 'string' } }, required: ['mensagem'], additionalProperties: false }, 3000).mensagem;
}

function claude_(sistema, usuario, schema, maxTokens) {
  const chave = PropertiesService.getScriptProperties().getProperty('ANTHROPIC_API_KEY');
  if (!chave) throw new Error('Falta ANTHROPIC_API_KEY nas propriedades do script.');
  const payload = {
    model: MODELO, max_tokens: maxTokens || 4000, system: sistema,
    messages: [{ role: 'user', content: usuario }],
    output_config: { effort: 'low', format: { type: 'json_schema', schema: schema } },
    fallbacks: 'default'
  };
  let resp, corpo, codigo;
  for (let tentativa = 0; tentativa < 3; tentativa++) {
    resp = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify(payload),
      headers: { 'x-api-key': chave, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01' }
    });
    codigo = resp.getResponseCode();
    if (codigo === 429 || codigo >= 500) { Utilities.sleep(5000 * (tentativa + 1)); continue; }
    break;
  }
  corpo = JSON.parse(resp.getContentText());
  if (codigo !== 200) throw new Error('API do Claude ' + codigo + ': ' + (corpo.error && corpo.error.message));
  if (corpo.stop_reason === 'refusal') throw new Error('Claude recusou o pedido.');
  if (corpo.stop_reason === 'max_tokens') throw new Error('Resposta cortada (max_tokens).');
  const u = corpo.usage || {};
  const custo = ((u.input_tokens || 0) * 4 + (u.output_tokens || 0) * 20) / 1e6;
  const p = PropertiesService.getScriptProperties();
  p.setProperty('GASTO_USD', String(Number(p.getProperty('GASTO_USD') || 0) + custo));
  const texto = corpo.content.filter(b => b.type === 'text').map(b => b.text).join('');
  return JSON.parse(texto);
}

// ===================== RESPOSTAS E DEVOLUÇÕES (a cada hora) =====================
function verificarRespostas() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const leads = lerLeads_();
    for (const l of leads) {
      if (!l.email || !/^(enviado|programado|enviado \(motor\)|follow-up enviado)$/.test(norm_(l.status))) continue;
      const env = l.enviadoEm || parseData_(l.enviadoChrome);
      if (!env || env > new Date()) continue;
      const msg = ultimaResposta_(l.email, env);
      if (!msg || l.resposta === 'auto:' + msg.getId()) continue;   // já visto como resposta automática
      const texto = msg.getPlainBody().split(/\n>|\nEm .* escreveu:|\nOn .* wrote:/)[0].slice(0, 2000);
      const c = claude_('Classifique a resposta a um e-mail de prospecção. categorias: interesse (quer conversar, pergunta como funciona ou preço), ' +
        'nao (recusa, pede para remover, irritação), duvida (pergunta algo sem demonstrar interesse claro), automatica (resposta automática, férias, ticket).',
        texto, { type: 'object', properties: { categoria: { type: 'string', enum: ['interesse', 'nao', 'duvida', 'automatica'] }, resumo: { type: 'string' } },
          required: ['categoria', 'resumo'], additionalProperties: false }, 2000);
      if (c.categoria === 'automatica') { l.set('motor_resposta', 'auto:' + msg.getId()); continue; }
      const status = { interesse: 'respondeu-interesse', nao: 'não contatar', duvida: 'respondeu-dúvida' }[c.categoria];
      l.set('status', status);
      l.set('motor_resposta', c.resumo);
      const thread = msg.getThread();
      thread.addLabel(rotulo_('PK7/' + (c.categoria === 'nao' ? 'Não contatar' : 'Responder')));
      if (c.categoria !== 'nao') thread.markUnread();
      log_('resposta: ' + c.categoria, l.empresa, c.resumo);
    }
    verificarDevolucoes_(leads);
  } catch (e) {
    log_('erro', '', String(e && e.message || e));
  } finally { lock.releaseLock(); }
}

function verificarDevolucoes_(leads) {
  const porEmail = {};
  leads.forEach(l => { if (l.email) porEmail[l.email] = l; });
  const threads = GmailApp.search('from:(mailer-daemon OR postmaster) newer_than:2d');
  let novos = 0;
  threads.forEach(t => t.getMessages().forEach(m => {
    const achados = (m.getPlainBody().match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || []).map(x => x.toLowerCase());
    achados.forEach(e => {
      const l = porEmail[e];
      if (l && norm_(l.status) !== 'bounce') { l.set('status', 'bounce'); log_('bounce', l.empresa, e); novos++; }
    });
  }));
  if (contarLogHoje_(['bounce']) > MAX_BOUNCES_DIA) {
    PropertiesService.getScriptProperties().setProperty('PAUSADO', '1');
    log_('motor', '', 'PAUSADO automaticamente: mais de ' + MAX_BOUNCES_DIA + ' devoluções hoje. Revise a lista e use "Pausar / retomar".');
  }
  return novos;
}

function temResposta_(email, desde) { return !!ultimaResposta_(email, desde); }

function ultimaResposta_(email, desde) {
  const threads = GmailApp.search('from:(' + email + ') newer_than:45d');
  let ultima = null;
  threads.forEach(t => t.getMessages().forEach(m => {
    if (m.getDate() > desde && m.getFrom().toLowerCase().indexOf(email) >= 0 && (!ultima || m.getDate() > ultima.getDate())) ultima = m;
  }));
  return ultima;
}

// ===================== ROTINA DIÁRIA (07h) =====================
function rotinaDiaria() {
  try { descobrirSemSite_(); } catch (e) { log_('erro', 'descoberta', String(e && e.message || e)); }
  try { prepararWhatsApp_(); } catch (e) { log_('erro', 'whatsapp', String(e && e.message || e)); }
  try { resumoDiario_(); } catch (e) { log_('erro', 'resumo', String(e && e.message || e)); }
}

/** Opcional: precisa da propriedade PLACES_API_KEY (Google Cloud > Places API (New), com faturamento ativo). */
function descobrirSemSite_() {
  const p = PropertiesService.getScriptProperties();
  const chave = p.getProperty('PLACES_API_KEY');
  if (!chave) return;
  const aba = abaSemSite_();
  const existentes = new Set(lerLeads_().map(l => norm_(l.empresa)));
  let idx = Number(p.getProperty('PLACES_IDX') || 0), novos = 0, consultas = 0;
  while (novos < NOVOS_SEM_SITE_POR_DIA && consultas < 6) {
    const busca = BUSCAS_SEM_SITE[idx % BUSCAS_SEM_SITE.length] + ' em ' + CIDADES[Math.floor(idx / BUSCAS_SEM_SITE.length) % CIDADES.length];
    idx++; consultas++;
    const r = UrlFetchApp.fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'X-Goog-Api-Key': chave, 'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.rating,places.userRatingCount,places.googleMapsUri,places.businessStatus' },
      payload: JSON.stringify({ textQuery: busca, languageCode: 'pt-BR', regionCode: 'BR', pageSize: 20 })
    });
    if (r.getResponseCode() !== 200) { log_('erro', 'places', r.getResponseCode() + ' ' + r.getContentText().slice(0, 200)); break; }
    const lugares = JSON.parse(r.getContentText()).places || [];
    for (const pl of lugares) {
      if (novos >= NOVOS_SEM_SITE_POR_DIA) break;
      const nome = pl.displayName && pl.displayName.text;
      const site = pl.websiteUri || '';
      if (!nome || existentes.has(norm_(nome)) || pl.businessStatus !== 'OPERATIONAL' || !pl.nationalPhoneNumber) continue;
      if (site && !/instagram|facebook|linktr|wa\.me|whatsapp|bio\.link|linkbio|beacons/i.test(site)) continue;   // tem site de verdade
      if ((pl.userRatingCount || 0) < 5) continue;
      const obs = (pl.rating ? 'vocês têm nota ' + String(pl.rating).replace('.', ',') + ' com ' + pl.userRatingCount + ' avaliações no Google' : 'vocês estão no Google Maps') +
        (site ? ', mas o único link do perfil é ' + (/instagram/i.test(site) ? 'o Instagram' : 'uma rede social') : ', mas o perfil não tem site');
      aba.appendRow(linhaSemSite_(aba, {
        'data': agora_(), 'empresa': nome, 'segmento': busca.split(' em ')[0], 'bairro/cidade': pl.formattedAddress || '',
        'link do google maps': pl.googleMapsUri || '', 'nota': pl.rating || '', 'nº de avaliações': pl.userRatingCount || '',
        'telefone/whatsapp': pl.nationalPhoneNumber, 'observação verificada': obs, 'canal': 'WhatsApp manual',
        'status': 'para o Pedro enviar (WhatsApp)'
      }));
      existentes.add(norm_(nome)); novos++;
    }
  }
  p.setProperty('PLACES_IDX', String(idx));
  if (novos) log_('descoberta', '', novos + ' empresas sem site adicionadas');
}

function prepararWhatsApp_() {
  let feitos = 0;
  for (const l of lerLeads_()) {
    if (feitos >= 25) break;
    if (l.email || l.mensagemPronta || !l.telefone || !/whatsapp/.test(norm_(l.status + ' ' + l.canal))) continue;
    l.set('mensagem pronta', escreverWhatsApp_(l));
    feitos++;
  }
  if (feitos) log_('whatsapp', '', feitos + ' mensagens prontas para você enviar');
}

function resumoDiario_() {
  const leads = lerLeads_();
  const interessados = leads.filter(l => /respondeu-interesse|respondeu-duvida/.test(norm_(l.status)));
  const whats = leads.filter(l => l.mensagemPronta && /whatsapp/.test(norm_(l.status))).slice(0, 20);
  const p = PropertiesService.getScriptProperties();
  const linhas = [
    'Resumo do motor PK7 — ' + Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy'),
    'Limite de envio hoje: ' + limiteHoje_() + (p.getProperty('PAUSADO') === '1' ? ' (MOTOR PAUSADO)' : ''),
    'Gasto estimado com o Claude até agora: US$ ' + Number(p.getProperty('GASTO_USD') || 0).toFixed(2),
    taxaPorFormato_(leads),
    '', 'RESPONDA HOJE (' + interessados.length + '):'
  ].concat(interessados.map(l => '- ' + l.empresa + ' <' + l.email + '>: ' + (l.resposta || l.status)))
    .concat(['', 'WHATSAPP PARA VOCÊ ENVIAR HOJE (' + whats.length + '): veja a coluna "mensagem pronta" na aba ' + ABA_SEM_SITE])
    .concat(whats.map(l => '- ' + l.empresa + ' · ' + l.telefone));
  GmailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Motor PK7: resumo do dia', linhas.join('\n'));
}

function mostrarStatus() {
  const p = PropertiesService.getScriptProperties();
  const leads = lerLeads_();
  const conta = re => leads.filter(l => re.test(norm_(l.status))).length;
  alerta_([
    'Pausado: ' + (p.getProperty('PAUSADO') === '1' ? 'sim' : 'não') + ' · Início: ' + (p.getProperty('INICIO') || INICIO_PADRAO),
    'Limite hoje: ' + limiteHoje_() + ' · Enviados hoje: ' + contarLogHoje_(['enviado', 'follow-up']),
    'Leads: ' + leads.length + ' · com e-mail: ' + leads.filter(l => l.email).length,
    'Enviados: ' + conta(/^enviado|follow-up/) + ' · Interesse: ' + conta(/interesse/) + ' · Não contatar: ' + conta(/nao contatar/) + ' · Bounces: ' + conta(/bounce/),
    'Gasto estimado com o Claude: US$ ' + Number(p.getProperty('GASTO_USD') || 0).toFixed(2)
  ].join('\n'));
}

// ===================== PLANILHA =====================
function norm_(s) {
  return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[º°]/g, '').replace(/\s+/g, ' ').trim();
}

function lerLeads_() {
  const ss = SpreadsheetApp.getActive();
  const leads = [];
  ss.getSheets().forEach(aba => {
    if (aba.getName() === ABA_LOG || aba.getLastRow() < 2) return;
    const dados = aba.getDataRange().getValues();
    const cab = dados[0].map(norm_);
    const achar = (...nomes) => { for (const n of nomes) { const i = cab.indexOf(norm_(n)); if (i >= 0) return i; } return -1; };
    const iEmp = achar('empresa'), iSt = achar('status');
    if (iEmp < 0 || iSt < 0) return;
    const garantir = nome => {
      let i = cab.indexOf(nome);
      if (i < 0) { i = cab.length; cab.push(nome); aba.getRange(1, i + 1).setValue(nome).setFontWeight('bold'); }
      return i;
    };
    ['motor_assunto', 'motor_corpo', 'motor_enviado_em', 'motor_followup_em', 'motor_resposta', 'motor_formato'].forEach(garantir);
    const ix = {
      seg: achar('segmento'), cid: achar('bairro/cidade', 'cidade'), mail: achar('e-mail (fonte)', 'e-mail', 'email'),
      site: achar('site'), obs: achar('observacao verificada', 'observacao'), nota: achar('nota'),
      aval: achar('n de avaliacoes', 'numero de avaliacoes', 'avaliacoes'), tel: achar('telefone/whatsapp', 'telefone'),
      canal: achar('canal (e-mail | whatsapp manual | ligacao)', 'canal'), msg: achar('mensagem pronta'),
      envC: achar('enviado/programado para'), assC: achar('assunto'),
      pos: achar('posicao no google', 'posicao no maps', 'posicao'), busca: achar('busca usada')
    };
    const semSite = norm_(aba.getName()) === norm_(ABA_SEM_SITE);
    for (let r = 1; r < dados.length; r++) {
      const row = dados[r];
      const v = i => (i >= 0 && i < row.length ? row[i] : '');
      if (!v(iEmp)) continue;
      const linha = r + 1;
      const email = ((String(v(ix.mail)).match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/) || [''])[0]).toLowerCase();
      const motorEnv = v(cab.indexOf('motor_enviado_em'));
      leads.push({
        aba: aba.getName(), linha: linha, empresa: String(v(iEmp)), segmento: v(ix.seg), cidade: v(ix.cid), email: email,
        temSite: !semSite && !!String(v(ix.site)).trim(), obs: v(ix.obs), nota: v(ix.nota), avaliacoes: v(ix.aval),
        telefone: v(ix.tel), canal: v(ix.canal), posicao: v(ix.pos), busca: v(ix.busca), mensagemPronta: v(ix.msg), status: v(iSt), enviadoChrome: v(ix.envC),
        assunto: v(cab.indexOf('motor_assunto')) || v(ix.assC), corpo: v(cab.indexOf('motor_corpo')),
        enviadoEm: motorEnv ? new Date(motorEnv) : null, followupEm: v(cab.indexOf('motor_followup_em')),
        resposta: v(cab.indexOf('motor_resposta')), formato: v(cab.indexOf('motor_formato')),
        set: function (col, valor) {
          let i = cab.indexOf(norm_(col));
          if (i < 0) i = garantir(norm_(col));
          aba.getRange(linha, i + 1).setValue(valor);
          if (norm_(col) === 'status') this.status = valor;
        }
      });
    }
  });
  return leads;
}

function abaSemSite_() {
  const ss = SpreadsheetApp.getActive();
  let aba = ss.getSheetByName(ABA_SEM_SITE);
  if (!aba) {
    aba = ss.insertSheet(ABA_SEM_SITE);
    aba.appendRow(['data', 'empresa', 'segmento', 'bairro/cidade', 'link do Google Maps', 'nota', 'nº de avaliações', 'Instagram',
      'e-mail (fonte)', 'telefone/WhatsApp', 'observação verificada', 'canal', 'mensagem pronta', 'status', 'enviado/programado para', 'resposta']);
    aba.getRange(1, 1, 1, 16).setFontWeight('bold');
  }
  return aba;
}

function linhaSemSite_(aba, valores) {
  const cab = aba.getRange(1, 1, 1, aba.getLastColumn()).getValues()[0].map(norm_);
  const out = cab.map(() => '');
  Object.keys(valores).forEach(k => {
    const i = cab.findIndex(c => c === norm_(k) || c.indexOf(norm_(k)) === 0);
    if (i >= 0) out[i] = valores[k];
  });
  return out;
}

// ===================== HTML LEVE (teste A/B) =====================
function htmlEmail_(corpo) {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const paragrafos = String(corpo).split(/\n\s*\n/).map(p => '<p style="margin:0 0 14px">' + esc(p).replace(/\n/g, '<br>') + '</p>').join('');
  return '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1d2140;max-width:560px">' + paragrafos +
    '<p style="margin:0 0 16px">Abraço,</p>' +
    '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr>' +
    '<td style="padding:0 14px 0 0;vertical-align:top"><img src="https://www.pk7.com.br/email/pedro-assinatura.png" width="64" height="64" alt="Pedro R Gomes" style="display:block;border-radius:50%"></td>' +
    '<td style="border-left:3px solid #B7E400;padding:0 0 0 14px;vertical-align:top">' +
    '<div style="font-size:15px;font-weight:bold;color:#0A0F2C">Pedro R Gomes</div>' +
    '<div style="font-size:13px;color:#52566E">Fundador · <span style="color:#1E50E6;font-weight:bold">PK7</span> · Goiânia (GO)</div>' +
    '<div style="font-size:13px;color:#52566E">Sites e captação de clientes pelo Google</div>' +
    '<div style="padding-top:8px"><a href="' + WA_LINK + '" style="display:inline-block;background:#B7E400;color:#0A0F2C;font-size:13px;font-weight:bold;padding:7px 14px;border-radius:999px;text-decoration:none">Falar no WhatsApp</a>' +
    ' &nbsp;<a href="https://www.pk7.com.br" style="font-size:13px;color:#1E50E6;text-decoration:none">pk7.com.br</a></div>' +
    '</td></tr></table>' +
    '<p style="margin:18px 0 0;font-size:12px;color:#8a8fa6">Se não fizer sentido para vocês, é só responder "não" que eu não envio mais nada.</p></div>';
}

function contarLogTotal_(acao) {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_LOG);
  if (!aba || aba.getLastRow() < 2) return 0;
  return aba.getRange(2, 2, aba.getLastRow() - 1, 1).getValues().filter(r => String(r[0]) === acao).length;
}

function taxaPorFormato_(leads) {
  const out = [];
  ['texto', 'html'].forEach(f => {
    const env = leads.filter(l => l.formato === f);
    if (!env.length) return;
    const resp = env.filter(l => /respondeu|nao contatar/.test(norm_(l.status))).length;
    out.push(f + ': ' + resp + '/' + env.length + ' responderam (' + Math.round(100 * resp / env.length) + '%)');
  });
  return 'Teste A/B: ' + (out.join(' · ') || 'sem dados ainda');
}

// ===================== UTILITÁRIOS =====================
function agora_() { return Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd'T'HH:mm:ssXXX"); }

function parseData_(v) {
  if (!v) return null;
  if (v instanceof Date) return v;
  const s = String(v);
  let m = s.match(/(\d{2})\/(\d{2})(?:\/(\d{4}))?(?:\D+(\d{1,2}):(\d{2}))?/);
  if (m) return new Date(Number(m[3] || new Date().getFullYear()), Number(m[2]) - 1, Number(m[1]), Number(m[4] || 9), Number(m[5] || 0));
  const d = new Date(s);
  return isNaN(d) ? null : d;
}

function diasUteisEntre_(a, b) {
  let n = 0;
  const d = new Date(a);
  while (d < b) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w !== 0 && w !== 6 && d <= b) n++; }
  return n;
}

function rotulo_(nome) { return GmailApp.getUserLabelByName(nome) || GmailApp.createLabel(nome); }

function log_(acao, empresa, detalhe) {
  const ss = SpreadsheetApp.getActive();
  let aba = ss.getSheetByName(ABA_LOG);
  if (!aba) { aba = ss.insertSheet(ABA_LOG); aba.appendRow(['quando', 'ação', 'empresa', 'detalhe']); aba.getRange(1, 1, 1, 4).setFontWeight('bold'); }
  aba.appendRow([agora_(), acao, empresa, detalhe]);
}

function contarLogHoje_(acoes) {
  const aba = SpreadsheetApp.getActive().getSheetByName(ABA_LOG);
  if (!aba || aba.getLastRow() < 2) return 0;
  const hoje = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd');
  return aba.getRange(2, 1, aba.getLastRow() - 1, 2).getValues()
    .filter(r => String(r[0]).indexOf(hoje) === 0 && acoes.indexOf(String(r[1])) >= 0).length;
}

function alerta_(msg) {
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { Logger.log(msg); }
}
